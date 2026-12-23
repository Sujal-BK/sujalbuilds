import { profiles, projects } from "./portfolio";
import { SITE_DESCRIPTION, SITE_NAME, siteUrl } from "./site";

type Project = (typeof projects)[number];

const personId = `${siteUrl}/#person`;

const person = {
  "@type": "Person",
  "@id": personId,
  name: SITE_NAME,
  url: siteUrl,
  image: `${siteUrl}/sujal-portrait.webp`,
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "Bitontree" },
  address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Vishwakarma Government Engineering College" },
  knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "NestJS", "REST APIs", "PostgreSQL", "Docker", "AWS"],
  sameAs: [profiles.github, profiles.linkedin, profiles.leetcode],
};

const website = { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: SITE_NAME, url: siteUrl, description: SITE_DESCRIPTION, inLanguage: "en", publisher: { "@id": personId } };

function JsonLd({ graph }: { graph: object[] }) {
  // "<" is escaped so a stray "</script>" in the data can never close the tag early.
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function HomeStructuredData() {
  return <JsonLd graph={[person, website]} />;
}

export function ProjectStructuredData({ project }: { project: Project }) {
  const url = `${siteUrl}/projects/${project.slug}`;
  const work = {
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: `${project.name}: ${project.category}`,
    description: project.summary,
    url,
    author: { "@id": personId },
    keywords: project.stack.join(", "),
    inLanguage: "en",
    isPartOf: { "@id": `${siteUrl}/#website` },
  };
  const breadcrumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: siteUrl },
      { "@type": "ListItem", position: 2, name: "My work", item: `${siteUrl}/#work` },
      { "@type": "ListItem", position: 3, name: project.name, item: url },
    ],
  };
  return <JsonLd graph={[person, website, work, breadcrumbs]} />;
}
