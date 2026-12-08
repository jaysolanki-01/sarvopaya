import { NextRequest } from "next/server";
import { createHash } from "crypto";

const ADMIN_PASSWORD = process.env.BOOKING_ADMIN_PASSWORD ?? "";

export function hashPassword(pw: string): string {
  return createHash("sha256").update(pw + "sarvopaya-salt").digest("hex");
}

export function verifyPassword(pw: string): boolean {
  if (!ADMIN_PASSWORD) return false;
  return hashPassword(pw) === hashPassword(ADMIN_PASSWORD);
}

export function verifyAdminSession(req: NextRequest): boolean {
  const token = req.cookies.get("admin_token")?.value;
  if (!ADMIN_PASSWORD || !token) return false;
  return token === hashPassword(ADMIN_PASSWORD);
}

export function getAdminToken(): string {
  return hashPassword(ADMIN_PASSWORD);
}
