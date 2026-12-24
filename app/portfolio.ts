export const profiles = {
  email: "sujalkachdiya@gmail.com",
  github: "https://github.com/Sujal-BK",
  linkedin: "https://www.linkedin.com/in/sujal-kachhadiya-702518273",
  leetcode: "https://leetcode.com/u/sujal_kachhadiya_/",
};

export const projects = [
  {
    name: "uRecruits",
    slug: "urecruits",
    category: "Recruitment platform",
    headline: "A faster, more transparent hiring experience.",
    seoDescription: "My work on uRecruits at Bitontree, from optimizing API responses to building hiring compliance tools.",
    summary: "I optimized API responses and built tools that help hiring teams review decisions, handle appeals and keep candidates informed.",
    stack: ["React", "TypeScript", "Node.js", "NestJS", "Micro-frontends", "REST APIs", "SQL"],
    url: "https://urecruits.com/",
  },
  {
    name: "SketchApaw",
    slug: "sketchapaw",
    category: "Headless commerce",
    headline: "From pet photo to framed portrait.",
    seoDescription: "Case study: a Shopify Hydrogen storefront where customers upload a pet photo, preview an AI-generated portrait, and check out.",
    summary:
      "A Shopify Hydrogen storefront where customers upload a pet photo, choose an art style, preview an AI-generated portrait, and check out. I built the storefront and the flow around it.",
    stack: ["Shopify Hydrogen", "React", "TypeScript", "Shopify APIs", "OpenAI"],
    url: "https://sketchapaw.com/",
  },
] as const;

export const toolkit = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript"] },
  { title: "Backend & data", items: ["Node.js", "NestJS", "Express", "REST APIs", "PostgreSQL", "MySQL", "MongoDB"] },
  { title: "Cloud & delivery", items: ["Docker", "GitHub Actions", "AWS ECS & ECR", "EC2", "Lambda", "S3", "IAM"] },
];
