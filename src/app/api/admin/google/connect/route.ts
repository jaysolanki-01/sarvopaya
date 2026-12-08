import { NextResponse } from "next/server";
import { getAuthUrl } from "@/lib/gcal";
import { verifyAdminSession } from "@/lib/admin-auth";

export async function GET(req: import("next/server").NextRequest) {
  if (!verifyAdminSession(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const url = getAuthUrl();
  return NextResponse.redirect(url);
}
