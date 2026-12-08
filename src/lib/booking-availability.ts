import { getSetting } from "./booking-db";
import { getFreeBusy } from "./gcal";
import { isConnected } from "./gcal";

export interface TimeSlot {
  time: string; // "HH:MM" in the meeting timezone
  iso: string;  // full ISO8601 for the slot start
  available: boolean;
}

function parseTime(hhmm: string): { h: number; m: number } {
  const [h, m] = hhmm.split(":").map(Number);
  return { h, m };
}

function toMinutes(hhmm: string): number {
  const { h, m } = parseTime(hhmm);
  return h * 60 + m;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function minutesToHHMM(total: number) {
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

// Returns slots for a given date string "YYYY-MM-DD" in the configured timezone.
// We approximate timezone offsets for slot generation (server always uses UTC internally).
export async function getSlotsForDate(dateStr: string): Promise<TimeSlot[]> {
  const workStart = toMinutes(getSetting("working_hours_start") || "09:00");
  const workEnd   = toMinutes(getSetting("working_hours_end")   || "18:00");
  const duration  = Number(getSetting("meeting_duration") || "30");
  const buffer    = Number(getSetting("buffer_minutes") || "15");
  const breakStart = getSetting("break_start");
  const breakEnd   = getSetting("break_end");
  const workingDays = (getSetting("working_days") || "1,2,3,4,5").split(",").map(Number);
  const minAdvanceHours = Number(getSetting("min_advance_hours") || "2");
  const maxAdvanceDays  = Number(getSetting("max_advance_days")  || "30");

  // Check if date is a working day
  const dateObj = new Date(dateStr + "T00:00:00Z");
  const dow = dateObj.getUTCDay(); // 0=Sun, 1=Mon ...
  if (!workingDays.includes(dow)) return [];

  // Check advance window
  const nowMs  = Date.now();
  const minMs  = nowMs + minAdvanceHours * 3600_000;
  const maxDate = new Date(nowMs + maxAdvanceDays * 86400_000);
  if (dateObj > maxDate) return [];

  // Generate candidate slots
  const slots: TimeSlot[] = [];
  for (let t = workStart; t + duration <= workEnd; t += duration + buffer) {
    const slotIso = `${dateStr}T${minutesToHHMM(t)}:00Z`;
    const slotMs  = new Date(slotIso).getTime();

    // skip past slots
    if (slotMs < minMs) continue;

    // skip break
    if (breakStart && breakEnd) {
      const bs = toMinutes(breakStart);
      const be = toMinutes(breakEnd);
      if (t >= bs && t < be) continue;
    }

    slots.push({ time: minutesToHHMM(t), iso: slotIso, available: true });
  }

  if (!slots.length) return slots;

  // Overlay Google Calendar busy times
  if (isConnected()) {
    const dayStart = `${dateStr}T00:00:00Z`;
    const dayEnd   = `${dateStr}T23:59:59Z`;
    const busy = await getFreeBusy(dateStr, dayStart, dayEnd);

    for (const slot of slots) {
      const slotStart = new Date(slot.iso).getTime();
      const slotEnd   = slotStart + duration * 60_000;
      for (const b of busy) {
        const busyStart = new Date(b.start).getTime();
        const busyEnd   = new Date(b.end).getTime();
        if (slotStart < busyEnd && slotEnd > busyStart) {
          slot.available = false;
          break;
        }
      }
    }
  }

  // Also block slots already booked in our DB
  const { getDb } = await import("./booking-db");
  const db = getDb();
  const existing = db
    .prepare("SELECT time FROM bookings WHERE date = ? AND status != 'cancelled'")
    .all(dateStr) as { time: string }[];
  const bookedTimes = new Set(existing.map((r) => r.time));
  for (const slot of slots) {
    if (bookedTimes.has(slot.time)) slot.available = false;
  }

  return slots;
}

export function isDateAvailable(dateStr: string): boolean {
  const workingDays = (getSetting("working_days") || "1,2,3,4,5").split(",").map(Number);
  const maxAdvanceDays = Number(getSetting("max_advance_days") || "30");
  const minAdvanceHours = Number(getSetting("min_advance_hours") || "2");

  const dateObj = new Date(dateStr + "T00:00:00Z");
  const dow = dateObj.getUTCDay();
  if (!workingDays.includes(dow)) return false;

  const nowMs = Date.now();
  const minDate = new Date(nowMs + minAdvanceHours * 3600_000);
  const maxDate = new Date(nowMs + maxAdvanceDays * 86400_000);

  // Set minDate to start of day
  const minDay = new Date(minDate);
  minDay.setUTCHours(0, 0, 0, 0);

  return dateObj >= minDay && dateObj <= maxDate;
}

// Check blocked dates
export function isBlockedDate(dateStr: string): boolean {
  const { getDb } = require("./booking-db");
  const db = getDb();
  const row = db.prepare("SELECT date FROM blocked_dates WHERE date = ?").get(dateStr);
  return !!row;
}
