import { Download, Eye, FileText } from "lucide-react";
import profile from "@/content/profile.json";
import { Reveal, SectionTitle } from "./Reveal";

export function CvSection() {
  return (
    <section id="cv" className="mx-auto max-w-6xl px-6 py-28">
      <SectionTitle eyebrow="04 · candidature" title="Deux CV, selon le poste" />
      <div className="perspective grid gap-6 md:grid-cols-2">
        {profile.variants.map((v, i) => (
          <Reveal key={v.id} delay={i * 0.1} tilt className="card flex flex-col p-8">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-gradient-to-br from-cyan/20 to-violet/20 p-3">
                <FileText className="size-6 text-cyan" />
              </span>
              <h3 className="font-display text-xl font-semibold">{v.headline.replace(/^Stage Développeur /, "")}</h3>
            </div>
            <p className="mt-5 flex-1 leading-relaxed text-mist">{v.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={v.cv}
                download
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-snow px-6 py-3 font-medium text-ink transition hover:bg-cyan"
              >
                <Download className="size-4" />
                Télécharger le PDF
              </a>
              <a
                href={v.cv}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3 font-medium transition hover:border-cyan/60 hover:bg-white/5"
              >
                <Eye className="size-4" />
                Aperçu
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
