import { NextRequest, NextResponse } from "next/server";
import { getSlotsForDate, isBlockedDate } from "@/lib/booking-availability";
import { getSetting } from "@/lib/booking-db";

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date");
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: "Invalid date" }, { status: 400 });
  }

  if (isBlockedDate(date)) {
    return NextResponse.json({ slots: [], blocked: true });
  }

  const slots = await getSlotsForDate(date);
  return NextResponse.json({
    slots,
    timezone: getSetting("timezone"),
    duration: Number(getSetting("meeting_duration") || "30"),
  });
}
