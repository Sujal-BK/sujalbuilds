export type ProjectSlug = "urecruits" | "sketchapaw";

type CaseStudy = {
  role: string;
  focus: string;
  goal: string;
  challenge: string;
  outcome: string;
  decisions: { title: string; body: string }[];
};

export const caseStudies: Record<ProjectSlug, CaseStudy> = {
  urecruits: {
    role: "Full-stack engineer at Bitontree",
    focus: "API performance, hiring compliance and AI safeguards",
    goal: "Make everyday hiring tasks faster and give recruiters a clear record of each decision.",
    challenge: "Hiring teams need to move quickly while keeping candidates informed and giving them a way to question decisions.",
    outcome: "Recruiters can review hiring decisions and manage appeals in one place. Candidates can follow updates throughout the process.",
    decisions: [
      {
        title: "Improve responsiveness",
        body: "I optimized API responses, database queries and frontend performance to help recruiters move between screens faster.",
      },
      {
        title: "Make decisions easier to review",
        body: "I brought decision history, notices and appeals into the recruiting workflow.",
      },
      {
        title: "Build in safeguards",
        body: "I added language checks for job postings and controls over data shared with AI providers.",
      },
    ],
  },
  sketchapaw: {
    role: "Storefront developer",
    focus: "AI previews, cart pricing, order review",
    goal: "Let customers see their portrait and verify the price before they pay.",
    challenge:
      "A personalized product is hard to buy sight unseen. Customers need to see the artwork first, refine it if it misses, and still check out through a normal Shopify cart with every option and price carried over correctly. Image generation also costs money on every try.",
    outcome:
      "Customers move from a photo to an approved preview to a priced cart in one guided flow. Previews are watermarked, generation is metered, and the final file is unlocked only after payment.",
    decisions: [
      {
        title: "Preview first, pay second",
        body: "I connected OpenAI image generation to the storefront so customers can review a watermarked preview and refine it before buying. Payment unlocks the full-resolution artwork.",
      },
      {
        title: "Meter every generation",
        body: "I added a daily limit for guests and signed-in customers to control generation costs. Each customer gets one free revision.",
      },
      {
        title: "Price add-ons in the cart itself",
        body: "I linked portrait styles, frames and backgrounds to Shopify products. The cart shows the cost of each extra before checkout, and reviewers can request a new preview before fulfilment.",
      },
    ],
  },
};
