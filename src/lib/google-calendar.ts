import "server-only";
import type { CalendarAttendee, CalendarEvent, CalendarResult } from "@/types/calendar";

interface GooglePerson {
  displayName?: string;
  email?: string;
  self?: boolean;
}

interface GoogleEvent {
  id?: string;
  summary?: string;
  description?: string;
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
  error?: { errors?: Array<{ reason?: string }> };
}

function initialsFor(person: GooglePerson): string {
  const source = person.displayName || person.email?.split("@")[0] || "Guest";
  return source.split(/[\s._-]+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "G";
}

function mapAttendee(person: GooglePerson): CalendarAttendee {
  return { name: person.displayName || person.email || "Guest", initials: initialsFor(person) };
}

function mapEvent(event: GoogleEvent): CalendarEvent | null {
  const start = event.start?.dateTime || event.start?.date;
  const end = event.end?.dateTime || event.end?.date;
  if (!event.id || !start || !end) return null;

  const conferenceLink = event.conferenceData?.entryPoints?.find((entry) => entry.entryPointType === "video")?.uri;
  return {
    id: event.id,
    title: event.summary || "Untitled event",
    description: event.description,
    start,
    end,
    isAllDay: Boolean(event.start?.date && !event.start.dateTime),
    location: event.location,
    eventUrl: event.htmlLink,
    meetingUrl: event.hangoutLink || conferenceLink,
    organizer: event.organizer?.displayName || event.organizer?.email,
    attendees: (event.attendees || []).filter((person) => !person.self).slice(0, 3).map(mapAttendee),
  };
}

export async function fetchUpcomingCalendarEvents(accessToken: string): Promise<CalendarResult> {
  const query = new URLSearchParams({
    timeMin: new Date().toISOString(),
    singleEvents: "true",
    orderBy: "startTime",
    maxResults: "10",
  });

  try {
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

    const events = (payload.items || []).map(mapEvent).filter((event): event is CalendarEvent => event !== null);
    return events.length ? { status: "connected", events } : { status: "empty", events: [], message: "No upcoming events on your primary calendar." };
  } catch {
    return { status: "unavailable", events: [], message: "We could not reach Google Calendar. Please try again shortly." };
  }
}
