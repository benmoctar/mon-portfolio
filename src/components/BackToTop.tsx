"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#"
      aria-label="Revenir en haut de la page"
      tabIndex={visible ? 0 : -1}
      className={`fixed right-5 bottom-5 z-40 rounded-full border border-line bg-panel/90 p-3 text-snow shadow-lg backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-cyan/60 hover:text-cyan ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp className="size-5" />
    </a>
  );
}
