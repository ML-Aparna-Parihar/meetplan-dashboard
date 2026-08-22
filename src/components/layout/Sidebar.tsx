import { BarChart3, CalendarDays, CircleHelp, Clock3, LayoutDashboard, Link2, LogOut, Settings, Users } from "lucide-react";

const nav = [
  [LayoutDashboard, "Overview"], [CalendarDays, "Calendar"], [Clock3, "Meetings"],
  [Users, "Contacts"], [Link2, "Booking pages"], [BarChart3, "Analytics"],
];

export function Logo() {
  return <div className="logo"><span className="logo-mark"><i /><i /><i /></span><strong>MeetPlan</strong></div>;
}

export default function Sidebar() {
  return <aside className="sidebar">
    <Logo />
    <nav aria-label="Main navigation">
      <p className="nav-label">Workspace</p>
      {nav.map(([Icon, label], index) => <a className={index === 0 ? "active" : ""} href="#" key={label as string}><Icon size={17} />{label as string}</a>)}
      <p className="nav-label second">Account</p>
      <a href="#"><Settings size={17} />Settings</a><a href="#"><CircleHelp size={17} />Help center</a>
    </nav>
    <div className="sidebar-bottom">
      <div className="upgrade"><span>✨</span><strong>Unlock more time</strong><p>Upgrade for unlimited event types and team features.</p><button>View plans</button></div>
      <div className="account"><div className="avatar">AS</div><div><strong>Aparna S.</strong><small>aparna@example.com</small></div><LogOut size={16} /></div>
    </div>
  </aside>;
}
