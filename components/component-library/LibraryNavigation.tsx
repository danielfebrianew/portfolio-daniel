"use client";

import { ArrowUpRight, Box, ChevronRight, Filter, ListCollapse, PanelsTopLeft, Search, ToggleRight, X } from "lucide-react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { useState } from "react";
import type { ComponentCatalogQueryResult } from "@/sanity.types";
import styles from "./library.module.css";

const icons = new Map([
  ["accordion", ListCollapse],
  ["tabs", PanelsTopLeft],
  ["filter-chips", Filter],
  ["toggle-switch", ToggleRight],
]);

export function LibraryNavigation({ catalog }: { catalog: ComponentCatalogQueryResult }) {
  const segment = useSelectedLayoutSegment();
  const active = segment ?? catalog[0]?.slug;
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
            const Icon = icons.get(slug) ?? Box;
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
          <p>Component library</p>
          <span>Select a component to view and copy its source.</span>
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
        <Link className={styles.portfolioLink} href="/">
          Portfolio <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}
