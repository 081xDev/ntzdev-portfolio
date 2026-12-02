"use client";

import { useEffect } from "react";

/**
 * Reveal
 *
 * Wraps children and un-hides them when they scroll into view. One shared
 * IntersectionObserver for the whole page rather than one per element.
 *
 * Elements render hidden via CSS ([data-reveal]) and get [data-revealed="true"].
 * If JS never runs, a <noscript> rule in the layout shows everything, so the
 * page is never blank.
 */
export function RevealObserver() {
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (nodes.length === 0) return;

    // No IntersectionObserver (or reduced motion) -> show everything at once.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.setAttribute("data-revealed", "true"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.setAttribute("data-revealed", "true");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return null;
}
