import { NextResponse } from "next/server";
import { getClientIp, checkRateLimit, checkBotSignals } from "@/lib/botProtection";

const BREVO_BASE = "https://api.brevo.com/v3";
const BREVO_LIST_ID = 5;
const SENDER_EMAIL = "jay@sarvopaya.com";
const SENDER_NAME = "Sarvopaya";
const NOTIFY_EMAIL = "jay@sarvopaya.com";

async function ensureAttribute(apiKey: string, name: string) {
  await fetch(`${BREVO_BASE}/contacts/attributes/normal/${name}`, {
    method: "POST",
    headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({ type: "text" }),
  });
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

function confirmationHtml(name: string) {
  return `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#101426;font-family:Inter,Arial,sans-serif">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:40px 16px">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#202020;border-radius:12px;overflow:hidden">
  <tr><td style="background:#101426;padding:28px 36px;border-bottom:2px solid #315BFF">
    <span style="color:#D5FF36;font-size:14px;font-weight:700;letter-spacing:.12em;text-transform:uppercase">SARVOPAYA × CES 2027</span>
  </td></tr>
  <tr><td style="padding:36px 36px 28px">
    <h1 style="margin:0 0 16px;font-size:22px;font-weight:700;color:#F4F1EA">Your brief is in, ${name}.</h1>
    <p style="margin:0 0 16px;font-size:15px;color:#C9CDD5;line-height:1.6">We will review your goals and get back to you within <strong style="color:#F4F1EA">24 hours</strong> with a tailored CES strategy.</p>
    <p style="margin:16px 0 0;font-size:15px;color:#C9CDD5;line-height:1.6">In the meantime, explore what we build.</p>
    <div style="margin-top:28px">
      <a href="https://www.sarvopaya.com/work" style="display:inline-block;background:#D5FF36;color:#101426;text-decoration:none;font-weight:700;font-size:14px;padding:13px 28px;border-radius:100px">See our work →</a>
    </div>
  </td></tr>
  <tr><td style="padding:20px 36px 32px;border-top:1px solid #315BFF22">
    <p style="margin:0;font-size:12px;color:#C9CDD522;line-height:1.6">Sarvopaya · CES 2027 Campaign · <a href="https://www.sarvopaya.com" style="color:#315BFF">sarvopaya.com</a></p>
  </td></tr>
</table>
</td></tr></table></body></html>`;
}

function notificationHtml(name: string, company: string, email: string, phone: string, budget: string, goals: string) {
  const row = (label: string, value: string) => value
    ? `<tr><td style="padding:8px 12px;font-size:13px;color:#52525b;white-space:nowrap;width:110px">${label}</td><td style="padding:8px 12px;font-size:13px;color:#09090b;font-weight:600">${value}</td></tr>`
    : "";
  return `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f4f4f5;font-family:Inter,Arial,sans-serif">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:40px 16px">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden">
  <tr><td style="background:#101426;padding:20px 28px">
    <span style="background:#D5FF36;color:#101426;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:3px 10px;border-radius:20px;margin-right:10px">CES 2027 Lead</span>
    <span style="color:#ffffff;font-size:16px;font-weight:700">Sarvopaya</span>
  </td></tr>
  <tr><td style="padding:28px 28px 8px">
    <h2 style="margin:0 0 4px;font-size:20px;font-weight:700;color:#09090b">${name}${company ? ` — ${company}` : ""}</h2>
    <p style="margin:0;font-size:13px;color:#71717a">New CES 2027 campaign enquiry</p>
  </td></tr>
  <tr><td style="padding:16px 28px 28px">
    <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e4e4e7;border-radius:8px;overflow:hidden">
      ${row("Name", name)}
      ${row("Company", company)}
      ${row("Email", email)}
      ${row("Phone", phone)}
      ${row("Budget", budget)}
      ${row("Goals", goals)}
    </table>
  </td></tr>
</table>
</td></tr></table></body></html>`;
}

export async function POST(req: Request) {
  try {
    // Rate limit check
    const ip = getClientIp(req);
    if (!checkRateLimit(ip)) {
      return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }

    const body = await req.json() as {
      name?: string;
      company?: string;
      email?: string;
      phone?: string;
      goals?: string;
      budget?: string;
      _hp?: string;
      _t?: string;
    };

    // Bot signal checks — silent 200 so bots think they succeeded
    if (checkBotSignals(body)) {
      return NextResponse.json({ success: true });
    }

    if (!body.name || !body.email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }

    const apiKey = process.env.BREVO_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Server misconfiguration." }, { status: 500 });
    }

    await Promise.all([
      ensureAttribute(apiKey, "COMPANY"),
      ensureAttribute(apiKey, "PHONE"),
      ensureAttribute(apiKey, "BUDGET"),
      ensureAttribute(apiKey, "GOALS"),
    ]);

    const brevoRes = await fetch(`${BREVO_BASE}/contacts`, {
      method: "POST",
      headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        email: body.email,
        attributes: {
          FIRSTNAME: body.name,
          COMPANY:   body.company ?? "",
          PHONE:     body.phone ?? "",
          BUDGET:    body.budget ?? "",
          GOALS:     body.goals ?? "",
        },
        listIds: [BREVO_LIST_ID],
        updateEnabled: true,
      }),
    });

    if (!brevoRes.ok) {
      const err = await brevoRes.json().catch(() => ({}));
      console.error("[Brevo] CES contact creation failed:", JSON.stringify(err));
      return NextResponse.json({ error: "Could not save contact. Please try again." }, { status: 502 });
    }

    Promise.allSettled([
      sendEmail(apiKey, { email: body.email, name: body.name }, `Your CES 2027 brief is in, ${body.name}!`, confirmationHtml(body.name)),
      sendEmail(apiKey, { email: NOTIFY_EMAIL }, `CES 2027 Enquiry — ${body.name}${body.company ? ` / ${body.company}` : ""}`, notificationHtml(body.name, body.company ?? "", body.email, body.phone ?? "", body.budget ?? "", body.goals ?? "")),
    ]).catch(() => {});

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("CES submit error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
