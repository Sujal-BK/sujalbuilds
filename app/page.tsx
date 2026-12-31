import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
// First, so each section's own stylesheet can override the shared controls.
import "./sections/controls.css";
import { HeroPortrait } from "./hero-portrait";
import { ReadingProgress } from "./reading-progress";
import { About } from "./sections/about";
import { Contact } from "./sections/contact";
import { Toolkit } from "./sections/toolkit";
import { Work } from "./sections/work";
import { HomeStructuredData } from "./structured-data";
import { VoiceDemo } from "./voice-demo";

export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { url: "/" } };

export default function Home() {
  return (
    <>
      <HomeStructuredData />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#top" aria-label="Sujal Kachhadiya, home"><span className="brand-icon">©</span> Sujal Kachhadiya</a>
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
        <HeroPortrait />

        <Work />
        <VoiceDemo />
        <About />
        <Toolkit />
      </main>

      <Contact />
    </>
  );
}
