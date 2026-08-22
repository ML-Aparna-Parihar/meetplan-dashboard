"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink, Search, UserRound, UsersRound, X } from "lucide-react";
import WorkspaceFrame from "./WorkspaceFrame";
import PageHeader from "./PageHeader";
import { formatEventDay } from "@/lib/event-format";
import type { CalendarEvent, CalendarResult } from "@/types/calendar";

type Period = "upcoming" | "recent" | "history";
interface PersonSummary { name: string; meetings: number; next?: CalendarEvent; mostRecent?: CalendarEvent }

function participantNames(event: CalendarEvent, user?: { name?: string | null; email?: string | null }) {
  const selfNames = new Set([user?.name, user?.email].filter(Boolean).map(value => value!.trim().toLocaleLowerCase()));
  return new Set([event.organizer, ...event.attendees.map(attendee => attendee.name)]
    .filter((name): name is string => Boolean(name && name !== "Guest" && !selfNames.has(name.trim().toLocaleLowerCase()))));
}

function selectedEvents(events: CalendarEvent[], period: Period, now: Date) {
  const recentBoundary = new Date(now);
  recentBoundary.setDate(now.getDate() - 90);
  return events.filter(event => {
    if (event.selfResponseStatus === "declined") return false;
    const start = new Date(event.start);
    const end = new Date(event.end);
    if (period === "upcoming") return end > now;
    if (period === "recent") return start >= recentBoundary && start <= now;
    return end < recentBoundary;
  });
}

function summarize(events: CalendarEvent[], period: Period, user?: { name?: string | null; email?: string | null }) {
  const now = new Date();
  const map = new Map<string, PersonSummary>();
  selectedEvents(events, period, now).forEach(event => {
    participantNames(event, user).forEach(name => {
      const key = name.trim().toLocaleLowerCase();
      const current = map.get(key) || { name: name.trim(), meetings: 0 };
      current.meetings += 1;
      const start = new Date(event.start);
      if (start <= now && (!current.mostRecent || start > new Date(current.mostRecent.start))) current.mostRecent = event;
      map.set(key, current);
    });
  });
  events.filter(event => event.selfResponseStatus !== "declined" && new Date(event.end) > now).forEach(event => {
    participantNames(event, user).forEach(name => {
      const current = map.get(name.trim().toLocaleLowerCase());
      if (current && (!current.next || new Date(event.start) < new Date(current.next.start))) current.next = event;
    });
  });
  return [...map.values()].sort((a, b) => Number(Boolean(b.next)) - Number(Boolean(a.next)) || b.meetings - a.meetings || a.name.localeCompare(b.name));
}

export default function PeopleWorkspace({ user, calendar, mode }: { user?: { name?: string | null; email?: string | null }; calendar?: CalendarResult; mode: "contacts" | "team" }) {
  const isTeam = mode === "team";
  const [period, setPeriod] = useState<Period>("upcoming");
  const [query, setQuery] = useState("");
  useEffect(() => {
    if (!isTeam) return;
    const timer = window.setTimeout(() => {
      try {
        const stored = JSON.parse(sessionStorage.getItem("meetplan-collaborator-search") || "null") as { name?: string; period?: Period } | null;
        if (stored?.name) {
          setQuery(stored.name);
          setPeriod(stored.period || "upcoming");
          sessionStorage.removeItem("meetplan-collaborator-search");
        }
      } catch {}
    }, 0);
    return () => window.clearTimeout(timer);
  }, [isTeam]);
  const people = useMemo(() => summarize(calendar?.events || [], period, user), [calendar?.events, period, user]);
  const normalized = query.trim().toLocaleLowerCase();
  const visible = people.filter(person => person.name.toLocaleLowerCase().includes(normalized));
  const filters: Array<{ value: Period; label: string }> = [{ value: "upcoming", label: "Upcoming" }, { value: "recent", label: "Recent 90 days" }, { value: "history", label: "History" }];
  const emptyTitle = query.trim() ? "No results found" : isTeam && period === "upcoming" ? "No upcoming collaborators" : "No collaborators in this period";
  const emptyText = query.trim() ? "Try a different participant name or clear the search." : isTeam && period === "upcoming" ? "People from future shared Calendar events will appear here." : user ? "No sanitized participant display names match this period." : "Connect Google Calendar to derive a temporary participant summary.";

  return <WorkspaceFrame user={user} calendar={calendar}><PageHeader eyebrow={isTeam ? "Calendar collaborators" : "Calendar participants"} title={isTeam ? "Calendar collaborators" : "Contacts"} description={isTeam ? "People found in your synchronized Calendar events. This is not a stored organizational team." : "Temporary contacts derived from synchronized organizer and attendee display names."} /><div className="realtime-note"><strong>Calendar-backed collaborators refresh at your configured synchronization interval.</strong><span>Search filtering is immediate and local. Last synced above reflects the latest Calendar refresh.</span></div><section className="workspace-toolbar"><div className="segmented">{filters.map(filter => <button className={period === filter.value ? "active" : ""} type="button" aria-pressed={period === filter.value} onClick={() => setPeriod(filter.value)} key={filter.value}>{filter.label}</button>)}</div><label className="workspace-search"><Search size={16} /><input aria-label={"Search " + mode} placeholder={"Search " + mode} value={query} onChange={event => setQuery(event.target.value)} />{query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><X size={14} /></button>}</label></section><section className="workspace-panel"><div className="workspace-panel-head"><div><span className="eyebrow">Live Google Calendar data</span><h2>{period === "upcoming" ? "Upcoming collaborators" : period === "recent" ? "Recent collaborators" : "Historical collaborators"}</h2></div><span className="count-badge">{visible.length} results</span></div>{visible.length ? <div className="people-grid">{visible.map(person => <article key={person.name}><span className="person-avatar" data-seed={person.name.charCodeAt(0) % 4}>{person.name.split(/[ ]+/).slice(0, 2).map(part => part[0]).join("").toUpperCase()}</span><div><strong>{person.name}</strong><p>{person.meetings} shared {person.meetings === 1 ? "meeting" : "meetings"} in this period</p>{period !== "upcoming" && person.mostRecent && <><small>Most recent: {person.mostRecent.title}</small><small>{formatEventDay(person.mostRecent)}</small>{person.mostRecent.eventUrl && <a className="source-event-link" href={person.mostRecent.eventUrl} target="_blank" rel="noopener noreferrer">Open source event <ExternalLink size={11} /></a>}</>}<small>{person.next ? "Next: " + formatEventDay(person.next) + " · " + person.next.title : "No upcoming shared meeting"}</small><em>From synchronized Calendar events</em></div></article>)}</div> : <div className="workspace-empty">{isTeam ? <UsersRound size={25} /> : <UserRound size={25} />}<strong>{emptyTitle}</strong><p>{emptyText}</p>{query && <button className="secondary-action" type="button" onClick={() => setQuery("")}>Clear search</button>}</div>}</section></WorkspaceFrame>;
}
