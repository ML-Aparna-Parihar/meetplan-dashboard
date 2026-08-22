import { ExternalLink, Inbox, Search, SearchX, Video, X } from "lucide-react";
import CalendarState from "./CalendarState";
import { formatEventDay, formatEventTime } from "@/lib/event-format";
import type { CalendarEvent, CalendarResult } from "@/types/calendar";

interface UpcomingMeetingsProps {
  calendar?: CalendarResult;
  connected: boolean;
  events: CalendarEvent[];
  totalCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
  filter: "all" | "pending";
  onClearFilter: () => void;
}

export default function UpcomingMeetings({ calendar, connected, events, totalCount, searchQuery, onSearchChange, onClearSearch, filter, onClearFilter }: UpcomingMeetingsProps) {
  const hasSearch = searchQuery.trim().length > 0;
  const pendingOnly = filter === "pending";
  const resultLabel = hasSearch ? events.length + " matching of " + totalCount + " " + (pendingOnly ? "pending invitations" : "upcoming meetings") : totalCount + " " + (pendingOnly ? "pending invitations" : "upcoming meetings");
  return <section className="panel meetings-panel" id="upcoming-meetings"><div className="panel-head"><div><span className="eyebrow">{pendingOnly ? "Awaiting your reply" : "Live Google Calendar data"}</span><h2>{pendingOnly ? "Pending Invitations" : "Upcoming Meetings"}</h2></div>{pendingOnly && <button className="filter-chip" type="button" onClick={onClearFilter}>Pending only <X size={12} /></button>}</div><div className="meeting-filter-row"><label className="workspace-search"><Search size={15} /><input aria-label="Filter upcoming meetings" placeholder="Filter meetings by title or organizer" value={searchQuery} onChange={event => onSearchChange(event.target.value)} />{searchQuery && <button type="button" aria-label="Clear meeting filter" onClick={onClearSearch}><X size={14} /></button>}</label><span>{resultLabel}</span></div>{events.length === 0 ? hasSearch ? <div className="search-empty"><SearchX size={24} /><strong>No results found</strong><span>Try another title or organizer.</span><button type="button" onClick={onClearSearch}>Clear filter</button></div> : pendingOnly ? <div className="search-empty"><Inbox size={24} /><strong>No pending invitations</strong><span>You have replied to every upcoming invitation.</span><button type="button" onClick={onClearFilter}>Show all meetings</button></div> : <CalendarState result={calendar} connected={connected} /> : <div className="meeting-list">{events.map(event => <article key={event.id}><div className="meeting-time"><strong>{formatEventTime(event)}</strong><span>{formatEventDay(event)}</span></div><span className="platform-icon"><Video size={15} /></span><div className="meeting-name"><strong title={event.title}>{event.title}</strong><span>{event.organizer || event.location || (event.isAllDay ? "All-day event" : "Google Calendar")}</span></div><div className="guest-stack">{event.attendees.slice(0, 2).map((guest, index) => <span title={guest.name} style={{ background: index ? "var(--gold)" : "var(--teal)" }} key={event.id + "-" + guest.name}>{guest.initials}</span>)}</div>{event.meetingUrl || event.eventUrl ? <a className="join-button" href={event.meetingUrl || event.eventUrl} target="_blank" rel="noopener noreferrer" aria-label={(event.meetingUrl ? "Join " : "Open ") + event.title + " in Google Calendar"}>{event.meetingUrl ? "Join" : "Open"}<ExternalLink size={10} /></a> : <span />}</article>)}</div>}<p className="metric-clarity">Dashboard KPI cards always show total live values and are not changed by this local filter.</p></section>;
}
