import { ArrowRight, ExternalLink } from "lucide-react";
import profile from "@/content/profile.json";
import { projectShowcase } from "@/content/showcase";
import { Reveal, SectionTitle } from "./Reveal";

type Project = (typeof profile.projects)[number];

const projects = projectShowcase
  .map((s) => ({ ...s, data: profile.projects.find((p) => p.id === s.id) }))
  .filter((p): p is typeof p & { data: Project } => Boolean(p.data));

function Flow({ steps }: { steps: string[] }) {
  const step = 0.8;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {steps.map((label, i) => (
        <div key={label} className="flex items-center gap-2">
          <span
            className="node-pulse rounded-lg border border-cyan/25 bg-cyan/5 px-3 py-1.5 font-mono text-xs text-cyan"
            style={{ animationDelay: `${i * step}s`, animationDuration: `${steps.length * step}s` }}
          >
            {label}
          </span>
          {i < steps.length - 1 && (
            <span className="flex items-center">
              <span className="relative block h-2 w-6">
                <span className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-cyan/40 to-violet/40" />
                <span
                  className="packet"
                  style={{ animationDelay: `${i * step + step / 2}s`, animationDuration: `${steps.length * step}s` }}
                />
              </span>
              <ArrowRight className="-ml-1 size-3 text-mist" />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((s) => (
        <span key={s} className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-xs text-mist">
          {s}
        </span>
      ))}
    </div>
  );
}

export function Projects() {
  const [featured, ...others] = projects;

  return (
    <section id="projets" className="mx-auto max-w-6xl px-6 py-28">
      <SectionTitle eyebrow="02 · réalisations" title="Projets" />

      {featured && (
        <Reveal className="glow-border card relative overflow-hidden p-8 sm:p-10">
          <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-violet/20 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan">
                Projet phare · {featured.data.context}
                {"status" in featured.data && featured.data.status ? ` · ${featured.data.status}` : ""}
              </p>
              <h3 className="mt-3 font-display text-3xl font-bold">{featured.data.name}</h3>
              <p className="mt-1 text-lg text-mist">{featured.data.description}</p>
              <ul className="mt-6 space-y-3 text-snow/85">
                {featured.data.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-violet" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-6">
              {featured.highlights && (
                <div className="grid grid-cols-2 gap-3">
                  {featured.highlights.map((h) => (
                    <div key={h} className="rounded-xl border border-line bg-ink/60 p-4 text-sm font-medium">
                      {h}
                    </div>
                  ))}
                </div>
              )}
              {featured.flow && (
                <div className="rounded-xl border border-line bg-ink/60 p-5">
                  <p className="mb-3 font-mono text-xs text-mist">architecture</p>
                  <Flow steps={featured.flow} />
                </div>
              )}
              <Stack items={featured.data.stack} />
            </div>
          </div>
        </Reveal>
      )}

      <div className="perspective mt-6 grid gap-6 md:grid-cols-3">
        {others.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08} tilt className="card group flex flex-col p-7 transition hover:border-cyan/40">
            <p className="font-mono text-xs uppercase tracking-widest text-mist">
              {p.data.context}
              {"status" in p.data && p.data.status ? ` · ${p.data.status}` : ""}
            </p>
            <h3 className="mt-3 font-display text-xl font-semibold transition group-hover:text-cyan">{p.data.name}</h3>
            <p className="mt-1 text-sm text-mist">{p.data.description}</p>
            {p.flow && (
              <div className="mt-5">
                <Flow steps={p.flow} />
              </div>
            )}
            <ul className="mt-5 flex-1 space-y-2 text-sm text-snow/80">
              {p.data.bullets.map((b) => (
                <li key={b} className="flex gap-2.5">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-cyan" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Stack items={p.data.stack} />
            </div>
            {p.link && (
              <a href={p.link.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm text-cyan">
                {p.link.label}
                <ExternalLink className="size-3.5" />
              </a>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
