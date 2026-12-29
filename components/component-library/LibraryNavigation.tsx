"use client";

import { ArrowUpRight, Box, ChevronRight, Filter, ListCollapse, PanelsTopLeft, Search, ToggleRight, X } from "lucide-react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { useState } from "react";
import { catalog } from "./catalog";
import styles from "./library.module.css";

const icons = {
  accordion: ListCollapse,
  tabs: PanelsTopLeft,
  "filter-chips": Filter,
  "toggle-switch": ToggleRight,
};

export function LibraryNavigation() {
  const segment = useSelectedLayoutSegment();
  const active = segment ?? catalog[0].slug;
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const entries = catalog.filter(({ title, category, description }) =>
    `${title} ${category} ${description}`.toLowerCase().includes(query),
  );

  return (
    <aside className={styles.sidebar}>
      <div className={styles.search}>
        <Search size={17} aria-hidden="true" />
        <input
          type="search"
          aria-label="Find a component"
          placeholder="Find a component…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        {search && (
          <button type="button" aria-label="Clear search" onClick={() => setSearch("")}>
            <X size={15} aria-hidden="true" />
          </button>
        )}
      </div>
      <nav aria-label="Component catalog" className={styles.catalog}>
        <div className={styles.catalogHeading}>
          <h2>Components</h2>
          <span aria-label={`${entries.length} results`}>{String(entries.length).padStart(2, "0")}</span>
        </div>
        <ul>
          {entries.map(({ slug, title }) => {
            const Icon = icons[slug];
            return (
              <li key={slug}>
                <Link href={`/components/${slug}`} scroll={false} aria-current={active === slug ? "page" : undefined}>
                  <Icon className={styles.navIcon} size={17} strokeWidth={1.8} aria-hidden="true" />
                  <span>{title}</span>
                  <ChevronRight className={styles.navArrow} size={15} aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
        {!entries.length && <p className={styles.noResults} role="status">No matching components.</p>}
      </nav>
      <div className={styles.collectionNote}>
        <Box size={17} strokeWidth={1.7} aria-hidden="true" />
        <div>
          <p>Starter collection</p>
          <span>Original mock components for this playground.</span>
        </div>
      </div>
    </aside>
  );
}

export function LibraryHeader() {
  return (
    <header className={styles.siteHeader}>
      <nav className={styles.headerInner} aria-label="Library navigation">
        <Link href="/components" className={styles.wordmark} aria-label="Daniel UI home">
          <span className={styles.brandIcon}><Box size={19} strokeWidth={1.8} aria-hidden="true" /></span>
          <span>daniel<span className={styles.brandDot}>.</span>ui</span>
        </Link>
        <a className={styles.portfolioLink} href="https://danielfebrian.dev">
          Portfolio <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
