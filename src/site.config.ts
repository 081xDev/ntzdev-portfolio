/**
 * site.config.ts — the single place you edit.
 *
 * Everything on the page reads from here. Change text here, not in components.
 * Asset slots (drop your files at these exact paths in /public):
 *   - public/img/banner.png      -> your background banner (PNG or JPG)
 *   - public/img/icon.png        -> your icon (also used as favicon + OG image)
 *   - public/audio/ambient.mp3   -> your music
 *
 * If a file is missing the site still builds and runs — the background falls back
 * to the animated aurora and the audio button hides itself.
 */

export type Project = {
  name: string;
  blurb: string;
  stack: string[];
  href: string;
  /** Optional short label shown as a corner tag, e.g. "2025" or "WIP". */
  tag?: string;
  /** Set true to render the card as featured (spans wider on desktop). */
  featured?: boolean;
};

export type SocialLink = {
  label: string;
  href: string;
  /** Inline SVG path data for the icon. Kept local so there's no icon dependency. */
  icon: "github" | "mail" | "x" | "linkedin" | "discord" | "link";
};

export const siteConfig = {
  /* ------------------------------------------------------------------ */
  /* IDENTITY                                                            */
  /* ------------------------------------------------------------------ */
  name: "NtzDev",
  /** Shown small above the name in the hero. */
  role: "Developer",
  /** Big hero headline. Keep it short — it's set at display size. */
  headline: "I build things that run.",
  /** One or two lines. This is the sentence people actually read. */
  bio: "Desenvolvedor focado em código que funciona. Backend, automação e ferramentas — do rascunho ao deploy, sem enrolação.",
  location: "Brasil",

  /* ------------------------------------------------------------------ */
  /* LINKS                                                               */
  /* ------------------------------------------------------------------ */
  githubUser: "081XDEV",
  links: [
    { label: "GitHub", href: "https://github.com/081XDEV", icon: "github" },
    // Fill these in and they appear automatically. Delete what you don't use.
    // { label: "X",        href: "https://x.com/SEU_USER",        icon: "x" },
    // { label: "LinkedIn", href: "https://linkedin.com/in/SEU_USER", icon: "linkedin" },
    // { label: "Discord",  href: "https://discord.com/users/SEU_ID", icon: "discord" },
    // { label: "Email",    href: "mailto:seu@email.com",          icon: "mail" },
  ] as SocialLink[],

  /* ------------------------------------------------------------------ */
  /* ASSETS — drop your files at these paths in /public                  */
  /* ------------------------------------------------------------------ */
  /*
   * Both PNG and JPG work. The banner is served through next/image, which
   * re-encodes it to AVIF/WebP per request — so the file you drop in just
   * needs to look good, not be pre-optimized.
   *
   * If you swap a file's extension, change the path here to match.
   *   - public/img/banner.png   (or background.png / background.jpg)
   *   - public/img/icon.png
   *   - public/audio/ambient.mp3
   */
  assets: {
    /** Full-bleed hero background. PNG or JPG. */
    background: "/img/banner.png",
    /** Square icon: favicon + OG preview. PNG. */
    icon: "/img/icon.png",
    /** Ambient loop. MP3. */
    audio: "/audio/ambient.mp3",
  },

  /** Quality/sizing passed to next/image for the banner. */
  backgroundImage: {
    /** 1..100 — AVIF/WebP quality. 82 is a good photo/bandwidth trade. */
    quality: 82,
    /** How far the photo is pushed back behind the content. 0..1. */
    /** Darker = text reads better over a busy photo. */
    opacity: 0.55,
    /** CSS blur in px applied to the photo (keeps focus on text). 0 = sharp. */
    blur: 0,
    /**
     * Vertical focus point of the crop when the banner is wider/taller than the
     * viewport. "center" is safe for most art; "50% 30%" pulls the crop up if
     * the interesting part of your image sits near the top.
     */
    position: "center",
  },

  /** Shown by the audio player. Title/artist of the track you supply. */
  audioMeta: {
    title: "Ambient",
    artist: "NtzDev",
    /** 0..1 — starting volume once playback begins. */
    volume: 0.35,
    /** Seconds for the fade-in and the fade-out on mute. */
    fadeSeconds: 2.5,
    /** true = start muted and let the visitor press play (recommended). */
    startMuted: true,
  },

  /* ------------------------------------------------------------------ */
  /* ABOUT — short lines, rendered as a list with a left rail            */
  /* ------------------------------------------------------------------ */
  about: [
    "Trabalho com backend, automação e tooling — o tipo de código que roda em produção e ninguém precisa vigiar.",
    "Gosto de problema difícil, interface limpa e sistema que aguenta carga.",
    "Aberto a colaborar em projeto, freelance ou coisa que ainda é só uma ideia no papel.",
  ],

  /* ------------------------------------------------------------------ */
  /* STACK — grouped, rendered as tag rows                               */
  /* ------------------------------------------------------------------ */
  stack: [
    { group: "Linguagens", items: ["TypeScript", "Python", "Go", "C#", "Rust", "SQL"] },
    { group: "Web", items: ["React", "Next.js", "Node.js", "Tailwind", "PostgreSQL", "Redis"] },
    { group: "Infra", items: ["Docker", "Linux", "Nginx", "CI/CD", "AWS", "Vercel"] },
    { group: "Ferramentas", items: ["Git", "Neovim", "Figma", "Postman", "Grafana"] },
  ],

  /* ------------------------------------------------------------------ */
  /* PROJECTS — 3 to 6. Replace these entirely with your own.            */
  /* ------------------------------------------------------------------ */
  projects: [
    {
      name: "Projeto Um",
      blurb:
        "Substitui isto — uma linha explicando o que o projeto faz e qual problema resolve.",
      stack: ["Next.js", "TypeScript", "Postgres"],
      href: "https://github.com/081XDEV",
      tag: "2025",
      featured: true,
    },
    {
      name: "Projeto Dois",
      blurb: "Uma linha sobre o que faz, pra quem serve, e o que tem de interessante por dentro.",
      stack: ["Go", "Redis", "Docker"],
      href: "https://github.com/081XDEV",
    },
    {
      name: "Projeto Três",
      blurb: "Outra linha. Sem hype — o que o troço faz e por que ele existe.",
      stack: ["Python", "FastAPI", "SQLite"],
      href: "https://github.com/081XDEV",
    },
  ] as Project[],

  /* ------------------------------------------------------------------ */
  /* SEO / OG                                                            */
  /* ------------------------------------------------------------------ */
  /** Set this after the first deploy so absolute URLs resolve, e.g. "https://ntzdev.vercel.app". */
  url: "https://ntzdev.vercel.app",
  description:
    "NtzDev — desenvolvedor. Backend, automação e ferramentas. Projetos, stack e contato.",
  keywords: ["NtzDev", "developer", "portfolio", "backend", "full-stack", "081XDEV"],

  /** Console signature — appears when someone opens devtools. Set false to hide. */
  consoleSignature: true,
};

export type SiteConfig = typeof siteConfig;
