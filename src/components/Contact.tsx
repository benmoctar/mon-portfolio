import { Mail } from "lucide-react";
import profile from "@/content/profile.json";
import { GithubIcon, LinkedinIcon } from "./icons";
import { CopyEmail } from "./CopyEmail";
import { Reveal } from "./Reveal";

const { identity } = profile;
const github = identity.links.find((l) => l.url.includes("github"));
const linkedin = identity.links.find((l) => l.url.includes("linkedin"));

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal className="glow-border card relative overflow-hidden px-8 py-16 text-center sm:px-16">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan/10 via-transparent to-violet/15" />
        <div className="relative">
          <p className="font-mono text-sm text-cyan">06 · contact</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Vous recrutez un stagiaire pour <span className="text-gradient">mars 2027</span> ?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-mist">
            Je cherche un stage de fin d&apos;études de {identity.availability}, à {identity.location} ou ailleurs en
            France. Je réponds sous 24 h.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${identity.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-violet px-7 py-3.5 font-medium text-ink shadow-lg shadow-violet/25 transition hover:brightness-110"
            >
              <Mail className="size-4" />
              {identity.email}
            </a>
            <CopyEmail email={identity.email} />
            {linkedin && (
              <a href={linkedin.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 transition hover:border-cyan/60 hover:bg-white/5">
                <LinkedinIcon className="size-4" />
                LinkedIn
              </a>
            )}
            {github && (
              <a href={github.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 transition hover:border-cyan/60 hover:bg-white/5">
                <GithubIcon className="size-4" />
                GitHub
              </a>
            )}
          </div>
        </div>
      </Reveal>
      <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-sm text-mist">
        <p>
          © {new Date().getFullYear()} {identity.first_name} {identity.last_name}
        </p>
        <p className="font-mono text-xs">Next.js · TypeScript · Tailwind CSS · généré depuis un profil YAML unique</p>
      </footer>
    </section>
  );
}
