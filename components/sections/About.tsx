"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { personal } from "@/data/personal";
import { useInView } from "@/hooks/useInView";
import { ScrollReveal } from "@/components/animated/ScrollReveal";
import { CountUp } from "@/components/animated/CountUp";
import { SectionHeader } from "@/components/shared/SectionHeader";

const mono = "var(--font-space-mono), monospace";
const CMD = "node about.js";

const systems = [
  {
    name: "Government performance management",
    details: "I worked on systems that cascade targets across departments, with hierarchical KPIs, role-based access controls, and complex relational data.",
  },
  {
    name: "Risk and fraud management",
    details: "I helped build a platform that uses AI to recommend how government teams can address risks and potential fraud.",
  },
  {
    name: "Public service queues",
    details: "I helped build a queue management system that supports staff in different operational roles.",
  },
  {
    name: "AI video automation",
    details: "My work on video production pipelines covered third-party API integrations, error handling, and retries for failed requests.",
  },
  {
    name: "Hotel operations",
    details: "I contributed to a booking platform that lets hotel teams manage reservations, room availability, pricing, and reports across multiple properties.",
  },
];

const stats = [
  { label: "Years of experience", countTo: 1, suffix: "+" },
  { label: "Sectors", countTo: 3 },
  { label: "System types", countTo: systems.length },
  { label: "GPA out of 4.00", value: personal.gpa },
];

const reveal = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0 },
};

export function About() {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const reduced = useReducedMotion();
  const [cmdTyped, setCmdTyped] = useState("");
  const cmdDone = reduced || cmdTyped.length === CMD.length;

  useEffect(() => {
    if (!inView || cmdDone) return;
    const timer = setTimeout(() => setCmdTyped(CMD.slice(0, cmdTyped.length + 1)), 42);
    return () => clearTimeout(timer);
  }, [inView, cmdDone, cmdTyped]);

  return (
    <section
      ref={ref}
      id="about"
      style={{ padding: "clamp(64px, 8vw, 96px) 1.5rem", maxWidth: "1152px", margin: "0 auto", position: "relative", zIndex: 1 }}
    >
      <ScrollReveal>
        <SectionHeader label="// about" title={personal.tagline} />
      </ScrollReveal>

      {/* Terminal window */}
      <div
        style={{
          maxWidth: 760,
          background: "var(--term-bg)",
          border: "1px solid var(--term-border)",
          borderRadius: "0.75rem",
          overflow: "hidden",
          backdropFilter: "blur(10px)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
          transition: "border-color 0.3s, box-shadow 0.3s",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(86,156,214,0.33)";
          (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 30px rgba(0,0,0,0.2)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.borderColor = "var(--term-border)";
          (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 60px rgba(0,0,0,0.25)";
        }}
      >
        {/* Title bar */}
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.55rem 1rem", borderBottom: "1px solid var(--term-border)", background: "var(--term-bg-bar)" }}>
          <span className="mac-dot-red"    style={{ width: 10, height: 10, borderRadius: "50%", display: "block", flexShrink: 0 }} aria-hidden="true" />
          <span className="mac-dot-yellow" style={{ width: 10, height: 10, borderRadius: "50%", display: "block", flexShrink: 0 }} aria-hidden="true" />
          <span className="mac-dot-green"  style={{ width: 10, height: 10, borderRadius: "50%", display: "block", flexShrink: 0 }} aria-hidden="true" />
          <span style={{ position: "absolute", left: 0, right: 0, textAlign: "center", fontFamily: mono, fontSize: "0.6rem", color: "var(--term-text-dim)", pointerEvents: "none" }}>
            about.js
          </span>
          <span style={{ marginLeft: "auto", fontFamily: mono, fontSize: "0.55rem", color: "var(--term-text-dim)" }}>
            readonly
          </span>
        </div>

        {/* Body */}
        <div style={{ padding: "1.25rem clamp(1rem, 4vw, 1.75rem) 1.75rem" }}>

          {/* $ node about.js */}
          <div style={{ marginBottom: "1.25rem" }}>
            <span style={{ fontFamily: mono, fontSize: "0.75rem" }}>
              <span style={{ color: "var(--term-prompt)" }}>$ </span>
              <span style={{ color: "var(--term-text)" }}>{reduced ? CMD : cmdTyped}</span>
              {!cmdDone && inView && <span className="cursor-blink">_</span>}
            </span>
          </div>

          {/* Reserve the full height while typing so links below About stay in place. */}
          <motion.div
            initial="hidden"
            animate={cmdDone ? "visible" : "hidden"}
            variants={{ visible: { transition: { staggerChildren: reduced ? 0 : 0.12 } } }}
            className="space-y-5 font-mono text-(--term-text)"
            style={{ fontSize: "clamp(0.78rem, 1.4vw, 0.82rem)", lineHeight: 1.85 }}
          >
            <motion.p variants={reveal}>
              I’m a <strong className="text-(--term-type)">{personal.role}</strong> with{" "}
              <strong className="text-(--term-func)">over a year of professional experience</strong>{" "}
              designing, building, and deploying web applications for government services,
              AI-powered automation, and hospitality.
            </motion.p>

            <motion.p variants={reveal}>
              On the frontend, I use <span className="text-(--term-type)">TypeScript, React, and Next.js</span>.
              On the backend, I work with{" "}
              <span className="text-(--term-keyword)">Go (Echo), Java (Spring Boot), and Node.js (NestJS)</span>.
              I also work with <span className="text-(--term-string)">PostgreSQL, MySQL, Docker, and cloud infrastructure</span>.
            </motion.p>

            <motion.div variants={reveal}>
              <h3 className="mb-3 font-bold text-(--term-func)">What I’ve worked on</h3>
              <ul className="list-disc space-y-2 pl-5 marker:text-(--term-prompt)">
                {systems.map(({ name, details }) => (
                  <li key={name}>
                    <strong className="text-(--term-type)">{name}.</strong> {details}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.p variants={reveal}>{personal.bioExtended}</motion.p>

            <motion.p variants={reveal}>
              I hold a bachelor’s degree in Informatics from{" "}
              <span className="text-(--term-keyword)">UPN “Veteran” Yogyakarta</span> with a GPA of{" "}
              <strong className="text-(--term-func)">{personal.gpa}/4.00</strong>. I also completed the Cloud Computing
              program at <span className="text-(--term-keyword)">Bangkit Academy</span> by Google, GoTo, and Traveloka.
            </motion.p>

            <motion.p variants={reveal}>
              I’m always learning and am{" "}
              <a href="#contact" className="text-(--term-type) underline underline-offset-4 hover:text-primary">
                open to full-time roles
              </a>{" "}
              in Full Stack and Backend Software Engineering.
            </motion.p>

            <motion.div variants={reveal} className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {stats.map(stat => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-[#4ec9b0]/15 bg-[#4ec9b0]/3 px-2 py-4 text-center transition-colors hover:border-[#4ec9b0]/35 hover:bg-[#4ec9b0]/8"
                >
                  <p className="mb-1 text-xl leading-none font-bold text-(--term-type) sm:text-2xl">
                    {stat.countTo !== undefined && !reduced
                      ? <CountUp target={stat.countTo} suffix={stat.suffix} />
                      : stat.value ?? `${stat.countTo}${stat.suffix ?? ""}`}
                  </p>
                  <p className="text-[0.55rem] tracking-[0.08em] text-(--term-text-dim) uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.div variants={reveal} aria-hidden="true" className="text-xs text-(--term-prompt)">
              $ <span className="cursor-blink-accent">▋</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
