"use client";
import { Bell, Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Sidebar";

export default function MobileHeader() {
  const [open, setOpen] = useState(false);
  return <><header className="mobile-header"><Logo /><div><button aria-label="Search"><Search size={19} /></button><button aria-label="Notifications"><Bell size={19} /></button><button aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div></header>
  {open && <nav className="mobile-menu"><a href="#">Overview</a><a href="#">Calendar</a><a href="#">Meetings</a><a href="#">Booking pages</a><a href="#">Settings</a></nav>}</>;
}
