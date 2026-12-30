"use client";

import {
  Box, CalendarRange, ChevronRight, ChevronsLeftRight, Columns3, Copy, Filter, GalleryHorizontal,
  Kanban, ListCollapse, Maximize2, PanelLeft, Search, Table2, ToggleRight, Type, X,
} from "lucide-react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { useState } from "react";
import { catalog } from "./catalog";
import styles from "./library.module.css";

const categories = [...new Set(catalog.map(entry => entry.category))];

const icons = new Map([
  ["accordion", ListCollapse],
  ["expandables", Maximize2],
  ["carousel", GalleryHorizontal],
  ["kanban-board", Kanban],
  ["morphing-copy-button", Copy],
  ["text-animation", Type],
  ["workspace-segmented-tabs", Columns3],
  ["continuous-pagination", ChevronsLeftRight],
  ["sidebar", PanelLeft],
  ["workspace-date-range-picker", CalendarRange],
  ["manage-rooms-table", Table2],
  ["filter-chips", Filter],
  ["toggle-switch", ToggleRight],
]);

export function LibraryNavigation() {
  const segment = useSelectedLayoutSegment();
  const active = segment ?? catalog[0].slug;
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const entries = catalog.filter(({ title, category, description, slug }) =>
    `${title} ${category} ${description} ${slug.replaceAll("-", " ")}`.toLowerCase().includes(query),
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
        <div className={styles.groups}>
          {categories.map(category => {
            const items = entries.filter(entry => entry.category === category);
            if (!items.length) return null;
            return (
              <section key={category}>
                <h3>{category}</h3>
                <ul>
                  {items.map(({ slug, title }) => {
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
              </section>
            );
          })}
        </div>
        {!entries.length && <p className={styles.noResults} role="status">No matching components.</p>}
      </nav>
    </aside>
  );
}
