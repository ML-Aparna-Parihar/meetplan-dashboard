"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarDays, ExternalLink, FileText, Search, UserRound, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { workspaceNavigation } from "@/components/layout/Sidebar";
import type { CalendarEvent } from "@/types/calendar";

type ResultType = "page" | "meeting" | "collaborator";
type SearchResult = { key: string; label: string; detail: string; href: string; external?: boolean; type: ResultType; collaboratorPeriod?: "upcoming" | "recent" | "history" };
type SearchGroup = { label: string; type: ResultType; results: SearchResult[] };

export default function WorkspaceSearch({ events, user, compact = false }: { events: CalendarEvent[]; user?: { name?: string | null; email?: string | null }; compact?: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function close(event: PointerEvent) { if (!ref.current?.contains(event.target as Node)) setOpen(false); }
    function escape(event: KeyboardEvent) { if (event.key === "Escape") { setOpen(false); setActiveIndex(-1); } }
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", escape); };
  }, []);

  const groups = useMemo<SearchGroup[]>(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (!normalized) return [];
    const pages: SearchResult[] = workspaceNavigation.filter(item => (item.label + " workspace page").toLocaleLowerCase().includes(normalized)).slice(0, 4).map(item => ({ key: "page-" + item.href, label: item.label, detail: "Workspace page", href: item.href, type: "page" }));
    const meetings: SearchResult[] = events.filter(event => (event.title + " " + (event.organizer || "")).toLocaleLowerCase().includes(normalized)).slice(0, 5).map(event => ({ key: "meeting-" + event.id, label: event.title, detail: event.organizer || "Google Calendar meeting", href: event.eventUrl || "/meetings", external: Boolean(event.eventUrl), type: "meeting" }));
    const self = new Set([user?.name, user?.email].filter(Boolean).map(value => value!.trim().toLocaleLowerCase()));
    const people = new Map<string, CalendarEvent[]>();
    events.filter(event => event.selfResponseStatus !== "declined").forEach(event => {
      [event.organizer, ...event.attendees.map(attendee => attendee.name)].filter((name): name is string => Boolean(name && name !== "Guest" && !self.has(name.trim().toLocaleLowerCase()))).forEach(name => people.set(name, [...(people.get(name) || []), event]));
    });
    const now = new Date();
    const boundary = new Date(now); boundary.setDate(now.getDate() - 90);
    const collaborators: SearchResult[] = [...people.entries()].filter(([name]) => name.toLocaleLowerCase().includes(normalized)).slice(0, 4).map(([name, shared]) => {
      const period = shared.some(event => new Date(event.end) > now) ? "upcoming" : shared.some(event => new Date(event.start) >= boundary) ? "recent" : "history";
      return { key: "collaborator-" + name, label: name, detail: period === "upcoming" ? "Upcoming Calendar collaborator" : period === "recent" ? "Recent Calendar collaborator" : "Historical Calendar collaborator", href: "/team", type: "collaborator", collaboratorPeriod: period };
    });
    const grouped: SearchGroup[] = [{ label: "Pages", type: "page", results: pages }, { label: "Meetings", type: "meeting", results: meetings }, { label: "Collaborators", type: "collaborator", results: collaborators }];
    return grouped.filter(group => group.results.length);
  }, [events, query, user]);

  const flatResults = groups.flatMap(group => group.results);
  function activate(result: SearchResult) {
    setOpen(false);
    setActiveIndex(-1);
    if (result.type === "collaborator") {
      try { sessionStorage.setItem("meetplan-collaborator-search", JSON.stringify({ name: result.label, period: result.collaboratorPeriod })); } catch {}
    }
    if (result.external) window.open(result.href, "_blank", "noopener,noreferrer");
    else router.push(result.href);
  }
  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") { event.preventDefault(); setOpen(true); setActiveIndex(index => Math.min(index + 1, flatResults.length - 1)); }
    if (event.key === "ArrowUp") { event.preventDefault(); setActiveIndex(index => Math.max(index - 1, 0)); }
    if (event.key === "Enter" && activeIndex >= 0 && flatResults[activeIndex]) { event.preventDefault(); activate(flatResults[activeIndex]); }
    if (event.key === "Escape") { setOpen(false); setActiveIndex(-1); }
  }

  let resultIndex = -1;
  return <div className={"global-search " + (compact ? "compact-search" : "")} ref={ref}><label><Search size={16} /><input role="combobox" aria-autocomplete="list" aria-label="Search workspace, meetings, and collaborators" aria-controls="workspace-search-results" aria-expanded={open} aria-activedescendant={activeIndex >= 0 ? "workspace-result-" + activeIndex : undefined} placeholder="Search workspace..." value={query} onKeyDown={onKeyDown} onFocus={() => query.trim() && setOpen(true)} onChange={event => { setQuery(event.target.value); setOpen(Boolean(event.target.value.trim())); setActiveIndex(-1); }} />{query && <button type="button" aria-label="Clear workspace search" onClick={() => { setQuery(""); setOpen(false); setActiveIndex(-1); }}><X size={14} /></button>}</label>{open && <div className="global-search-results" id="workspace-search-results" role="listbox" aria-label="Workspace search results">{groups.length ? groups.map(group => <section className={"search-group " + group.type} key={group.type}><h3><ResultIcon type={group.type} />{group.label}</h3>{group.results.map(result => { resultIndex += 1; const index = resultIndex; return <button id={"workspace-result-" + index} className={activeIndex === index ? "selected" : ""} type="button" role="option" aria-selected={activeIndex === index} onMouseEnter={() => setActiveIndex(index)} onClick={() => activate(result)} key={result.key}><ResultIcon type={result.type} /><span><strong>{result.label}</strong><em>{result.detail}</em></span>{result.external && <ExternalLink size={12} />}</button>; })}</section>) : <div className="global-no-results"><Search size={20} /><strong>No matching workspace results</strong><span>Try a page, meeting, or collaborator name.</span></div>}</div>}</div>;
}

function ResultIcon({ type }: { type: ResultType }) {
  return type === "collaborator" ? <UserRound size={15} /> : type === "meeting" ? <CalendarDays size={15} /> : <FileText size={15} />;
}
