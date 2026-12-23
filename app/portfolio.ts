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
    headline: "A hiring platform with compliance built in.",
    seoDescription: "Case study: the compliance system, job-post language screening, and AI egress wrapper I built for uRecruits, a hiring platform at Bitontree.",
    summary:
      "A hiring platform with recruiter and candidate portals, a Talent CRM, and the APIs that connect them. I built its compliance system, added language screening at job posting and an AI egress wrapper, and optimized the API, micro-frontend, and database query layers.",
    contributions: [
      "Built the whole compliance system: human-review insights, decision history, appeals, service providers, impact testing, candidate notices, retention, and employer duties.",
      "Added language screening at job post, so job postings are checked for language when they are posted.",
      "Built the AI egress wrapper, which routes outbound AI calls through one controlled path.",
      "Optimized the APIs, micro-frontends, and database queries behind the recruiter and compliance screens.",
    ],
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
    contributions: [
      "Integrated OpenAI image generation for themed previews, with retry and edit controls so customers can refine a portrait before they order.",
      "Connected generated artwork to Shopify products and the cart, including memorial, holiday, and watercolor background options.",
      "Implemented add-on pricing in the cart and built the responsive storefront and order-review flows.",
    ],
    stack: ["Shopify Hydrogen", "React", "TypeScript", "Shopify APIs", "OpenAI"],
    url: "https://sketchapaw.com/",
  },
] as const;

export const toolkit = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript"] },
  { title: "Backend & data", items: ["Node.js", "NestJS", "Express", "REST APIs", "PostgreSQL", "MySQL", "MongoDB"] },
  { title: "Cloud & delivery", items: ["Docker", "GitHub Actions", "AWS ECS & ECR", "EC2", "Lambda", "S3", "IAM"] },
];
