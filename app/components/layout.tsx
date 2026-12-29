import { getCatalog } from "@/sanity/components";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DotGrid } from "@/components/animated/DotGrid";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LibraryNavigation } from "@/components/component-library/LibraryNavigation";
import styles from "@/components/component-library/library.module.css";

export const metadata: Metadata = {
  title: "Component library | Daniel Febrian",
  description: "Interactive React components with source you can copy into your project.",
  openGraph: {
    title: "Component library | Daniel Febrian",
    description: "Interactive React components with source you can copy into your project.",
    type: "website",
  },
};

export default async function ComponentLibraryLayout({ children }: { children: ReactNode }) {
  const catalog = await getCatalog();
  return (
    <>
      <a href="#library-main" className="skip-nav">Skip to main content</a>
      <DotGrid />
      <Navbar library />
      <main id="library-main" className={styles.shell}>
        <header className={styles.intro}>
          <p>{"// components"}</p>
          <h1>Component library.</h1>
        </header>
        <div className={styles.window}>
          <div className={styles.titleBar} aria-hidden="true">
            <div className={styles.dots}>
              <span className="mac-dot-red" />
              <span className="mac-dot-yellow" />
              <span className="mac-dot-green" />
            </div>
            <span>daniel@dev: ~/components</span>
          </div>
          <div className={styles.libraryGrid}>
            <LibraryNavigation catalog={catalog} />
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
