import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { TechStack } from "@/components/sections/TechStack";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { DotGrid } from "@/components/animated/DotGrid";
import { FloatingCode } from "@/components/animated/FloatingCode";

import { ContentUnavailable } from "@/components/shared/ContentUnavailable";
import { readPublished } from "@/sanity/read";
import { getFeaturedProjects } from "@/sanity/projects";
import { client } from "@/sanity/client";
import { experienceQuery } from "@/sanity/queries";

export const revalidate = 60;

export default async function Home() {
  const [projects, experience] = await Promise.all([
    getFeaturedProjects(),
    readPublished("experience", options =>
      client.fetch(experienceQuery, {}, { ...options, next: { revalidate } }),
    ),
  ]);

  return (
    <>
      <DotGrid />
      <FloatingCode />

      <Navbar />

      <main id="main" style={{ position: "relative", zIndex: 1 }}>
        <Hero />
        <About />
        <TechStack />
        {projects === undefined
          ? <ContentUnavailable id="projects" label="Projects" />
          : <Projects projects={projects} />}
        {experience === undefined
          ? <ContentUnavailable id="experience" label="Work experience" />
          : experience && <Experience history={experience} />}
        <Contact />
      </main>

      <Footer />
    </>
  );
}
