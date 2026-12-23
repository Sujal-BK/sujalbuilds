export type ProjectSlug = "urecruits" | "sketchapaw";

type CaseStudy = {
  role: string;
  context: string;
  focus: string;
  goal: string;
  challenge: string;
  outcome: string;
  decisions: { title: string; body: string }[];
};

export const caseStudies: Record<ProjectSlug, CaseStudy> = {
  urecruits: {
    role: "Full-stack engineer at Bitontree",
    context: "Product team, Bitontree",
    focus: "Compliance system, language screening, AI egress wrapper, optimization",
    goal: "Give hiring teams a compliance system they can work inside, with safeguards on what gets posted and what AI sees, on a platform that stays fast as it grows.",
    challenge:
      "Hiring decisions have to be reviewable, disputable, and kept on a clear schedule. That compliance work spans many areas, from decision history and appeals to candidate notices and retention. Job postings need checking before they go out, AI features need a controlled way to reach outside services, and all of it still has to feel quick for recruiters using the platform every day.",
    outcome:
      "Compliance has a home inside the product instead of living in side processes. Language is screened when a job is posted, outbound AI calls go through one wrapper, and the screens, APIs, and queries behind it were tuned so the work stays responsive.",
    decisions: [
      {
        title: "Make compliance a workflow, not a checklist",
        body: "Appeals, retention, decision history, and candidate notices are real screens with records and actions inside the product, so each compliance task leaves a trace the team can work from.",
      },
      {
        title: "Screen language at job post",
        body: "Language is checked at the moment a job is posted, before the posting reaches candidates, so problems are caught at the source instead of after publication.",
      },
      {
        title: "Wrap every outbound AI call",
        body: "An AI egress wrapper gives outbound AI calls a single controlled path, so what leaves the platform for an AI provider is handled in one place instead of in each feature.",
      },
      {
        title: "Optimize the whole path",
        body: "A slow screen can be slow in the browser, in the API, or in the database. I optimized the micro-frontend, the API layer, and the queries behind them rather than tuning only one.",
      },
    ],
  },
  sketchapaw: {
    role: "Developer of the storefront and purchase flow",
    context: "Headless Shopify storefront",
    focus: "AI previews, cart pricing, order review",
    goal: "Let customers see their portrait and verify the price before they pay.",
    challenge:
      "A personalized product is hard to buy sight unseen. Customers need to see the artwork first, refine it if it misses, and still check out through a normal Shopify cart with every option and price carried over correctly. Image generation also costs money on every try.",
    outcome:
      "Customers move from a photo to an approved preview to a priced cart in one guided flow. Previews are watermarked, generation is metered, and the final file is unlocked only after payment.",
    decisions: [
      {
        title: "Preview first, pay second",
        body: "Customers review a watermarked preview before buying. The clean, full-resolution artwork is unlocked only once the order is paid, so the preview can be generous without giving the product away.",
      },
      {
        title: "Meter every generation",
        body: "Image generation is counted against a daily quota for each guest or signed-in customer, with one free revision. Retrying stays useful for customers without turning the API into an open tap.",
      },
      {
        title: "Price add-ons in the cart itself",
        body: "Format, frame, and background options become part of the Shopify cart, so the total a customer reviews is the total checkout charges. A QA queue lets a reviewer leave remarks or regenerate before fulfilment.",
      },
    ],
  },
};
