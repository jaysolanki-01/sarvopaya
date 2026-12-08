import { getSetting, getSql, ensureMigrated } from "./booking-db";
import { getFreeBusy, isConnected } from "./gcal";

export interface TimeSlot {
  time: string; // "HH:MM" in the meeting timezone
  iso: string;  // full ISO8601 for the slot start
  available: boolean;
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function minutesToHHMM(total: number) {
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

export async function getSlotsForDate(dateStr: string): Promise<TimeSlot[]> {
  const [
    workStartStr, workEndStr, durationStr, bufferStr,
    breakStart, breakEnd, workingDaysStr, minAdvanceStr, maxAdvanceStr,
  ] = await Promise.all([
    getSetting("working_hours_start"),
    getSetting("working_hours_end"),
    getSetting("meeting_duration"),
    getSetting("buffer_minutes"),
    getSetting("break_start"),
    getSetting("break_end"),
    getSetting("working_days"),
    getSetting("min_advance_hours"),
    getSetting("max_advance_days"),
  ]);

  const workStart = toMinutes(workStartStr || "09:00");
  const workEnd   = toMinutes(workEndStr   || "18:00");
  const duration  = Number(durationStr  || "30");
  const buffer    = Number(bufferStr    || "15");
  const workingDays = (workingDaysStr || "1,2,3,4,5").split(",").map(Number);
  const minAdvanceHours = Number(minAdvanceStr || "2");
  const maxAdvanceDays  = Number(maxAdvanceStr || "30");

  const dateObj = new Date(dateStr + "T00:00:00Z");
  const dow = dateObj.getUTCDay();
  if (!workingDays.includes(dow)) return [];

  const nowMs   = Date.now();
  const minMs   = nowMs + minAdvanceHours * 3600_000;
  const maxDate = new Date(nowMs + maxAdvanceDays * 86400_000);
  if (dateObj > maxDate) return [];

  const slots: TimeSlot[] = [];
  for (let t = workStart; t + duration <= workEnd; t += duration + buffer) {
    const slotIso = `${dateStr}T${minutesToHHMM(t)}:00Z`;
    const slotMs  = new Date(slotIso).getTime();

    if (slotMs < minMs) continue;

    if (breakStart && breakEnd) {
      const bs = toMinutes(breakStart);
      const be = toMinutes(breakEnd);
      if (t >= bs && t < be) continue;
    }

    slots.push({ time: minutesToHHMM(t), iso: slotIso, available: true });
  }

  if (!slots.length) return slots;

  // Overlay Google Calendar busy times
  if (await isConnected()) {
    const busy = await getFreeBusy(dateStr, `${dateStr}T00:00:00Z`, `${dateStr}T23:59:59Z`);
    for (const slot of slots) {
      const slotStart = new Date(slot.iso).getTime();
      const slotEnd   = slotStart + duration * 60_000;
      for (const b of busy) {
        if (slotStart < new Date(b.end).getTime() && slotEnd > new Date(b.start).getTime()) {
          slot.available = false;
          break;
        }
      }
    }
  }

  // Block slots already booked in DB
  await ensureMigrated();
  const sql = getSql();
  const existing = (await sql`
    SELECT time FROM bookings WHERE date = ${dateStr} AND status != 'cancelled'
  `) as { time: string }[];
  const bookedTimes = new Set(existing.map((r) => r.time));
  for (const slot of slots) {
    if (bookedTimes.has(slot.time)) slot.available = false;
  }

  return slots;
}

export async function isDateAvailable(dateStr: string): Promise<boolean> {
  const [workingDaysStr, maxAdvanceStr, minAdvanceStr] = await Promise.all([
    getSetting("working_days"),
    getSetting("max_advance_days"),
    getSetting("min_advance_hours"),
  ]);

  const workingDays    = (workingDaysStr || "1,2,3,4,5").split(",").map(Number);
  const maxAdvanceDays = Number(maxAdvanceStr || "30");
  const minAdvanceHours = Number(minAdvanceStr || "2");

  const dateObj = new Date(dateStr + "T00:00:00Z");
  const dow = dateObj.getUTCDay();
  if (!workingDays.includes(dow)) return false;

  const nowMs   = Date.now();
  const minDate = new Date(nowMs + minAdvanceHours * 3600_000);
  const maxDate = new Date(nowMs + maxAdvanceDays * 86400_000);

  const minDay = new Date(minDate);
  minDay.setUTCHours(0, 0, 0, 0);

  return dateObj >= minDay && dateObj <= maxDate;
}

export async function isBlockedDate(dateStr: string): Promise<boolean> {
  await ensureMigrated();
  const sql = getSql();
  const rows = await sql`SELECT date FROM blocked_dates WHERE date = ${dateStr}`;
  return rows.length > 0;
}
