"use client";

import { useEffect, useState } from "react";

export function LocalTime({ label = "Lisbon" }: { label?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Europe/Lisbon",
      }).format(new Date());

    setTime(format());
    const interval = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <span suppressHydrationWarning>
      {label} · {time ?? "—"}
    </span>
  );
}
