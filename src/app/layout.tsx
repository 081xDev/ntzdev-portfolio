import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteConfig } from "@/site.config";
import { BackgroundField } from "@/components/background-field";
import { AudioPlayer } from "@/components/audio-player";
import { Nav } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { RevealObserver } from "@/components/reveal-observer";
import {
  ConsoleSignature,
} from "@/components/chrome";
import "./globals.css";

/* next/font self-hosts these at build time — no request to Google at runtime,
   no FOUT, no layout shift, and it works on an air-gapped deploy. */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name, url: `https://github.com/${siteConfig.githubUser}` }],
  creator: siteConfig.name,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: siteConfig.assets.icon, type: "image/png" }],
    shortcut: siteConfig.assets.icon,
    apple: siteConfig.assets.icon,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
    // The image comes from src/app/opengraph-image.tsx — Next wires it in
    // automatically. Do not declare `images` here or it overrides that route.
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
    // Same: supplied by the opengraph-image route.
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Person schema so search engines can render a proper card for the site.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    sameAs: siteConfig.links
      .filter((l) => l.href.startsWith("http"))
      .map((l) => l.href),
  };

  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        {/* next/image with `priority` emits its own preload for the banner —
            a manual <link rel="preload"> here would double-fetch it. */}
        <script
          type="application/ld+json"
          // Static object built above from local config — no user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="grain vignette antialiased">
        {/* If JS is off, reveal-on-scroll must not hide the page. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>

        <BackgroundField />

        <ScrollProgress />
        <Nav />

        <main id="content">{children}</main>

        <AudioPlayer />
        <RevealObserver />
        {siteConfig.consoleSignature && <ConsoleSignature />}
      </body>
    </html>
  );
}
