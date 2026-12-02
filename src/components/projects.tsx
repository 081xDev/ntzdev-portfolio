import { siteConfig, type Project } from "@/site.config";

function ArrowUpRight({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      data-reveal
      style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}
      className={`group glass relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[hsl(var(--accent)/0.45)] ${
        project.featured ? "sm:col-span-2" : ""
      }`}
    >
      {/* Hover wash — a soft accent glow that tracks the card corner. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[hsl(var(--accent)/0.16)] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[hsl(var(--muted))] opacity-60">
              {String(index + 1).padStart(2, "0")}
            </span>
            {project.tag && (
              <span className="rounded-full bg-[hsl(var(--fg)/0.06)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-[hsl(var(--muted))]">
                {project.tag}
              </span>
            )}
          </div>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-[hsl(var(--muted))] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[hsl(var(--accent))]" />
        </div>

        <h3
          className={`font-semibold tracking-tight transition-colors group-hover:text-[hsl(var(--accent))] ${
            project.featured ? "text-xl sm:text-2xl" : "text-lg"
          }`}
        >
          {project.name}
        </h3>

        <p
          className={`mt-2.5 text-pretty leading-relaxed text-[hsl(var(--muted))] ${
            project.featured ? "max-w-xl text-[15px]" : "text-sm"
          }`}
        >
          {project.blurb}
        </p>
      </div>

      <div className="relative mt-6 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-[hsl(var(--fg)/0.05)] px-2 py-1 font-mono text-[11px] text-[hsl(var(--muted))] ring-1 ring-inset ring-[hsl(var(--fg)/0.07)]"
          >
            {tech}
          </span>
        ))}
      </div>
    </a>
  );
}

export function Projects() {
  return (
    <section
      id="projetos"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div data-reveal className="mb-10">
        <div className="mb-4 flex items-baseline gap-3">
          <span className="font-mono text-xs text-[hsl(var(--accent))]">03</span>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Projetos
          </h2>
        </div>
        <div className="hairline mt-6" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {siteConfig.projects.map((p, i) => (
          <ProjectCard key={p.name} project={p} index={i} />
        ))}
      </div>

      <div
        data-reveal
        style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
        className="mt-8"
      >
        <a
          href={`https://github.com/${siteConfig.githubUser}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 font-mono text-sm text-[hsl(var(--muted))] transition-colors hover:text-[hsl(var(--accent))]"
        >
          ver todos os repositórios
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}
