import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getFeaturedProjects } from "@/sanity/projects";

export async function Projects() {
  const featured = await getFeaturedProjects();

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <p className="eyebrow">01 / Selected work</p>
        <h2 id="projects-heading" className="section-heading">Engineering work with real-world stakes.</h2>
        <p className="section-intro">
          From public-sector systems to AI media tooling, I work across product definition, backend architecture, and the interface people use every day.
        </p>

        <div className="projects-list">
          {featured.map((project, index) => {
            const image = project.images?.[0];
            return (
              <article className="project" key={project.id}>
                <p className="project-number">{String(index + 1).padStart(2, "0")}</p>
                <div className="project-layout">
                  <div>
                    <p className="meta">{project.type} · {project.role}</p>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.oneLiner}</p>
                    <div className="project-details">
                      <div className="project-detail">
                        <p className="meta">Approach</p>
                        <p>{project.solution}</p>
                      </div>
                      <div className="project-detail">
                        <p className="meta">Impact</p>
                        <p className="project-impact">{project.impact}</p>
                      </div>
                      <div className="project-detail">
                        <p className="meta">Stack</p>
                        <p>{project.tech.join(" · ")}</p>
                      </div>
                    </div>
                    <ul className="project-highlights">
                      {project.highlights.slice(0, 3).map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                    <a className="text-link" href={`#contact`}>
                      Discuss a similar project <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                  {image && (
                    <div className="project-image-wrap">
                      <Image className="project-image" src={image.src} alt={image.alt} fill sizes="(max-width: 760px) calc(100vw - 2.5rem), 55vw" />
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
