"use client";

import { useEffect, useState } from "react";

/**
 * ConsoleSignature — prints a styled block in devtools.
 * The one place a dev portfolio is allowed to talk to the person reading source.
 */
export function ConsoleSignature() {
  useEffect(() => {
    const name = "NtzDev";
    const title = "font-size:22px;font-weight:700;color:#22d3ee;letter-spacing:1px";
    const body =
      "font-size:12px;color:#94a3b8;font-family:ui-monospace,Menlo,monospace;line-height:1.7";

    console.log(
      `%c${name}\n%cOlha o devtools, hein. Se você chegou até aqui, a gente provavelmente vai se entender.\n→ github.com/081XDEV`,
      title,
      body,
    );
  }, []);

  return null;
}

/**
 * LocalClock — shows the operator's local time, ticking once a minute.
 * Rendered client-side only to avoid a hydration mismatch between the
 * server's clock and the visitor's timezone.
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
