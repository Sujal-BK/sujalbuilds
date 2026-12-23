import type { Metadata } from "next";
import { ArrowDownRight, ArrowRight, ArrowUpRight, AudioLines, Code2, Layers3, Mail, MapPin, Play } from "lucide-react";
import { HeroPortrait } from "./hero-portrait";
import { NewTabLink } from "./new-tab-link";
import { ReadingProgress, ToolkitExplorer } from "./explorers";
import { profiles, projects } from "./portfolio";
import { ProjectCover } from "./project-cover";
import { HomeStructuredData } from "./structured-data";
import { VoiceDemo } from "./voice-demo";

export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { url: "/" } };

const ROLES: Record<(typeof projects)[number]["slug"], string> = {
  urecruits: "Compliance system, job-post language screening, AI egress wrapper, and performance optimization",
  sketchapaw: "Hydrogen storefront, AI previews, and cart pricing",
};

const heroFacts = [
  { label: "Now", value: "Software Engineer, Bitontree" },
  { label: "Building", value: "Hiring workflows and AI commerce" },
  { label: "Based in", value: "Ahmedabad, India" },
];

export default function Home() {
  return (
    <>
      <HomeStructuredData />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#top" aria-label="Sujal Kachhadiya, home"><span className="brand-icon"><Code2 size={21} /></span> Sujal K.</a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#voice">Voice</a>
            <a href="#about">About</a>
            <a href="#stack">Stack</a>
          </nav>
          <a className="header-contact" href="#contact">Contact <ArrowUpRight size={15} /></a>
        </div>
        <ReadingProgress />
      </header>

      <main id="main">
        <section id="top" className="hero shell" aria-labelledby="intro">
          <div className="hero-copy">
            <p className="eyebrow hero-role"><span className="status-dot" /> Full-stack software engineer</p>
            <h1 id="intro">Sujal<br /><span>Kachhadiya<span className="period">.</span></span></h1>
            <p className="intro">I build web products from the interface to the infrastructure beneath it. At Bitontree, I built the compliance system for a recruiting platform and optimized the APIs, micro-frontends, and queries behind it.</p>
            <div className="hero-actions">
              <a className="button primary" href="#work">See the work <ArrowDownRight size={19} /></a>
              <a className="button secondary" href="#voice"><AudioLines size={18} /> Try the voice demo</a>
            </div>
            <dl className="hero-facts">
              {heroFacts.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
          <HeroPortrait />
        </section>

        <section id="work" className="work-section">
          <div className="shell section-content">
            <p className="eyebrow"><Layers3 size={16} /> My work</p>
            <h2>Two products, <br className="wide-break" />shown working<span className="period">.</span></h2>
            <p className="section-lead">Each case study opens with an interactive demo of the real interface, followed by what I built and the decisions that shaped it.</p>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.slug} data-project={project.slug}>
                  <NewTabLink className="project-cover-link" href={`/projects/${project.slug}#demo`} aria-label={`Try the ${project.name} interactive demo`}>
                    <ProjectCover slug={project.slug} />
                    <span className="cover-play"><Play size={15} /> Interactive demo</span>
                  </NewTabLink>
                  <div className="project-copy">
                    <p className="eyebrow">{project.category}</p>
                    <h3>{project.name}</h3>
                    <p className="project-headline">{project.headline}</p>
                    <p className="muted">{project.summary}</p>
                    <ul className="tags" aria-label="Technologies">
                      {project.stack.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <p className="project-role"><strong>What I worked on</strong>{ROLES[project.slug]}</p>
                    <div className="project-links">
                      <NewTabLink className="text-link text-link-solid" href={`/projects/${project.slug}#demo`}>Try the demo<span className="sr-only"> for {project.name}</span> <ArrowRight size={16} /></NewTabLink>
                      <NewTabLink className="text-link" href={`/projects/${project.slug}`}>Case study<span className="sr-only"> for {project.name}</span></NewTabLink>
                      <NewTabLink className="text-link" href={project.url}>Visit site<span className="sr-only"> for {project.name}</span> <ArrowUpRight size={15} /></NewTabLink>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <VoiceDemo />

        <section className="shell section-content about-section" id="about" aria-labelledby="about-heading">
          <div>
            <p className="eyebrow">Background</p>
            <h2 id="about-heading">About me<span className="period">.</span></h2>
            <p className="about-intro">I like working across the stack, especially where a clear interface has to sit on top of a complicated workflow.</p>
            <div className="achievements">
              <NewTabLink href={profiles.leetcode}><strong>200+</strong><span>DSA problems solved on LeetCode <ArrowUpRight size={13} /></span></NewTabLink>
              <div><strong>SIH 2024</strong><span>Selected for the internal hackathon round</span></div>
            </div>
          </div>
          <div className="timeline">
            <article>
              <p className="eyebrow">Jan 2026 – present</p>
              <h3>Software Engineer <span>· Bitontree</span></h3>
              <p>Built the compliance system for a recruiting platform, and optimized its APIs, micro-frontends, and database queries.</p>
            </article>
            <article>
              <p className="eyebrow">2022 – 2026</p>
              <h3>B.E. in Computer Engineering</h3>
              <p>Vishwakarma Government Engineering College, Ahmedabad · 8.50 CGPA</p>
            </article>
          </div>
        </section>

        <section id="stack" className="stack-section">
          <div className="shell section-content">
            <p className="eyebrow">Technologies</p>
            <h2>My toolkit<span className="period">.</span></h2>
            <ToolkitExplorer />
          </div>
        </section>
      </main>

      <footer id="contact" className="shell section-content contact-section">
        <div className="contact-content">
          <div>
            <p className="eyebrow"><Mail size={16} /> Contact</p>
            <h2>Let’s talk<span className="period">.</span></h2>
            <p className="section-lead">Have a project, a role, or a question? Email is the quickest way to reach me.</p>
            <a className="email-link" href={`mailto:${profiles.email}`}>{profiles.email}</a>
          </div>
          <div className="socials">
            <NewTabLink className="button secondary" href={profiles.github}>GitHub <ArrowUpRight size={16} /></NewTabLink>
            <NewTabLink className="button secondary" href={profiles.linkedin}>LinkedIn <ArrowUpRight size={16} /></NewTabLink>
          </div>
        </div>
        <div className="footer-line"><span><MapPin size={13} /> Sujal Kachhadiya · Ahmedabad, India</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </>
  );
}
