import type { CalendarEvent } from "@/types/calendar";

function localDate(value: string): Date {
  if (/^d{4}-d{2}-d{2}$/.test(value)) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
  }
  return new Date(value);
}

export function isUpcomingEvent(event: CalendarEvent, now = new Date()): boolean {
  const end = localDate(event.end);
  return Number.isFinite(end.getTime()) && end > now;
}

export function upcomingEvents(events: CalendarEvent[], now = new Date()): CalendarEvent[] {
  return events.filter((event) => isUpcomingEvent(event, now)).sort((a, b) => localDate(a.start).getTime() - localDate(b.start).getTime());
}

export function pendingInvitationEvents(events: CalendarEvent[], now = new Date()): CalendarEvent[] {
  return upcomingEvents(events, now).filter((event) => event.selfResponseStatus === "needsAction");
}

function monthBounds(monthOffset: number, now = new Date()) {
  return {
    start: new Date(now.getFullYear(), now.getMonth() + monthOffset, 1),
    end: new Date(now.getFullYear(), now.getMonth() + monthOffset + 1, 1),
  };
}

export function bookedHoursForMonth(events: CalendarEvent[], monthOffset = 0, now = new Date()): number {
  const bounds = monthBounds(monthOffset, now);
  const milliseconds = events.reduce((total, event) => {
    if (event.isAllDay) return total;
    const start = localDate(event.start);
    const end = localDate(event.end);
    if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime()) || end <= start) return total;
    const overlapStart = Math.max(start.getTime(), bounds.start.getTime());
    const overlapEnd = Math.min(end.getTime(), bounds.end.getTime());
    return total + Math.max(0, overlapEnd - overlapStart);
  }, 0);
  return milliseconds / 3_600_000;
}

export function formatHours(hours: number): string {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 1 }).format(hours);
}

export function weeklyEventCounts(events: CalendarEvent[], now = new Date()): number[] {
  const day = now.getDay();
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((day + 6) % 7));
  monday.setHours(0, 0, 0, 0);
  return Array.from({ length: 7 }, (_, index) => {
    const start = new Date(monday);
    start.setDate(monday.getDate() + index);
    const end = new Date(start);
    end.setDate(start.getDate() + 1);
    return events.filter((event) => {
      const eventStart = localDate(event.start);
      return eventStart >= start && eventStart < end;
    }).length;
  });
}
