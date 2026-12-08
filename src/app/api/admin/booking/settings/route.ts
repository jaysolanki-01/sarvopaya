import { NextRequest, NextResponse } from "next/server";
import { getDb, getSetting, setSetting } from "@/lib/booking-db";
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

  const db = getDb();
  const rows = db.prepare("SELECT key, value FROM settings").all() as { key: string; value: string }[];
  const settings: Record<string, string> = {};
  for (const r of rows) settings[r.key] = r.value;

  const blockedDates = db.prepare("SELECT date, reason FROM blocked_dates ORDER BY date").all();

  return NextResponse.json({
    settings,
    blockedDates,
    gcalConnected: isConnected(),
  });
}

export async function POST(req: NextRequest) {
  if (!verifyAdminSession(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));

  // Update settings
  if (body.settings && typeof body.settings === "object") {
    for (const [k, v] of Object.entries(body.settings)) {
      if (ALLOWED_KEYS.has(k) && typeof v === "string") {
        setSetting(k, v);
      }
    }
  }

  // Block / unblock dates
  const db = getDb();
  if (body.blockDate && typeof body.blockDate === "string") {
    db.prepare("INSERT OR REPLACE INTO blocked_dates (date, reason) VALUES (?, ?)")
      .run(body.blockDate, body.blockReason ?? "");
  }
  if (body.unblockDate && typeof body.unblockDate === "string") {
    db.prepare("DELETE FROM blocked_dates WHERE date = ?").run(body.unblockDate);
  }

  return NextResponse.json({ success: true });
}
