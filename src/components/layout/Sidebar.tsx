"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, CalendarCheck2, CalendarDays, Clock3, CreditCard, Grid2X2Check, LayoutDashboard, LogOut, Plug, Settings, ShieldCheck, Users } from "lucide-react";
import { userInitials } from "@/lib/event-format";

export const workspaceNavigation = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Clock3, label: "Meetings", href: "/meetings" },
  { icon: CalendarDays, label: "Calendar", href: "/calendar" },
  { icon: CalendarCheck2, label: "Availability", href: "/availability" },
  { icon: Grid2X2Check, label: "Meeting Types", href: "/meeting-types" },
  { icon: Users, label: "Contacts", href: "/contacts" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: Plug, label: "Integrations", href: "/integrations" },
  { icon: ShieldCheck, label: "Team", href: "/team" },
  { icon: CreditCard, label: "Billing", href: "/billing" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export function Logo() {
  return <Link className="logo" href="/" aria-label="MeetPlan dashboard"><span className="logo-mark"><CalendarCheck2 size={18} /></span><strong>MeetPlan</strong></Link>;
}

export default function Sidebar({ user }: { user?: { name?: string | null; email?: string | null } }) {
  const pathname = usePathname();
  return <aside className="sidebar"><Logo /><nav aria-label="Main navigation"><p className="nav-label">Workspace</p>{workspaceNavigation.map(({ icon: Icon, label, href }) => <Link className={pathname === href ? "active" : ""} aria-current={pathname === href ? "page" : undefined} href={href} key={label}><Icon size={16} />{label}</Link>)}</nav><div className="sidebar-bottom"><div className="upgrade"><span>✓</span><strong>Free workspace</strong><p>Calendar insights and local planning tools are included.</p><Link className="plan-link" href="/billing">View workspace details</Link></div><div className="account"><div className="avatar">{userInitials(user?.name, user?.email)}</div><div><strong>{user?.name || "Guest workspace"}</strong><small>{user?.email || "Calendar not connected"}</small></div>{user && <LogOut size={15} aria-hidden="true" />}</div></div></aside>;
}
