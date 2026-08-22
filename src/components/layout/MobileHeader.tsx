"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck2, LogOut, Menu, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { connectGoogleCalendar, disconnectGoogleCalendar } from "@/app/actions/auth";
import NotificationButton from "@/components/dashboard/NotificationButton";
import WorkspaceSearch from "@/components/workspace/WorkspaceSearch";
import type { CalendarEvent } from "@/types/calendar";
import { Logo, workspaceNavigation } from "./Sidebar";

export default function MobileHeader({ connected, events = [], user }: { connected: boolean; events?: CalendarEvent[]; user?: { name?: string | null; email?: string | null } }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    function onEscape(event: KeyboardEvent) { if (event.key === "Escape") { setMenuOpen(false); setSearchOpen(false); } }
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, []);
  return <><header className="mobile-header"><Logo /><div><button type="button" aria-label="Search workspace" aria-expanded={searchOpen} onClick={() => setSearchOpen(value => !value)}><Search size={19} /></button><NotificationButton connected={connected} /><form action={connected ? disconnectGoogleCalendar : connectGoogleCalendar}><button aria-label={connected ? "Sign out of Google" : "Connect Google Calendar"}>{connected ? <LogOut size={19} /> : <CalendarCheck2 size={19} />}</button></form><button type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X /> : <Menu />}</button></div></header>{searchOpen && <div className="mobile-global-search"><WorkspaceSearch events={events} user={user} compact /></div>}{menuOpen && <nav className="mobile-menu" aria-label="Mobile navigation">{workspaceNavigation.map(item => <Link className={pathname === item.href ? "active" : ""} aria-current={pathname === item.href ? "page" : undefined} href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}</nav>}</>;
}
