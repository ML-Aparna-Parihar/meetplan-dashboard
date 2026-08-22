const CALENDAR_BASE_URL = "https://calendar.google.com/calendar/render";

export function createGoogleCalendarTemplateUrl(title?: string, description?: string): string {
  const params = new URLSearchParams({ action: "TEMPLATE" });
  if (title) params.set("text", title);
  if (description) params.set("details", description);
  return `${CALENDAR_BASE_URL}?${params.toString()}`;
}

export const GOOGLE_CALENDAR_URL = "https://calendar.google.com/calendar/u/0/r";
