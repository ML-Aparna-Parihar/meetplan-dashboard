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
import CalendarSyncStatus from "./CalendarSyncStatus";
import { isEventToday } from "@/lib/event-format";
import { meetingHoursBreakdown, pendingInvitationEvents, upcomingEvents, weeklyEventCounts } from "@/lib/calendar-metrics";
import type { CalendarResult } from "@/types/calendar";

interface DashboardShellProps {
  user?: { name?: string | null; email?: string | null };
  calendar?: CalendarResult;
}

export default function DashboardShell({ user, calendar }: DashboardShellProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [meetingFilter, setMeetingFilter] = useState<"all" | "pending">("all");
  const connected = Boolean(user);
  const events = useMemo(() => calendar?.events || [], [calendar?.events]);
  const realUpcomingEvents = useMemo(() => upcomingEvents(events), [events]);
  const pendingEvents = useMemo(() => pendingInvitationEvents(events), [events]);
  const todayEvents = events.filter((event) => isEventToday(event));
  const hoursBreakdown = meetingHoursBreakdown(events);
  const previousHoursBreakdown = meetingHoursBreakdown(events, -1);
  const weeklyCounts = weeklyEventCounts(events);
  const selectedEvents = meetingFilter === "pending" ? pendingEvents : realUpcomingEvents;
  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase();
    if (!query) return selectedEvents;
    return selectedEvents.filter((event) => (event.title + " " + (event.organizer || event.location || "Google Calendar")).toLocaleLowerCase().includes(query));
  }, [searchQuery, selectedEvents]);

  function showMeetings(filter: "all" | "pending") {
    setMeetingFilter(filter);
    window.setTimeout(() => document.getElementById("upcoming-meetings")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }), 0);
  }

  return <div className="app-shell"><Sidebar user={user} /><MobileHeader connected={connected} events={events} user={user} /><main id="dashboard-top"><DashboardHeader user={user} connected={connected} events={events} /><div className="dashboard-grid"><div className="main-column"><WelcomeBanner todayCount={todayEvents.length} connected={connected} /><CalendarSyncStatus connected={connected} status={calendar?.status} message={calendar?.message} /><StatsGrid connected={connected} upcomingCount={realUpcomingEvents.length} pendingCount={pendingEvents.length} bookedHours={hoursBreakdown.hours} previousMonthHours={previousHoursBreakdown.hours} hoursBreakdown={hoursBreakdown} weeklyCounts={weeklyCounts} onShowMeetings={showMeetings} /><UpcomingMeetings calendar={calendar} connected={connected} events={filteredEvents} totalCount={selectedEvents.length} searchQuery={searchQuery} onSearchChange={setSearchQuery} onClearSearch={() => setSearchQuery("")} filter={meetingFilter} onClearFilter={() => setMeetingFilter("all")} /><MeetingTypes /></div><aside className="right-column"><MiniCalendar events={events} connected={connected} todayCount={todayEvents.length} /><TodaySchedule events={todayEvents} connected={connected} /></aside></div></main></div>;
}
