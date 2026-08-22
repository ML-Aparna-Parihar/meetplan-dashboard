"use client";

import { Bell } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function NotificationButton({ connected }: { connected: boolean }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return <div className="notification-control" ref={containerRef}><button className="icon-button notification" aria-label="Notifications" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen((value) => !value)}><Bell size={18} /><i /></button>{open && <div className="notification-popover" role="status"><strong>{connected ? "Calendar connected" : "Schedule updates"}</strong><p>{connected ? "Your upcoming Google Calendar events are synced." : "Connect Google Calendar to receive schedule updates."}</p></div>}</div>;
}
