import { ChevronLeft, ChevronRight } from "lucide-react";
const days = ["S","M","T","W","T","F","S"];
const dates = Array.from({ length: 35 }, (_, i) => i - 4);

export default function MiniCalendar() {
  return <section className="panel calendar-panel"><div className="panel-head"><div><span className="eyebrow">Calendar</span><h2>August 2026</h2></div><div><button aria-label="Previous month"><ChevronLeft size={17} /></button><button aria-label="Next month"><ChevronRight size={17} /></button></div></div><div className="calendar-grid">{days.map((d, i) => <b key={`${d}-${i}`}>{d}</b>)}{dates.map((date, i) => <button className={`${date < 1 ? "muted" : ""} ${date === 22 ? "selected" : ""} ${[24,27].includes(date) ? "has-event" : ""}`} key={i}>{date < 1 ? 31 + date : date}</button>)}</div><div className="calendar-note"><i /> 3 meetings today</div></section>;
}
