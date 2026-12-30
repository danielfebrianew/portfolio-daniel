import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { CatalogEntry } from "./catalog";
import { Playground } from "./Playground";

export async function ComponentPage({ entry }: { entry: CatalogEntry }) {
  const source = await readFile(
    join(process.cwd(), "components/component-library/examples", entry.filename), "utf8",
  );

  return <Playground key={entry.slug} entry={entry} source={source} />;
}
