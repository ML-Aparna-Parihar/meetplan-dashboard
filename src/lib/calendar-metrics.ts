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

export interface MeetingHoursBreakdown {
  hours: number;
  includedMeetings: number;
  excludedAllDay: number;
  excludedLongBlocks: number;
  excludedFreeBlocks: number;
  excludedDeclined: number;
  excludedMalformed: number;
  period: string;
}

export function meetingHoursBreakdown(events: CalendarEvent[], monthOffset = 0, now = new Date()): MeetingHoursBreakdown {
  const bounds = monthBounds(monthOffset, now);
  const result: MeetingHoursBreakdown = {
    hours: 0,
    includedMeetings: 0,
    excludedAllDay: 0,
    excludedLongBlocks: 0,
    excludedFreeBlocks: 0,
    excludedDeclined: 0,
    excludedMalformed: 0,
    period: new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric" }).format(bounds.start),
  };

  events.forEach((event) => {
    const start = localDate(event.start);
    const end = localDate(event.end);
    if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime()) || end <= start) {
      result.excludedMalformed += 1;
      return;
    }
    if (end <= bounds.start || start >= bounds.end) return;
    if (event.isAllDay) { result.excludedAllDay += 1; return; }
    if (event.isTransparent) { result.excludedFreeBlocks += 1; return; }
    if (event.selfResponseStatus === "declined") { result.excludedDeclined += 1; return; }
    const durationHours = (end.getTime() - start.getTime()) / 3_600_000;
    if (durationHours > 12) { result.excludedLongBlocks += 1; return; }
    const overlapStart = Math.max(start.getTime(), bounds.start.getTime());
    const overlapEnd = Math.min(end.getTime(), bounds.end.getTime());
    result.hours += Math.max(0, overlapEnd - overlapStart) / 3_600_000;
    result.includedMeetings += 1;
  });
  return result;
}

export function bookedHoursForMonth(events: CalendarEvent[], monthOffset = 0, now = new Date()): number {
  return meetingHoursBreakdown(events, monthOffset, now).hours;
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
      return eventStart >= start && eventStart < end && !event.isTransparent && event.selfResponseStatus !== "declined";
    }).length;
  });
}
