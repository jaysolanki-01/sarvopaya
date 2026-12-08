import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/booking-db";
import { verifyAdminSession } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  if (!verifyAdminSession(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = getDb();
  const bookings = db
    .prepare("SELECT * FROM bookings ORDER BY date DESC, time DESC LIMIT 200")
    .all();
  return NextResponse.json({ bookings });
}
