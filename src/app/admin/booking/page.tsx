"use client";

import { useState, useEffect, useCallback } from "react";

type Booking = {
  id: string; name: string; email: string; phone: string; company: string | null;
  date: string; time: string; timezone: string; duration: number; status: string;
  meet_link: string | null; gcal_event_id: string | null; created_at: string;
};

type BlockedDate = { date: string; reason: string };

type Settings = Record<string, string>;

function dateLabel(d: string) {
  return new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", {
    weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });
}

export default function AdminBookingPage() {
  const [authed, setAuthed]       = useState(false);
  const [password, setPassword]   = useState("");
  const [loginError, setLoginError] = useState("");

  const [tab, setTab] = useState<"bookings" | "settings" | "blocked">("bookings");
  const [bookings, setBookings]       = useState<Booking[]>([]);
  const [settings, setSettings]       = useState<Settings>({});
  const [blockedDates, setBlockedDates] = useState<BlockedDate[]>([]);
  const [gcalConnected, setGcalConnected] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [saved, setSaved]         = useState(false);
  const [newBlockDate, setNewBlockDate] = useState("");
  const [newBlockReason, setNewBlockReason] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [bRes, sRes] = await Promise.all([
        fetch("/api/admin/booking/list"),
        fetch("/api/admin/booking/settings"),
      ]);
      if (bRes.status === 401 || sRes.status === 401) { setAuthed(false); return; }
      const bData = await bRes.json();
      const sData = await sRes.json();
      setBookings(bData.bookings ?? []);
      setSettings(sData.settings ?? {});
      setBlockedDates(sData.blockedDates ?? []);
      setGcalConnected(sData.gcalConnected ?? false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { if (authed) fetchData(); }, [authed, fetchData]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/booking/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) { setAuthed(true); setLoginError(""); }
    else setLoginError("Incorrect password");
  }

  async function saveSettings() {
    await fetch("/api/admin/booking/settings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ settings }),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  async function cancelBooking(id: string) {
    if (!confirm("Cancel this booking?")) return;
    await fetch("/api/admin/booking/cancel", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id }),
    });
    fetchData();
  }

  async function blockDate() {
    if (!newBlockDate) return;
    await fetch("/api/admin/booking/settings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ blockDate: newBlockDate, blockReason: newBlockReason }),
    });
    setNewBlockDate("");
    setNewBlockReason("");
    fetchData();
  }

  async function unblockDate(date: string) {
    await fetch("/api/admin/booking/settings", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ unblockDate: date }),
    });
    fetchData();
  }

  const inp = "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/40";
  const lbl = "mb-1 block text-xs font-semibold text-gray-500";
  const btn = "rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors";

  if (!authed) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <form onSubmit={login} className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg">
          <h1 className="mb-6 text-xl font-bold text-gray-900">Admin — Bookings</h1>
          <label className={lbl}>Password</label>
          <input
            type="password" required autoFocus placeholder="Enter admin password"
            className={inp} value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {loginError && <p className="mt-2 text-xs text-red-500">{loginError}</p>}
          <button type="submit" className={`${btn} mt-5 w-full`}>Sign In</button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Booking Admin</h1>
          <div className="flex items-center gap-3">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${gcalConnected ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
              {gcalConnected ? "Google Calendar connected" : "Google Calendar not connected"}
            </span>
            {!gcalConnected && (
              <a href="/api/admin/google/connect" className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition-colors">
                Connect Google Calendar
              </a>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6 flex gap-1 rounded-xl bg-white p-1 shadow-sm border border-gray-100">
          {(["bookings", "settings", "blocked"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 rounded-lg py-2 text-sm font-semibold capitalize transition-colors ${tab === t ? "bg-red-600 text-white" : "text-gray-500 hover:text-gray-900"}`}>
              {t === "blocked" ? "Blocked Dates" : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Bookings tab */}
        {tab === "bookings" && (
          <div className="rounded-xl bg-white shadow-sm border border-gray-100 overflow-hidden">
            {loading ? (
              <div className="p-10 text-center text-sm text-gray-400">Loading…</div>
            ) : bookings.length === 0 ? (
              <div className="p-10 text-center text-sm text-gray-400">No bookings yet.</div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {["Name", "Email", "Date", "Time", "Status", "Actions"].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-medium text-gray-900">{b.name}</td>
                      <td className="px-4 py-3 text-gray-600">{b.email}</td>
                      <td className="px-4 py-3 text-gray-600">{dateLabel(b.date)}</td>
                      <td className="px-4 py-3 text-gray-600">{b.time}</td>
                      <td className="px-4 py-3">
                        <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                          b.status === "confirmed" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                        }`}>{b.status}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {b.meet_link && (
                            <a href={b.meet_link} target="_blank" rel="noopener noreferrer"
                              className="text-xs text-blue-600 hover:underline">Meet</a>
                          )}
                          {b.status === "confirmed" && (
                            <button onClick={() => cancelBooking(b.id)}
                              className="text-xs text-red-500 hover:text-red-700">Cancel</button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* Settings tab */}
        {tab === "settings" && (
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {[
                { key: "meeting_title", label: "Meeting Title" },
                { key: "meeting_description", label: "Meeting Description" },
                { key: "meeting_duration", label: "Duration (minutes)" },
                { key: "working_days", label: "Working Days (0=Sun, 1=Mon… comma-separated)" },
                { key: "working_hours_start", label: "Start Time (HH:MM)" },
                { key: "working_hours_end", label: "End Time (HH:MM)" },
                { key: "buffer_minutes", label: "Buffer Between Meetings (min)" },
                { key: "min_advance_hours", label: "Min Advance Booking (hours)" },
                { key: "max_advance_days", label: "Max Advance Booking (days)" },
                { key: "break_start", label: "Break Start (HH:MM, optional)" },
                { key: "break_end", label: "Break End (HH:MM, optional)" },
                { key: "timezone", label: "Timezone (IANA, e.g. Asia/Kolkata)" },
                { key: "redirect_url", label: "Redirect URL after booking" },
                { key: "email_notify_admin", label: "Admin Notification Email" },
              ].map(({ key, label }) => (
                <div key={key} className={key === "meeting_description" ? "sm:col-span-2" : ""}>
                  <label className={lbl}>{label}</label>
                  <input className={inp} value={settings[key] ?? ""}
                    onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value }))} />
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-3">
              <button onClick={saveSettings} className={btn}>Save Settings</button>
              {saved && <span className="text-sm text-green-600 font-semibold">Saved!</span>}
            </div>
          </div>
        )}

        {/* Blocked Dates tab */}
        {tab === "blocked" && (
          <div className="space-y-4">
            <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100">
              <h3 className="mb-4 text-sm font-semibold text-gray-700">Block a Date</h3>
              <div className="flex items-end gap-3">
                <div className="flex-1">
                  <label className={lbl}>Date</label>
                  <input type="date" className={inp} value={newBlockDate} onChange={(e) => setNewBlockDate(e.target.value)} />
                </div>
                <div className="flex-1">
                  <label className={lbl}>Reason (optional)</label>
                  <input className={inp} placeholder="e.g. Holiday" value={newBlockReason} onChange={(e) => setNewBlockReason(e.target.value)} />
                </div>
                <button onClick={blockDate} className={btn}>Block</button>
              </div>
            </div>

            <div className="rounded-xl bg-white shadow-sm border border-gray-100 overflow-hidden">
              {blockedDates.length === 0 ? (
                <p className="p-6 text-sm text-gray-400">No blocked dates.</p>
              ) : (
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Reason</th>
                      <th className="px-4 py-3" />
                    </tr>
                  </thead>
                  <tbody>
                    {blockedDates.map((bd) => (
                      <tr key={bd.date} className="border-b border-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-900">{dateLabel(bd.date)}</td>
                        <td className="px-4 py-3 text-gray-500">{bd.reason || "—"}</td>
                        <td className="px-4 py-3 text-right">
                          <button onClick={() => unblockDate(bd.date)} className="text-xs text-red-500 hover:text-red-700">Remove</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
