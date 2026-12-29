import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { personal } from "@/data/personal";

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-name">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker">Based in Surakarta, Indonesia</p>
          <h1 id="hero-name" className="hero-name">Daniel Febrian</h1>
          <p className="hero-role">Software Engineer</p>
          <p className="hero-statement">
            I build thoughtful web products—from dependable backend systems to polished interfaces.
          </p>
          <div className="hero-actions">
            <a className="button-link" href="#projects">
              View selected work <ArrowDownRight size={16} aria-hidden="true" />
            </a>
            <a className="button-link button-link--quiet" href={personal.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="hero-portrait" aria-hidden="true">
          <div className="portrait-composition">
            <div className="portrait-shape" />
            <Image
              className="portrait-image"
              src="/profile-rembg.png"
              alt=""
              width={460}
              height={460}
              priority
              sizes="(max-width: 760px) 80vw, 420px"
            />
            <div className="portrait-mark" />
          </div>
        </div>
      </div>
    </section>
  );
}
