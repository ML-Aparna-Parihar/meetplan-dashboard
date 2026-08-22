import type { LucideIcon } from "lucide-react";

export interface Statistic {
  label: string;
  value: string;
  trend: string;
  icon: LucideIcon;
  tone: "green" | "yellow" | "blue" | "rose";
}

export interface Meeting {
  id: number;
  title: string;
  attendee: string;
  date: string;
  time: string;
  duration: string;
  color: string;
  initials: string;
}

export interface ScheduleItem {
  time: string;
  title: string;
  detail: string;
  color: string;
}

export interface MeetingType {
  title: string;
  duration: string;
  icon: LucideIcon;
  color: string;
}
