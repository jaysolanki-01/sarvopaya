import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const DATA_DIR = process.env.BOOKING_DB_DIR ?? path.join(process.cwd(), "data");
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const DB_PATH = path.join(DATA_DIR, "bookings.db");

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (_db) return _db;
  _db = new Database(DB_PATH);
  _db.pragma("journal_mode = WAL");
  _db.pragma("foreign_keys = ON");
  migrate(_db);
  return _db;
}

function migrate(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS bookings (
      id          TEXT PRIMARY KEY,
      name        TEXT NOT NULL,
      email       TEXT NOT NULL,
      phone       TEXT NOT NULL,
      company     TEXT,
      website     TEXT,
      services    TEXT,
      notes       TEXT,
      date        TEXT NOT NULL,
      time        TEXT NOT NULL,
      timezone    TEXT NOT NULL,
      duration    INTEGER NOT NULL DEFAULT 30,
      status      TEXT NOT NULL DEFAULT 'confirmed',
      gcal_event_id TEXT,
      meet_link   TEXT,
      landing_url TEXT,
      utm_source  TEXT,
      utm_medium  TEXT,
      utm_campaign TEXT,
      utm_term    TEXT,
      utm_content TEXT,
      gclid       TEXT,
      fbclid      TEXT,
      referrer    TEXT,
      created_at  TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS blocked_dates (
      date TEXT PRIMARY KEY,
      reason TEXT
    );

    CREATE TABLE IF NOT EXISTS settings (
      key   TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS gcal_tokens (
      id           INTEGER PRIMARY KEY CHECK (id = 1),
      access_token  TEXT,
      refresh_token TEXT NOT NULL,
      expiry_date   INTEGER,
      calendar_id   TEXT NOT NULL DEFAULT 'primary'
    );
  `);

  // Default settings
  const defaults: Record<string, string> = {
    meeting_title: "Book a Free Consultation",
    meeting_description: "30-minute strategy call with the Sarvopaya team.",
    meeting_duration: "30",
    working_days: "1,2,3,4,5",
    working_hours_start: "09:00",
    working_hours_end: "18:00",
    buffer_minutes: "15",
    min_advance_hours: "2",
    max_advance_days: "30",
    break_start: "",
    break_end: "",
    timezone: "Asia/Kolkata",
    redirect_url: "/thank-you/meeting-booked",
    admin_password_hash: "",
    tracking_enabled: "true",
    email_notify_admin: "",
  };

  const insert = db.prepare(
    "INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)"
  );
  for (const [k, v] of Object.entries(defaults)) {
    insert.run(k, v);
  }
}

export function getSetting(key: string): string {
  const db = getDb();
  const row = db.prepare("SELECT value FROM settings WHERE key = ?").get(key) as
    | { value: string }
    | undefined;
  return row?.value ?? "";
}

export function setSetting(key: string, value: string) {
  getDb()
    .prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)")
    .run(key, value);
}
