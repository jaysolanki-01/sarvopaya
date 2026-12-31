// Bot protection: honeypot, timing, and in-memory rate limiting.
// Rate limiting is best-effort on serverless — resets on cold start,
// but effective against rapid repeated submissions hitting the same instance.

const ipMap = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 3;

export function getClientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

export function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const recent = (ipMap.get(ip) ?? []).filter(t => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) return false;
  ipMap.set(ip, [...recent, now]);
  return true;
}

export function checkBotSignals(body: { _hp?: string; _t?: string }): boolean {
  // Honeypot: bots fill it, real users never see it
  if (body._hp) return true;
  // Timing: real users take at least 2 s to fill a form
  if (body._t) {
    const elapsed = Date.now() - parseInt(body._t, 10);
    if (!isNaN(elapsed) && elapsed < 2000) return true;
  }
  return false;
}
