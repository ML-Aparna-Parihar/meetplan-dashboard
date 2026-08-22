"use client";

import { CalendarCheck2, CalendarDays, LogOut } from "lucide-react";
import { connectGoogleCalendar, disconnectGoogleCalendar } from "@/app/actions/auth";
import { userInitials } from "@/lib/event-format";
import type { CalendarEvent } from "@/types/calendar";
import WorkspaceSearch from "@/components/workspace/WorkspaceSearch";
import NotificationButton from "./NotificationButton";

export default function DashboardHeader({ user, connected, events }: { user?: { name?: string | null; email?: string | null }; connected: boolean; events: CalendarEvent[] }) {
  return <header className="dashboard-header"><WorkspaceSearch events={events} user={user} /><div className="header-actions"><a className="icon-button header-calendar-link" href="#calendar" aria-label="Go to calendar"><CalendarDays size={18} /></a><NotificationButton connected={connected} />{user ? <><div className="profile-control"><div className="avatar">{userInitials(user.name, user.email)}</div><span><strong>{user.name || "Google user"}</strong><small>{user.email}</small></span></div><form action={disconnectGoogleCalendar}><button className="disconnect-button" aria-label="Sign out of Google"><LogOut size={15} />Sign out</button></form></> : <form action={connectGoogleCalendar}><button className="connect-button"><CalendarCheck2 size={16} />Connect Google Calendar</button></form>}</div></header>;
}
