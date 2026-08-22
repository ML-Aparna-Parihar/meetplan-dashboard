import { Bell, Plus, Search } from "lucide-react";

export default function DashboardHeader() {
  return <header className="dashboard-header"><div><h1>Dashboard</h1><p>Here&apos;s what&apos;s happening with your meetings.</p></div><div className="header-actions"><label className="search"><Search size={17} /><input aria-label="Search" placeholder="Search anything..." /></label><button className="icon-button notification" aria-label="Notifications"><Bell size={19} /><i /></button><div className="avatar">AS</div><button className="primary"><Plus size={18} />New meeting</button></div></header>;
}
