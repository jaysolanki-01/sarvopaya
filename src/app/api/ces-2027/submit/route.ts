import { NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const body = await req.json() as {
      name?: string;
      company?: string;
      email?: string;
      phone?: string;
      goals?: string;
      budget?: string;
    };

    if (!body.name || !body.email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }

    const supabase = getServiceClient();
    if (supabase) {
      const { error } = await supabase.from("ces2027_enquiries").insert({
        name: body.name,
        company: body.company ?? null,
        email: body.email,
        phone: body.phone ?? null,
        goals: body.goals ?? null,
        budget: body.budget ?? null,
      });
      if (error) console.error("Supabase insert error:", error.message);
    }

    // Send notification via Brevo
    const brevoKey = process.env.BREVO_API_KEY;
    if (brevoKey) {
      await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": brevoKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sender: { name: "Sarvopaya CES", email: "jay@sarvopaya.com" },
          to: [{ email: "jay@sarvopaya.com", name: "Jay" }],
          subject: `CES 2027 Enquiry — ${body.name}${body.company ? ` / ${body.company}` : ""}`,
          htmlContent: `
            <h2 style="font-family:sans-serif">New CES 2027 Enquiry</h2>
            <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
              <tr><td style="padding:6px 12px;font-weight:bold">Name</td><td style="padding:6px 12px">${body.name}</td></tr>
              <tr><td style="padding:6px 12px;font-weight:bold">Company</td><td style="padding:6px 12px">${body.company ?? "—"}</td></tr>
              <tr><td style="padding:6px 12px;font-weight:bold">Email</td><td style="padding:6px 12px"><a href="mailto:${body.email}">${body.email}</a></td></tr>
              <tr><td style="padding:6px 12px;font-weight:bold">Phone</td><td style="padding:6px 12px">${body.phone ?? "—"}</td></tr>
              <tr><td style="padding:6px 12px;font-weight:bold">Budget</td><td style="padding:6px 12px">${body.budget ?? "—"}</td></tr>
              <tr><td style="padding:6px 12px;font-weight:bold;vertical-align:top">Goals</td><td style="padding:6px 12px;white-space:pre-wrap">${body.goals ?? "—"}</td></tr>
            </table>
          `,
        }),
      }).catch(err => console.error("Brevo email error:", err));
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("CES submit error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
