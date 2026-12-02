import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteConfig } from "@/site.config";
import { Stage } from "@/components/stage";
import { MusicButton } from "@/components/music-button";
import { ConsoleSignature, LocalClock } from "@/components/chrome";
import "./globals.css";

/* Self-hosted at build time — no runtime request to Google, no FOUT. */
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: `${siteConfig.name} — ${siteConfig.role}`,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name, url: `https://github.com/${siteConfig.githubUser}` }],
  creator: siteConfig.name,
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: siteConfig.assets.avatar, type: "image/png" }],
    shortcut: siteConfig.assets.avatar,
    apple: siteConfig.assets.avatar,
  },
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
    // Image comes from src/app/opengraph-image.tsx — declaring `images` here
    // would override that route.
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050609",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    address: siteConfig.location,
    sameAs: siteConfig.links.filter((l) => l.href.startsWith("http")).map((l) => l.href),
  };

  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="grain antialiased">
        <Stage />

        {children}

        {/* Clock sits opposite the music button, both fixed and out of the way. */}
        <div className="fixed bottom-8 left-6 z-40 hidden font-mono text-[10px] text-[hsl(var(--muted))] opacity-40 sm:block">
          <LocalClock />
        </div>

        <MusicButton />
        {siteConfig.consoleSignature && <ConsoleSignature />}
      </body>
    </html>
  );
}
