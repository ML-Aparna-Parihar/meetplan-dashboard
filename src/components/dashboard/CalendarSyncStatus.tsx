"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { CheckCircle2, RefreshCw, TriangleAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import type { CalendarStatus } from "@/types/calendar";
import { REFRESH_INTERVAL_KEY } from "@/lib/local-settings";

export default function CalendarSyncStatus({ connected, status, message }: { connected: boolean; status?: CalendarStatus; message?: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [lastSynced, setLastSynced] = useState<Date | null>(null);

  const refresh = useCallback(() => {
    if (!connected || document.visibilityState === "hidden") return;
    startTransition(() => router.refresh());
    setLastSynced(new Date());
  }, [connected, router]);

  useEffect(() => {
    if (!connected) return;
    const initial = window.setTimeout(() => setLastSynced(new Date()), 0);
    let seconds = 60;
    try { seconds = Math.max(60, Number(localStorage.getItem(REFRESH_INTERVAL_KEY)) || 60); } catch {}
    const interval = window.setInterval(refresh, seconds * 1000);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(interval);
    };
  }, [connected, refresh]);

  const hasError = status === "unavailable" || status === "reconnect_required" || status === "permission_denied" || status === "api_not_enabled";
  const syncedLabel = lastSynced ? "Last synced " + new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit" }).format(lastSynced) : "Preparing synchronization";

  return <div className={"sync-status " + (hasError ? "sync-error" : "")} role={hasError ? "status" : undefined}><span className="sync-badge">{hasError ? <TriangleAlert size={13} /> : <CheckCircle2 size={13} />}{connected ? hasError ? "Sync needs attention" : "Google synced" : "Demo preview"}</span>{connected && <><span>{hasError ? message || "Calendar synchronization failed." : syncedLabel}</span><button type="button" onClick={refresh} disabled={isPending} aria-label="Synchronize Google Calendar now"><RefreshCw size={13} className={isPending ? "is-spinning" : ""} />{isPending ? "Syncing" : "Refresh"}</button></>}</div>;
}
