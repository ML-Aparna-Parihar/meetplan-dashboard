"use client";

import { useEffect, useState } from "react";
import { Clock3, RotateCcw, Save } from "lucide-react";
import WorkspaceFrame from "./WorkspaceFrame";
import PageHeader from "./PageHeader";
import { AVAILABILITY_KEY } from "@/lib/local-settings";
import type { CalendarResult } from "@/types/calendar";

const labels = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
type DaySetting = { enabled: boolean; start: string; end: string };
const defaults: DaySetting[] = labels.map((_, index) => ({ enabled: index < 5, start: "09:00", end: "17:00" }));

export default function AvailabilityWorkspace({ user, calendar }: { user?: { name?: string | null; email?: string | null }; calendar?: CalendarResult }) {
  const [days, setDays] = useState(defaults);
  const [message, setMessage] = useState("");
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const stored = JSON.parse(localStorage.getItem(AVAILABILITY_KEY) || "null") as DaySetting[] | null;
        if (Array.isArray(stored) && stored.length === 7) setDays(stored);
      } catch { /* Invalid local data falls back to defaults. */ }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  const invalid = days.some(day => day.enabled && day.end <= day.start);
  function update(index: number, patch: Partial<DaySetting>) { setDays(current => current.map((day, dayIndex) => dayIndex === index ? { ...day, ...patch } : day)); setMessage(""); }
  function save() {
    if (invalid) { setMessage("Each enabled day must end after it starts."); return; }
    try { localStorage.setItem(AVAILABILITY_KEY, JSON.stringify(days)); setMessage("Availability saved on this device."); }
    catch { setMessage("This browser could not save your availability."); }
  }
  function reset() { setDays(defaults); try { localStorage.removeItem(AVAILABILITY_KEY); } catch {} setMessage("Availability reset to weekday defaults."); }

  return <WorkspaceFrame user={user} calendar={calendar}><PageHeader eyebrow="Device-local planning" title="Availability" description="Define your preferred working windows. These settings do not modify Google Calendar." /><section className="workspace-panel availability-panel"><div className="local-note"><Clock3 size={16} /><div><strong>Stored on this device</strong><span>MeetPlan uses this as a local planning preference only.</span></div></div><div className="availability-list">{days.map((day, index) => <fieldset className={!day.enabled ? "disabled" : ""} key={labels[index]}><label><input type="checkbox" checked={day.enabled} onChange={event => update(index, { enabled: event.target.checked })} /><strong>{labels[index]}</strong></label><div><label><span>Start</span><input type="time" disabled={!day.enabled} value={day.start} onChange={event => update(index, { start: event.target.value })} /></label><label><span>End</span><input type="time" disabled={!day.enabled} value={day.end} onChange={event => update(index, { end: event.target.value })} /></label></div></fieldset>)}</div>{invalid && <p className="validation-error">End time must be after start time for every enabled day.</p>}<div className="form-actions"><button className="secondary-action" type="button" onClick={reset}><RotateCcw size={14} />Reset</button><button className="primary-action" type="button" onClick={save} disabled={invalid}><Save size={14} />Save availability</button></div><p className="form-message" aria-live="polite">{message}</p></section></WorkspaceFrame>;
}
