import Image from "next/image";
import { Check, FileText, MessageSquare, Scale, ShieldCheck } from "lucide-react";
import type { ProjectSlug } from "../../case-studies";

const prints = [
  { style: "original", label: "Original" },
  { style: "watercolor", label: "Watercolor" },
  { style: "pop-art", label: "Pop art" },
];

const steps = [
  { Icon: FileText, label: "Decision recorded" },
  { Icon: Scale, label: "Appeal reviewed" },
  { Icon: MessageSquare, label: "Candidate notified" },
];

export function CaseVisual({ slug }: { slug: ProjectSlug }) {
  if (slug === "sketchapaw") {
    return (
      <figure className="case-art prints" aria-label="A puppy photo and two portrait styles">
        {prints.map(({ style, label }) => (
          <div className="print" key={style}>
            <Image src={`/sketchapaw/puppy-${style}.webp`} alt={label} width={340} height={425}
              sizes="(max-width: 700px) 42vw, 280px" loading="eager" />
            <span>{label}</span>
          </div>
        ))}
      </figure>
    );
  }

  return (
    <figure className="case-art review" aria-label="Example hiring decision review">
      <div className="review-sheet">
        <div className="review-title"><ShieldCheck /> Compliance Center</div>
        {steps.map(({ Icon, label }) => (
          <div className="review-row" key={label}><Icon /> {label}<Check /></div>
        ))}
      </div>
      <div className="review-badge"><Check /> Appeal resolved</div>
    </figure>
  );
}
