import Sidebar from "@/components/layout/Sidebar";
import MobileHeader from "@/components/layout/MobileHeader";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import StatsGrid from "@/components/dashboard/StatsGrid";
import MiniCalendar from "@/components/dashboard/MiniCalendar";
import UpcomingMeetings from "@/components/dashboard/UpcomingMeetings";
import TodaySchedule from "@/components/dashboard/TodaySchedule";
import MeetingTypes from "@/components/dashboard/MeetingTypes";

export default function Home() {
  return <div className="app-shell"><Sidebar /><MobileHeader /><main><DashboardHeader /><WelcomeBanner /><StatsGrid /><div className="dashboard-grid"><UpcomingMeetings /><MiniCalendar /><MeetingTypes /><TodaySchedule /></div></main></div>;
}
