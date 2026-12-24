"use client";

import { ArrowDownRight, Globe, Pause, Play } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import type { PointerEvent } from "react";

function movePortrait(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const stage = event.currentTarget;
  const bounds = stage.getBoundingClientRect();
  const horizontal = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
  stage.style.setProperty("--pointer-x", String(horizontal));
}

function resetPortrait(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--pointer-x");
}

export function HeroPortrait() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="top" className="hero" aria-labelledby="intro" data-paused={paused}
      onPointerMove={movePortrait} onPointerLeave={resetPortrait} onPointerCancel={resetPortrait}>
      <div className="portrait-person">
        <Image src="/sujal-portrait.webp" alt="Sujal Kachhadiya" fill sizes="100svh" preload />
      </div>
      <p className="location">Based in<br />Ahmedabad, India <Globe size={38} strokeWidth={1.3} /></p>
      <a className="hero-role" href="#work" aria-label="Full-stack software engineer, view selected work">
        <ArrowDownRight size={46} strokeWidth={1.4} />
        Full-stack<br />Software Engineer
      </a>
      <h1 id="intro" aria-label="Sujal Kachhadiya">
        <span>Sujal Kachhadiya<i aria-hidden="true"> — </i></span><span aria-hidden="true">Sujal Kachhadiya — </span>
      </h1>
      <button className="motion-toggle" type="button" onClick={() => setPaused(!paused)}
        aria-label={paused ? "Resume animation" : "Pause animation"}>
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </section>
  );
}
