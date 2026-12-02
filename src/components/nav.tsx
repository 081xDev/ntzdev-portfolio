"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/site.config";
import { LocalClock } from "@/components/chrome";

const SECTIONS = [
  { id: "sobre", label: "sobre" },
  { id: "stack", label: "stack" },
  { id: "projetos", label: "projetos" },
  { id: "contato", label: "contato" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  // Highlight the section currently occupying the middle of the viewport.
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? "glass border-b" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[hsl(var(--accent)/0.12)] font-mono text-xs text-[hsl(var(--accent))] ring-1 ring-[hsl(var(--accent)/0.3)] transition-colors group-hover:bg-[hsl(var(--accent)/0.2)]">
            N
          </span>
          <span>{siteConfig.name}</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`rounded-full px-3.5 py-1.5 font-mono text-[13px] transition-colors ${
                active === s.id
                  ? "bg-[hsl(var(--fg)/0.07)] text-[hsl(var(--fg))]"
                  : "text-[hsl(var(--muted))] hover:text-[hsl(var(--fg))]"
              }`}
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-[11px] text-[hsl(var(--muted))] sm:inline">
            <LocalClock />
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-lg text-[hsl(var(--muted))] ring-1 ring-[hsl(var(--fg)/0.1)] transition-colors hover:text-[hsl(var(--fg))] md:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.9}
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <div
        className={`overflow-hidden border-t border-[hsl(var(--fg)/0.07)] transition-[max-height,opacity] duration-300 md:hidden ${
          open ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="glass flex flex-col px-5 py-3">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setOpen(false)}
              className="border-b border-[hsl(var(--fg)/0.06)] py-3.5 font-mono text-sm text-[hsl(var(--muted))] last:border-0 hover:text-[hsl(var(--fg))]"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
