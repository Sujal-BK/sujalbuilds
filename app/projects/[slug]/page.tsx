import type { Metadata } from "next";
import { PageLink } from "../../page-link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudies } from "../../case-studies";
import { projects } from "../../portfolio";
import { CaseVisual } from "./case-visual";
import "./case-study.css";
import { NewTabLink } from "../../new-tab-link";
import { SITE_NAME } from "../../site";
import { ProjectStructuredData } from "../../structured-data";
import { SketchapawDemo } from "../../demos/sketchapaw-demo";
import { UrecruitsDemo } from "../../demos/urecruits-demo";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return {};
  const title = `${project.name}: ${project.category} case study`;
  const url = `/projects/${project.slug}`;
  return {
    title,
    description: project.seoDescription,
    alternates: { canonical: url },
    openGraph: { title: `${title} | ${SITE_NAME}`, description: project.seoDescription, type: "article", url, siteName: SITE_NAME, authors: [SITE_NAME] },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE_NAME}`, description: project.seoDescription },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  const study = caseStudies[project.slug];
  const next = projects.find((entry) => entry.slug !== slug);
  const recruiting = slug === "urecruits";
  const meta = [
    { label: "My role", value: study.role },
    { label: "Focus", value: study.focus },
    { label: "Technology", value: project.stack.join(" · ") },
  ];

  return (
    <main className="case-study" data-project={project.slug}>
      <ProjectStructuredData project={project} />
      <header className="case-hero">
        <div className="shell">
          <div className="case-nav">
            <PageLink href="/#work"><ArrowLeft size={18} /> My work</PageLink>
            <NewTabLink href={project.url}>Visit {project.name} <ArrowUpRight size={17} /></NewTabLink>
          </div>
          <div className="case-opening">
            <div>
              <p className="eyebrow">{project.category}</p>
              <h1>{project.name}<span className="period">.</span></h1>
              <p className="case-tagline">{project.headline}</p>
              <a className="button primary" href="#demo">Try the demo <ArrowDown size={17} /></a>
            </div>
            <CaseVisual slug={project.slug} />
          </div>
          <dl className="case-meta">
            {meta.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
      </header>

      <section className="case-story shell" aria-labelledby="challenge">
        <div>
          <p className="eyebrow">The brief</p>
          <h2 id="challenge">{study.goal}</h2>
        </div>
        <div><p>{study.challenge}</p></div>
      </section>

      <section id="demo" className="case-demo shell" aria-labelledby="demo-heading">
        <p className="eyebrow">Interactive demo</p>
        <h2 id="demo-heading">{recruiting ? "Review a hiring decision" : "Create a pet portrait"}</h2>
        <p className="section-lead">{recruiting
          ? "Follow an appeal from the recruiter’s inbox to a reply, or take control and explore retention settings."
          : "Choose a style, preview the artwork and see how add-ons change the cart total."}</p>
        {recruiting ? <UrecruitsDemo /> : <SketchapawDemo />}
      </section>

      <section className="case-built shell" aria-labelledby="built">
        <p className="eyebrow">Engineering decisions</p>
        <h2 id="built">What I built</h2>
        <div className="case-decisions">
          {study.decisions.map(({ title, body }, index) => (
            <article key={title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-outcome" aria-labelledby="outcome">
        <div className="shell">
          <h2 id="outcome" className="eyebrow">The result</h2>
          <p>{study.outcome}</p>
          <NewTabLink className="text-link" href={project.url}>Visit {project.name} <ArrowUpRight size={18} /></NewTabLink>
        </div>
      </section>

      {next && <footer className="case-footer">
        <PageLink className="shell" href={`/projects/${next.slug}`} aria-label={`Next: ${next.name}`}>
          <span>Next project</span>
          <strong>{next.name}</strong>
          <ArrowRight strokeWidth={1.3} />
        </PageLink>
      </footer>}
    </main>
  );
}
