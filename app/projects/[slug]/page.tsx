import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudies } from "../../case-studies";
import { projects } from "../../portfolio";
import { ProjectCover } from "../../project-cover";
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
  const meta = [
    { label: "Role", value: study.role },
    { label: "Context", value: study.context },
    { label: "Focus", value: study.focus },
  ];

  return (
    <main className="shell case-study" data-project={project.slug}>
      <ProjectStructuredData project={project} />
      <Link className="text-link" href="/#work"><ArrowLeft size={16} /> My work</Link>

      <header className="case-hero">
        <div>
          <p className="eyebrow">{project.category}</p>
          <h1>{project.name}<span className="period">.</span></h1>
          <p className="project-headline">{project.headline}</p>
          <p className="muted">{project.summary}</p>
          <ul className="tags" aria-label="Technologies">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
          <div className="case-actions">
            <a className="button primary" href="#demo">Try the demo <ArrowDown size={16} /></a>
            <NewTabLink className="button secondary" href={project.url}>Visit {project.name} <ArrowUpRight size={16} /></NewTabLink>
          </div>
        </div>
        <ProjectCover slug={project.slug} />
      </header>

      <dl className="case-meta">
        {meta.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>

      <section className="case-story" aria-labelledby="challenge">
        <div>
          <p className="eyebrow">The goal</p>
          <p className="case-goal">{study.goal}</p>
        </div>
        <div>
          <h2 id="challenge">The challenge</h2>
          <p className="muted">{study.challenge}</p>
        </div>
      </section>

      <section id="demo" className="case-demo" aria-labelledby="demo-heading">
        <p className="eyebrow">See it work</p>
        <h2 id="demo-heading">The product, hands on<span className="period">.</span></h2>
        <p className="section-lead">The real interface, rebuilt on sample data. It plays itself, so jump to any step or take control and click around.</p>
        {project.slug === "urecruits" ? <UrecruitsDemo /> : <SketchapawDemo />}
        <p className="case-disclaimer">
          {project.slug === "urecruits"
            ? "The demo uses sample data only and shows the compliance screens. Language screening, the AI egress wrapper, and the optimization work are not shown in the demo, so they are described below."
            : "The demo is a rebuild of the storefront flow with sample photos and prices. The AI preview, watermarking, and cart pricing happen behind the scenes in the real app and are described in the decisions below."}
        </p>
      </section>

      <section className="case-built" aria-labelledby="built">
        <h2 id="built">What I built</h2>
        <ol className="case-contributions">
          {project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
        </ol>
      </section>

      <section aria-labelledby="decisions">
        <p className="eyebrow">How it works</p>
        <h2 id="decisions">Decisions that mattered<span className="period">.</span></h2>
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
        <p className="eyebrow">The result</p>
        <h2 id="outcome">What it enables</h2>
        <p>{study.outcome}</p>
      </section>

      <footer className="case-footer">
        <NewTabLink className="button primary" href={project.url}>Visit {project.name} <ArrowUpRight size={16} /></NewTabLink>
        {next && <NewTabLink className="button secondary" href={`/projects/${next.slug}`}>Next: {next.name} <ArrowRight size={16} /></NewTabLink>}
      </footer>
    </main>
  );
}
