import { ArrowUpRight, Plus } from "lucide-react";
import { meetingTypes } from "@/data/dashboard";

export default function MeetingTypes() {
  return <section className="meeting-types"><div className="section-title"><div><span className="eyebrow">Book your time</span><h2>Meeting types</h2></div><button><Plus size={16} />Create new</button></div><div className="type-grid">{meetingTypes.map(({ title, duration, icon: Icon, color }) => <article key={title}><span className="type-icon" style={{ background: color }}><Icon size={19} /></span><div><strong>{title}</strong><small>{duration} · One-on-one</small></div><button aria-label={`Open ${title}`}><ArrowUpRight size={18} /></button></article>)}</div></section>;
}
