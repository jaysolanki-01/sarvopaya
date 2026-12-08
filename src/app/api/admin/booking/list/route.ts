import { NextRequest, NextResponse } from "next/server";
import { getSql, ensureMigrated } from "@/lib/booking-db";
import { verifyAdminSession } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  if (!verifyAdminSession(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureMigrated();
  const sql = getSql();
  const bookings = await sql`SELECT * FROM bookings ORDER BY date DESC, time DESC LIMIT 200`;
  return NextResponse.json({ bookings });
}
