"use client";

import type { PointerEvent, ReactNode } from "react";

const PULL = 0.3;

function attract(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const { currentTarget: field, clientX, clientY } = event;
  const bounds = field.getBoundingClientRect();
  field.style.setProperty("--pull-x", `${(clientX - bounds.left - bounds.width / 2) * PULL}px`);
  field.style.setProperty("--pull-y", `${(clientY - bounds.top - bounds.height / 2) * PULL}px`);
}

function release(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--pull-x");
  event.currentTarget.style.removeProperty("--pull-y");
}

export function Magnetic({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <span className={`magnetic ${className}`} onPointerMove={attract} onPointerLeave={release} onPointerCancel={release}>
      {children}
    </span>
  );
}
