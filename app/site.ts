const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (productionHost ? `https://${productionHost}` : "http://localhost:3000");
export const SITE_NAME = "Sujal Kachhadiya";
export const SITE_TITLE = "Sujal Kachhadiya | Full-Stack Software Engineer in Ahmedabad";
export const SITE_DESCRIPTION = "Full-stack software engineer at Bitontree in Ahmedabad. See my work on uRecruits and SketchApaw, from a recruiting compliance system to AI-powered custom portraits.";
export const THEME_COLOR = "#f7f8fc";
