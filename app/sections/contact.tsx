import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { NewTabLink } from "../new-tab-link";
import { profiles } from "../portfolio";
import { Headline } from "./headline";
import "./contact.css";

export function Contact() {
  return (
    <footer id="contact" className="contact-section">
      <div className="contact-portrait"><Image src="/sujal-portrait.webp" alt="" fill sizes="(max-width: 700px) 120vw, 70vw" /></div>
      <div className="shell contact-content">
        <Headline className="contact-title" text="Let’s talk" />
        <div className="contact-details">
          <p>Have a project, a role, or a question? Email is the quickest way to reach me.</p>
          <a className="email-link" href={`mailto:${profiles.email}`}>{profiles.email}</a>
          <div className="socials">
            <NewTabLink className="pill" href={profiles.github}><span>GitHub <ArrowUpRight size={16} /></span></NewTabLink>
            <NewTabLink className="pill" href={profiles.linkedin}><span>LinkedIn <ArrowUpRight size={16} /></span></NewTabLink>
          </div>
        </div>
        <div className="footer-line"><span><MapPin size={13} /> Sujal Kachhadiya · Ahmedabad, India</span><a href="#top">Back to top ↑</a></div>
      </div>
    </footer>
  );
}
