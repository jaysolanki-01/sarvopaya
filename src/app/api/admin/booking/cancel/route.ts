import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/booking-db";
import { verifyAdminSession } from "@/lib/admin-auth";
import { deleteCalendarEvent } from "@/lib/gcal";

export async function POST(req: NextRequest) {
  if (!verifyAdminSession(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await req.json().catch(() => ({}));
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const db = getDb();
  const booking = db.prepare("SELECT * FROM bookings WHERE id = ?").get(id) as
    | { gcal_event_id: string | null } | undefined;

  if (!booking) return NextResponse.json({ error: "Booking not found" }, { status: 404 });

  db.prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ?").run(id);
  if (booking.gcal_event_id) await deleteCalendarEvent(booking.gcal_event_id);

  return NextResponse.json({ success: true });
}
