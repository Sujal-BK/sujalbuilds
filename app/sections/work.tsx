import { ArrowUpRight } from "lucide-react";
import { NewTabLink } from "../new-tab-link";
import { PageLink } from "../page-link";
import { projects } from "../portfolio";
import { ProjectStage } from "./project-stage";
import { Statement } from "./statement";
import "./work.css";

const ROLES: Record<(typeof projects)[number]["slug"], string> = {
  urecruits: "API performance, hiring compliance and AI safeguards",
  sketchapaw: "Hydrogen storefront, AI previews, and cart pricing",
};

export function Work() {
  return (
    <section id="work" className="work-section">
      <Statement />
      <h2 className="shell work-label">Selected work</h2>
      {projects.map((project) => (
        <ProjectStage key={project.slug} slug={project.slug} name={project.name}>
          <p className="stage-kind">{project.category}</p>
          <h3>{project.name}</h3>
          <p className="stage-headline">{project.headline}</p>
          <p className="stage-summary">{project.summary}</p>
          <p className="stage-role"><strong>What I worked on</strong>{ROLES[project.slug]}</p>
          <ul className="stage-stack" aria-label="Technologies">
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="stage-links">
            <PageLink className="pill" href={`/projects/${project.slug}`}><span>Case study<span className="sr-only"> for {project.name}</span></span></PageLink>
            <NewTabLink className="pill" href={project.url}><span>Visit site<span className="sr-only"> for {project.name}</span> <ArrowUpRight size={16} /></span></NewTabLink>
          </div>
        </ProjectStage>
      ))}
    </section>
  );
}
