"use client";

import Image from "next/image";
import { ArrowUpRight, AudioLines, Code2, Layers3 } from "lucide-react";
import type { PointerEvent } from "react";

const points = [
  { label: "My work", anchor: "#work", Icon: Layers3, position: "work" },
  { label: "Tech stack", anchor: "#stack", Icon: Code2, position: "stack" },
  { label: "Voice demo", anchor: "#voice", Icon: AudioLines, position: "voice" },
];

function movePortrait(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const stage = event.currentTarget;
  const bounds = stage.getBoundingClientRect();
  const horizontal = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
  const vertical = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
  stage.style.setProperty("--pointer-x", String(horizontal));
  stage.style.setProperty("--pointer-y", String(vertical));
}

function resetPortrait(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--pointer-x");
  event.currentTarget.style.removeProperty("--pointer-y");
}

export function HeroPortrait() {
  return (
    <figure className="portrait-stage" onPointerMove={movePortrait} onPointerLeave={resetPortrait} onPointerCancel={resetPortrait}>
      <div className="portrait-grid" aria-hidden="true" />
      <div className="portrait-frame" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="portrait-halo" aria-hidden="true" />
      <div className="portrait-person">
        <Image src="/sujal-portrait.webp" alt="Portrait of Sujal Kachhadiya" fill sizes="(max-width: 700px) 80vw, 420px" preload />
      </div>
      <div className="portrait-links">
        {points.map(({ label, anchor, Icon, position }) => (
          <a className={`portrait-point portrait-point-${position}`} href={anchor} key={anchor}>
            <Icon size={15} /> {label} <ArrowUpRight size={13} />
          </a>
        ))}
      </div>
    </figure>
  );
}
