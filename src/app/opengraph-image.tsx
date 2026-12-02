import { ImageResponse } from "next/og";
import { siteConfig } from "@/site.config";
import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * opengraph-image
 *
 * Generates the 1200x630 social preview at the edge from the same config the
 * site uses. This is what shows up when the link is pasted into WhatsApp,
 * Discord, Twitter, Slack, LinkedIn.
 *
 * Route segment config: must stay on the Node runtime because it reads the
 * banner and icon off disk to embed them.
 */
export const runtime = "nodejs";
export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Read a file from /public and hand it to ImageResponse as a data URL. */
async function loadAsset(publicPath: string): Promise<string | null> {
  try {
    const abs = path.join(process.cwd(), "public", publicPath.replace(/^\//, ""));
    const buf = await readFile(abs);
    const ext = path.extname(abs).slice(1).toLowerCase();
    const mime = ext === "jpg" || ext === "jpeg" ? "image/jpeg" : `image/${ext}`;
    return `data:${mime};base64,${buf.toString("base64")}`;
  } catch {
    // Missing asset is fine — the card renders without it.
    return null;
  }
}

export default async function OpengraphImage() {
  const [banner, icon] = await Promise.all([
    loadAsset(siteConfig.assets.background),
    loadAsset(siteConfig.assets.icon),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          position: "relative",
          backgroundColor: "#05060a",
          padding: 72,
        }}
      >
        {/* Banner layer, heavily scrimmed so text always reads. */}
        {banner && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={banner}
            alt=""
            width={1200}
            height={630}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.38,
            }}
          />
        )}

        {/* Scrim */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(5,6,10,0.55) 0%, rgba(5,6,10,0.82) 60%, rgba(5,6,10,0.96) 100%)",
          }}
        />

        {/* Accent bar down the left edge */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 6,
            background: "linear-gradient(180deg, #22d3ee, #a855f7)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {icon && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={icon}
                alt=""
                width={72}
                height={72}
                style={{ borderRadius: 16, objectFit: "cover" }}
              />
            )}
            <div
              style={{
                display: "flex",
                fontSize: 30,
                color: "#22d3ee",
                letterSpacing: 1,
                fontFamily: "monospace",
              }}
            >
              {siteConfig.role}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 92,
              fontWeight: 700,
              color: "#f1f5f9",
              letterSpacing: -2,
              lineHeight: 1.05,
            }}
          >
            {siteConfig.name}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "#94a3b8",
              maxWidth: 900,
              lineHeight: 1.4,
            }}
          >
            {siteConfig.headline}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
