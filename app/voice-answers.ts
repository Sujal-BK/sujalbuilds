import { toolkit } from "./portfolio";

// These answers are narrated by the pre-recorded /voice-*.mp3 files, so the text must
// match the audio word for word. Re-record the matching mp3 whenever one changes.
export const voiceAnswers = {
  tour: "Hi, I’m Sujal Kachhadiya, a software engineer at Bitontree in Ahmedabad. On uRecruits, I worked on recruiting portals, candidate workflows, and tenant permissions. On SketchApaw, I built a Shopify storefront where customers can turn a pet photo into a custom portrait and preview it before checkout. Ask me about either project to hear more.",
  recruiting: "I contributed to recruiter and candidate portals, Talent CRM workflows, and the APIs connecting them. Implemented résumé processing, candidate and job management, and updates to assessment and screening workflows. Added role-based and tenant-aware permissions, plus compliance workflows for candidate data, disputes, and retention. Worked with Docker and CI/CD workflows that published backend images to Amazon ECR for deployment on ECS.",
  portraits: "I built a Shopify Hydrogen storefront that takes customers from photo upload and style selection to an AI preview and checkout. Integrated OpenAI image generation for themed previews, with edit and retry controls to refine an image before ordering. Connected generated artwork to Shopify products and cart, including memorial, holiday, and watercolor background options. Implemented add-on pricing in the cart and built responsive storefront and order-review flows.",
  education: "I earned a B.E. in Computer Engineering at Vishwakarma Government Engineering College in Ahmedabad with an 8.50 CGPA.",
  stack: toolkit.map(({ title, items }) => `${title} includes ${items.join(", ")}.`).join(" "),
  contact: "You can reach me by email or connect with me on LinkedIn and GitHub. The links are in the contact section below.",
  help: "Ask me about uRecruits, SketchApaw, my experience, education, or technical toolkit. For example, try asking how SketchApaw works.",
};

type VoiceAnswer = keyof typeof voiceAnswers;

export function matchVoiceAnswer(question: string): VoiceAnswer {
  const aboutRecruiting = /recruit|candidate|talent crm/i.test(question);
  const aboutPortraits = /sketch\s*a\s*paw|pet|portrait|shopify/i.test(question);
  if (aboutRecruiting && aboutPortraits) return "tour";
  if (aboutRecruiting) return "recruiting";
  if (aboutPortraits) return "portraits";
  if (/education|graduat|degree|college|cgpa|university/i.test(question)) return "education";
  if (/stack|skills?|technolog|framework|frontend|backend|cloud|tools/i.test(question)) return "stack";
  if (/contact|e-?mail|linkedin|github|reach|hire/i.test(question)) return "contact";
  if (/experience|bitontree|work|projects?|about|sujal|introduc|tour/i.test(question)) return "tour";
  return "help";
}
