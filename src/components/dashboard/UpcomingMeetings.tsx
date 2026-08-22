import { ExternalLink, Inbox, SearchX, Video, X } from "lucide-react";
import CalendarState from "./CalendarState";
import { formatEventDay, formatEventTime } from "@/lib/event-format";
import type { CalendarEvent, CalendarResult } from "@/types/calendar";

interface UpcomingMeetingsProps {
  calendar?: CalendarResult;
  connected: boolean;
  events: CalendarEvent[];
  searchQuery: string;
  onClearSearch: () => void;
  filter: "all" | "pending";
  onClearFilter: () => void;
}

export default function UpcomingMeetings({ calendar, connected, events, searchQuery, onClearSearch, filter, onClearFilter }: UpcomingMeetingsProps) {
  const hasSearch = searchQuery.trim().length > 0;
  const pendingOnly = filter === "pending";
  return <section className="panel meetings-panel" id="upcoming-meetings"><div className="panel-head"><div><span className="eyebrow">{pendingOnly ? "Awaiting your reply" : "Your meetings"}</span><h2>{pendingOnly ? "Pending Invitations" : "Upcoming Meetings"}</h2></div>{pendingOnly ? <button className="filter-chip" type="button" onClick={onClearFilter}>Pending only <X size={12} /></button> : connected && events.length > 0 && <span className="sync-label">Google Calendar</span>}</div>{events.length === 0 ? hasSearch ? <div className="search-empty"><SearchX size={24} /><strong>No meetings match “{searchQuery.trim()}”</strong><span>Try another title or organizer.</span><button type="button" onClick={onClearSearch}>Clear search</button></div> : pendingOnly ? <div className="search-empty"><Inbox size={24} /><strong>No pending invitations</strong><span>You have replied to every upcoming invitation.</span><button type="button" onClick={onClearFilter}>Show all meetings</button></div> : <CalendarState result={calendar} connected={connected} /> : <div className="meeting-list">{events.map(event => <article key={event.id}><div className="meeting-time"><strong>{formatEventTime(event)}</strong><span>{formatEventDay(event)}</span></div><span className="platform-icon"><Video size={15} /></span><div className="meeting-name"><strong title={event.title}>{event.title}</strong><span>{event.organizer || event.location || (event.isAllDay ? "All-day event" : "Google Calendar")}</span></div><div className="guest-stack">{event.attendees.slice(0, 2).map((guest, index) => <span title={guest.name} style={{ background: index ? "#d9b08a" : "#5f886d" }} key={event.id + "-" + guest.name}>{guest.initials}</span>)}</div>{event.meetingUrl || event.eventUrl ? <a className="join-button" href={event.meetingUrl || event.eventUrl} target="_blank" rel="noopener noreferrer" aria-label={(event.meetingUrl ? "Join " : "Open ") + event.title + " in Google Calendar"}>{event.meetingUrl ? "Join" : "Open"}<ExternalLink size={10} /></a> : <span />}</article>)}</div>}</section>;
}
