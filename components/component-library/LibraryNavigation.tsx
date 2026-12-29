"use client";

import { Box, ChevronRight, Filter, ListCollapse, PanelsTopLeft, Search, ToggleRight, X } from "lucide-react";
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
          placeholder="Search components"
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
          <h2>Explorer</h2>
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
        {catalog.length > 0 && !entries.length && <p className={styles.noResults} role="status">No matching components.</p>}
      </nav>
    </aside>
  );
}
