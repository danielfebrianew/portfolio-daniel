import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { ComponentPage } from "../components/component-library/ComponentPage";
import type { ComponentQueryResult } from "../sanity.types";

const component: NonNullable<ComponentQueryResult> = {
  slug: "example-button",
  title: "Example button",
  category: "Inputs",
  description: "A new component",
  source: "export default function Button() { return <button>Example</button> }",
  screenshot: null,
  alt: null,
  requirements: ["React", "Example library"],
};

async function render(overrides: Partial<typeof component> = {}) {
  return renderToStaticMarkup(await ComponentPage({ entry: { ...component, ...overrides } }));
}

test("a new slug without a screenshot opens the published source as text", async () => {
  const html = await render();
  assert.match(html, /Source code for example-button.tsx/);
  assert.match(html, /&lt;button/);
  assert.match(html, /Example library/);
  assert.doesNotMatch(html, /<button>Example<\/button>/);
});

test("a new slug can display its screenshot and alt text", async () => {
  const html = await render({
    screenshot: { url: "https://cdn.sanity.io/images/mje4xcs4/production/example-600x300.png", width: 600, height: 300 },
    alt: "Button with a checkmark",
  });
  assert.match(html, /alt="Button with a checkmark"/);
  assert.doesNotMatch(html, /Live preview/);
});

test("only matching local source enables a built-in interactive demo", async () => {
  const source = await readFile("components/component-library/examples/tabs.tsx", "utf8");
  assert.match(await render({ slug: "tabs", source }), /role="tablist"/);
  const edited = await render({ slug: "tabs" });
  assert.doesNotMatch(edited, /role="tablist"/);
  assert.match(edited, /Source code for tabs.tsx/);
});
