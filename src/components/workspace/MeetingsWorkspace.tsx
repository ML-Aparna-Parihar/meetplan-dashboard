"use client";

import { useMemo, useState } from "react";
import { CalendarX2, ExternalLink, Search, X } from "lucide-react";
import WorkspaceFrame from "./WorkspaceFrame";
import PageHeader from "./PageHeader";
import { formatEventDay, formatEventTime, isEventToday } from "@/lib/event-format";
import { pendingInvitationEvents, upcomingEvents } from "@/lib/calendar-metrics";
import type { CalendarEvent, CalendarResult } from "@/types/calendar";

type Filter = "upcoming" | "today" | "pending" | "past";

function duration(event: CalendarEvent) {
  if (event.isAllDay) return "All day";
  const milliseconds = new Date(event.end).getTime() - new Date(event.start).getTime();
  if (!Number.isFinite(milliseconds) || milliseconds <= 0) return "Duration unavailable";
  const minutes = Math.round(milliseconds / 60000);
  return minutes >= 60 ? Math.floor(minutes / 60) + "h" + (minutes % 60 ? " " + minutes % 60 + "m" : "") : minutes + " min";
}

export default function MeetingsWorkspace({ user, calendar }: { user?: { name?: string | null; email?: string | null }; calendar?: CalendarResult }) {
  const [filter, setFilter] = useState<Filter>("upcoming");
  const [query, setQuery] = useState("");
  const events = useMemo(() => calendar?.events || [], [calendar?.events]);
  const filtered = useMemo(() => {
    const now = new Date();
    let result = filter === "upcoming" ? upcomingEvents(events, now)
      : filter === "today" ? events.filter(event => isEventToday(event, now))
      : filter === "pending" ? pendingInvitationEvents(events, now)
      : events.filter(event => new Date(event.end).getTime() <= now.getTime()).sort((a, b) => new Date(b.start).getTime() - new Date(a.start).getTime());
    const normalized = query.trim().toLocaleLowerCase();
    if (normalized) result = result.filter(event => (event.title + " " + (event.organizer || "")).toLocaleLowerCase().includes(normalized));
    return result;
  }, [events, filter, query]);

  const error = calendar && !["connected", "empty"].includes(calendar.status);
  return <WorkspaceFrame user={user} calendar={calendar}><PageHeader eyebrow="Calendar workspace" title="Meetings" description="Search and review your sanitized Google Calendar meetings without changing them." /><section className="workspace-toolbar"><div className="segmented" aria-label="Meeting filters">{(["upcoming", "today", "pending", "past"] as Filter[]).map(value => <button className={filter === value ? "active" : ""} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} key={value}>{value === "pending" ? "Pending invitations" : value[0].toUpperCase() + value.slice(1)}</button>)}</div><label className="workspace-search"><Search size={16} /><input aria-label="Search meetings by title or organizer" placeholder="Search title or organizer" value={query} onChange={event => setQuery(event.target.value)} />{query && <button type="button" aria-label="Clear meeting search" onClick={() => setQuery("")}><X size={14} /></button>}</label></section><section className="workspace-panel"><div className="workspace-panel-head"><div><span className="eyebrow">Live Google Calendar data</span><h2>{filter === "pending" ? "Pending invitations" : filter[0].toUpperCase() + filter.slice(1) + " meetings"}</h2></div><span className="count-badge">{filtered.length} results</span></div>{error ? <Empty icon={CalendarX2} title="Calendar synchronization needs attention" text={calendar.message || "Refresh or reconnect from Integrations."} /> : filtered.length ? <div className="workspace-event-list">{filtered.map(event => <article key={event.id}><div className="event-date"><strong>{formatEventDay(event)}</strong><span>{formatEventTime(event)}</span></div><div><strong>{event.title}</strong><span>{event.organizer || event.location || "Google Calendar"} · {duration(event)}</span></div><span className={"response-pill " + (event.selfResponseStatus || "none")}>{event.selfResponseStatus ? event.selfResponseStatus === "needsAction" ? "Needs reply" : event.selfResponseStatus : "No response status"}</span>{event.eventUrl && <a href={event.eventUrl} target="_blank" rel="noopener noreferrer" aria-label={"Open " + event.title + " in Google Calendar"}>Open <ExternalLink size={12} /></a>}</article>)}</div> : <Empty icon={CalendarX2} title={user ? query.trim() ? "No results found" : "No matching meetings" : "Calendar not connected"} text={user ? "Try another filter or search." : "Connect Google Calendar from Integrations to see real meetings."} />}</section></WorkspaceFrame>;
}

function Empty({ icon: Icon, title, text }: { icon: typeof CalendarX2; title: string; text: string }) {
  return <div className="workspace-empty"><Icon size={25} /><strong>{title}</strong><p>{text}</p></div>;
}
