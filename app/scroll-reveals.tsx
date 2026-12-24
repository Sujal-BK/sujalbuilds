"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const targets = [
  ".work-intro", ".work-section h2", ".project-card",
  ".voice-intro", ".voice-console", ".about-section > div:first-child",
  ".timeline article", ".stack-section h2", ".stack-explorer",
  ".contact-content", ".footer-line",
  ".case-story > div", ".case-study > section > h2",
  ".case-demo > .section-lead", ".case-demo > .demo",
  ".case-decisions article", ".case-outcome > div",
  ".case-footer",
].join(", ");

export function ScrollReveals() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = document.querySelectorAll(targets);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        entry.target.classList.add("in-view");
      }
    });
    elements.forEach(element => observer.observe(element));
    return () => {
      observer.disconnect();
      elements.forEach(element => element.classList.remove("in-view"));
    };
  }, [pathname]);

  return null;
}
