import { google } from "googleapis";
import { getDb } from "./booking-db";

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID ?? "";
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET ?? "";
const REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI ?? "";

export function createOAuthClient() {
  return new google.auth.OAuth2(CLIENT_ID, CLIENT_SECRET, REDIRECT_URI);
}

export function getAuthUrl() {
  const client = createOAuthClient();
  return client.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope: [
      "https://www.googleapis.com/auth/calendar",
      "https://www.googleapis.com/auth/calendar.events",
    ],
  });
}

type TokenRow = {
  access_token: string | null;
  refresh_token: string;
  expiry_date: number | null;
  calendar_id: string;
};

export function getStoredTokens(): TokenRow | null {
  const db = getDb();
  return (
    (db.prepare("SELECT * FROM gcal_tokens WHERE id = 1").get() as TokenRow) ??
    null
  );
}

export function saveTokens(tokens: {
  access_token?: string | null;
  refresh_token?: string | null;
  expiry_date?: number | null;
}) {
  const db = getDb();
  const existing = getStoredTokens();
  if (existing) {
    db.prepare(`
      UPDATE gcal_tokens
      SET access_token = ?, refresh_token = ?, expiry_date = ?
      WHERE id = 1
    `).run(
      tokens.access_token ?? existing.access_token,
      tokens.refresh_token ?? existing.refresh_token,
      tokens.expiry_date ?? existing.expiry_date
    );
  } else {
    if (!tokens.refresh_token) throw new Error("refresh_token required for first save");
    db.prepare(`
      INSERT INTO gcal_tokens (id, access_token, refresh_token, expiry_date)
      VALUES (1, ?, ?, ?)
    `).run(tokens.access_token, tokens.refresh_token, tokens.expiry_date);
  }
}

export function isConnected(): boolean {
  return !!getStoredTokens()?.refresh_token;
}

export async function getAuthenticatedCalendar() {
  const tokens = getStoredTokens();
  if (!tokens) throw new Error("Google Calendar not connected");

  const client = createOAuthClient();
  client.setCredentials({
    access_token: tokens.access_token,
    refresh_token: tokens.refresh_token,
    expiry_date: tokens.expiry_date,
  });

  // Auto-refresh token when needed
  client.on("tokens", (t) => {
    saveTokens({
      access_token: t.access_token,
      refresh_token: t.refresh_token ?? tokens.refresh_token,
      expiry_date: t.expiry_date,
    });
  });

  return { calendar: google.calendar({ version: "v3", auth: client }), calendarId: tokens.calendar_id };
}

export async function getFreeBusy(
  date: string,
  timeMin: string,
  timeMax: string
): Promise<Array<{ start: string; end: string }>> {
  try {
    const { calendar, calendarId } = await getAuthenticatedCalendar();
    const res = await calendar.freebusy.query({
      requestBody: {
        timeMin,
        timeMax,
        items: [{ id: calendarId }],
      },
    });
    return (res.data.calendars?.[calendarId]?.busy ?? []) as Array<{
      start: string;
      end: string;
    }>;
  } catch {
    return [];
  }
}

export async function createCalendarEvent(params: {
  title: string;
  description: string;
  startDateTime: string;
  endDateTime: string;
  attendeeEmail: string;
  attendeeName: string;
  location?: string;
  createMeet?: boolean;
}): Promise<{ eventId: string; meetLink: string | null }> {
  const { calendar, calendarId } = await getAuthenticatedCalendar();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const event: any = {
    summary: params.title,
    description: params.description,
    start: { dateTime: params.startDateTime, timeZone: "UTC" },
    end: { dateTime: params.endDateTime, timeZone: "UTC" },
    attendees: [{ email: params.attendeeEmail, displayName: params.attendeeName }],
    reminders: {
      useDefault: false,
      overrides: [
        { method: "email", minutes: 60 },
        { method: "popup", minutes: 15 },
      ],
    },
  };

  if (params.createMeet) {
    event.conferenceData = {
      createRequest: { requestId: `sarvo-${Date.now()}`, conferenceSolutionKey: { type: "hangoutsMeet" } },
    };
  }

  const res = await calendar.events.insert({
    calendarId,
    requestBody: event,
    conferenceDataVersion: params.createMeet ? 1 : 0,
    sendUpdates: "all",
  });

  return {
    eventId: res.data.id ?? "",
    meetLink: res.data.conferenceData?.entryPoints?.find((e) => e.entryPointType === "video")?.uri ?? null,
  };
}

export async function deleteCalendarEvent(eventId: string) {
  try {
    const { calendar, calendarId } = await getAuthenticatedCalendar();
    await calendar.events.delete({ calendarId, eventId, sendUpdates: "all" });
  } catch {
    // ignore if already deleted
  }
}
