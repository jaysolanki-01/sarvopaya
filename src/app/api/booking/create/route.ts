import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getSql, getSetting, ensureMigrated } from "@/lib/booking-db";
import { getSlotsForDate, isBlockedDate } from "@/lib/booking-availability";
import { createCalendarEvent, isConnected } from "@/lib/gcal";

const PAGE_META: Record<string, { title: string; desc: string }> = {
  "aeo-agency-in-india":           { title: "AEO Strategy Call",             desc: "Answer Engine Optimisation consultation" },
  "seo":                           { title: "SEO Strategy Call",              desc: "Search Engine Optimisation consultation" },
  "d2c-marketing":                 { title: "D2C Marketing Call",             desc: "D2C growth marketing consultation" },
  "advertising":                   { title: "Advertising Strategy Call",      desc: "Paid advertising consultation" },
  "ai-automation":                 { title: "AI Automation Call",             desc: "AI & automation consultation" },
  "branding-design":               { title: "Branding & Design Call",         desc: "Brand identity & design consultation" },
  "digital-audit":                 { title: "Digital Audit Call",             desc: "Digital presence audit consultation" },
  "go-to-market-startegy-expert":  { title: "GTM Strategy Call",              desc: "Go-to-market strategy consultation" },
  "growth-consulting":             { title: "Growth Consulting Call",         desc: "Growth consulting session" },
  "growth-strategy":               { title: "Growth Strategy Call",           desc: "Growth strategy consultation" },
  "landing-pages-funnels":         { title: "Landing Pages & Funnels Call",   desc: "Landing pages & conversion funnel consultation" },
  "lead-generation-growth-marketing": { title: "Lead Generation Call",        desc: "Lead generation & growth marketing consultation" },
  "ongoing-advisory":              { title: "Advisory Call",                  desc: "Ongoing advisory session" },
  "Conversion-Rate-Optimisation":  { title: "CRO Strategy Call",              desc: "Conversion rate optimisation consultation" },
  "shopware-development":          { title: "Shopware Development Call",      desc: "Shopware development consultation" },
  "social-media-marketing":        { title: "Social Media Marketing Call",    desc: "Social media marketing consultation" },
  "website-development":           { title: "Website Development Call",       desc: "Website development consultation" },
  "website-digital-experience":    { title: "Digital Experience Call",        desc: "Website & digital experience consultation" },
};

const PAGE_BREVO_LIST: Record<string, number> = {
  "aeo-agency-in-india": 7,
};

async function syncToBrevoList(landingUrl: string | null, name: string, email: string, phone: string) {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey || !landingUrl) return;
  let slug = "";
  try {
    const path = new URL(landingUrl).pathname;
    slug = path.split("/").filter(Boolean).pop() ?? "";
  } catch { return; }
  const listId = PAGE_BREVO_LIST[slug];
  if (!listId) return;
  const [firstName, ...rest] = name.trim().split(/\s+/);
  const lastName = rest.join(" ") || undefined;
  try {
    await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: { "api-key": apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        attributes: { FIRSTNAME: firstName, ...(lastName ? { LASTNAME: lastName } : {}), SMS: phone },
        listIds: [listId],
        updateEnabled: true,
      }),
    });
  } catch (err) {
    console.error("[Brevo] list sync failed:", err);
  }
}

function calendarMeta(landingUrl: string | null, defaultTitle: string, defaultDesc: string) {
  if (!landingUrl) return { title: defaultTitle, desc: defaultDesc };
  try {
    const path = new URL(landingUrl).pathname;
    const segment = path.split("/").filter(Boolean).pop() ?? "";
    const match = PAGE_META[segment];
    if (match) return { title: match.title, desc: match.desc };
  } catch { /* ignore malformed URLs */ }
  return { title: defaultTitle, desc: defaultDesc };
}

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

  if (!name?.trim() || !email?.trim() || !phone?.trim() || !date || !time) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: "Invalid date" }, { status: 400 });
  }

  if (await isBlockedDate(date)) {
    return NextResponse.json({ error: "Selected date is unavailable" }, { status: 409 });
  }

  const slots = await getSlotsForDate(date);
  const slot = slots.find((s) => s.time === time && s.available);
  if (!slot) {
    return NextResponse.json({ error: "Selected time slot is no longer available" }, { status: 409 });
  }

  const [durationStr, defaultTimezone, meetingTitle, meetingDesc] = await Promise.all([
    getSetting("meeting_duration"),
    getSetting("timezone"),
    getSetting("meeting_title"),
    getSetting("meeting_description"),
  ]);

  const duration = Number(durationStr || "30");
  const tz = timezone || defaultTimezone;
  const id = randomUUID();

  let gcalEventId: string | null = null;
  let meetLink: string | null = null;

  if (await isConnected()) {
    try {
      const startIso = slot.iso;
      const endMs    = new Date(startIso).getTime() + duration * 60_000;
      const endIso   = new Date(endMs).toISOString();

      const { title: eventTitle, desc: eventDesc } = calendarMeta(landing_url ?? null, meetingTitle, meetingDesc);

      const result = await createCalendarEvent({
        title: `${eventTitle} — ${name}`,
        description: [
          eventDesc,
          "",
          `Visitor: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          company ? `Company: ${company}` : "",
          website ? `Website: ${website}` : "",
          services ? `Services: ${services}` : "",
          notes ? `Notes: ${notes}` : "",
          landing_url ? `Source: ${landing_url}` : "",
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
    }
  }

  await ensureMigrated();
  const sql = getSql();
  await sql`
    INSERT INTO bookings
      (id, name, email, phone, company, website, services, notes, date, time, timezone,
       duration, gcal_event_id, meet_link, landing_url, utm_source, utm_medium, utm_campaign,
       utm_term, utm_content, gclid, fbclid, referrer)
    VALUES
      (${id}, ${name.trim()}, ${email.trim()}, ${phone.trim()},
       ${company ?? null}, ${website ?? null}, ${services ?? null}, ${notes ?? null},
       ${date}, ${time}, ${tz},
       ${duration}, ${gcalEventId}, ${meetLink},
       ${landing_url ?? null}, ${utm_source ?? null}, ${utm_medium ?? null},
       ${utm_campaign ?? null}, ${utm_term ?? null}, ${utm_content ?? null},
       ${gclid ?? null}, ${fbclid ?? null}, ${referrer ?? null})
  `;

  syncToBrevoList(landing_url ?? null, name, email, phone).catch(console.error);

  await sendConfirmationEmails({ id, name, email, phone, date, time, timezone: tz, meetLink, duration });

  const redirectUrl = (await getSetting("redirect_url")) || "/thank-you/meeting-booked";

  return NextResponse.json({
    success: true,
    bookingId: id,
    redirectUrl,
    meetLink,
    date,
    time,
    timezone: tz,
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

  const adminEmail = await getSetting("email_notify_admin");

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
