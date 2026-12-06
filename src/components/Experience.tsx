"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import profile from "@/content/profile.json";
import { Reveal, SectionTitle } from "./Reveal";

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-28">
      <SectionTitle eyebrow="01 · parcours" title="Expérience professionnelle" />
      <ol ref={ref} className="relative space-y-10 pl-8 sm:pl-10">
        <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-line" />
        <motion.span
          aria-hidden
          style={{ scaleY: reduce ? 1 : draw }}
          className="absolute inset-y-0 left-0 w-px origin-top bg-gradient-to-b from-cyan via-violet to-cyan shadow-[0_0_8px_var(--color-cyan)]"
        />
        {profile.experience.map((exp, i) => (
          <li key={exp.id} className="relative">
            <motion.span
              aria-hidden
              initial={reduce ? false : { scale: 0.3, opacity: 0.3 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-35% 0px -35% 0px" }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className="absolute -left-10 top-2 size-4 rounded-full border-4 border-ink bg-gradient-to-br from-cyan to-violet shadow-[0_0_14px_var(--color-cyan)] sm:-left-12"
            />
            {i === 0 && (
              <p className="mb-2 font-mono text-xs text-lime">
                HEAD <span className="text-mist">→ expérience la plus récente</span>
              </p>
            )}
            <Reveal delay={i * 0.1} className="card p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display text-xl font-semibold">
                  {exp.role} <span className="text-gradient">· {exp.company}</span>
                </h3>
                <p className="font-mono text-sm text-mist">
                  {exp.dates} · {exp.duration}
                </p>
              </div>
              <p className="mt-1 text-sm text-mist">
                {"context" in exp && exp.context ? `${exp.context} · ` : ""}
                {exp.location}
              </p>
              <ul className="mt-5 space-y-2.5 text-snow/85">
                {exp.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-cyan" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {exp.stack.map((s) => (
                  <span key={s} className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-xs text-mist">
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
