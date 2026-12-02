import { siteConfig } from "@/site.config";

/** Section heading with an index number and a hairline. */
function SectionHead({
  index,
  title,
  kicker,
}: {
  index: string;
  title: string;
  kicker?: string;
}) {
  return (
    <div data-reveal className="mb-10">
      <div className="mb-4 flex items-baseline gap-3">
        <span className="font-mono text-xs text-[hsl(var(--accent))]">
          {index}
        </span>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h2>
      </div>
      {kicker && (
        <p className="max-w-lg text-sm leading-relaxed text-[hsl(var(--muted))]">
          {kicker}
        </p>
      )}
      <div className="hairline mt-6" />
    </div>
  );
}

export function About() {
  return (
    <section
      id="sobre"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHead index="01" title="Sobre" />

      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="space-y-5">
          {siteConfig.about.map((line, i) => (
            <p
              key={i}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className="text-pretty text-base leading-relaxed text-[hsl(var(--muted))] first:text-[hsl(var(--fg))] first:text-lg sm:text-[17px]"
            >
              {line}
            </p>
          ))}
        </div>

        {/* Fact panel */}
        <dl
          data-reveal
          style={{ "--reveal-delay": "220ms" } as React.CSSProperties}
          className="glass h-fit rounded-[var(--radius-card)] p-6"
        >
          {[
            { k: "Handle", v: siteConfig.name },
            { k: "Foco", v: siteConfig.role },
            { k: "Base", v: siteConfig.location },
            { k: "GitHub", v: `@${siteConfig.githubUser}` },
            { k: "Status", v: "Aberto a projetos" },
          ].map((row, i, arr) => (
            <div
              key={row.k}
              className={`flex items-baseline justify-between gap-6 py-3 ${
                i < arr.length - 1
                  ? "border-b border-[hsl(var(--fg)/0.07)]"
                  : "pb-0"
              }`}
            >
              <dt className="font-mono text-xs text-[hsl(var(--muted))]">
                {row.k}
              </dt>
              <dd className="text-right text-sm font-medium">{row.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Stack() {
  // Duplicated once so the marquee can loop seamlessly at -50%.
  const flat = siteConfig.stack.flatMap((g) => g.items);
  const loop = [...flat, ...flat];

  return (
    <section
      id="stack"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHead index="02" title="Stack" />

      <div className="space-y-7">
        {siteConfig.stack.map((group, gi) => (
          <div
            key={group.group}
            data-reveal
            style={{ "--reveal-delay": `${gi * 80}ms` } as React.CSSProperties}
            className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6"
          >
            <span className="w-32 shrink-0 font-mono text-xs uppercase tracking-wider text-[hsl(var(--muted))]">
              {group.group}
            </span>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="glass rounded-full px-3 py-1.5 text-[13px] transition-colors hover:border-[hsl(var(--accent)/0.45)] hover:text-[hsl(var(--accent))]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Ambient marquee of every tag, edge-faded */}
      <div
        className="relative mt-14 overflow-hidden py-2"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
        }}
        aria-hidden="true"
      >
        <div className="marquee gap-3">
          {loop.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="whitespace-nowrap font-mono text-sm text-[hsl(var(--muted))] opacity-45"
            >
              {item}
              <span className="mx-3 text-[hsl(var(--accent))]">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
