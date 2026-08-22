import { BarChart3, CalendarRange, Clock3, TrendingUp } from "lucide-react";
import WorkspaceFrame from "@/components/workspace/WorkspaceFrame";
import PageHeader from "@/components/workspace/PageHeader";
import { formatHours, meetingHoursBreakdown, weeklyEventCounts } from "@/lib/calendar-metrics";
import { getWorkspaceSession } from "@/lib/workspace-session";

export const dynamic = "force-dynamic";
const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default async function AnalyticsPage() {
  const { user, calendar } = await getWorkspaceSession();
  const events = calendar?.events || [];
  const now = new Date();
  const monthEvents = events.filter(event => { const date = new Date(event.start); return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth(); });
  const meetingHours = meetingHoursBreakdown(events);
  const weekday = dayLabels.map((_, index) => monthEvents.filter(event => new Date(event.start).getDay() === index).length);
  const weekly = weeklyEventCounts(events);
  const responses = [
    { label: "Accepted", value: events.filter(event => event.selfResponseStatus === "accepted").length, color: "var(--teal)" },
    { label: "Pending", value: events.filter(event => event.selfResponseStatus === "needsAction").length, color: "var(--gold)" },
    { label: "Tentative", value: events.filter(event => event.selfResponseStatus === "tentative").length, color: "var(--indigo)" },
  ];
  const busiestValue = Math.max(...weekday, 0);
  const busiest = busiestValue ? dayLabels[weekday.indexOf(busiestValue)] : "No meeting data";
  return <WorkspaceFrame user={user} calendar={calendar}><PageHeader eyebrow="Calculated insights" title="Analytics" description="Accessible summaries calculated from sanitized, read-only Google Calendar events." /><section className="workspace-card-grid analytics-cards"><article><span><CalendarRange /></span><small>Meetings this month</small><strong>{user ? meetingHours.includedMeetings : "—"}</strong><p>{user ? "Calculated from Calendar data" : "Connect Calendar for real data"}</p></article><article><span><Clock3 /></span><small>Hours this month</small><strong>{user ? formatHours(meetingHours.hours) + " h" : "—"}</strong><p>Timed events only</p></article><article><span><TrendingUp /></span><small>Busiest weekday</small><strong>{user ? busiest : "—"}</strong><p>{busiestValue ? busiestValue + " meetings this month" : "No activity yet"}</p></article></section><div className="analytics-layout"><Chart title="Meetings by weekday" labels={dayLabels} values={weekday} /><Chart title="Weekly activity" labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]} values={weekly} /><section className="workspace-panel response-chart"><div className="workspace-panel-head"><div><span className="eyebrow">Response status</span><h2>Invitation responses</h2></div><BarChart3 size={18} /></div>{responses.map(item => { const total = Math.max(responses.reduce((sum, response) => sum + response.value, 0), 1); return <div className="response-row" key={item.label}><span>{item.label}</span><div><i style={{ width: item.value / total * 100 + "%", background: item.color }} /></div><strong>{item.value}</strong></div>; })}<p className="chart-summary">Counts represent your own sanitized response status, not other attendees.</p></section></div></WorkspaceFrame>;
}

function Chart({ title, labels, values }: { title: string; labels: string[]; values: number[] }) {
  const maximum = Math.max(...values, 1);
  return <section className="workspace-panel css-chart"><span className="eyebrow">Calculated from Calendar data</span><h2>{title}</h2><div>{values.map((value, index) => <span key={labels[index]}><i style={{ height: Math.max(4, value / maximum * 100) + "%" }} /><small>{labels[index]}</small><em className="sr-only">{value} meetings</em></span>)}</div><p className="chart-summary">{values.reduce((sum, value) => sum + value, 0)} meetings represented</p></section>;
}
