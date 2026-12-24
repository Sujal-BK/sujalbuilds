import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/manrope";
import "@fontsource-variable/playfair-display";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "./globals.css";
import "./interactive.css";
import "./transitions.css";
import { ScrollReveals } from "./scroll-reveals";
import { PageCurtain } from "./page-curtain";
import "./demos/demo.css";
import "./demos/urecruits.css";
import "./demos/sketchapaw.css";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, THEME_COLOR, siteUrl } from "./site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: siteUrl }],
  creator: SITE_NAME,
  keywords: ["full-stack software engineer", "React developer", "Node.js developer", "NestJS", "Next.js", "TypeScript", "Ahmedabad", "portfolio"],
  icons: { icon: "/mark.svg" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { title: SITE_TITLE, description: SITE_DESCRIPTION, type: "website", siteName: SITE_NAME, locale: "en_US" },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
};

export const viewport: Viewport = { themeColor: THEME_COLOR };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <PageCurtain />
        {children}
        <ScrollReveals />
      </body>
    </html>
  );
}


