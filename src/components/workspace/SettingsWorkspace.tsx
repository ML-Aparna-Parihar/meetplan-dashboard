"use client";

import { useEffect, useState } from "react";
import { RotateCcw, Save, Settings2 } from "lucide-react";
import WorkspaceFrame from "./WorkspaceFrame";
import PageHeader from "./PageHeader";
import { HOURLY_RATE_KEY, REFRESH_INTERVAL_KEY } from "@/lib/local-settings";
import type { CalendarResult } from "@/types/calendar";

export default function SettingsWorkspace({ user, calendar }: { user?: { name?: string | null; email?: string | null }; calendar?: CalendarResult }) {
  const [rate, setRate] = useState("");
  const [refresh, setRefresh] = useState("60");
  const [message, setMessage] = useState("");
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        setRate(localStorage.getItem(HOURLY_RATE_KEY) || "");
        setRefresh(localStorage.getItem(REFRESH_INTERVAL_KEY) || "60");
      } catch {}
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  function save() {
    const numericRate = Number(rate);
    const numericRefresh = Number(refresh);
    if (rate.trim() !== "" && (!Number.isFinite(numericRate) || numericRate < 0)) { setMessage("Hourly rate must be a non-negative number."); return; }
    if (![60, 120, 300].includes(numericRefresh)) { setMessage("Choose a supported refresh interval."); return; }
    try {
      if (rate.trim() === "") localStorage.removeItem(HOURLY_RATE_KEY); else localStorage.setItem(HOURLY_RATE_KEY, String(numericRate));
      localStorage.setItem(REFRESH_INTERVAL_KEY, String(numericRefresh));
      setMessage("Settings saved on this device.");
    } catch { setMessage("This browser could not save your settings."); }
  }
  function reset() {
    setRate(""); setRefresh("60");
    try { localStorage.removeItem(HOURLY_RATE_KEY); localStorage.removeItem(REFRESH_INTERVAL_KEY); } catch {}
    setMessage("Settings reset.");
  }
  return <WorkspaceFrame user={user} calendar={calendar}><PageHeader eyebrow="Preferences" title="Settings" description="Control device-local calculations and synchronization preferences." /><section className="workspace-panel settings-page"><div className="local-note"><Settings2 size={16} /><div><strong>Device-local settings</strong><span>These values stay in this browser and are never sent to Google.</span></div></div><label><span>Hourly rate for Estimated Revenue (₹)</span><input type="number" inputMode="decimal" min="0" step="0.01" value={rate} onChange={event => { setRate(event.target.value); setMessage(""); }} placeholder="Not configured" /></label><label><span>Automatic Calendar refresh</span><select value={refresh} onChange={event => setRefresh(event.target.value)}><option value="60">Every 60 seconds</option><option value="120">Every 2 minutes</option><option value="300">Every 5 minutes</option></select></label><div className="form-actions"><button className="secondary-action" type="button" onClick={reset}><RotateCcw size={14} />Reset settings</button><button className="primary-action" type="button" onClick={save}><Save size={14} />Save settings</button></div><p className="form-message" aria-live="polite">{message}</p></section></WorkspaceFrame>;
}
