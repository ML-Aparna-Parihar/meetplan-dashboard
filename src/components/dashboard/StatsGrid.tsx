import { ArrowUpRight } from "lucide-react";
import { statistics } from "@/data/dashboard";

export default function StatsGrid() {
  return <section className="stats-grid" aria-label="Meeting statistics">{statistics.map(({ label, value, trend, icon: Icon, tone }) => <article className={`stat-card ${tone}`} key={label}><div className="stat-top"><span><Icon size={18} /></span><ArrowUpRight size={16} /></div><strong>{value}</strong><h3>{label}</h3><p>{trend}</p></article>)}</section>;
}
