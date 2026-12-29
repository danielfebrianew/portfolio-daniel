export const catalog = [
  {
    slug: "accordion",
    title: "Accordion",
    category: "Layout",
    description: "Reveal related content on demand, one section at a time or several at once.",
    filename: "accordion.tsx",
    prop: { name: "Expansion", values: ["Single", "Multiple"], code: "multiple" },
  },
  {
    slug: "tabs",
    title: "Tabs",
    category: "Navigation",
    description: "Switch between related views in place with keyboard-friendly tabs.",
    filename: "tabs.tsx",
    prop: { name: "Appearance", values: ["Pill", "Underline"], code: "underline" },
  },
  {
    slug: "filter-chips",
    title: "Filter chips",
    category: "Inputs",
    description: "Apply and clear quick filters with a compact set of choices.",
    filename: "filter-chips.tsx",
    prop: { name: "Selection", values: ["Multiple", "Single"], code: "single" },
  },
  {
    slug: "toggle-switch",
    title: "Toggle switch",
    category: "Inputs",
    description: "Turn a preference on or off with immediate visual feedback.",
    filename: "toggle-switch.tsx",
    prop: { name: "Size", values: ["Regular", "Compact"], code: "compact" },
  },
] as const;

export type CatalogEntry = (typeof catalog)[number];
