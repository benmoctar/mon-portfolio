"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import profile from "@/content/profile.json";
import { Reveal, SectionTitle } from "./Reveal";

const total = profile.skills.reduce((n, g) => n + g.items.length, 0);

export function Skills() {
  const reduce = useReducedMotion();

  const list = {
    hidden: {},
    shown: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } },
  };
  const item = {
    hidden: { opacity: 0, x: -6 },
    shown: { opacity: 1, x: 0, transition: { duration: 0.25 } },
  };

  return (
    <section id="competences" className="mx-auto max-w-6xl px-6 py-28">
      <SectionTitle eyebrow="03 · boîte à outils" title="Compétences techniques" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {profile.skills.map((group, i) => (
          <Reveal key={group.id} delay={i * 0.06} className="card p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-lg font-semibold">{group.label}</h3>
              <span className="font-mono text-xs text-mist">{group.items.length} modules</span>
            </div>
            <motion.ul
              variants={list}
              initial={reduce ? false : "hidden"}
              whileInView="shown"
              viewport={{ once: true, margin: "-60px" }}
              className="mt-4 flex flex-wrap gap-2"
            >
              {group.items.map((skill) => (
                <motion.li
                  key={skill}
                  variants={item}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-ink/60 px-3 py-1.5 text-sm text-snow/85 transition-colors hover:border-cyan/50 hover:text-cyan"
                >
                  <Check className="size-3.5 text-lime" aria-hidden />
                  {skill}
                </motion.li>
              ))}
            </motion.ul>
          </Reveal>
        ))}
      </div>
      <motion.p
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.2, duration: 0.4 }}
        className="mt-6 font-mono text-sm text-mist"
      >
        <span className="text-lime">BUILD SUCCESSFUL</span> · {total} compétences compilées · 0 erreur
      </motion.p>
    </section>
  );
}
