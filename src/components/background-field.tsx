"use client";

import Image from "next/image";
import { siteConfig } from "@/site.config";

/**
 * BackgroundField
 *
 * Two stacked layers:
 *   1. The CSS aurora (always present, zero JS cost) — from globals.css.
 *   2. The user's banner at siteConfig.assets.background.
 *
 * The banner goes through next/image, so a heavy PNG is re-encoded to AVIF or
 * WebP per request. Drop a 4 MB PNG in and the visitor still gets ~200 KB.
 *
 * Why the <Image> is rendered unconditionally instead of behind a `loaded`
 * flag:
 *   Gating it on client state meant the server rendered an empty div, so the
 *   banner was absent from the HTML, never preloaded, and only appeared after
 *   hydration — a visible flash of bare background and a late LCP. Rendering
 *   it in the server pass lets `priority` emit the preload tag where it
 *   actually helps.
 *
 * A missing file is handled by CSS: the wrapper stays at opacity 0 if the
 * image never decodes, so a broken file degrades to the aurora with no
 * broken-image box. See .bg-photo in globals.css.
 */
export function BackgroundField() {
  const { background, opacity, blur, quality, position } = {
    background: siteConfig.assets.background,
    ...siteConfig.backgroundImage,
  };

  if (!background) return <AuroraOnly />;

  return (
    <>
      <AuroraOnly />

      {/*
        The wrapper owns the fade, the photo opacity, the scrim and an optional
        blur. Both custom properties are read in globals.css.
      */}
      <div
        className="bg-photo"
        style={
          {
            "--bg-opacity": opacity,
            "--bg-blur": `${blur}px`,
          } as React.CSSProperties
        }
        aria-hidden="true"
      >
        <Image
          src={background}
          alt=""
          fill
          priority
          sizes="100vw"
          quality={quality}
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </div>
    </>
  );
}

function AuroraOnly() {
  return (
    <div className="aurora" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}
