"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/content/site";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: siteConfig.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function LocalClock() {
  const [time, setTime] = useState("03:15");

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const interval = window.setInterval(tick, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <time
      dateTime={time}
      aria-label={`Current local time in ${siteConfig.city}: ${time}`}
    >
      {time}
    </time>
  );
}
