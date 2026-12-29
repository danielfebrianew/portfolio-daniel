import { getCatalog } from "@/sanity/components";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LibraryHeader, LibraryNavigation } from "@/components/component-library/LibraryNavigation";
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
    <div className={styles.library}>
      <a href="#library-main" className="skip-nav">Skip to main content</a>
      <LibraryHeader />
      <main id="library-main" className={styles.shell}>
        <div className={styles.intro}>
          <h1>Component library<span>.</span></h1>
          <p>Try reusable UI components in the browser, then copy the source into your next project.</p>
        </div>
        <div className={styles.libraryGrid}>
          <LibraryNavigation catalog={catalog} />
          {children}
        </div>
      </main>
    </div>
  );
}
