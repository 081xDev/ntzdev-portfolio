import { ImageResponse } from "next/og";
import { siteConfig } from "@/site.config";
import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * opengraph-image
 *
 * 1200x630 social preview, generated at build/request from the same config the
 * page uses. This is the card that appears when the link is pasted into
 * WhatsApp, Discord, Twitter, Slack.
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
    return null; // Missing asset is fine — card renders without it.
  }
}

export default async function OpengraphImage() {
  const [banner, avatar] = await Promise.all([
    loadAsset(siteConfig.assets.background),
    loadAsset(siteConfig.assets.avatar),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          backgroundColor: "#050609",
          padding: 72,
        }}
      >
        {/* Banner, darkened hard to match the site */}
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
              opacity: 0.22,
            }}
          />
        )}

        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(5,6,9,0.86) 0%, rgba(5,6,9,0.92) 50%, rgba(5,6,9,0.97) 100%)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
          }}
        >
          {avatar && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatar}
              alt=""
              width={140}
              height={140}
              style={{
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid rgba(34,211,238,0.85)",
              }}
            />
          )}

          <div
            style={{
              display: "flex",
              fontSize: 78,
              fontWeight: 700,
              color: "#f1f5f9",
              letterSpacing: -2,
            }}
          >
            {siteConfig.name}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "#22d3ee",
              letterSpacing: 3,
              textTransform: "uppercase",
              fontFamily: "monospace",
            }}
          >
            {siteConfig.role}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "#94a3b8",
              maxWidth: 820,
              textAlign: "center",
              lineHeight: 1.45,
            }}
          >
            {siteConfig.bio}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
