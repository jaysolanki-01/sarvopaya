import { NextRequest, NextResponse } from "next/server";
import { createOAuthClient, saveTokens } from "@/lib/gcal";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  if (!code) {
    return NextResponse.redirect(new URL("/admin/booking?error=no_code", req.url));
  }

  try {
    const client = createOAuthClient();
    const { tokens } = await client.getToken(code);
    if (!tokens.refresh_token) {
      return NextResponse.redirect(new URL("/admin/booking?error=no_refresh_token", req.url));
    }
    await saveTokens(tokens);
    return NextResponse.redirect(new URL("/admin/booking?connected=1", req.url));
  } catch (err) {
    console.error("[GCal OAuth] callback error:", err);
    return NextResponse.redirect(new URL("/admin/booking?error=oauth_failed", req.url));
  }
}
