"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/site.config";

/**
 * ConsoleSignature — a styled line in devtools. The one place a personal page
 * is allowed to talk to whoever is reading source.
 */
export function ConsoleSignature() {
  useEffect(() => {
    const title = "font-size:20px;font-weight:700;color:#22d3ee;letter-spacing:1px";
    const body =
      "font-size:12px;color:#94a3b8;font-family:ui-monospace,Menlo,monospace;line-height:1.7";

    console.log(
      `%c${siteConfig.name}\n%cAbriu o devtools. Boa.\n→ github.com/${siteConfig.githubUser}`,
      title,
      body,
    );
  }, []);

  return null;
}

/**
 * LocalClock — visitor's local time, ticking every 30s.
 * Client-only render: the server's clock is in a different timezone, so
 * rendering it during SSR would mismatch on hydration.
 */
export function LocalClock({ label = "local" }: { label?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );

    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono tabular-nums">
      {label} {time ?? "--:--"}
    </span>
  );
}
