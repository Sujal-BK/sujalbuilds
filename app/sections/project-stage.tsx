"use client";

import { Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { ProjectSlug } from "../case-studies";
import { PageLink } from "../page-link";
import { Magnetic } from "./magnetic";
import { PORTRAIT_STEPS, PortraitPrint } from "./portrait-print";
import { RECRUIT_STEPS, RecruitDeck } from "./recruit-deck";

const VISUALS = {
  urecruits: { label: "uRecruits screens", steps: RECRUIT_STEPS, Visual: RecruitDeck },
  sketchapaw: { label: "Portrait styles", steps: PORTRAIT_STEPS, Visual: PortraitPrint },
};

/** Covers everything above the middle of the screen, so a marker stays counted after a fast scroll or a jump past it. */
const ABOVE_CENTRE = "1000000px 0px -50% 0px";

type ProjectStageProps = { slug: ProjectSlug; name: string; children: ReactNode };

export function ProjectStage({ slug, name, children }: ProjectStageProps) {
  const { label, steps, Visual } = VISUALS[slug];
  const [step, setStep] = useState(0);
  const track = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = track.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const passed = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (isIntersecting) passed.add(target);
        else passed.delete(target);
      }
      setStep(Math.max(0, passed.size - 1));
    }, { rootMargin: ABOVE_CENTRE });
    element.querySelectorAll("[data-step]").forEach((marker) => observer.observe(marker));
    return () => observer.disconnect();
  }, []);

  function choose(index: number) {
    // While the stage is pinned the scroll position owns the step, so move the page to match.
    const pinned = pin.current && getComputedStyle(pin.current).position === "sticky";
    if (pinned) track.current?.querySelector(`[data-step="${index}"]`)?.scrollIntoView({ block: "center" });
    else setStep(index);
  }

  return (
    <article ref={track} className="stage" data-project={slug} style={{ "--steps": steps.length } as CSSProperties}>
      <div ref={pin} className="stage-pin">
        <div className="stage-body">
          <div className="stage-copy">{children}</div>
          <div className="stage-visual">
            <Visual step={step} />
            <Magnetic className="stage-play">
              <PageLink className="disc" href={`/projects/${slug}#demo`}>
                <span><Play size={20} /> Try the demo<span className="sr-only"> for {name}</span></span>
              </PageLink>
            </Magnetic>
          </div>
          <div className="stage-tabs" role="group" aria-label={label}>
            {steps.map((title, index) => (
              <button type="button" key={title} aria-pressed={step === index} onClick={() => choose(index)}>{title}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="stage-markers" aria-hidden="true">
        {steps.map((title, index) => <i key={title} data-step={index} />)}
      </div>
    </article>
  );
}
