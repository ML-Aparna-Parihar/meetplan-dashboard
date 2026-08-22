import { BriefcaseBusiness, Clock3, Coffee, DollarSign, Users, Video } from "lucide-react";
import type { Meeting, MeetingType, ScheduleItem, Statistic } from "@/types/dashboard";
export const statistics: Statistic[] = [
 { label: "Upcoming Meetings", value: "8", trend: "+12% this week", icon: Video, tone: "green" },
 { label: "Pending Invitations", value: "3", trend: "2 need a reply", icon: Users, tone: "yellow" },
 { label: "Hours Booked", value: "24.5", trend: "+4.5 from last week", icon: Clock3, tone: "blue" },
 { label: "Revenue", value: "₹24,680", trend: "+18% this month", icon: DollarSign, tone: "rose" },
];
export const upcomingMeetings: Meeting[] = [
 { id: 1, title: "Product strategy call", attendee: "Gharpadharo", date: "Today", time: "10:00 AM", duration: "45 min", color: "#5f886d", initials: "OM", platform: "Meet", guests: ["OM", "AK"] },
 { id: 2, title: "Design sync", attendee: "Northstar Studio", date: "Today", time: "1:30 PM", duration: "30 min", color: "#d79a66", initials: "NW", platform: "Zoom", guests: ["NW", "RS"] },
 { id: 3, title: "Client onboarding", attendee: "Bright Labs", date: "Tomorrow", time: "9:00 AM", duration: "60 min", color: "#7585ad", initials: "ET", platform: "Meet", guests: ["ET", "JP"] },
 { id: 4, title: "Weekly catch-up", attendee: "MeetPlan team", date: "Aug 25", time: "3:00 PM", duration: "30 min", color: "#9a728f", initials: "LC", platform: "Zoom", guests: ["LC", "AS"] },
];
export const todaySchedule: ScheduleItem[] = [
 { time: "10:00", title: "Product strategy call", detail: "Gharpadharo · 45 min", color: "#5f886d", platform: "Meet" },
 { time: "13:30", title: "Design sync", detail: "Northstar Studio · 30 min", color: "#d79a66", platform: "Zoom" },
 { time: "16:00", title: "Team retrospective", detail: "MeetPlan team · 30 min", color: "#7585ad", platform: "Meet" },
];
export const meetingTypes: MeetingType[] = [
 { title: "30 Min Consultation", duration: "30 min · Google Meet", icon: Video, color: "#dce9df" },
 { title: "60 Min Strategy Call", duration: "60 min · Zoom", icon: BriefcaseBusiness, color: "#f3e5cc" },
 { title: "Quick Demo", duration: "15 min · Google Meet", icon: Coffee, color: "#e2e6f1" },
 { title: "Interview Session", duration: "45 min · Zoom", icon: Users, color: "#eee0e7" },
];
