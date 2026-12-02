"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/site.config";

/**
 * TypeCycle — cycles through the role words with a typewriter effect.
 * Renders the first word on the server so there is no empty flash and no
 * hydration mismatch (the animation only starts after mount).
 */
export function TypeCycle({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [deleting, setDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted || words.length < 2) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = window.setInterval(
        () => setIndex((i) => (i + 1) % words.length),
        2600,
      );
      return () => window.clearInterval(id);
    }

    const current = words[index % words.length];

    // Pause at full word before deleting.
    if (!deleting && text === current) {
      const id = window.setTimeout(() => setDeleting(true), 1900);
      return () => window.clearTimeout(id);
    }

    // Advance to the next word once fully deleted.
    if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }

    const id = window.setTimeout(
      () => {
        setText((prev) =>
          deleting
            ? current.slice(0, Math.max(0, prev.length - 1))
            : current.slice(0, prev.length + 1),
        );
      },
      deleting ? 42 : 78,
    );
    return () => window.clearTimeout(id);
  }, [text, deleting, index, words, mounted]);

  // Once mounted, `text` drives the display; before that, the SSR word holds.
  if (!mounted) return <>{words[0]}</>;

  return (
    <>
      {text}
      <span className="blink ml-0.5 inline-block w-[2px] translate-y-[2px] self-stretch bg-[hsl(var(--accent))] align-middle">
        &nbsp;
      </span>
    </>
  );
}

export function Hero() {
  const { role, headline, bio, location } = siteConfig;

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-center px-5 pb-16 pt-28 sm:px-8"
    >
      <div className="max-w-3xl">
        {/* availability chip */}
        <div
          data-reveal
          className="glass mb-7 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <span className="text-[hsl(var(--muted))]">
            disponível para projetos
          </span>
        </div>

        <p
          data-reveal
          style={{ "--reveal-delay": "60ms" } as React.CSSProperties}
          className="mb-4 font-mono text-sm text-[hsl(var(--accent))]"
        >
          <span className="opacity-50">~/</span>
          <TypeCycle words={[role, "Backend", "Automation", "Full-stack"]} />
        </p>

        <h1
          data-reveal
          style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          className="text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-7xl lg:text-[5.2rem]"
        >
          <span className="text-gradient">{headline}</span>
        </h1>

        <p
          data-reveal
          style={{ "--reveal-delay": "200ms" } as React.CSSProperties}
          className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-[hsl(var(--muted))] sm:text-lg"
        >
          {bio}
        </p>

        <div
          data-reveal
          style={{ "--reveal-delay": "280ms" } as React.CSSProperties}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a
            href="#projetos"
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-[hsl(var(--fg))] px-5 text-sm font-medium text-[hsl(var(--bg))] transition-transform hover:scale-[1.03]"
          >
            Ver projetos
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>

          <a
            href={`https://github.com/${siteConfig.githubUser}`}
            target="_blank"
            rel="noopener noreferrer"
            className="glass inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors hover:border-[hsl(var(--accent)/0.4)]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.31.678.921.678 1.856 0 1.34-.012 2.42-.012 2.749 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
            </svg>
            @{siteConfig.githubUser}
          </a>
        </div>
      </div>

      {/* Footer strip of the hero: location + scroll cue */}
      <div className="pointer-events-none absolute inset-x-5 bottom-8 flex items-end justify-between sm:inset-x-8">
        <span className="font-mono text-[11px] text-[hsl(var(--muted))]">
          {location}
        </span>
        <span className="hidden items-center gap-2 font-mono text-[11px] text-[hsl(var(--muted))] sm:flex">
          scroll
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 animate-bounce"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </span>
      </div>
    </section>
  );
}
