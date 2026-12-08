"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";

interface Slot { time: string; iso: string; available: boolean; }

type Step = "calendar" | "slots" | "form" | "confirm";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const TIMEZONES = [
  { label: "India (IST, UTC+5:30)",          value: "Asia/Kolkata" },
  { label: "Pakistan (PKT, UTC+5)",           value: "Asia/Karachi" },
  { label: "Bangladesh (BST, UTC+6)",         value: "Asia/Dhaka" },
  { label: "Sri Lanka (SLST, UTC+5:30)",      value: "Asia/Colombo" },
  { label: "Nepal (NPT, UTC+5:45)",           value: "Asia/Kathmandu" },
  { label: "UAE / Dubai (GST, UTC+4)",        value: "Asia/Dubai" },
  { label: "Saudi Arabia (AST, UTC+3)",       value: "Asia/Riyadh" },
  { label: "Singapore (SGT, UTC+8)",          value: "Asia/Singapore" },
  { label: "Bangkok (ICT, UTC+7)",            value: "Asia/Bangkok" },
  { label: "Jakarta (WIB, UTC+7)",            value: "Asia/Jakarta" },
  { label: "Hong Kong (HKT, UTC+8)",          value: "Asia/Hong_Kong" },
  { label: "Shanghai / Beijing (CST, UTC+8)", value: "Asia/Shanghai" },
  { label: "Tokyo (JST, UTC+9)",              value: "Asia/Tokyo" },
  { label: "Seoul (KST, UTC+9)",              value: "Asia/Seoul" },
  { label: "Sydney (AEDT/AEST)",              value: "Australia/Sydney" },
  { label: "Auckland (NZDT/NZST)",            value: "Pacific/Auckland" },
  { label: "London (GMT/BST)",                value: "Europe/London" },
  { label: "Paris / Berlin (CET/CEST)",       value: "Europe/Paris" },
  { label: "Moscow (MSK, UTC+3)",             value: "Europe/Moscow" },
  { label: "New York (EST/EDT)",              value: "America/New_York" },
  { label: "Chicago (CST/CDT)",              value: "America/Chicago" },
  { label: "Denver (MST/MDT)",               value: "America/Denver" },
  { label: "Los Angeles (PST/PDT)",           value: "America/Los_Angeles" },
  { label: "São Paulo (BRT, UTC-3)",          value: "America/Sao_Paulo" },
  { label: "UTC",                             value: "UTC" },
];

function slotInTz(iso: string, tz: string) {
  try {
    return new Date(iso).toLocaleTimeString("en-GB", {
      hour: "2-digit", minute: "2-digit", timeZone: tz,
    });
  } catch {
    return iso.slice(11, 16);
  }
}

function displayDateTime(dateStr: string, iso: string, tz: string) {
  try {
    return new Date(iso).toLocaleString("en-GB", {
      weekday: "long", day: "numeric", month: "long", year: "numeric",
      hour: "2-digit", minute: "2-digit", timeZone: tz,
    });
  } catch {
    return `${dateStr}`;
  }
}

function dateLabel(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00Z");
  return d.toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}

function tzLabel(tz: string) {
  const found = TIMEZONES.find((t) => t.value === tz);
  if (found) return found.label;
  return tz;
}

export default function BookingCalendar() {
  const searchParams = useSearchParams();

  const [step, setStep] = useState<Step>("calendar");
  const [year, setYear]   = useState(() => new Date().getUTCFullYear());
  const [month, setMonth] = useState(() => new Date().getUTCMonth());

  const [selectedDate, setSelectedDate] = useState<string>("");
  const [slots, setSlots]   = useState<Slot[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [serverTimezone, setServerTimezone] = useState("Asia/Kolkata");
  const [duration, setDuration] = useState(30);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);

  // User's chosen display timezone — auto-detected from browser
  const [userTz, setUserTz] = useState("Asia/Kolkata");
  const [tzPickerOpen, setTzPickerOpen] = useState(false);

  useEffect(() => {
    try {
      const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (detected) setUserTz(detected);
    } catch {}
  }, []);

  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "", website: "", services: "", notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [booking, setBooking] = useState<{
    bookingId: string; meetLink: string | null; date: string;
    iso: string; timezone: string;
  } | null>(null);

  const [attribution] = useState(() => ({
    landing_url: typeof window !== "undefined" ? window.location.href : "",
    utm_source:  searchParams.get("utm_source") ?? "",
    utm_medium:  searchParams.get("utm_medium") ?? "",
    utm_campaign: searchParams.get("utm_campaign") ?? "",
    utm_term:    searchParams.get("utm_term") ?? "",
    utm_content: searchParams.get("utm_content") ?? "",
    gclid:       searchParams.get("gclid") ?? "",
    fbclid:      searchParams.get("fbclid") ?? "",
    referrer:    typeof document !== "undefined" ? document.referrer : "",
  }));

  const gtm = useCallback((event: string, data?: Record<string, string | number>) => {
    try {
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event, ...data });
    } catch {}
  }, []);

  useEffect(() => { gtm("booking_calendar_viewed"); }, [gtm]);

  const firstDay = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const today = new Date().toISOString().slice(0, 10);

  function isSelectable(day: number) {
    const d = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return d >= today;
  }

  function formatDay(day: number) {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  async function pickDate(day: number) {
    const d = formatDay(day);
    setSelectedDate(d);
    setSlotsLoading(true);
    setStep("slots");
    gtm("booking_date_selected", { date: d });
    try {
      const res = await fetch(`/api/booking/availability?date=${d}`);
      const data = await res.json();
      setSlots(data.slots ?? []);
      setServerTimezone(data.timezone ?? "Asia/Kolkata");
      setDuration(data.duration ?? 30);
    } catch {
      setSlots([]);
    } finally {
      setSlotsLoading(false);
    }
  }

  function pickSlot(slot: Slot) {
    setSelectedSlot(slot);
    setStep("form");
    gtm("booking_time_selected", { time: slot.time });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    gtm("booking_form_submitted");

    try {
      const res = await fetch("/api/booking/create", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...form,
          date: selectedDate,
          time: selectedSlot!.time,
          timezone: userTz,
          ...attribution,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Booking failed. Please try again.");
        return;
      }

      setBooking({
        bookingId: data.bookingId,
        meetLink: data.meetLink,
        date: data.date,
        iso: selectedSlot!.iso,
        timezone: userTz,
      });
      setStep("confirm");

      gtm("booking_success", {
        booking_id: data.bookingId,
        ...(attribution.utm_source ? { utm_source: attribution.utm_source } : {}),
        ...(attribution.utm_campaign ? { utm_campaign: attribution.utm_campaign } : {}),
      });

      setTimeout(() => {
        const url = new URL(data.redirectUrl, window.location.origin);
        url.searchParams.set("booking_id", data.bookingId);
        url.searchParams.set("name", form.name);
        url.searchParams.set("date", data.date);
        url.searchParams.set("time", data.time);
        url.searchParams.set("tz", userTz);
        if (attribution.utm_source)   url.searchParams.set("utm_source",   attribution.utm_source);
        if (attribution.utm_medium)   url.searchParams.set("utm_medium",   attribution.utm_medium);
        if (attribution.utm_campaign) url.searchParams.set("utm_campaign", attribution.utm_campaign);
        if (attribution.utm_term)     url.searchParams.set("utm_term",     attribution.utm_term);
        if (attribution.utm_content)  url.searchParams.set("utm_content",  attribution.utm_content);
        if (attribution.gclid)        url.searchParams.set("gclid",        attribution.gclid);
        window.location.href = url.toString();
      }, 2500);

    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  // ── Shared styles ────────────────────────────────────────────────────────────

  const cls = {
    card: "rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm",
    input: "w-full rounded-xl border border-white/10 bg-white/8 px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-accent/50",
    label: "mb-1.5 block text-xs font-semibold text-white/50",
    btn: "w-full rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50",
    ghost: "rounded-full border border-white/20 px-4 py-2 text-xs text-white/60 hover:border-white/40 transition-colors",
  };

  // ── Timezone picker (shared across steps) ───────────────────────────────────

  const TzPicker = (
    <div className="relative">
      <button
        type="button"
        onClick={() => setTzPickerOpen((o) => !o)}
        className="flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-[11px] text-white/60 hover:border-white/40 hover:text-white/80 transition-colors"
      >
        <svg className="h-3 w-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
        </svg>
        <span className="max-w-[140px] truncate">{tzLabel(userTz)}</span>
        <svg className="h-2.5 w-2.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {tzPickerOpen && (
        <div className="absolute bottom-full left-0 z-50 mb-2 w-72 rounded-xl border border-white/15 bg-[#111] shadow-2xl">
          <p className="border-b border-white/10 px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-white/30">
            Your Timezone
          </p>
          <div className="max-h-56 overflow-y-auto py-1">
            {TIMEZONES.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => { setUserTz(t.value); setTzPickerOpen(false); }}
                className={`flex w-full items-center gap-2 px-3 py-2 text-left text-xs transition-colors hover:bg-white/5 ${
                  userTz === t.value ? "text-accent" : "text-white/70"
                }`}
              >
                {userTz === t.value && (
                  <svg className="h-3 w-3 shrink-0 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
                {userTz !== t.value && <span className="w-3 shrink-0" />}
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // ── Confirm step ─────────────────────────────────────────────────────────────

  if (step === "confirm" && booking) {
    return (
      <div className={`${cls.card} text-center`}>
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 ring-2 ring-accent/30">
          <svg className="h-7 w-7 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-white">Booking Confirmed!</h3>
        <p className="mt-2 text-sm text-white/50">Check your inbox for the confirmation email.</p>
        <div className="mt-5 rounded-xl bg-white/5 border border-white/10 p-4 text-left space-y-2">
          <p className="text-xs text-white/40">Meeting details</p>
          <p className="text-sm text-white font-semibold">
            {displayDateTime(booking.date, booking.iso, booking.timezone)}
          </p>
          <p className="text-xs text-white/40">{tzLabel(booking.timezone)}</p>
          {booking.meetLink && (
            <a href={booking.meetLink} target="_blank" rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-xs text-accent hover:underline">
              Join Google Meet →
            </a>
          )}
        </div>
        <p className="mt-4 text-xs text-white/30">Redirecting you now…</p>
      </div>
    );
  }

  // ── Form step ────────────────────────────────────────────────────────────────

  if (step === "form") {
    return (
      <div className={cls.card}>
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/40">Your Details</p>
            <p className="mt-1 text-sm text-white/70">
              {selectedSlot && displayDateTime(selectedDate, selectedSlot.iso, userTz)}
            </p>
            <div className="mt-1.5">{TzPicker}</div>
          </div>
          <button onClick={() => setStep("slots")} className={cls.ghost}>← Back</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={cls.label}>Full Name *</label>
              <input required placeholder="Your full name" className={cls.input}
                value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
            </div>
            <div>
              <label className={cls.label}>Business Email *</label>
              <input required type="email" placeholder="you@company.com" className={cls.input}
                value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={cls.label}>Phone Number *</label>
              <input required type="tel" placeholder="+91 98765 43210" className={cls.input}
                value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
            </div>
            <div>
              <label className={cls.label}>Company Name</label>
              <input placeholder="Your company" className={cls.input}
                value={form.company} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} />
            </div>
          </div>
          <div>
            <label className={cls.label}>Website URL</label>
            <input type="url" placeholder="https://yourwebsite.com" className={cls.input}
              value={form.website} onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))} />
          </div>
          <div>
            <label className={cls.label}>Services you&apos;re interested in</label>
            <input placeholder="e.g. AEO, SEO, Content Strategy" className={cls.input}
              value={form.services} onChange={(e) => setForm((f) => ({ ...f, services: e.target.value }))} />
          </div>
          <div>
            <label className={cls.label}>Additional Information</label>
            <textarea rows={3} placeholder="Anything you'd like us to know beforehand…" className={`${cls.input} resize-none`}
              value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} />
          </div>
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button type="submit" disabled={submitting} className={cls.btn}>
            {submitting ? "Booking…" : "Confirm Booking →"}
          </button>
          <p className="text-center text-[10px] text-white/25">
            A confirmation email will be sent to your inbox.
          </p>
        </form>
      </div>
    );
  }

  // ── Slots step ───────────────────────────────────────────────────────────────

  if (step === "slots") {
    const available = slots.filter((s) => s.available);
    return (
      <div className={cls.card}>
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/40">Available Times</p>
            <p className="mt-1 text-sm text-white">{dateLabel(selectedDate)}</p>
            <p className="text-xs text-white/40 mt-0.5">{duration}-minute session</p>
            <div className="mt-2">{TzPicker}</div>
          </div>
          <button onClick={() => setStep("calendar")} className={cls.ghost}>← Back</button>
        </div>
        {slotsLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="h-6 w-6 rounded-full border-2 border-accent/40 border-t-accent animate-spin" />
          </div>
        ) : available.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm text-white/40">No slots available for this date.</p>
            <button onClick={() => setStep("calendar")} className="mt-4 text-xs text-accent hover:underline">
              Pick another date
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {slots.map((s) => (
              <button
                key={s.time}
                disabled={!s.available}
                onClick={() => s.available && pickSlot(s)}
                className={`rounded-xl border px-3 py-3 text-sm font-medium transition-all ${
                  s.available
                    ? "border-white/20 bg-white/5 text-white hover:border-accent hover:bg-accent/10 hover:text-accent"
                    : "cursor-not-allowed border-white/5 bg-white/3 text-white/20"
                }`}
              >
                {slotInTz(s.iso, userTz)}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ── Calendar step ─────────────────────────────────────────────────────────────

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className={cls.card}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-white/40">Book a Free Consultation</p>
          <p className="mt-1 text-sm text-white/60">Select a date to see available time slots.</p>
        </div>
        {TzPicker}
      </div>

      {/* Month navigation */}
      <div className="mb-4 flex items-center justify-between">
        <button
          onClick={() => { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); }}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/50 hover:border-white/30 hover:text-white transition-colors"
        >
          ‹
        </button>
        <span className="text-sm font-semibold text-white">{MONTHS[month]} {year}</span>
        <button
          onClick={() => { if (month === 11) { setMonth(0); setYear(y => y + 1); } else setMonth(m => m + 1); }}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/50 hover:border-white/30 hover:text-white transition-colors"
        >
          ›
        </button>
      </div>

      {/* Day headers */}
      <div className="mb-1 grid grid-cols-7 text-center">
        {DAYS.map((d) => (
          <span key={d} className="py-1 text-[10px] font-bold uppercase tracking-wider text-white/25">{d}</span>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (!day) return <div key={`e-${i}`} />;
          const dateStr = formatDay(day);
          const selectable = isSelectable(day);
          const isSelected = dateStr === selectedDate;
          const isToday = dateStr === today;
          return (
            <button
              key={day}
              disabled={!selectable}
              onClick={() => selectable && pickDate(day)}
              className={`flex aspect-square items-center justify-center rounded-xl text-sm font-medium transition-all
                ${isSelected ? "bg-accent text-white" : ""}
                ${!isSelected && isToday ? "ring-1 ring-accent text-accent" : ""}
                ${!isSelected && selectable && !isToday ? "text-white hover:bg-white/10" : ""}
                ${!selectable ? "cursor-not-allowed text-white/15" : ""}
              `}
            >
              {day}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-center text-[10px] text-white/25">
        Times shown in {tzLabel(userTz)}
      </p>
    </div>
  );
}
