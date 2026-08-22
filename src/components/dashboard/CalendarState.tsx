import { CalendarX2, RefreshCw } from "lucide-react";
import { connectGoogleCalendar } from "@/app/actions/auth";
import type { CalendarResult } from "@/types/calendar";

export default function CalendarState({ result, connected }: { result?: CalendarResult; connected: boolean }) {
  const healthy = connected && (result?.status === "connected" || result?.status === "empty");
  const message = healthy ? "No upcoming events on your primary calendar." : result?.message || (connected ? "Calendar synchronization needs attention." : "Connect your Google Calendar to display real upcoming events here.");
  const title = healthy ? "No upcoming events" : connected || result ? "Calendar needs attention" : "Your calendar, in one place";
  return <div className="calendar-state"><span><CalendarX2 size={20} /></span><strong>{title}</strong><p>{message}</p>{!healthy && <form action={connectGoogleCalendar}><button><RefreshCw size={14} />{connected || result ? "Reconnect calendar" : "Connect Google Calendar"}</button></form>}</div>;
}
