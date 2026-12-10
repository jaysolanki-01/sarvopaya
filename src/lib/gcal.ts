import { OAuth2Client } from "google-auth-library";
import { getSql, ensureMigrated } from "./booking-db";

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID ?? "";
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET ?? "";
const REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI ?? "";

const CALENDAR_API_BASE = "https://www.googleapis.com/calendar/v3";

export function createOAuthClient() {
  return new OAuth2Client(CLIENT_ID, CLIENT_SECRET, REDIRECT_URI);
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

export async function getStoredTokens(): Promise<TokenRow | null> {
  await ensureMigrated();
  const sql = getSql();
  const rows = (await sql`SELECT * FROM gcal_tokens WHERE id = 1`) as TokenRow[];
  return rows[0] ?? null;
}

export async function saveTokens(tokens: {
  access_token?: string | null;
  refresh_token?: string | null;
  expiry_date?: number | null;
}): Promise<void> {
  await ensureMigrated();
  const sql = getSql();
  const existing = await getStoredTokens();
  if (existing) {
    await sql`
      UPDATE gcal_tokens
      SET access_token  = ${tokens.access_token ?? existing.access_token},
          refresh_token = ${tokens.refresh_token ?? existing.refresh_token},
          expiry_date   = ${tokens.expiry_date ?? existing.expiry_date}
      WHERE id = 1
    `;
  } else {
    if (!tokens.refresh_token) throw new Error("refresh_token required for first save");
    await sql`
      INSERT INTO gcal_tokens (id, access_token, refresh_token, expiry_date)
      VALUES (1, ${tokens.access_token ?? null}, ${tokens.refresh_token}, ${tokens.expiry_date ?? null})
    `;
  }
}

export async function isConnected(): Promise<boolean> {
  const tokens = await getStoredTokens();
  return !!tokens?.refresh_token;
}

export async function getAuthenticatedClient() {
  const tokens = await getStoredTokens();
  if (!tokens) throw new Error("Google Calendar not connected");

  const client = createOAuthClient();
  client.setCredentials({
    access_token: tokens.access_token,
    refresh_token: tokens.refresh_token,
    expiry_date: tokens.expiry_date,
  });

  client.on("tokens", (t) => {
    saveTokens({
      access_token: t.access_token,
      refresh_token: t.refresh_token ?? tokens.refresh_token,
      expiry_date: t.expiry_date,
    }).catch(console.error);
  });

  return { client, calendarId: tokens.calendar_id };
}

type FreeBusyResponse = {
  calendars?: Record<string, { busy?: Array<{ start: string; end: string }> }>;
};

export async function getFreeBusy(
  _date: string,
  timeMin: string,
  timeMax: string
): Promise<Array<{ start: string; end: string }>> {
  try {
    const { client, calendarId } = await getAuthenticatedClient();
    const res = await client.request<FreeBusyResponse>({
      url: `${CALENDAR_API_BASE}/freeBusy`,
      method: "POST",
      data: { timeMin, timeMax, items: [{ id: calendarId }] },
    });
    return res.data.calendars?.[calendarId]?.busy ?? [];
  } catch {
    return [];
  }
}

type CalendarEventResponse = {
  id?: string;
  conferenceData?: {
    entryPoints?: Array<{ entryPointType?: string; uri?: string }>;
  };
};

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
  const { client, calendarId } = await getAuthenticatedClient();

  const event: Record<string, unknown> = {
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
      createRequest: {
        requestId: `sarvo-${Date.now()}`,
        conferenceSolutionKey: { type: "hangoutsMeet" },
      },
    };
  }

  const query = new URLSearchParams({
    conferenceDataVersion: params.createMeet ? "1" : "0",
    sendUpdates: "all",
  });

  const res = await client.request<CalendarEventResponse>({
    url: `${CALENDAR_API_BASE}/calendars/${encodeURIComponent(calendarId)}/events?${query.toString()}`,
    method: "POST",
    data: event,
  });

  return {
    eventId: res.data.id ?? "",
    meetLink:
      res.data.conferenceData?.entryPoints?.find((e) => e.entryPointType === "video")?.uri ?? null,
  };
}

export async function deleteCalendarEvent(eventId: string) {
  try {
    const { client, calendarId } = await getAuthenticatedClient();
    await client.request({
      url: `${CALENDAR_API_BASE}/calendars/${encodeURIComponent(calendarId)}/events/${encodeURIComponent(eventId)}?sendUpdates=all`,
      method: "DELETE",
    });
  } catch {
    // ignore if already deleted
  }
}
