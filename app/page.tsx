import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { TechStack } from "@/components/sections/TechStack";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-nav">
        Skip to main content
      </a>

      <Navbar />

      <main id="main" className="site-shell">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <TechStack />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
