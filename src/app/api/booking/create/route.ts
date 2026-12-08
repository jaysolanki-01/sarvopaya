import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getDb, getSetting } from "@/lib/booking-db";
import { getSlotsForDate, isBlockedDate } from "@/lib/booking-availability";
import { createCalendarEvent, isConnected } from "@/lib/gcal";

const ALLOWED_ORIGINS = ["https://www.sarvopaya.com", "https://sarvopaya.com"];

function validateOrigin(req: NextRequest) {
  const origin = req.headers.get("origin") ?? "";
  const host   = req.headers.get("host") ?? "";
  if (process.env.NODE_ENV !== "production") return true;
  return ALLOWED_ORIGINS.includes(origin) || host.includes("sarvopaya.com");
}

export async function POST(req: NextRequest) {
  if (!validateOrigin(req)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { name, email, phone, company, website, services, notes, date, time, timezone,
          landing_url, utm_source, utm_medium, utm_campaign, utm_term, utm_content,
          gclid, fbclid, referrer } = body;

  // Validate required fields
  if (!name?.trim() || !email?.trim() || !phone?.trim() || !date || !time) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: "Invalid date" }, { status: 400 });
  }

  // Re-validate availability at booking time (prevent race conditions)
  if (isBlockedDate(date)) {
    return NextResponse.json({ error: "Selected date is unavailable" }, { status: 409 });
  }

  const slots = await getSlotsForDate(date);
  const slot = slots.find((s) => s.time === time && s.available);
  if (!slot) {
    return NextResponse.json({ error: "Selected time slot is no longer available" }, { status: 409 });
  }

  const duration = Number(getSetting("meeting_duration") || "30");
  const id = randomUUID();

  // Create Google Calendar event
  let gcalEventId: string | null = null;
  let meetLink: string | null = null;

  if (isConnected()) {
    try {
      const startIso = slot.iso;
      const endMs    = new Date(startIso).getTime() + duration * 60_000;
      const endIso   = new Date(endMs).toISOString();

      const result = await createCalendarEvent({
        title: `${getSetting("meeting_title")} — ${name}`,
        description: [
          getSetting("meeting_description"),
          "",
          `Visitor: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          company ? `Company: ${company}` : "",
          website ? `Website: ${website}` : "",
          services ? `Services: ${services}` : "",
          notes ? `Notes: ${notes}` : "",
        ]
          .filter(Boolean)
          .join("\n"),
        startDateTime: startIso,
        endDateTime: endIso,
        attendeeEmail: email,
        attendeeName: name,
        createMeet: true,
      });

      gcalEventId = result.eventId;
      meetLink    = result.meetLink;
    } catch (err) {
      console.error("[GCal] event creation failed:", err);
      // Continue — save booking even if GCal fails
    }
  }

  // Save to DB
  const db = getDb();
  db.prepare(`
    INSERT INTO bookings
      (id, name, email, phone, company, website, services, notes, date, time, timezone,
       duration, gcal_event_id, meet_link, landing_url, utm_source, utm_medium, utm_campaign,
       utm_term, utm_content, gclid, fbclid, referrer)
    VALUES
      (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id, name.trim(), email.trim(), phone.trim(),
    company ?? null, website ?? null, services ?? null, notes ?? null,
    date, time, timezone ?? getSetting("timezone"),
    duration, gcalEventId, meetLink,
    landing_url ?? null, utm_source ?? null, utm_medium ?? null, utm_campaign ?? null,
    utm_term ?? null, utm_content ?? null, gclid ?? null, fbclid ?? null, referrer ?? null
  );

  // Send confirmation emails
  await sendConfirmationEmails({ id, name, email, phone, date, time, timezone: timezone ?? getSetting("timezone"), meetLink, duration });

  const redirectUrl = getSetting("redirect_url") || "/thank-you/meeting-booked";

  return NextResponse.json({
    success: true,
    bookingId: id,
    redirectUrl,
    meetLink,
    date,
    time,
    timezone: timezone ?? getSetting("timezone"),
    duration,
  });
}

async function sendConfirmationEmails(data: {
  id: string; name: string; email: string; phone: string;
  date: string; time: string; timezone: string; meetLink: string | null; duration: number;
}) {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) return;

  const BASE = "https://api.brevo.com/v3";
  const dateLabel = new Date(data.date + "T00:00:00Z").toLocaleDateString("en-GB", {
    weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  });

  const visitorHtml = `
    <h2 style="color:#ed2830">Your meeting is confirmed!</h2>
    <p>Hi ${data.name},</p>
    <p>Your <strong>Free Consultation</strong> with Sarvopaya has been booked.</p>
    <table style="border-collapse:collapse;margin:16px 0">
      <tr><td style="padding:4px 12px 4px 0;color:#666">Date</td><td><strong>${dateLabel}</strong></td></tr>
      <tr><td style="padding:4px 12px 4px 0;color:#666">Time</td><td><strong>${data.time} (${data.timezone})</strong></td></tr>
      <tr><td style="padding:4px 12px 4px 0;color:#666">Duration</td><td><strong>${data.duration} minutes</strong></td></tr>
      ${data.meetLink ? `<tr><td style="padding:4px 12px 4px 0;color:#666">Meeting Link</td><td><a href="${data.meetLink}">${data.meetLink}</a></td></tr>` : ""}
    </table>
    <p>Need to reschedule or cancel? Reply to this email and we'll help.</p>
    <p>Looking forward to speaking with you.<br/><strong>The Sarvopaya Team</strong></p>
  `;

  const adminEmail = getSetting("email_notify_admin");

  const requests = [
    fetch(`${BASE}/smtp/email`, {
      method: "POST",
      headers: { "api-key": apiKey, "content-type": "application/json" },
      body: JSON.stringify({
        to: [{ email: data.email, name: data.name }],
        sender: { name: "Sarvopaya", email: "hello@sarvopaya.com" },
        subject: `Meeting Confirmed: ${dateLabel} at ${data.time}`,
        htmlContent: visitorHtml,
      }),
    }),
  ];

  if (adminEmail) {
    requests.push(
      fetch(`${BASE}/smtp/email`, {
        method: "POST",
        headers: { "api-key": apiKey, "content-type": "application/json" },
        body: JSON.stringify({
          to: [{ email: adminEmail, name: "Sarvopaya Admin" }],
          sender: { name: "Sarvopaya Bookings", email: "hello@sarvopaya.com" },
          subject: `New Booking: ${data.name} — ${dateLabel} at ${data.time}`,
          htmlContent: `
            <h3>New booking received</h3>
            <p><strong>Name:</strong> ${data.name}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Phone:</strong> ${data.phone}</p>
            <p><strong>Date:</strong> ${dateLabel} at ${data.time} (${data.timezone})</p>
            ${data.meetLink ? `<p><strong>Meet Link:</strong> <a href="${data.meetLink}">${data.meetLink}</a></p>` : ""}
            <p><strong>Booking ID:</strong> ${data.id}</p>
          `,
        }),
      })
    );
  }

  await Promise.allSettled(requests);
}
