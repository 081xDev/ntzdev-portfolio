import Image from "next/image";
import { siteConfig } from "@/site.config";
import { Icon } from "@/components/icon";

/**
 * Profile
 *
 * The whole page. One centered column: circular avatar with a rotating ring,
 * name, role, bio, location, and the link row.
 *
 * Every element uses `.rise` with a staggered --d so the page assembles itself
 * in one clean motion. Pure CSS, no JS, no animation library.
 */
export function Profile() {
  const { name, role, bio, location, links, assets, avatar, githubUser } = siteConfig;

  return (
    <main className="relative flex min-h-[100svh] w-full items-center justify-center px-6 py-16">
      <div className="flex w-full max-w-md flex-col items-center text-center">
        {/* ------------------------------------------------ avatar */}
        <div
          className="rise avatar mb-7"
          data-animated={avatar.animated}
          style={
            {
              width: avatar.size,
              height: avatar.size,
              "--d": "0ms",
            } as React.CSSProperties
          }
        >
          <Image
            src={assets.avatar}
            alt={name}
            width={avatar.size}
            height={avatar.size}
            priority
            sizes={`${avatar.size}px`}
            className="h-full w-full"
          />
        </div>

        {/* ------------------------------------------------ name */}
        <h1
          className="rise text-4xl font-semibold tracking-[-0.02em] sm:text-[2.75rem]"
          style={{ "--d": "120ms" } as React.CSSProperties}
        >
          {name}
        </h1>

        {/* ------------------------------------------------ role */}
        <p
          className="rise mt-2.5 font-mono text-sm text-[hsl(var(--accent))]"
          style={{ "--d": "200ms" } as React.CSSProperties}
        >
          {role}
        </p>

        {/* ------------------------------------------------ bio */}
        <p
          className="rise mt-5 text-pretty text-[15px] leading-relaxed text-[hsl(var(--muted))]"
          style={{ "--d": "280ms" } as React.CSSProperties}
        >
          {bio}
        </p>

        {/* ------------------------------------------------ location */}
        <p
          className="rise mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-[hsl(var(--muted))] opacity-70"
          style={{ "--d": "340ms" } as React.CSSProperties}
        >
          <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
            <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          {location}
        </p>

        {/* ------------------------------------------------ links */}
        <div
          className="rise mt-8 flex items-center gap-2.5"
          style={{ "--d": "400ms" } as React.CSSProperties}
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              aria-label={link.label}
              title={link.label}
              className="grid h-11 w-11 place-items-center rounded-full border border-[hsl(var(--fg)/0.1)] bg-[hsl(var(--bg)/0.4)] text-[hsl(var(--muted))] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[hsl(var(--accent)/0.55)] hover:text-[hsl(var(--accent))] hover:shadow-[0_0_24px_-6px_hsl(var(--accent)/0.7)]"
            >
              <Icon name={link.icon} className="h-[18px] w-[18px]" />
            </a>
          ))}
        </div>

        {/* ------------------------------------------------ footer line */}
        <p
          className="rise mt-12 font-mono text-[10px] text-[hsl(var(--muted))] opacity-40"
          style={{ "--d": "480ms" } as React.CSSProperties}
        >
          github.com/{githubUser}
        </p>
      </div>
    </main>
  );
}
