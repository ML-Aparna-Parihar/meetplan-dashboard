"use client";

import { useMemo, useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import MobileHeader from "@/components/layout/MobileHeader";
import DashboardHeader from "./DashboardHeader";
import WelcomeBanner from "./WelcomeBanner";
import StatsGrid from "./StatsGrid";
import MiniCalendar from "./MiniCalendar";
import UpcomingMeetings from "./UpcomingMeetings";
import TodaySchedule from "./TodaySchedule";
import MeetingTypes from "./MeetingTypes";
import { isEventToday } from "@/lib/event-format";
import type { CalendarResult } from "@/types/calendar";

interface DashboardShellProps {
  user?: { name?: string | null; email?: string | null };
  calendar?: CalendarResult;
}

export default function DashboardShell({ user, calendar }: DashboardShellProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const connected = Boolean(user);
  const events = calendar?.events || [];
  const todayEvents = events.filter((event) => isEventToday(event));
  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase();
    if (!query) return events;
    return events.filter((event) => `${event.title} ${event.organizer || event.location || "Google Calendar"}`.toLocaleLowerCase().includes(query));
  }, [events, searchQuery]);

  return <div className="app-shell"><Sidebar user={user} /><MobileHeader connected={connected} searchQuery={searchQuery} onSearchChange={setSearchQuery} /><main id="dashboard-top"><DashboardHeader user={user} connected={connected} searchQuery={searchQuery} onSearchChange={setSearchQuery} /><div className="dashboard-grid"><div className="main-column"><WelcomeBanner todayCount={todayEvents.length} connected={connected} /><StatsGrid upcomingCount={connected && calendar?.status !== "reconnect_required" ? events.length : undefined} /><UpcomingMeetings calendar={calendar} connected={connected} events={filteredEvents} searchQuery={searchQuery} onClearSearch={() => setSearchQuery("")} /><MeetingTypes /></div><aside className="right-column"><MiniCalendar events={events} connected={connected} todayCount={todayEvents.length} /><TodaySchedule events={todayEvents} connected={connected} /></aside></div></main></div>;
}
