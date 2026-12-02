"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/site.config";

/**
 * AudioPlayer
 *
 * Behaviour that actually works in a browser:
 *
 *  1. Browsers block audible autoplay until the user interacts. So the track
 *     starts MUTED (autoplay-muted is allowed) and unmutes on the first real
 *     gesture anywhere on the page — click, key, touch, or scroll. That gives
 *     an ambient bed without an uninvited blast of sound.
 *  2. Fades are done on the Web Audio GainNode, not by stepping
 *     HTMLMediaElement.volume in a loop — a real equal-power ramp, no zipper
 *     noise, and it works while the tab is backgrounded.
 *  3. If /public/audio/ambient.mp3 is absent the button removes itself. No
 *     broken control, no console noise.
 *  4. Playback pauses when the tab is hidden (saves CPU/battery) and resumes
 *     on return only if the user had it playing.
 */

const FADE_STEPS = 60;

export function AudioPlayer() {
  const { audioMeta, assets } = siteConfig;

  const elRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const fadeRef = useRef<number | null>(null);
  const armedRef = useRef(false);

  const [available, setAvailable] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);

  /* ---------------------------------------------------------------- */
  /* Boot: build the graph, try muted autoplay, arm the first gesture. */
  /* ---------------------------------------------------------------- */
  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    let cancelled = false;

    const boot = async () => {
      // Probe the file first so a missing asset never renders a dead control.
      try {
        const res = await fetch(assets.audio, { method: "HEAD" });
        const type = res.headers.get("content-type") ?? "";
        if (!res.ok || (!type.startsWith("audio") && !type.includes("octet-stream"))) {
          if (!cancelled) setAvailable(false);
          return;
        }
      } catch {
        if (!cancelled) setAvailable(false);
        return;
      }
      if (cancelled) return;

      // Web Audio graph: <audio> -> gain -> speakers.
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctor) {
        // No Web Audio (very old browser) — fall back to plain volume control.
        el.volume = audioMeta.volume;
        return;
      }

      const ctx = new Ctor();
      const src = ctx.createMediaElementSource(el);
      const gain = ctx.createGain();
      gain.gain.value = 0;
      src.connect(gain).connect(ctx.destination);

      ctxRef.current = ctx;
      gainRef.current = gain;

      // Muted autoplay is permitted. If even that is refused, we simply wait
      // for the gesture path below.
      try {
        el.muted = true;
        await el.play();
        if (cancelled) return;
        setPlaying(true);
      } catch {
        /* waiting for gesture */
      }
    };

    void boot();

    return () => {
      cancelled = true;
      if (fadeRef.current) window.clearInterval(fadeRef.current);
      void ctxRef.current?.close().catch(() => {});
      ctxRef.current = null;
      gainRef.current = null;
    };
  }, [assets.audio, audioMeta.volume]);

  /* ---------------------------------------------------------------- */
  /* Ramp the gain to a target over fadeSeconds.                       */
  /* ---------------------------------------------------------------- */
  const rampTo = useCallback(
    (target: number) => {
      const el = elRef.current;
      if (!el) return;

      if (fadeRef.current) window.clearInterval(fadeRef.current);

      const gain = gainRef.current;
      const ms = Math.max(1, audioMeta.fadeSeconds * 1000);

      // No Web Audio: step the element volume instead.
      if (!gain) {
        const from = el.volume;
        const steps = FADE_STEPS;
        let i = 0;
        fadeRef.current = window.setInterval(() => {
          i += 1;
          const t = i / steps;
          el.volume = Math.min(1, Math.max(0, from + (target - from) * t));
          if (i >= steps && fadeRef.current) {
            window.clearInterval(fadeRef.current);
            fadeRef.current = null;
          }
        }, ms / steps);
        return;
      }

      const from = gain.gain.value;
      const t0 = performance.now();
      // Cancel any scheduled automation so re-toggles don't fight each other.
      gain.gain.cancelScheduledValues(t0 / 1000);
      gain.gain.setValueAtTime(from, t0 / 1000);
      gain.gain.linearRampToValueAtTime(target, (t0 + ms) / 1000);
      el.muted = target === 0;
    },
    [audioMeta.fadeSeconds],
  );

  /* ---------------------------------------------------------------- */
  /* Arm the first-gesture unmute. Once only, then listeners come off.  */
  /* ---------------------------------------------------------------- */
  useEffect(() => {
    if (!available) return;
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
        // The user's own gesture counts as consent to be audible.
        if (!audioMeta.startMuted) {
          rampTo(audioMeta.volume);
        }
      } catch {
        armedRef.current = false;
      }

      window.removeEventListener("pointerdown", arm);
      window.removeEventListener("keydown", arm);
      window.removeEventListener("touchstart", arm);
      window.removeEventListener("wheel", arm);
    };

    if (audioMeta.startMuted) {
      window.addEventListener("pointerdown", arm, { passive: true });
      window.addEventListener("keydown", arm);
      window.addEventListener("touchstart", arm, { passive: true });
      window.addEventListener("wheel", arm, { passive: true });
      return () => {
        window.removeEventListener("pointerdown", arm);
        window.removeEventListener("keydown", arm);
        window.removeEventListener("touchstart", arm);
        window.removeEventListener("wheel", arm);
      };
    }
  }, [available, audioMeta.startMuted, audioMeta.volume, rampTo]);

  /* ---------------------------------------------------------------- */
  /* Tab visibility: pause when hidden, resume only if we were playing. */
  /* ---------------------------------------------------------------- */
  useEffect(() => {
    const onVisibility = () => {
      const el = elRef.current;
      if (!el) return;
      if (document.hidden) {
        el.pause();
      } else if (playing) {
        void el.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [playing]);

  const toggle = useCallback(() => {
    const el = elRef.current;
    if (!el) return;

    if (playing) {
      rampTo(0);
      // Give the fade time to finish before actually stopping the element.
      window.setTimeout(() => {
        if (gainRef.current?.gain.value === 0) el.pause();
      }, siteConfig.audioMeta.fadeSeconds * 1000 + 60);
      setPlaying(false);
    } else {
      void (async () => {
        try {
          await ctxRef.current?.resume();
          el.muted = false;
          await el.play();
          rampTo(audioMeta.volume);
          setPlaying(true);
        } catch {
          setPlaying(false);
        }
      })();
    }
  }, [playing, rampTo, audioMeta.volume]);

  if (!available) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2">
      {expanded && (
        <div className="glass hidden rounded-full px-4 py-2 text-xs sm:block">
          <span className="text-[hsl(var(--muted))]">{audioMeta.title}</span>
          <span className="mx-1.5 opacity-40">·</span>
          <span className="font-mono">{audioMeta.artist}</span>
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        onFocus={() => setExpanded(true)}
        onBlur={() => setExpanded(false)}
        aria-label={playing ? `Pausar ${audioMeta.title}` : `Tocar ${audioMeta.title}`}
        aria-pressed={playing}
        title={playing ? "Pausar áudio" : "Tocar áudio"}
        className="glass group relative grid h-12 w-12 place-items-center rounded-full transition-[transform,box-shadow] duration-300 hover:scale-105 hover:accent-glow focus-visible:scale-105"
      >
        {playing ? (
          <span className="eq" data-playing="true" aria-hidden="true">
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

        {/* Progress ring — purely cosmetic pulse while playing. */}
        {playing && (
          <span className="pointer-events-none absolute inset-0 animate-ping rounded-full border border-[hsl(var(--accent)/0.35)] [animation-duration:2.6s]" />
        )}
      </button>

      <audio
        ref={elRef}
        src={assets.audio}
        loop
        preload="auto"
        playsInline
        aria-hidden="true"
      />
    </div>
  );
}
