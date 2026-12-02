import { siteConfig } from "@/site.config";
import { Icon } from "@/components/icon";

export function Contact() {
  const email = siteConfig.links.find((l) => l.icon === "mail");

  return (
    <section
      id="contato"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div
        data-reveal
        className="glass relative overflow-hidden rounded-[calc(var(--radius-card)*1.5)] p-8 sm:p-12"
      >
        {/* Corner glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[hsl(var(--accent)/0.14)] blur-3xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-24 h-72 w-72 rounded-full bg-[hsl(var(--accent-2)/0.14)] blur-3xl"
        />

        <div className="relative max-w-2xl">
          <p className="mb-4 font-mono text-xs text-[hsl(var(--accent))]">04</p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Vamos construir alguma coisa.
          </h2>
          <p className="mt-4 max-w-md text-pretty leading-relaxed text-[hsl(var(--muted))]">
            Aberto a colaboração, freelance e projeto que ainda está no papel.
            Se tem uma ideia, manda.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {email && (
              <a
                href={email.href}
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-[hsl(var(--fg))] px-5 text-sm font-medium text-[hsl(var(--bg))] transition-transform hover:scale-[1.03]"
              >
                <Icon name="mail" className="h-4 w-4" />
                Enviar e-mail
              </a>
            )}

            <a
              href={`https://github.com/${siteConfig.githubUser}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium ring-1 ring-[hsl(var(--fg)/0.14)] transition-colors hover:ring-[hsl(var(--accent)/0.5)]"
            >
              <Icon name="github" className="h-4 w-4" />
              github.com/{siteConfig.githubUser}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const socials = siteConfig.links;

  return (
    <footer className="mx-auto w-full max-w-6xl px-5 pb-10 pt-4 sm:px-8">
      <div className="hairline mb-7" />

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-medium">{siteConfig.name}</span>
          <span className="font-mono text-[11px] text-[hsl(var(--muted))]">
            © {year} — feito com Next.js, hospedado no Vercel.
          </span>
        </div>

        <div className="flex items-center gap-2">
          {socials.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              aria-label={link.label}
              title={link.label}
              className="grid h-9 w-9 place-items-center rounded-lg text-[hsl(var(--muted))] ring-1 ring-[hsl(var(--fg)/0.09)] transition-colors hover:text-[hsl(var(--accent))] hover:ring-[hsl(var(--accent)/0.45)]"
            >
              <Icon name={link.icon} className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
