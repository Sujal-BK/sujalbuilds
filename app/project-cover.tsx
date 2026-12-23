import Image from "next/image";
import { Database, FileText, Scale, ShieldCheck } from "lucide-react";
import type { ProjectSlug } from "./case-studies";

export function ProjectCover({ slug }: { slug: ProjectSlug }) {
  if (slug === "urecruits") {
    return (
      <div className="work-cover work-cover-recruiting">
        <div className="cover-console">
          <div className="cover-console-bar"><ShieldCheck size={16} /><strong>Compliance Center</strong><span>Sample data</span></div>
          <div className="cover-record"><span className="sample-avatar" aria-hidden="true">AM</span><div><strong>Alex Morgan</strong><small>Appeal awaiting a reply</small></div></div>
          <div className="cover-milestones">
            <span><Scale size={14} /> Appeals</span><span><Database size={14} /> Retention</span><span><FileText size={14} /> Notices</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="work-cover work-cover-portrait">
      <figure className="cover-pet-source">
        <Image src="/sketchapaw/puppy-original.webp" alt="Sample reference photo of a puppy" fill sizes="(max-width: 700px) 25vw, 155px" />
        <figcaption>Reference photo</figcaption>
      </figure>
      <figure className="cover-pet-art">
        <Image src="/sketchapaw/puppy-watercolor.webp" alt="Watercolor portrait of the same puppy" fill sizes="(max-width: 700px) 42vw, 252px" />
        <figcaption>Watercolor preview</figcaption>
      </figure>
    </div>
  );
}
