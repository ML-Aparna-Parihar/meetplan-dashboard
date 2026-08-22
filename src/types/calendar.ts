export interface CalendarAttendee {
  name: string;
  initials: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  start: string;
  end: string;
  isAllDay: boolean;
  location?: string;
  eventUrl?: string;
  meetingUrl?: string;
  organizer?: string;
  attendees: CalendarAttendee[];
}

export type CalendarStatus =
  | "connected"
  | "empty"
  | "permission_denied"
  | "api_not_enabled"
  | "unavailable"
  | "reconnect_required";

export interface CalendarResult {
  status: CalendarStatus;
  events: CalendarEvent[];
  message?: string;
}
