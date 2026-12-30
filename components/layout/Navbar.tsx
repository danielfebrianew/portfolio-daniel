"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Download, Menu, Sun, Moon } from "lucide-react";
import Link from "next/link";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useTheme } from "@/components/ThemeProvider";
import { MobileMenu } from "./MobileMenu";
import { personal } from "@/data/personal";

const navLinks = [
  { label: "about", href: "#about" },
  { label: "stack", href: "#stack" },
  { label: "projects", href: "#projects" },
  { label: "experience", href: "#experience" },
  { label: "contact", href: "#contact" },
];

export function Navbar({ library = false }: { library?: boolean }) {
  const { scrollY } = useScrollProgress();
  const scrolled = scrollY > 50;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const { resolved: theme, setTheme } = useTheme();

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setModalOpen(document.body.hasAttribute("data-modal-open"));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["data-modal-open"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (library) return;
    const sections = navLinks.map(link => link.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { threshold: 0.3, rootMargin: "-64px 0px 0px 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [library]);

  const cycleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const ThemeIcon = theme === "dark" ? Moon : Sun;
  const themeButton = (
    <button
      type="button"
      onClick={cycleTheme}
      aria-label={`Theme: ${theme}`}
      className="grid size-8 cursor-pointer place-items-center rounded-[5px] border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
    >
      <ThemeIcon size={14} aria-hidden="true" />
    </button>
  );
  const componentsLink = (
    <Link
      href="/components"
      onClick={() => setMobileOpen(false)}
      className="nav-link group inline-flex items-center gap-2 max-lg:px-4 max-lg:py-3 max-lg:text-[0.85rem]!"
    >
      ./components
      <ArrowRight size={15} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
    </Link>
  );

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: modalOpen ? 49 : 40,
          height: 56,
          display: "flex",
          alignItems: "center",
          transition: "background 0.3s, box-shadow 0.3s, opacity 0.3s",
          background: scrolled ? "color-mix(in srgb, var(--background) 92%, transparent)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
          opacity: modalOpen ? 0 : 1,
          pointerEvents: modalOpen ? "none" : "auto",
        }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className={`flex w-full items-center justify-between gap-2 ${library ? "px-3 sm:px-6" : "px-6"}`}>

          <a
            href={library ? "/components" : "#"}
            onClick={library ? undefined : (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className={`whitespace-nowrap font-mono font-bold text-(--term-type) ${library ? "text-xs sm:text-base" : "text-base"}`}
          >
            <span className={library ? "hidden sm:inline" : undefined}>
              daniel<span className="text-(--term-text-dim)">@dev</span><span className="text-(--term-prompt)">:</span>
            </span>
            <span className="text-(--term-prompt)">~{library && "/components"}</span>
          </a>

          <div className={`items-center gap-2 sm:gap-7 ${library ? "flex" : "hidden lg:flex"}`}>
            {library ? (
              <Link href="/" className="nav-link group inline-flex items-center gap-1 sm:gap-2">
                <ArrowLeft size={15} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:-translate-x-1" />
                portfolio
              </Link>
            ) : (
              <>
                {navLinks.map(({ href, label }) => {
                  const isActive = activeSection === href.slice(1);
                  return (
                    <a
                      key={href}
                      href={href}
                      onClick={(e) => {
                        e.preventDefault();
                        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
                      }}
                      data-active={isActive}
                      aria-current={isActive ? "location" : undefined}
                      className="nav-link"
                    >
                      {label}
                    </a>
                  );
                })}
                <div className="flex border-l border-border pl-7">{componentsLink}</div>
              </>
            )}

            {themeButton}
            <a
              href={personal.cv}
              aria-label="Download CV"
              download
              className="flex h-8 min-w-8 items-center justify-center gap-1.5 rounded-[5px] bg-primary px-2 font-mono text-[0.7rem] font-bold tracking-[0.04em] text-primary-foreground transition-opacity hover:opacity-85 sm:px-3"
            >
              <Download size={14} aria-hidden="true" />
              <span className="hidden sm:inline">CV</span>
            </a>
          </div>

          {!library && (
            <div className="flex items-center gap-2.5 lg:hidden">
              {themeButton}
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                className="grid size-8 cursor-pointer place-items-center rounded-[5px] border border-border text-foreground"
              >
                <Menu size={16} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </motion.nav>

      {!library && (
        <MobileMenu
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          links={navLinks}
          activeSection={activeSection}
          cvHref={personal.cv}
        >
          {componentsLink}
        </MobileMenu>
      )}
    </>
  );
}
