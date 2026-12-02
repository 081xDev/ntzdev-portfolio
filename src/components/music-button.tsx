"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/site.config";

/**
 * MusicButton
 *
 * Browsers refuse to play audio with sound before a user gesture. Two honest
 * modes, chosen by siteConfig.audioMeta.requireClick:
 *
 *   requireClick: false (default)
 *     Starts playing muted the moment the page loads, then fades the volume up
 *     on the visitor's first click / key / scroll anywhere. Feels automatic
 *     without ever being blocked.
 *
 *   requireClick: true
 *     Sits silent until the visitor presses this button.
 *
 * Fades run on a Web Audio GainNode, not by stepping HTMLMediaElement.volume —
 * a real ramp with no zipper noise.
 */
export function MusicButton() {
  const { audioMeta, assets } = siteConfig;

  const elRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const armedRef = useRef(false);

  const [available, setAvailable] = useState(true);
  const [playing, setPlaying] = useState(false);

  /* Build the graph and attempt a muted start. */
  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    let cancelled = false;

    const boot = async () => {
      // Probe first so a missing file hides the button instead of rendering a
      // control that silently does nothing.
      try {
        const res = await fetch(assets.audio, { method: "HEAD" });
        const type = res.headers.get("content-type") ?? "";
        if (!res.ok || !type.startsWith("audio")) {
          if (!cancelled) setAvailable(false);
          return;
        }
      } catch {
        if (!cancelled) setAvailable(false);
        return;
      }
      if (cancelled) return;

      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;

      if (Ctor) {
        const ctx = new Ctor();
        const gain = ctx.createGain();
        gain.gain.value = 0;
        ctx.createMediaElementSource(el).connect(gain).connect(ctx.destination);
        ctxRef.current = ctx;
        gainRef.current = gain;
      }

      if (!audioMeta.requireClick) {
        try {
          el.muted = true;
          await el.play();
          if (!cancelled) setPlaying(true);
        } catch {
          /* gesture path covers it */
        }
      }
    };

    void boot();

    return () => {
      cancelled = true;
      void ctxRef.current?.close().catch(() => {});
      ctxRef.current = null;
      gainRef.current = null;
    };
  }, [assets.audio, audioMeta.requireClick]);

  /* Fade the gain toward a target. */
  const rampTo = useCallback(
    (target: number) => {
      const el = elRef.current;
      if (!el) return;
      const gain = gainRef.current;

      if (!gain) {
        // No Web Audio available — step the element volume instead.
        const from = el.volume;
        const steps = 40;
        let i = 0;
        const id = window.setInterval(() => {
          i += 1;
          el.volume = Math.min(1, Math.max(0, from + (target - from) * (i / steps)));
          if (i >= steps) window.clearInterval(id);
        }, (audioMeta.fadeSeconds * 1000) / steps);
        return;
      }

      const now = performance.now() / 1000;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.linearRampToValueAtTime(target, now + audioMeta.fadeSeconds);
      el.muted = target === 0;
    },
    [audioMeta.fadeSeconds],
  );

  /* First-gesture unmute when we auto-started muted. */
  useEffect(() => {
    if (!available || audioMeta.requireClick) return;
    const el = elRef.current;
    if (!el) return;

    const arm = async () => {
      if (armedRef.current) return;
      armedRef.current = true;
      try {
        await ctxRef.current?.resume();
        if (el.paused) {
          el.muted = true;
          await el.play();
        }
        setPlaying(true);
        rampTo(audioMeta.volume);
      } catch {
        armedRef.current = false;
      }
      for (const ev of ["pointerdown", "keydown", "touchstart", "wheel"] as const) {
        window.removeEventListener(ev, arm);
      }
    };

    for (const ev of ["pointerdown", "keydown", "touchstart", "wheel"] as const) {
      window.addEventListener(ev, arm, { passive: true });
    }
    return () => {
      for (const ev of ["pointerdown", "keydown", "touchstart", "wheel"] as const) {
        window.removeEventListener(ev, arm);
      }
    };
  }, [available, audioMeta.requireClick, audioMeta.volume, rampTo]);

  const toggle = useCallback(() => {
    const el = elRef.current;
    if (!el) return;

    if (playing) {
      rampTo(0);
      window.setTimeout(() => {
        if ((gainRef.current?.gain.value ?? 0) === 0) el.pause();
      }, audioMeta.fadeSeconds * 1000 + 60);
      setPlaying(false);
    } else {
      void (async () => {
        try {
          await ctxRef.current?.resume();
          el.muted = false;
          el.currentTime = el.currentTime || 0;
          await el.play();
          rampTo(audioMeta.volume);
          setPlaying(true);
        } catch {
          setPlaying(false);
        }
      })();
    }
  }, [playing, rampTo, audioMeta.volume, audioMeta.fadeSeconds]);

  if (!available) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pausar música" : "Tocar música"}
        aria-pressed={playing}
        title={playing ? `${audioMeta.title} — tocando` : `Tocar ${audioMeta.title}`}
        className="group flex h-12 items-center gap-3 rounded-full border border-[hsl(var(--fg)/0.1)] bg-[hsl(var(--bg)/0.55)] px-4 text-[hsl(var(--fg))] backdrop-blur-xl transition-all duration-300 hover:border-[hsl(var(--accent)/0.5)] hover:shadow-[0_0_28px_-6px_hsl(var(--accent)/0.6)]"
      >
        {playing ? (
          <span className="eq text-[hsl(var(--accent))]" data-playing="true" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
        ) : (
          <svg
            className="h-4 w-4 translate-x-[1px] text-[hsl(var(--accent))]"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 5.14v13.72a1 1 0 0 0 1.54.84l10.29-6.86a1 1 0 0 0 0-1.68L9.54 4.3A1 1 0 0 0 8 5.14Z" />
          </svg>
        )}

        <span className="hidden text-xs sm:block">
          <span className="text-[hsl(var(--muted))]">
            {playing ? "tocando" : "tocar"}
          </span>
          <span className="mx-1.5 opacity-30">·</span>
          <span className="font-mono">{audioMeta.title}</span>
        </span>
      </button>

      <audio ref={elRef} src={assets.audio} loop preload="auto" playsInline aria-hidden="true" />
    </div>
  );
}
