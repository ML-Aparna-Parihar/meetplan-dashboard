import { ArrowUpRight } from "lucide-react";

export default function WelcomeBanner() {
  return <section className="welcome"><div><span className="eyebrow">Good morning, Aparna</span><h2>Welcome back! <span>👋</span></h2><p>You have <strong>3 meetings</strong> scheduled today. Let&apos;s make every conversation count.</p><a href="#schedule">View today&apos;s schedule <ArrowUpRight size={15} /></a></div><div className="city" aria-hidden="true"><i className="sun" /><i className="building b1" /><i className="building b2" /><i className="building b3" /><i className="building b4" /><i className="building b5" /><i className="ground" /></div></section>;
}
