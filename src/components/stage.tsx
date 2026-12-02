import Image from "next/image";
import { siteConfig } from "@/site.config";

/**
 * Stage
 *
 * Full-bleed banner behind everything, darkened hard. Rendered on the server
 * so the image preloads with the page (no flash of bare background).
 *
 * Darkness/blur/opacity are CSS custom properties read in globals.css, so all
 * three are tunable from site.config.ts without touching styles.
 */
export function Stage() {
  const { background, assets } = { background: siteConfig.background, assets: siteConfig.assets };

  return (
    <div
      className="stage"
      style={
        {
          "--bg-darkness": background.darkness,
          "--bg-opacity": background.opacity,
          "--bg-blur": `${background.blur}px`,
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <Image
        src={assets.background}
        alt=""
        fill
        priority
        sizes="100vw"
        quality={82}
        style={{ objectFit: "cover" }}
      />
    </div>
  );
}
