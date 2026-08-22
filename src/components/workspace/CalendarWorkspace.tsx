"use client";

import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import WorkspaceFrame from "./WorkspaceFrame";
import PageHeader from "./PageHeader";
import { formatEventTime } from "@/lib/event-format";
import type { CalendarEvent, CalendarResult } from "@/types/calendar";

const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function eventDate(event: CalendarEvent) {
  if (event.isAllDay) {
    const [year, month, day] = event.start.split("-").map(Number);
    return new Date(year, month - 1, day);
  }
  return new Date(event.start);
}
function dateKey(date: Date) { return date.getFullYear() + "-" + date.getMonth() + "-" + date.getDate(); }

export default function CalendarWorkspace({ user, calendar }: { user?: { name?: string | null; email?: string | null }; calendar?: CalendarResult }) {
  const today = new Date();
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState(() => new Date(today.getFullYear(), today.getMonth(), today.getDate()));
  const events = useMemo(() => calendar?.events || [], [calendar?.events]);
  const eventMap = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    events.forEach(event => { const key = dateKey(eventDate(event)); map.set(key, [...(map.get(key) || []), event]); });
    return map;
  }, [events]);
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const days = new Date(year, monthIndex + 1, 0).getDate();
  const previousDays = new Date(year, monthIndex, 0).getDate();
  const cells = Array.from({ length: 42 }, (_, index) => {
    const value = index - firstDay + 1;
    if (value < 1) return { date: new Date(year, monthIndex - 1, previousDays + value), outside: true };
    if (value > days) return { date: new Date(year, monthIndex + 1, value - days), outside: true };
    return { date: new Date(year, monthIndex, value), outside: false };
  });
  const agenda = eventMap.get(dateKey(selected)) || [];
  const title = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(month);
  const selectedTitle = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" }).format(selected);

  function shift(offset: number) {
    const next = new Date(year, monthIndex + offset, 1);
    setMonth(next);
    setSelected(next);
  }

  return <WorkspaceFrame user={user} calendar={calendar}><PageHeader eyebrow="Expanded view" title="Calendar" description="Browse synchronized event dates and open event details in Google Calendar." /><div className="expanded-calendar-layout"><section className="workspace-panel expanded-calendar"><div className="calendar-toolbar"><h2 aria-live="polite">{title}</h2><div><button type="button" aria-label="Previous month" onClick={() => shift(-1)}><ChevronLeft /></button><button type="button" aria-label="Next month" onClick={() => shift(1)}><ChevronRight /></button></div></div><div className="expanded-grid">{weekdayLabels.map(label => <b key={label}>{label}</b>)}{cells.map(({ date, outside }) => { const key = dateKey(date); const count = eventMap.get(key)?.length || 0; const active = key === dateKey(selected); return <button type="button" className={(outside ? "outside " : "") + (active ? "active " : "") + (count ? "with-events" : "")} onClick={() => { setSelected(date); if (outside) setMonth(new Date(date.getFullYear(), date.getMonth(), 1)); }} aria-label={date.toDateString() + (count ? ", " + count + " events" : "")} key={key}><span>{date.getDate()}</span>{count > 0 && <i>{count}</i>}</button>; })}</div></section><section className="workspace-panel agenda-panel"><div className="workspace-panel-head"><div><span className="eyebrow">Daily agenda</span><h2>{selectedTitle}</h2></div></div>{agenda.length ? <div className="agenda-list">{agenda.map(event => <article key={event.id}><span>{formatEventTime(event)}</span><div><strong>{event.title}</strong><small>{event.organizer || event.location || "Google Calendar"}</small></div>{event.eventUrl && <a href={event.eventUrl} target="_blank" rel="noopener noreferrer" aria-label={"Open " + event.title}><ExternalLink size={14} /></a>}</article>)}</div> : <div className="workspace-empty compact"><CalendarDays size={25} /><strong>No events this day</strong><p>{user ? "Select another date to review its agenda." : "Connect Google Calendar to display real events."}</p></div>}</section></div></WorkspaceFrame>;
}
