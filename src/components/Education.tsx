import { GraduationCap, Languages } from "lucide-react";
import profile from "@/content/profile.json";
import { Reveal, SectionTitle } from "./Reveal";

export function Education() {
  return (
    <section id="formation" className="mx-auto max-w-6xl px-6 py-28">
      <SectionTitle eyebrow="05 · cursus" title="Formation et langues" />
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Reveal className="card p-8">
          <h3 className="flex items-center gap-3 font-display text-xl font-semibold">
            <GraduationCap className="size-5 text-cyan" />
            Formation
          </h3>
          <ul className="mt-6 space-y-6">
            {profile.education.map((e) => (
              <li key={e.degree}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <p className="font-medium">{e.degree}</p>
                  <p className="font-mono text-xs text-mist">{e.dates}</p>
                </div>
                <p className="text-sm text-mist">{e.school}</p>
                {e.courses.length > 0 && <p className="mt-2 text-sm text-snow/70">{e.courses.join(" · ")}</p>}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="card p-8">
          <h3 className="flex items-center gap-3 font-display text-xl font-semibold">
            <Languages className="size-5 text-cyan" />
            Langues
          </h3>
          <ul className="mt-6 space-y-4">
            {profile.languages.map((l) => (
              <li key={l.name}>
                <p className="font-medium">{l.name}</p>
                <p className="text-sm text-mist">{l.level}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
