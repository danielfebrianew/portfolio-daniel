import "server-only";
import { cache } from "react";
import { client } from "./client";
import { componentCatalogQuery, componentQuery } from "./queries";

// Share reads within a render. Sanity's CDN handles caching across requests.
export const getCatalog = cache(() =>
  client.fetch(componentCatalogQuery, {}, { cache: "no-store" }),
);

export const getComponent = cache((slug: string) =>
  client.fetch(componentQuery, { slug }, { cache: "no-store" }),
);
