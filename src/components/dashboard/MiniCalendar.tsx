"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CalendarEvent } from "@/types/calendar";

const weekDays = ["S", "M", "T", "W", "T", "F", "S"];

function eventDateParts(event: CalendarEvent) {
  if (event.isAllDay) {
    const [year, month, day] = event.start.split("-").map(Number);
    return { year, month: month - 1, day };
  }
  const date = new Date(event.start);
  return { year: date.getFullYear(), month: date.getMonth(), day: date.getDate() };
}

export default function MiniCalendar({ events, connected, todayCount }: { events: CalendarEvent[]; connected: boolean; todayCount: number }) {
  const today = new Date();
  const [selectedMonth, setSelectedMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const year = selectedMonth.getFullYear();
  const month = selectedMonth.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPreviousMonth = new Date(year, month, 0).getDate();
  const monthLabel = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(selectedMonth);
  const eventDays = new Set(events.map(eventDateParts).filter(date => date.year === year && date.month === month).map(date => date.day));
  const isCurrentMonth = year === today.getFullYear() && month === today.getMonth();
  const demoDays = new Set(isCurrentMonth ? [today.getDate() + 2, today.getDate() + 5].filter(day => day <= daysInMonth) : []);
  const cells = Array.from({ length: 42 }, (_, index) => {
    const dayOffset = index - firstWeekday + 1;
    if (dayOffset < 1) return { day: daysInPreviousMonth + dayOffset, currentMonth: false };
    if (dayOffset > daysInMonth) return { day: dayOffset - daysInMonth, currentMonth: false };
    return { day: dayOffset, currentMonth: true };
  });
  const meetingText = `${todayCount} ${todayCount === 1 ? "meeting" : "meetings"} today`;
  const changeMonth = (offset: number) => setSelectedMonth(current => new Date(current.getFullYear(), current.getMonth() + offset, 1));

  return <section className="panel calendar-panel" id="calendar"><div className="panel-head"><div><span className="eyebrow">Calendar</span><h2 aria-live="polite">{monthLabel}</h2></div><div><button type="button" aria-label="Show previous month" onClick={() => changeMonth(-1)}><ChevronLeft size={17} /></button><button type="button" aria-label="Show next month" onClick={() => changeMonth(1)}><ChevronRight size={17} /></button></div></div><div className="calendar-grid" aria-label={monthLabel}>{weekDays.map((day, index) => <b key={`${day}-${index}`} aria-hidden="true">{day}</b>)}{cells.map((cell, index) => { const hasEvent = cell.currentMonth && (connected ? eventDays.has(cell.day) : demoDays.has(cell.day)); const isToday = cell.currentMonth && isCurrentMonth && cell.day === today.getDate(); return <span className={`calendar-day ${cell.currentMonth ? "" : "muted"} ${isToday ? "selected" : ""} ${hasEvent ? "has-event" : ""}`} aria-label={cell.currentMonth ? `${monthLabel} ${cell.day}${hasEvent ? ", has event" : ""}${isToday ? ", today" : ""}` : undefined} key={index}>{cell.day}</span>; })}</div><div className="calendar-note"><i />{connected ? meetingText : "Connect to sync your calendar"}</div></section>;
}
