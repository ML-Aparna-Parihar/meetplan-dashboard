import "server-only";
import type { CalendarAttendee, CalendarEvent, CalendarResponseStatus, CalendarResult } from "@/types/calendar";

interface GooglePerson {
  displayName?: string;
  self?: boolean;
  responseStatus?: string;
}

interface GoogleEvent {
  id?: string;
  status?: string;
  transparency?: "opaque" | "transparent";
  summary?: string;
  start?: { dateTime?: string; date?: string };
  end?: { dateTime?: string; date?: string };
  location?: string;
  htmlLink?: string;
  hangoutLink?: string;
  conferenceData?: { entryPoints?: Array<{ entryPointType?: string; uri?: string }> };
  organizer?: GooglePerson;
  attendees?: GooglePerson[];
}

interface GoogleEventsResponse {
  items?: GoogleEvent[];
  nextPageToken?: string;
  error?: { errors?: Array<{ reason?: string }> };
}

const responseStatuses = new Set<CalendarResponseStatus>(["needsAction", "accepted", "declined", "tentative"]);

function initialsFor(person: GooglePerson): string {
  const source = person.displayName || "Guest";
  return source.split(/[s._-]+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "G";
}

function mapAttendee(person: GooglePerson): CalendarAttendee {
  return { name: person.displayName || "Guest", initials: initialsFor(person) };
}

function mapEvent(event: GoogleEvent): CalendarEvent | null {
  const start = event.start?.dateTime || event.start?.date;
  const end = event.end?.dateTime || event.end?.date;
  if (!event.id || !start || !end || event.status === "cancelled") return null;

  const conferenceLink = event.conferenceData?.entryPoints?.find((entry) => entry.entryPointType === "video")?.uri;
  const selfStatus = event.attendees?.find((person) => person.self)?.responseStatus;
  return {
    id: event.id,
    title: event.summary || "Untitled event",
    start,
    end,
    isAllDay: Boolean(event.start?.date && !event.start.dateTime),
    isTransparent: event.transparency === "transparent",
    location: event.location,
    eventUrl: event.htmlLink,
    meetingUrl: event.hangoutLink || conferenceLink,
    organizer: event.organizer?.displayName,
    attendees: (event.attendees || []).filter((person) => !person.self && Boolean(person.displayName)).slice(0, 3).map(mapAttendee),
    selfResponseStatus: responseStatuses.has(selfStatus as CalendarResponseStatus) ? selfStatus as CalendarResponseStatus : undefined,
  };
}

function calendarWindow(now = new Date()) {
  const timeMin = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const timeMax = new Date(now.getFullYear() + 1, now.getMonth() + 1, 1);
  return { timeMin: timeMin.toISOString(), timeMax: timeMax.toISOString() };
}

export async function fetchUpcomingCalendarEvents(accessToken: string): Promise<CalendarResult> {
  const window = calendarWindow();
  const events: CalendarEvent[] = [];
  let pageToken: string | undefined;

  try {
    do {
      const query = new URLSearchParams({
        timeMin: window.timeMin,
        timeMax: window.timeMax,
        singleEvents: "true",
        orderBy: "startTime",
        showDeleted: "false",
        maxResults: "250",
      });
      if (pageToken) query.set("pageToken", pageToken);

      const response = await fetch(`https://www.googleapis.com/calendar/v3/calendars/primary/events?${query}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
        cache: "no-store",
      });

      const payload = (await response.json()) as GoogleEventsResponse;
      if (!response.ok) {
        const reason = payload.error?.errors?.[0]?.reason;
        if (response.status === 401) return { status: "reconnect_required", events: [], message: "Your Google session expired. Please reconnect your calendar." };
        if (response.status === 403 && reason === "accessNotConfigured") return { status: "api_not_enabled", events: [], message: "Google Calendar API is not enabled for this project." };
        if (response.status === 403) return { status: "permission_denied", events: [], message: "Calendar access was not granted. Reconnect to approve read-only access." };
        if (response.status === 429 || response.status >= 500) return { status: "unavailable", events: [], message: "Google Calendar is temporarily unavailable. Please try again shortly." };
        return { status: "unavailable", events: [], message: "We could not load your calendar right now." };
      }

      events.push(...(payload.items || []).map(mapEvent).filter((event): event is CalendarEvent => event !== null));
      pageToken = payload.nextPageToken;
    } while (pageToken);

    return events.length ? { status: "connected", events } : { status: "empty", events: [], message: "No events found in the synchronized calendar window." };
  } catch {
    return { status: "unavailable", events: [], message: "We could not reach Google Calendar. Please try again shortly." };
  }
}
