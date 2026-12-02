/**
 * site.config.ts — the single place you edit.
 *
 * This is a MINI PROFILE page: one screen, avatar, name, bio, links, music.
 * There are no sections. Everything visible comes from this file.
 *
 * Asset slots (already in /public):
 *   - public/img/banner.png  -> full-bleed background
 *   - public/img/icon.png    -> circular avatar (and favicon)
 *   - public/audio/ambient.mp3 -> the track that plays
 */

export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "mail" | "x" | "linkedin" | "discord" | "link";
};

export const siteConfig = {
  /* ------------------------------------------------------------------ */
  /* PROFILE                                                             */
  /* ------------------------------------------------------------------ */
  name: "NtzDev",
  /** Shown under the name. Keep it short. */
  role: "Developer",
  /** One or two lines. This is the only paragraph on the page. */
  bio: "Backend, automação e ferramentas. Código que roda e não precisa de babá.",
  location: "Brasil",

  /* ------------------------------------------------------------------ */
  /* ASSETS                                                              */
  /* ------------------------------------------------------------------ */
  assets: {
    background: "/img/banner.png",
    avatar: "/img/icon.png",
    audio: "/audio/ambient.mp3",
  },

  /**
   * Background tuning. The page is built to run DARK — these defaults push the
   * banner well back so the avatar and text carry the screen.
   *   darkness: 0..1 — higher = darker. 0.78 is the tuned default.
   *   blur:     px   — softens the banner behind the content. 2-6 reads well.
   */
  background: {
    darkness: 0.78,
    blur: 3,
    /** How much of the banner's color still bleeds through. 0..1. */
    opacity: 0.45,
  },

  /**
   * Avatar ring: a slow-rotating conic gradient around the circular icon.
   * Set `animated: false` for a static ring.
   */
  avatar: {
    size: 168,
    animated: true,
  },

  /* ------------------------------------------------------------------ */
  /* MUSIC                                                               */
  /* ------------------------------------------------------------------ */
  audioMeta: {
    title: "Ambient",
    artist: "NtzDev",
    /** Final volume, 0..1. Background music — keep it low. */
    volume: 0.4,
    /** Seconds for fade in / fade out. */
    fadeSeconds: 2,
    /**
     * true  = sit silent until the visitor presses the button themselves.
     * false = start silent and rise on the first click/key/scroll anywhere.
     *
     * Browsers never allow sound before a user gesture. There is no way around
     * that; these are the only two honest behaviours.
     */
    requireClick: false,
  },

  /* ------------------------------------------------------------------ */
  /* LINKS — the row of icons under the avatar                           */
  /* ------------------------------------------------------------------ */
  githubUser: "081XDEV",
  links: [
    { label: "GitHub", href: "https://github.com/081XDEV", icon: "github" },
    // Uncomment and fill to add more:
    // { label: "X",        href: "https://x.com/SEU_USER",           icon: "x" },
    // { label: "Discord",  href: "https://discord.com/users/SEU_ID", icon: "discord" },
    // { label: "LinkedIn", href: "https://linkedin.com/in/SEU_USER", icon: "linkedin" },
    // { label: "Email",    href: "mailto:seu@email.com",             icon: "mail" },
  ] as SocialLink[],

  /* ------------------------------------------------------------------ */
  /* SEO                                                                 */
  /* ------------------------------------------------------------------ */
  url: "https://ntzdev-portfolio.vercel.app",
  description: "NtzDev — desenvolvedor. Backend, automação e ferramentas.",
  keywords: ["NtzDev", "developer", "081XDEV"],

  /** Signature printed in devtools. false to hide. */
  consoleSignature: true,
};

export type SiteConfig = typeof siteConfig;
