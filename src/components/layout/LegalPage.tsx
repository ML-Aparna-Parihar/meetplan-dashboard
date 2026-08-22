import Link from "next/link";
import { ArrowLeft, CalendarCheck2 } from "lucide-react";

interface LegalSection {
  title: string;
  content: React.ReactNode;
}

export default function LegalPage({ eyebrow, title, intro, sections, currentPath }: { eyebrow: string; title: string; intro: string; sections: LegalSection[]; currentPath: "/privacy" | "/terms" }) {
  return <div className="legal-page"><header className="legal-header"><Link className="legal-brand" href="/" aria-label="MeetPlan dashboard"><span className="logo-mark"><CalendarCheck2 size={18} aria-hidden="true" /></span><strong>MeetPlan</strong></Link><Link className="legal-dashboard-link" href="/"><ArrowLeft size={15} aria-hidden="true" />Dashboard</Link></header><main className="legal-main"><div className="legal-hero"><p className="legal-eyebrow">{eyebrow}</p><h1>{title}</h1><p>{intro}</p><time dateTime="2026-08-23">Last updated: August 23, 2026</time></div><article className="legal-card">{sections.map((section) => <section key={section.title}><h2>{section.title}</h2>{section.content}</section>)}</article></main><footer className="legal-footer"><span>© 2026 MeetPlan</span><nav aria-label="Legal navigation"><Link aria-current={currentPath === "/privacy" ? "page" : undefined} href="/privacy">Privacy</Link><Link aria-current={currentPath === "/terms" ? "page" : undefined} href="/terms">Terms</Link><Link href="/">Dashboard</Link></nav></footer></div>;
}
