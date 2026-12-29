import { client } from "@/sanity/client";
import { experienceQuery } from "@/sanity/queries";

export async function Experience() {
  const published = await client.fetch(experienceQuery, {}, { next: { revalidate: 60 } })
    .catch((error) => {
      console.error("Could not load published work experience", error);
      return null;
    });
  if (!published) return null;
  const { jobs, education } = published;
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <p className="eyebrow">03 / Experience</p>
        <h2 id="experience-heading" className="section-heading">Places where I&apos;ve built and learned.</h2>
        <div className="experience-list">
          {jobs.map((item) => (
            <article className="experience-item" key={item.id}>
              <p className="meta">{item.startDate}—{item.current ? "Present" : item.endDate}</p>
              <div>
                <h3 className="experience-title">{item.company}</h3>
                <p className="experience-role">{item.role} · {item.type} · {item.location}</p>
                <p className="experience-copy">{item.summary}</p>
                <p className="experience-stack">{item.stack.join(" · ")}</p>
              </div>
            </article>
          ))}
          {education && (
            <article className="experience-item education-item">
              <p className="meta">{education.startYear}—{education.year}</p>
              <div>
                <h3 className="experience-title">{education.school}</h3>
                <p className="experience-role">{education.degree}{education.gpa && ` · GPA ${education.gpa}`}</p>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
