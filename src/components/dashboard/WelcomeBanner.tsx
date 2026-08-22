import { ArrowUpRight } from "lucide-react";
import LocalGreeting from "./LocalGreeting";

export default function WelcomeBanner({ todayCount, connected }: { todayCount: number; connected: boolean }) {
  return <section className="welcome"><div><span className="eyebrow"><LocalGreeting /></span><h2>Welcome back! <span>👋</span></h2><p>{connected ? <>You have <strong>{todayCount} {todayCount === 1 ? "meeting" : "meetings"}</strong> scheduled today.</> : <>Connect Google Calendar to see your real schedule and upcoming meetings.</>}</p><a href={connected ? "#schedule" : "#upcoming-meetings"}>{connected ? "View today's schedule" : "Connect your schedule"} <ArrowUpRight size={14} /></a></div><div className="city" aria-hidden="true"><i className="sun" /><i className="building b1" /><i className="building b2" /><i className="building b3" /><i className="building b4" /><i className="building b5" /><i className="ground" /></div></section>;
}
