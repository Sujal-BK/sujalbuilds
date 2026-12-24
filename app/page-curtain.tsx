"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const FIRST_GREETING_MS = 360;
const NEXT_GREETING_MS = 190;
const greetings = [
  ["en", "Hello"], ["fr", "Bonjour"], ["es", "Hola"], ["hi", "नमस्ते"],
  ["it", "Ciao"], ["ja", "こんにちは"], ["gu", "કેમ છો"], ["en", "Hello"],
];

export function PageCurtain() {
  const pathname = usePathname();
  const [visit, setVisit] = useState({ pathname, first: true });
  if (visit.pathname !== pathname) setVisit({ pathname, first: false });

  const welcome = visit.first && pathname === "/";
  const [index, setIndex] = useState(0);
  const [lang, word] = greetings[index];

  useEffect(() => {
    if (!welcome || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = greetings.slice(1).map((_, offset) =>
      window.setTimeout(() => setIndex(offset + 1), FIRST_GREETING_MS + offset * NEXT_GREETING_MS)
    );
    return () => timers.forEach(timer => window.clearTimeout(timer));
  }, [welcome]);

  return (
    <div key={pathname} id="page-curtain" aria-hidden="true" className={welcome ? "welcome" : "route-reveal"}>
      {welcome && <span lang={lang}>{word}</span>}
    </div>
  );
}
