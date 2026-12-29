import { personal } from "@/data/personal";

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <p className="eyebrow">02 / About</p>
        <div className="about-grid">
          <div>
            <h2 id="about-heading" className="about-lead">
              I care about the system behind the screen as much as the screen itself.
            </h2>
            <p className="about-copy">{personal.description}</p>
            <p className="about-copy">{personal.bioExtended}</p>
          </div>
          <aside className="about-aside" aria-label="About Daniel">
            <div className="fact"><p className="meta">Based in</p><p>{personal.location}</p></div>
            <div className="fact"><p className="meta">Available for</p><p>{personal.availability}</p></div>
            <div className="fact"><p className="meta">Currently exploring</p><p>Distributed systems, LLM reasoning, and software architecture.</p></div>
            <div className="fact"><p className="meta">Outside work</p><p>{personal.personalNote}</p></div>
          </aside>
        </div>
      </div>
    </section>
  );
}
