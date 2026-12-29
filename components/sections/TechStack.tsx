const capabilities = [
  { name: "Backend systems", tools: "Go, Spring Boot, NestJS, REST APIs, authentication, and data modelling." },
  { name: "Product interfaces", tools: "Next.js, React, TypeScript, responsive UI, and practical design systems." },
  { name: "Data & delivery", tools: "PostgreSQL, MySQL, Docker Compose, Nginx, PM2, and VPS deployment." },
  { name: "AI media workflows", tools: "OpenAI, Gemini, asynchronous pipelines, FFmpeg, and video automation." },
];

export function TechStack() {
  return (
    <section id="capabilities" className="section" aria-labelledby="capabilities-heading">
      <div className="container">
        <p className="eyebrow">04 / Capabilities</p>
        <h2 id="capabilities-heading" className="section-heading">Tools in service of the product.</h2>
        <div className="capabilities-grid">
          {capabilities.map((capability) => (
            <article className="capability" key={capability.name}>
              <h3 className="capability-name">{capability.name}</h3>
              <p className="capability-tools">{capability.tools}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
