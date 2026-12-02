import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // Pin the tracing root to this project. Without it Next walks up, finds a
  // stray lockfile in a parent directory, and guesses the wrong workspace root.
  outputFileTracingRoot: path.join(__dirname),

  images: {
    // AVIF first (much smaller for photos), WebP as the fallback for older
    // Safari. next/image negotiates per request via the Accept header.
    formats: ["image/avif", "image/webp"],
    // The banner is full-bleed, so it needs viewport-width variants. These
    // cover phone -> 4K. Next will never upscale past the source resolution.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Cap the optimizer's cache. Vercel's edge handles this already; this
    // matters if you ever self-host.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },

  async headers() {
    return [
      {
        // Audio never changes name, and re-encoding it isn't worth it. Safe to
        // cache forever.
        source: "/audio/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // NOT immutable. If you swap banner.png or icon.png, a browser holding
        // an immutable copy would keep the old art for a year with no way to
        // bust it. A day of cache + revalidation gives fast repeat visits
        // without freezing your assets.
        source: "/img/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
