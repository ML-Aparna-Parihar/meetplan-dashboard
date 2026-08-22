export interface CalendarAttendee {
  name: string;
  initials: string;
}

export type CalendarResponseStatus = "needsAction" | "accepted" | "declined" | "tentative";

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  isAllDay: boolean;
  isTransparent: boolean;
  location?: string;
  eventUrl?: string;
  meetingUrl?: string;
  organizer?: string;
  attendees: CalendarAttendee[];
  selfResponseStatus?: CalendarResponseStatus;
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
