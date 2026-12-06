"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { terminal } from "@/content/showcase";

function JsonLine({ line }: { line: string }) {
  const parts = line.split(/("(?:[^"\\]|\\.)*"(?:\s*:)?)/g);
  return (
    <span className="block">
      {parts.map((part, i) =>
        part.startsWith("\"") ? (
          <span key={i} className={part.trimEnd().endsWith(":") ? "text-violet" : "text-lime"}>
            {part}
          </span>
        ) : (
          <span key={i} className="text-mist">
            {part}
          </span>
        ),
      )}
    </span>
  );
}

export function Terminal() {
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const [lines, setLines] = useState(0);

  useEffect(() => {
    if (reduce) {
      setTyped(terminal.command.length);
      setLines(terminal.response.length + 1);
      return;
    }
    let i = 0;
    const typing = setInterval(() => {
      i += 1;
      setTyped(i);
      if (i >= terminal.command.length) {
        clearInterval(typing);
        let l = 0;
        const printing = setInterval(() => {
          l += 1;
          setLines(l);
          if (l > terminal.response.length) clearInterval(printing);
        }, 140);
      }
    }, 28);
    return () => clearInterval(typing);
  }, [reduce]);

  const done = lines > terminal.response.length;

  return (
    <div className="glow-border card overflow-hidden rounded-2xl bg-panel/80 shadow-2xl shadow-cyan/5 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-mist">{terminal.title}</span>
      </div>
      <pre className="min-h-64 whitespace-pre-wrap [overflow-wrap:anywhere] p-5 font-mono text-xs leading-relaxed sm:text-[13px]">
        <code>
          <span className="text-lime">➜ </span>
          <span className="text-snow">{terminal.command.slice(0, typed)}</span>
          {typed < terminal.command.length && <span className="caret text-cyan">▋</span>}
          {"\n"}
          {terminal.response.slice(0, lines).map((line, i) => (
            <JsonLine key={i} line={line} />
          ))}
          {done && (
            <span className="mt-3 block">
              <span className="text-cyan">{terminal.status}</span> <span className="caret text-cyan">▋</span>
            </span>
          )}
        </code>
      </pre>
      <a
        href="#contact"
        aria-hidden={!done}
        tabIndex={done ? 0 : -1}
        className={`flex items-center justify-between border-t border-line px-5 py-3 font-mono text-xs transition duration-500 hover:bg-white/5 ${
          done ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <span className="text-mist">réponse attendue</span>
        <span className="text-lime">Répondre à la requête →</span>
      </a>
    </div>
  );
}
