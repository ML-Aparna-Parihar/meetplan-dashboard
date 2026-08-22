"use client";
import { Bell, CalendarCheck2, LogOut, Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { connectGoogleCalendar, disconnectGoogleCalendar } from "@/app/actions/auth";
import { Logo } from "./Sidebar";
export default function MobileHeader({ connected }: { connected: boolean }) {
 const [open, setOpen] = useState(false);
 return <><header className="mobile-header"><Logo /><div><button aria-label="Search"><Search size={19} /></button><button aria-label="Notifications"><Bell size={19} /></button><form action={connected ? disconnectGoogleCalendar : connectGoogleCalendar}><button aria-label={connected ? "Sign out of Google" : "Connect Google Calendar"}>{connected ? <LogOut size={19} /> : <CalendarCheck2 size={19} />}</button></form><button aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div></header>{open && <nav className="mobile-menu"><a href="#">Dashboard</a><a href="#">Calendar</a><a href="#">Meetings</a><a href="#">Meeting Types</a><a href="#">Settings</a></nav>}</>;
}
