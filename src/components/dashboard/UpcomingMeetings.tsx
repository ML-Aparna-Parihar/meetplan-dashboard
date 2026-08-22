import { MoreHorizontal } from "lucide-react";
import { upcomingMeetings } from "@/data/dashboard";

export default function UpcomingMeetings() {
  return <section className="panel meetings-panel"><div className="panel-head"><div><span className="eyebrow">Your meetings</span><h2>Upcoming meetings</h2></div><a href="#">View all</a></div><div className="meeting-list">{upcomingMeetings.map(m => <article key={m.id}><div className="avatar" style={{ background: m.color }}>{m.initials}</div><div className="meeting-name"><strong>{m.title}</strong><span>with {m.attendee}</span></div><div className="meeting-date"><strong>{m.date}</strong><span>{m.time} · {m.duration}</span></div><button aria-label={`Options for ${m.title}`}><MoreHorizontal size={19} /></button></article>)}</div></section>;
}
