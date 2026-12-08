import { NextRequest, NextResponse } from "next/server";
import { getSql, getSetting, setSetting, ensureMigrated } from "@/lib/booking-db";
import { verifyAdminSession } from "@/lib/admin-auth";
import { isConnected } from "@/lib/gcal";

const ALLOWED_KEYS = new Set([
  "meeting_title", "meeting_description", "meeting_duration",
  "working_days", "working_hours_start", "working_hours_end",
  "buffer_minutes", "min_advance_hours", "max_advance_days",
  "break_start", "break_end", "timezone", "redirect_url",
  "tracking_enabled", "email_notify_admin",
]);

export async function GET(req: NextRequest) {
  if (!verifyAdminSession(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureMigrated();
  const sql = getSql();
  const rows = await sql`SELECT key, value FROM settings` as { key: string; value: string }[];
  const settings: Record<string, string> = {};
  for (const r of rows) settings[r.key] = r.value;

  const blockedDates = await sql`SELECT date, reason FROM blocked_dates ORDER BY date`;

  return NextResponse.json({
    settings,
    blockedDates,
    gcalConnected: await isConnected(),
  });
}

export async function POST(req: NextRequest) {
  if (!verifyAdminSession(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));

  if (body.settings && typeof body.settings === "object") {
    await Promise.all(
      Object.entries(body.settings)
        .filter(([k, v]) => ALLOWED_KEYS.has(k) && typeof v === "string")
        .map(([k, v]) => setSetting(k, v as string))
    );
  }

  await ensureMigrated();
  const sql = getSql();

  if (body.blockDate && typeof body.blockDate === "string") {
    await sql`INSERT INTO blocked_dates (date, reason) VALUES (${body.blockDate}, ${body.blockReason ?? ""})
      ON CONFLICT (date) DO UPDATE SET reason = EXCLUDED.reason`;
  }
  if (body.unblockDate && typeof body.unblockDate === "string") {
    await sql`DELETE FROM blocked_dates WHERE date = ${body.unblockDate}`;
  }

  return NextResponse.json({ success: true });
}
