import { NextRequest, NextResponse } from "next/server";

const BREVO_LIST_ID = 5;
const BREVO_BASE = "https://api.brevo.com/v3";
const SENDER_EMAIL = "jay@sarvopaya.com";
const SENDER_NAME  = "Sarvopaya";
const NOTIFY_EMAIL = "jay@sarvopaya.com";

// Ensures a custom text attribute exists in Brevo (safe to call on every request —
// Brevo returns 400 if it already exists, which we simply ignore).
async function ensureAttribute(apiKey: string, name: string) {
  await fetch(`${BREVO_BASE}/contacts/attributes/normal/${name}`, {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({ type: "text" }),
  });
  // Intentionally ignore the response, 400 = already exists, which is fine.
}

async function sendEmail(apiKey: string, to: { email: string; name?: string }, subject: string, html: string) {
  await fetch(`${BREVO_BASE}/smtp/email`, {
    method: "POST",
    headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: { name: SENDER_NAME, email: SENDER_EMAIL },
      to: [{ email: to.email, name: to.name ?? to.email }],
      subject,
      htmlContent: html,
    }),
  });
}

function confirmationEmail(name: string, service: string) {
  const svc = service && !service.startsWith("Whitepaper") ? `<p style="margin:0 0 8px">Service of interest: <strong>${service}</strong></p>` : "";
  return `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f4f4f5;font-family:Inter,Arial,sans-serif">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:40px 16px">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden">
  <tr><td style="background:#000000;padding:28px 36px">
    <span style="color:#ffffff;font-size:22px;font-weight:700;letter-spacing:-0.5px">Sarvopaya</span>
  </td></tr>
  <tr><td style="padding:36px 36px 28px">
    <h1 style="margin:0 0 16px;font-size:22px;font-weight:700;color:#09090b">Hi ${name}, we got your message!</h1>
    <p style="margin:0 0 16px;font-size:15px;color:#52525b;line-height:1.6">Thank you for reaching out. Our team will review your request and get back to you within <strong>24 hours</strong>.</p>
    ${svc}
    <p style="margin:16px 0 0;font-size:15px;color:#52525b;line-height:1.6">In the meantime, feel free to explore our work or book a strategy call directly.</p>
    <div style="margin-top:28px">
      <a href="https://www.sarvopaya.com/work" style="display:inline-block;background:#ed2830;color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;padding:13px 28px;border-radius:100px">See our work →</a>
    </div>
  </td></tr>
  <tr><td style="padding:20px 36px 32px;border-top:1px solid #f4f4f5">
    <p style="margin:0;font-size:12px;color:#a1a1aa;line-height:1.6">Sarvopaya · C-1102, PNTC, Ahmedabad 380015 · <a href="https://www.sarvopaya.com" style="color:#a1a1aa">sarvopaya.com</a></p>
  </td></tr>
</table>
</td></tr></table></body></html>`;
}

function notificationEmail(name: string, email: string, phone: string, service: string, note: string) {
  const row = (label: string, value: string) => value
    ? `<tr><td style="padding:8px 12px;font-size:13px;color:#52525b;white-space:nowrap;width:110px">${label}</td><td style="padding:8px 12px;font-size:13px;color:#09090b;font-weight:600">${value}</td></tr>`
    : "";
  return `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f4f4f5;font-family:Inter,Arial,sans-serif">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:40px 16px">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden">
  <tr><td style="background:#000000;padding:20px 28px;display:flex;align-items:center;gap:10px">
    <span style="background:#ed2830;color:#fff;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:3px 10px;border-radius:20px;margin-right:10px">New Lead</span>
    <span style="color:#ffffff;font-size:16px;font-weight:700">Sarvopaya</span>
  </td></tr>
  <tr><td style="padding:28px 28px 8px">
    <h2 style="margin:0 0 4px;font-size:20px;font-weight:700;color:#09090b">${name}</h2>
    <p style="margin:0;font-size:13px;color:#71717a">New enquiry submitted on sarvopaya.com</p>
  </td></tr>
  <tr><td style="padding:16px 28px 28px">
    <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e4e4e7;border-radius:8px;overflow:hidden">
      ${row("Name", name)}
      ${row("Email", email)}
      ${row("Phone", phone)}
      ${row("Service", service)}
      ${row("Note", note)}
    </table>
  </td></tr>
</table>
</td></tr></table></body></html>`;
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Server misconfiguration." }, { status: 500 });
  }

  let body: { name?: string; email?: string; phone?: string; service?: string; note?: string; recaptchaToken?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Verify reCAPTCHA token only when both keys are configured (site key = client loads script, secret key = server verifies)
  const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
  const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  if (recaptchaSecret && recaptchaSiteKey) {
    if (!body.recaptchaToken) {
      return NextResponse.json({ error: "reCAPTCHA token missing." }, { status: 400 });
    }
    try {
      const verifyRes = await fetch("https://www.google.com/recaptcha/api/siteverify", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret: recaptchaSecret, response: body.recaptchaToken }).toString(),
      });
      const verifyData = await verifyRes.json() as { success: boolean; score: number };
      if (!verifyData.success || verifyData.score < 0.5) {
        return NextResponse.json({ error: "Spam check failed. Please try again." }, { status: 400 });
      }
    } catch {
      // If verification call fails, let the submission through rather than blocking real users
    }
  }

  const { name, email, phone, service, note } = body;

  if (!name || !email) {
    return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
  }

  // Create custom attributes if they don't already exist (idempotent).
  await Promise.all([
    ensureAttribute(apiKey, "PHONE"),
    ensureAttribute(apiKey, "SERVICE"),
    ensureAttribute(apiKey, "NOTE"),
  ]);

  const payload = {
    email,
    attributes: {
      FIRSTNAME: name,
      PHONE:   phone ?? "",
      SERVICE: service ?? "",
      NOTE:    note ?? "",
    },
    listIds: [BREVO_LIST_ID],
    updateEnabled: true,
  };

  try {
    const res = await fetch(`${BREVO_BASE}/contacts`, {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      console.error("[Brevo] contact creation failed — HTTP", res.status, JSON.stringify(err));
      return NextResponse.json(
        { error: "Could not save contact. Please try again.", _brevo: err },
        { status: 502 }
      );
    }

    // Send confirmation to lead + notification to team (fire-and-forget — don't block the response)
    Promise.allSettled([
      sendEmail(apiKey, { email, name }, `We got your message, ${name}!`, confirmationEmail(name, service ?? "")),
      sendEmail(apiKey, { email: NOTIFY_EMAIL }, `New lead: ${name} (${service || "General enquiry"})`, notificationEmail(name, email, phone ?? "", service ?? "", note ?? "")),
    ]).catch(() => {});

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[Brevo] network error:", err);
    return NextResponse.json(
      { error: "Network error. Please try again." },
      { status: 502 }
    );
  }
}
