import { NextRequest, NextResponse } from "next/server";
import { getSql, ensureMigrated } from "@/lib/booking-db";
import { verifyAdminSession } from "@/lib/admin-auth";
import { deleteCalendarEvent } from "@/lib/gcal";

export async function POST(req: NextRequest) {
  if (!verifyAdminSession(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await req.json().catch(() => ({}));
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await ensureMigrated();
  const sql = getSql();
  const rows = await sql`SELECT gcal_event_id FROM bookings WHERE id = ${id}` as { gcal_event_id: string | null }[];

  if (!rows.length) return NextResponse.json({ error: "Booking not found" }, { status: 404 });

  await sql`UPDATE bookings SET status = 'cancelled' WHERE id = ${id}`;
  if (rows[0].gcal_event_id) await deleteCalendarEvent(rows[0].gcal_event_id);

  return NextResponse.json({ success: true });
}
