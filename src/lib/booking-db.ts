import { neon } from "@neondatabase/serverless";

export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL env var is not set");
  return neon(url);
}

let _migrated = false;

const DEFAULTS: [string, string][] = [
  ["meeting_title", "Book a Free Consultation"],
  ["meeting_description", "30-minute strategy call with the Sarvopaya team."],
  ["meeting_duration", "30"],
  ["working_days", "1,2,3,4,5"],
  ["working_hours_start", "09:00"],
  ["working_hours_end", "18:00"],
  ["buffer_minutes", "15"],
  ["min_advance_hours", "2"],
  ["max_advance_days", "30"],
  ["break_start", ""],
  ["break_end", ""],
  ["timezone", "Asia/Kolkata"],
  ["redirect_url", "/thank-you/meeting-booked"],
  ["admin_password_hash", ""],
  ["tracking_enabled", "true"],
  ["email_notify_admin", ""],
];

export async function ensureMigrated(): Promise<void> {
  if (_migrated) return;
  const sql = getSql();

  await sql`
    CREATE TABLE IF NOT EXISTS bookings (
      id            TEXT PRIMARY KEY,
      name          TEXT NOT NULL,
      email         TEXT NOT NULL,
      phone         TEXT NOT NULL,
      company       TEXT,
      website       TEXT,
      services      TEXT,
      notes         TEXT,
      date          TEXT NOT NULL,
      time          TEXT NOT NULL,
      timezone      TEXT NOT NULL,
      duration      INTEGER NOT NULL DEFAULT 30,
      status        TEXT NOT NULL DEFAULT 'confirmed',
      gcal_event_id TEXT,
      meet_link     TEXT,
      landing_url   TEXT,
      utm_source    TEXT,
      utm_medium    TEXT,
      utm_campaign  TEXT,
      utm_term      TEXT,
      utm_content   TEXT,
      gclid         TEXT,
      fbclid        TEXT,
      referrer      TEXT,
      created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS blocked_dates (
      date   TEXT PRIMARY KEY,
      reason TEXT
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS settings (
      key   TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS gcal_tokens (
      id            INTEGER PRIMARY KEY CHECK (id = 1),
      access_token  TEXT,
      refresh_token TEXT NOT NULL,
      expiry_date   BIGINT,
      calendar_id   TEXT NOT NULL DEFAULT 'primary'
    )
  `;

  for (const [k, v] of DEFAULTS) {
    await sql`
      INSERT INTO settings (key, value) VALUES (${k}, ${v})
      ON CONFLICT (key) DO NOTHING
    `;
  }

  _migrated = true;
}

export async function getSetting(key: string): Promise<string> {
  await ensureMigrated();
  const sql = getSql();
  const rows = (await sql`SELECT value FROM settings WHERE key = ${key}`) as { value: string }[];
  return rows[0]?.value ?? "";
}

export async function setSetting(key: string, value: string): Promise<void> {
  await ensureMigrated();
  const sql = getSql();
  await sql`
    INSERT INTO settings (key, value) VALUES (${key}, ${value})
    ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value
  `;
}
