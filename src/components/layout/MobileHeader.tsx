"use client";
import { CalendarCheck2, LogOut, Menu, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { connectGoogleCalendar, disconnectGoogleCalendar } from "@/app/actions/auth";
import NotificationButton from "@/components/dashboard/NotificationButton";
import { Logo } from "./Sidebar";
export default function MobileHeader({connected,searchQuery,onSearchChange}:{connected:boolean;searchQuery:string;onSearchChange:(value:string)=>void}){
 const [menuOpen,setMenuOpen]=useState(false);const [searchOpen,setSearchOpen]=useState(false);
 useEffect(()=>{function onEscape(event:KeyboardEvent){if(event.key==="Escape"){setMenuOpen(false);setSearchOpen(false);}}document.addEventListener("keydown",onEscape);return()=>document.removeEventListener("keydown",onEscape);},[]);
 function closeMenu(){setMenuOpen(false);}
 return <><header className="mobile-header"><Logo/><div><button aria-label="Search meetings" aria-expanded={searchOpen} onClick={()=>setSearchOpen(value=>!value)}><Search size={19}/></button><NotificationButton connected={connected}/><form action={connected?disconnectGoogleCalendar:connectGoogleCalendar}><button aria-label={connected?"Sign out of Google":"Connect Google Calendar"}>{connected?<LogOut size={19}/>:<CalendarCheck2 size={19}/>}</button></form><button aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={()=>setMenuOpen(value=>!value)}>{menuOpen?<X/>:<Menu/>}</button></div></header>{searchOpen&&<div className="mobile-search"><Search size={16}/><input autoFocus aria-label="Search upcoming meetings" placeholder="Search meetings..." value={searchQuery} onChange={(event)=>onSearchChange(event.target.value)}/>{searchQuery&&<button aria-label="Clear meeting search" onClick={()=>onSearchChange("")}><X size={15}/></button>}</div>}{menuOpen&&<nav className="mobile-menu" aria-label="Mobile navigation"><a href="#dashboard-top" onClick={closeMenu}>Dashboard</a><a href="#upcoming-meetings" onClick={closeMenu}>Meetings</a><a href="#calendar" onClick={closeMenu}>Calendar</a><a href="#meeting-types" onClick={closeMenu}>Meeting Types</a><span aria-disabled="true">Settings <small>Preview only</small></span></nav>}</>;
}
