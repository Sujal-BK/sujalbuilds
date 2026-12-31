import { ArrowUpRight } from "lucide-react";
import { NewTabLink } from "../new-tab-link";
import { profiles } from "../portfolio";
import { Headline } from "./headline";
import "./about.css";

export function About() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-heading">
      <div className="shell about-layout">
        <div className="about-lead">
          <Headline id="about-heading" text="About me" />
          <p data-reveal="rise">I like working across the stack, especially where a clear interface has to sit on top of a complicated workflow.</p>
        </div>
        <div className="history">
          <article data-reveal="rise">
            <p className="history-date">Jan 2026 – present</p>
            <h3>Software Engineer <span>Bitontree</span></h3>
            <p>I built compliance tools for uRecruits and optimized API responses across the platform.</p>
          </article>
          <article data-reveal="rise">
            <p className="history-date">2022 – 2026</p>
            <h3>B.E. in Computer Engineering</h3>
            <p>Vishwakarma Government Engineering College, Ahmedabad · 8.50 CGPA</p>
          </article>
        </div>
      </div>
      <div className="shell facts">
        <NewTabLink className="fact" href={profiles.leetcode} data-reveal="rise">
          <strong>200+</strong>
          <span>DSA problems solved on LeetCode</span>
          <ArrowUpRight strokeWidth={1.2} aria-hidden="true" />
        </NewTabLink>
        <div className="fact" data-reveal="rise">
          <strong>SIH 2024</strong>
          <span>Selected for the internal hackathon round</span>
        </div>
      </div>
    </section>
  );
}
