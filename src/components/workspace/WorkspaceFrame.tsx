"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import MobileHeader from "@/components/layout/MobileHeader";
import CalendarSyncStatus from "@/components/dashboard/CalendarSyncStatus";
import WorkspaceSearch from "./WorkspaceSearch";
import type { CalendarResult } from "@/types/calendar";

export default function WorkspaceFrame({ user, calendar, children, className = "" }: { user?: { name?: string | null; email?: string | null }; calendar?: CalendarResult; children: ReactNode; className?: string }) {
  const connected = Boolean(user);
  const pathname = usePathname();
  const routeClass = "route-" + (pathname.split("/")[1] || "dashboard");
  const events = calendar?.events || [];
  return <div className="app-shell"><Sidebar user={user} /><MobileHeader connected={connected} events={events} user={user} /><main className={"workspace-main " + routeClass + " " + className} id="workspace-top"><div className="workspace-utility"><WorkspaceSearch events={events} user={user} /><CalendarSyncStatus connected={connected} status={calendar?.status} message={calendar?.message} /></div>{children}</main></div>;
}
