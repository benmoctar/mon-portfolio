"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Download, Menu, X } from "lucide-react";

const links = [
  { href: "#experience", label: "Expérience" },
  { href: "#projets", label: "Projets" },
  { href: "#competences", label: "Compétences" },
  { href: "#formation", label: "Formation" },
  { href: "#contact", label: "Contact" },
];

const observed = [...links.map((l) => l.href.slice(1)), "cv"];

export function Nav({ initials }: { initials: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < window.innerHeight * 0.5) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    observed.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        open ? "bg-ink" : scrolled ? "border-b border-line bg-ink/80 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav aria-label="Navigation principale" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#" className="font-display text-lg font-bold tracking-tight" aria-label="Haut de la page">
          <span className="text-gradient">{initials}</span>
          <span className="text-mist">.dev</span>
        </a>
        <div className="flex items-center gap-1 sm:gap-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? "true" : undefined}
              className={`relative hidden rounded-full px-3 py-1.5 text-sm transition-colors hover:text-snow md:block ${
                active === l.href ? "text-snow" : "text-mist"
              }`}
            >
              {active === l.href && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 -z-10 rounded-full bg-white/[0.08]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              {l.label}
            </a>
          ))}
          <a
            href="#cv"
            className="ml-2 inline-flex items-center gap-2 rounded-full bg-snow px-4 py-1.5 text-sm font-medium text-ink transition hover:bg-cyan"
          >
            <Download className="size-4" />
            CV
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="ml-1 rounded-full p-2.5 text-snow transition hover:bg-white/5 md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className={`absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-cyan to-violet ${scrolled ? "opacity-100" : "opacity-0"}`}
      />
      {open && (
        <div id="menu-mobile" className="h-[calc(100dvh-4rem)] border-t border-line bg-ink px-6 pb-6 md:hidden">
          <ul className="flex flex-col pt-2">
            {[...links, { href: "#cv", label: "CV" }].map((l, i) => (
              <motion.li
                key={l.href}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.href ? "true" : undefined}
                  className={`block rounded-xl px-3 py-3.5 text-lg transition hover:bg-white/5 ${
                    active === l.href ? "text-cyan" : "text-snow"
                  }`}
                >
                  {l.label}
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
