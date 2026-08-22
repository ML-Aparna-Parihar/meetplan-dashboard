import { Plus } from "lucide-react";
import { todaySchedule } from "@/data/dashboard";

export default function TodaySchedule() {
  return <section className="panel schedule-panel" id="schedule"><div className="panel-head"><div><span className="eyebrow">Saturday, August 22</span><h2>Today&apos;s schedule</h2></div><button aria-label="Add schedule item"><Plus size={18} /></button></div><div className="timeline">{todaySchedule.map(item => <article key={item.time}><time>{item.time}</time><i style={{ background: item.color }} /><div><strong>{item.title}</strong><span>{item.detail}</span></div></article>)}</div><button className="outline-button">Open full calendar</button></section>;
}
