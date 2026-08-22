import Sidebar from "@/components/layout/Sidebar";
import MobileHeader from "@/components/layout/MobileHeader";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import StatsGrid from "@/components/dashboard/StatsGrid";
import MiniCalendar from "@/components/dashboard/MiniCalendar";
import UpcomingMeetings from "@/components/dashboard/UpcomingMeetings";
import TodaySchedule from "@/components/dashboard/TodaySchedule";
import MeetingTypes from "@/components/dashboard/MeetingTypes";
import { auth } from "@/auth";
import { isEventToday } from "@/lib/event-format";
export const dynamic = "force-dynamic";
export default async function Home({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
 const session = await auth();
 const { error } = await searchParams;
 const connected = Boolean(session?.user);
 const calendar = session?.calendar || (error ? { status: "permission_denied" as const, events: [], message: "Google Calendar access was not granted. You can reconnect when you are ready." } : undefined);
 const events = calendar?.events || [];
 const todayEvents = events.filter((event) => isEventToday(event));
 const user = session?.user ? { name: session.user.name, email: session.user.email } : undefined;
 return <div className="app-shell"><Sidebar user={user} /><MobileHeader connected={connected} /><main><DashboardHeader user={user} /><div className="dashboard-grid"><div className="main-column"><WelcomeBanner todayCount={todayEvents.length} connected={connected} /><StatsGrid upcomingCount={connected && calendar?.status !== "reconnect_required" ? events.length : undefined} /><UpcomingMeetings calendar={calendar} connected={connected} /><MeetingTypes /></div><aside className="right-column"><MiniCalendar events={events} connected={connected} todayCount={todayEvents.length} /><TodaySchedule events={todayEvents} connected={connected} /></aside></div></main></div>;
}
