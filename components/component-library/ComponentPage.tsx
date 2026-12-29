import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ComponentQueryResult } from "@/sanity.types";
import { catalog } from "./catalog";
import { Playground } from "./Playground";

export async function ComponentPage({ entry }: { entry: NonNullable<ComponentQueryResult> }) {
  // Only a reviewed local example can run. CMS text is for display and copying.
  const example = catalog.find(item => item.slug === entry.slug);
  const localSource = example && await readFile(
    join(process.cwd(), "components/component-library/examples", example.filename), "utf8",
  );
  const preview = example && localSource?.trim() === entry.source.trim() ? example : null;

  return <Playground key={entry.slug} entry={entry} preview={preview} />;
}
