"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarClock, Clock3, DollarSign, Info, Users, Video, X } from "lucide-react";
import { formatHours } from "@/lib/calendar-metrics";
import type { MeetingHoursBreakdown } from "@/lib/calendar-metrics";
import { HOURLY_RATE_KEY } from "@/lib/local-settings";

const weekDays = ["M", "T", "W", "T", "F", "S", "S"];

interface StatsGridProps {
  connected: boolean;
  upcomingCount: number;
  pendingCount: number;
  bookedHours: number;
  previousMonthHours: number;
  hoursBreakdown: MeetingHoursBreakdown;
  weeklyCounts: number[];
  onShowMeetings: (filter: "all" | "pending") => void;
}

export default function StatsGrid({ connected, upcomingCount, pendingCount, bookedHours, previousMonthHours, hoursBreakdown, weeklyCounts, onShowMeetings }: StatsGridProps) {
  const [modal, setModal] = useState<"hours" | "rate" | null>(null);
  const [hourlyRate, setHourlyRate] = useState(0);
  const [rateInput, setRateInput] = useState("");
  const [rateConfigured, setRateConfigured] = useState(false);
  const [rateError, setRateError] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem(HOURLY_RATE_KEY);
        if (saved !== null) {
          const value = Number(saved);
          if (Number.isFinite(value) && value >= 0) {
            setHourlyRate(value);
            setRateInput(String(value));
            setRateConfigured(true);
          }
        }
      } catch {
        // The dashboard remains usable when browser storage is unavailable.
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setModal(null);
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  const display = connected ? {
    upcoming: String(upcomingCount),
    pending: String(pendingCount),
    hours: formatHours(bookedHours),
    revenue: new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(bookedHours * hourlyRate),
  } : { upcoming: "8", pending: "3", hours: "24.5", revenue: "₹24,680" };

  const comparison = previousMonthHours > 0
    ? formatHours(bookedHours - previousMonthHours) + " h vs last month"
    : "Based on timed events this month";

  const sparkBars = useMemo(() => {
    const values = connected ? weeklyCounts : [2, 1, 3, 2, 4, 1, 0];
    const maximum = Math.max(...values, 1);
    return values.map((value) => Math.max(12, (value / maximum) * 100));
  }, [connected, weeklyCounts]);

  function openRate() {
    setRateInput(rateConfigured ? String(hourlyRate) : "");
    setRateError("");
    setModal("rate");
  }

  function saveRate() {
    const value = Number(rateInput);
    if (rateInput.trim() === "" || !Number.isFinite(value) || value < 0) {
      setRateError("Enter a non-negative hourly rate.");
      return;
    }
    try {
      localStorage.setItem(HOURLY_RATE_KEY, String(value));
    } catch {
      setRateError("This browser could not save the rate.");
      return;
    }
    setHourlyRate(value);
    setRateConfigured(true);
    setModal(null);
  }

  const activity = connected ? weeklyCounts : [2, 1, 3, 2, 4, 1, 0];
  const activityMax = Math.max(...activity, 1);

  return <><section className="stats-grid" aria-label={connected ? "Google Calendar statistics" : "Preview statistics"}>
    <button className="stat-card green actionable-stat" type="button" onClick={() => onShowMeetings("all")} aria-label="Show all upcoming meetings"><StatTop icon={Video} bars={sparkBars} /><strong>{display.upcoming}</strong><h3>Upcoming Meetings</h3><p>{connected ? "Synced with Google" : "Preview data"}</p></button>
    <button className="stat-card yellow actionable-stat" type="button" onClick={() => onShowMeetings("pending")} aria-label="Show pending invitations"><StatTop icon={Users} bars={sparkBars.slice().reverse()} /><strong>{display.pending}</strong><h3>Pending Invitations</h3><p>{connected ? pendingCount === 1 ? "1 invitation needs a reply" : pendingCount + " invitations need a reply" : "Preview data"}</p></button>
    <button className="stat-card blue actionable-stat" type="button" onClick={() => setModal("hours")} aria-label="Explain meeting hours calculation"><StatTop icon={Clock3} bars={sparkBars} /><strong>{display.hours}<small> h</small></strong><h3>Meeting Hours</h3><p>{connected ? comparison : "Preview data"}</p></button>
    <article className="stat-card rose"><StatTop icon={DollarSign} bars={sparkBars.slice().reverse()} /><strong>{display.revenue}</strong><h3>Estimated Revenue</h3><button className="stat-action" type="button" onClick={openRate}>{connected && rateConfigured ? "Update hourly rate" : "Set hourly rate"}</button><p>{connected ? "Estimate only · stored on this device" : "Preview data"}</p></article>
  </section><section className="weekly-activity" aria-label={connected ? "Meetings this week" : "Preview weekly meeting activity"}><div><span className="eyebrow">{connected ? "Live activity" : "Demo preview"}</span><h2>This week</h2></div><div className="activity-bars">{activity.map((count, index) => <div key={weekDays[index] + "-" + index}><span><i style={{ height: Math.max(8, (count / activityMax) * 100) + "%" }} /></span><small>{weekDays[index]}</small><em className="sr-only">{count} meetings</em></div>)}</div><p><CalendarClock size={13} />{connected ? activity.reduce((sum, count) => sum + count, 0) + " meetings scheduled this week" : "Sample activity — connect Google Calendar for live data"}</p></section>
  {modal && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(null); }}><section className="settings-modal" role="dialog" aria-modal="true" aria-labelledby="metric-modal-title"><button className="modal-close" type="button" aria-label="Close dialog" onClick={() => setModal(null)}><X size={17} /></button>{modal === "hours" ? <><Info size={20} /><h2 id="metric-modal-title">How Meeting Hours are calculated</h2><p>MeetPlan totals valid timed meetings that overlap the current month. Free, declined, all-day, malformed, and blocks longer than 12 hours are excluded rather than capped.</p><dl><div><dt>Period</dt><dd>{hoursBreakdown.period}</dd></div><div><dt>Included meetings</dt><dd>{hoursBreakdown.includedMeetings}</dd></div><div><dt>Calculated total</dt><dd>{formatHours(bookedHours)} hours</dd></div><div><dt>Excluded all-day / long / free blocks</dt><dd>{hoursBreakdown.excludedAllDay + hoursBreakdown.excludedLongBlocks + hoursBreakdown.excludedFreeBlocks}</dd></div><div><dt>Excluded declined / malformed events</dt><dd>{hoursBreakdown.excludedDeclined + hoursBreakdown.excludedMalformed}</dd></div><div><dt>Previous month</dt><dd>{formatHours(previousMonthHours)} hours</dd></div></dl></> : <><DollarSign size={20} /><h2 id="metric-modal-title">Set hourly rate</h2><p>This rate stays in this browser and is never sent to Google or the server.</p><label htmlFor="hourly-rate">Hourly rate (₹)</label><input id="hourly-rate" autoFocus inputMode="decimal" min="0" step="0.01" type="number" value={rateInput} onChange={(event) => { setRateInput(event.target.value); setRateError(""); }} aria-describedby={rateError ? "rate-error" : undefined} /><span className="field-error" id="rate-error" aria-live="polite">{rateError}</span><button className="save-rate" type="button" onClick={saveRate}>Save rate</button></>}</section></div>}</>;
}

function StatTop({ icon: Icon, bars }: { icon: typeof Video; bars: number[] }) {
  return <div className="stat-top"><span><Icon size={18} /></span><span className="mini-sparkline" aria-hidden="true">{bars.map((height, index) => <i style={{ height: height + "%" }} key={index} />)}</span></div>;
}
