import { ArrowUpRight } from "lucide-react";
import { personal } from "@/data/personal";

export function Contact() {
  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
      <div className="container contact-panel">
        <p className="eyebrow">05 / Contact</p>
        <h2 id="contact-heading" className="contact-heading">Have something useful to build?</h2>
        <div className="contact-links">
          <a href={`mailto:${personal.email}`}>{personal.email} <ArrowUpRight size={18} aria-hidden="true" /></a>
          <a href={personal.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={18} aria-hidden="true" /></a>
          <a href={personal.cv} download>Resume <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
