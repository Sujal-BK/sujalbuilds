"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const caseStudyTargets = [
  ".case-story > div", ".case-study > section > h2",
  ".case-demo > .section-lead", ".case-demo > .demo",
  ".case-decisions article", ".case-outcome > div",
  ".case-footer",
].join(", ");

const HOMEPAGE_TARGETS = "[data-reveal]";
/** Homepage reveals start hidden, so they wait until they are clearly on screen before playing. */
const CLEAR_OF_BOTTOM_EDGE = "0px 0px -10% 0px";

function revealOnce(selector: string, rootMargin?: string) {
  const elements = document.querySelectorAll(selector);
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.classList.add("in-view");
    }
  }, { rootMargin });
  elements.forEach((element) => observer.observe(element));
  return () => {
    observer.disconnect();
    elements.forEach((element) => element.classList.remove("in-view"));
  };
}

export function ScrollReveals() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.dataset.reveals = "";
    const stops = [revealOnce(caseStudyTargets), revealOnce(HOMEPAGE_TARGETS, CLEAR_OF_BOTTOM_EDGE)];
    return () => stops.forEach((stop) => stop());
  }, [pathname]);

  return null;
}
