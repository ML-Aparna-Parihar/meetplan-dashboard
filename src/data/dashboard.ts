import { BriefcaseBusiness, Clock3, Coffee, DollarSign, Users, Video } from "lucide-react";
import type { Meeting, MeetingType, ScheduleItem, Statistic } from "@/types/dashboard";

export const statistics: Statistic[] = [
  { label: "Upcoming meetings", value: "8", trend: "+12% this week", icon: Video, tone: "green" },
  { label: "Pending invitations", value: "3", trend: "2 need a reply", icon: Users, tone: "yellow" },
  { label: "Hours booked", value: "24.5", trend: "+4.5 from last week", icon: Clock3, tone: "blue" },
  { label: "Revenue", value: "$2,480", trend: "+18% this month", icon: DollarSign, tone: "rose" },
];

export const upcomingMeetings: Meeting[] = [
  { id: 1, title: "Product strategy call", attendee: "Olivia Martin", date: "Today", time: "10:00 AM", duration: "45 min", color: "#5f886d", initials: "OM" },
  { id: 2, title: "Design sync", attendee: "Noah Williams", date: "Today", time: "1:30 PM", duration: "30 min", color: "#d79a66", initials: "NW" },
  { id: 3, title: "Client onboarding", attendee: "Emma Thompson", date: "Tomorrow", time: "9:00 AM", duration: "60 min", color: "#7585ad", initials: "ET" },
  { id: 4, title: "Weekly catch-up", attendee: "Liam Chen", date: "Aug 25", time: "3:00 PM", duration: "30 min", color: "#9a728f", initials: "LC" },
];

export const todaySchedule: ScheduleItem[] = [
  { time: "10:00", title: "Product strategy call", detail: "with Olivia Martin", color: "#5f886d" },
  { time: "13:30", title: "Design sync", detail: "with Noah Williams", color: "#d79a66" },
  { time: "16:00", title: "Team retrospective", detail: "MeetPlan team", color: "#7585ad" },
];

export const meetingTypes: MeetingType[] = [
  { title: "30 Minute Meeting", duration: "30 min", icon: Video, color: "#dce9df" },
  { title: "Coffee Chat", duration: "20 min", icon: Coffee, color: "#f3e5cc" },
  { title: "Project Review", duration: "45 min", icon: BriefcaseBusiness, color: "#e2e6f1" },
];
