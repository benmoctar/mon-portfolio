"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, Mail, MapPin } from "lucide-react";
import profile from "@/content/profile.json";
import { roles } from "@/content/showcase";
import { Terminal } from "./Terminal";
import { GithubIcon, LinkedinIcon } from "./icons";

const { identity } = profile;
const github = identity.links.find((l) => l.url.includes("github"));
const linkedin = identity.links.find((l) => l.url.includes("linkedin"));

function RoleTicker() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2200);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <span className="relative inline-flex h-[1.2em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-gradient whitespace-nowrap"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-40 sm:pb-24">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan/20 via-violet/25 to-fuchsia-400/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="min-w-0">
          <motion.div {...fade(0)} className="mb-6 flex flex-wrap items-center gap-4">
            <Image
              src="/profile.jpg"
              alt={`${identity.first_name} ${identity.last_name}`}
              width={72}
              height={72}
              priority
              className="size-18 rounded-2xl border border-line object-cover"
            />
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-sm text-lime">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-lime" />
              </span>
              Recherche un stage de fin d&apos;études · {identity.availability}
            </span>
          </motion.div>

          <motion.h1 {...fade(0.1)} className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {identity.first_name} <span className="text-mist">Moctar</span>
          </motion.h1>

          <motion.p {...fade(0.2)} className="mt-5 font-display text-2xl text-snow/90 sm:text-3xl">
            Développeur full-stack <br className="sm:hidden" />
            <RoleTicker />
          </motion.p>

          <motion.p {...fade(0.3)} className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
            En M2 Ingénierie du Développement Logiciel à Aix-Marseille Université. J&apos;ai livré en production
            chez Ehope (React Native), et je construis en TDD l&apos;API Spring Boot et le front Angular du PFE Alumni.
          </motion.p>

          <motion.div {...fade(0.4)} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#cv"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-violet px-6 py-3 font-medium text-ink shadow-lg shadow-violet/25 transition hover:brightness-110"
            >
              Voir mes CV
              <ArrowDown className="size-4" />
            </a>
            <a
              href={`mailto:${identity.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-medium transition hover:border-cyan/60 hover:bg-white/5"
            >
              <Mail className="size-4" />
              Me contacter
            </a>
            {github && (
              <a href={github.url} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-line p-3 transition hover:border-cyan/60 hover:bg-white/5">
                <GithubIcon className="size-5" />
              </a>
            )}
            {linkedin && (
              <a href={linkedin.url} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-line p-3 transition hover:border-cyan/60 hover:bg-white/5">
                <LinkedinIcon className="size-5" />
              </a>
            )}
          </motion.div>

          <motion.p {...fade(0.5)} className="mt-6 flex items-center gap-2 text-sm text-mist">
            <MapPin className="size-4" />
            {identity.location} · {identity.mobility}
          </motion.p>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96, rotateX: 8 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 1200 }}
          className="min-w-0"
        >
          <Terminal />
        </motion.div>
      </div>
    </section>
  );
}
