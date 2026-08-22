"use client";

import { useEffect, useState } from "react";

function greetingForHour(hour: number) {
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  if (hour >= 17) return "Good evening";
  return "Good night";
}

export default function LocalGreeting() {
  const [greeting, setGreeting] = useState("Welcome");
  useEffect(() => {
    let timer: number;
    function update() {
      const now = new Date();
      setGreeting(greetingForHour(now.getHours()));
      const nextHour = new Date(now);
      nextHour.setHours(now.getHours() + 1, 0, 1, 0);
      timer = window.setTimeout(update, nextHour.getTime() - now.getTime());
    }
    timer = window.setTimeout(update, 0);
    return () => window.clearTimeout(timer);
  }, []);
  return <span>{greeting},</span>;
}
