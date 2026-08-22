import type { CalendarEvent } from "@/types/calendar";

export function isEventToday(event: CalendarEvent, now = new Date()): boolean {
  const eventDate = new Date(event.start);
  return eventDate.getFullYear() === now.getFullYear() && eventDate.getMonth() === now.getMonth() && eventDate.getDate() === now.getDate();
}

export function formatEventTime(event: CalendarEvent): string {
  if (event.isAllDay) return "All day";
  return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(new Date(event.start));
}

export function formatEventDay(event: CalendarEvent): string {
  const date = new Date(event.start);
  const today = new Date();
  if (isEventToday(event, today)) return "Today";
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  if (date.toDateString() === tomorrow.toDateString()) return "Tomorrow";
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(date);
}

export function userInitials(name?: string | null, email?: string | null): string {
  const source = name || email?.split("@")[0] || "Google user";
  return source.split(/[\s._-]+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "GU";
}
