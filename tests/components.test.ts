import assert from "node:assert/strict";
import { createElement } from "react";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { catalog } from "../components/component-library/catalog";
import { ComponentPage } from "../components/component-library/ComponentPage";
import { getDemoSource, previews } from "../components/component-library/Playground";
import RoomCarousel, { rooms } from "../components/component-library/examples/carousel";
import { moveCard, sampleColumns } from "../components/component-library/examples/kanban-board";
import { ManageRoomsDemo } from "../components/component-library/examples/manage-rooms-table";
import WorkspaceDateRangePicker, { rangeForPreset } from "../components/component-library/examples/workspace-date-range-picker";

const previewMarkers = {
  accordion: /aria-expanded="true"/,
  carousel: /aria-roledescription="carousel"/,
  expandables: /aria-label="Design Sync" aria-expanded="false"/,
  "kanban-board": /aria-label="Kanban board"/,
  "morphing-copy-button": /aria-label="Copy npm install @radix-ui\/react-slot"/,
  "text-animation": /aria-label="Replay animations"/,
  "workspace-segmented-tabs": /type="radio"[^>]*value="board"/,
  "continuous-pagination": /aria-label="Pagination"/,
  sidebar: /aria-label="Navigasi admin"/,
  "workspace-date-range-picker": /aria-label="Date, All dates"/,
  "manage-rooms-table": /aria-label="Manage rooms table"/,
  "filter-chips": /aria-label="Project filters"/,
  "toggle-switch": /role="switch"/,
};

test("the carousel opens on the second room and ships every local image", async () => {
  const html = renderToStaticMarkup(previews.carousel(false));
  assert.match(html, /aria-label="Show Deluxe King" aria-current="true"/);
  assert.equal(html.match(/aria-roledescription="slide"/g)?.length, 3);
  for (const room of rooms) {
    const file = await readFile("public" + room.image);
    assert.equal(file.toString("ascii", 8, 12), "WEBP");
  }
  assert.equal(renderToStaticMarkup(createElement(RoomCarousel, { rooms: [] })), "");
  const single = renderToStaticMarkup(createElement(RoomCarousel, { rooms: rooms.slice(0, 1) }));
  assert.doesNotMatch(single, /Next room|Previous room|Choose room/);
});

test("moving a Kanban task preserves the sample and ignores invalid moves", () => {
  const moved = moveCard(sampleColumns, "1", "done");
  assert.deepEqual(moved.map(column => column.cards.map(card => card.id)), [["2", "6"], ["3", "7"], ["4", "1"]]);
  assert.equal(moved[2].cards[1], sampleColumns[0].cards[0]);
  assert.equal(moveCard(moved, "1", "done"), moved);
  assert.equal(moveCard(moved, "1", "missing"), moved);
  assert.equal(moveCard(moved, "missing", "done"), moved);
});

test("text effects retain the full accessible text in both modes", () => {
  for (const byWord of [true, false]) {
    const html = renderToStaticMarkup(previews["text-animation"](byWord));
    for (const effect of ["Roll In", "Whip In", "Fade In", "Pop In", "Fade In Up", "Shift In Up", "Whip In Up", "Calm In Up"]) {
      assert.ok(html.includes(`class="sr-only">${effect}</span>`));
    }
  }
});

test("each local demo has a unique shareable URL", () => {
  assert.equal(new Set(catalog.map(entry => entry.slug)).size, catalog.length);
});

test("date presets include today and handle Monday starts, new years and leap days", () => {
  const today = new Date(2026, 0, 1);
  assert.deepEqual(rangeForPreset("this_week", today), { from: "2025-12-29", to: "2026-01-01" });
  assert.deepEqual(rangeForPreset("last_7_days", today), { from: "2025-12-26", to: "2026-01-01" });
  assert.deepEqual(rangeForPreset("last_month", new Date(2024, 2, 1)), {
    from: "2024-02-01", to: "2024-02-29",
  });
});

test("the picker shows both full endpoints even in the same month", () => {
  const render = (from: string, to: string, showFullDates = false) =>
    renderToStaticMarkup(createElement(WorkspaceDateRangePicker, { from, to, showFullDates, onChange() {} }));
  assert.match(render("2026-12-01", "2026-12-30"), />1 Des 2026 – 30 Des 2026</);
  assert.match(render("2026-12-01", "2026-12-02", true), />1 Desember 2026 – 2 Desember 2026</);
  assert.match(render("2026-12-31", "2027-01-02"), />31 Des 2026 – 2 Jan 2027</);
  assert.match(render("2026-12-01", "2026-12-01"), />1 Des 2026</);
});

test("sidebar previews switch menu visibility without linking away from the demo", () => {
  const owner = renderToStaticMarkup(previews.sidebar(false));
  const staff = renderToStaticMarkup(previews.sidebar(true));
  for (const html of [owner, staff]) {
    assert.match(html, /Room Management/);
    assert.doesNotMatch(html, /Legacy|Front Office|Housekeeping/);
    assert.match(html, /Settings/);
    assert.match(html, /Log out/);
    assert.doesNotMatch(html, /href=/);
  }
  assert.match(owner, /Reports/);
  assert.match(owner, /Night Audit/);
  assert.doesNotMatch(staff, /Reports|Night Audit/);
});

test("vacant rooms demonstrate active, upcoming and no maintenance", () => {
  const html = renderToStaticMarkup(createElement(ManageRoomsDemo, { vacantOnly: true }));
  assert.equal(html.match(/scope="row"/g)?.length, 3);
  assert.doesNotMatch(html, /Occupied/);
  for (const label of ["Blocked", "Scheduled", "No maintenance", "Start cleaning", "Mark clean", "Mark for cleaning"]) {
    assert.ok(html.includes(label), label);
  }
});

for (const entry of catalog) {
  test(`${entry.slug} renders a live preview and supplies its local source for copying`, async () => {
    const playground = await ComponentPage({ entry });
    const source = await readFile(`components/component-library/examples/${entry.slug}.tsx`, "utf8");
    assert.equal(playground.props.source, source);
    const example = await import(`../components/component-library/examples/${entry.filename}`);
    for (const alternate of [false, true]) {
      const preview = previews[entry.slug](alternate);
      assert.ok(Object.values(example).includes(preview.type), "The copied file must export the live demo");
      const name = "demoExport" in entry ? entry.demoExport : entry.component;
      const imported = "demoExport" in entry ? example[name] : example.default;
      assert.equal(preview.type, imported);
      const expected = "options" in entry.prop ? entry.prop.options[Number(alternate)] : alternate;
      const demo = getDemoSource(entry, alternate);
      assert.ok(demo.includes(`from "./${entry.slug}"`));
      assert.ok(demo.includes(`<${name} ${entry.prop.code}={${expected}}`));
    }
    const html = renderToStaticMarkup(playground);
    assert.match(html, /Live preview/);
    assert.match(html, previewMarkers[entry.slug]);
    if (entry.slug === "workspace-segmented-tabs") {
      assert.match(html, /Launch tasks/);
      assert.match(html, /aria-label="Task list"/);
      assert.match(html, /Write release notes/);
    }
    assert.match(html, />Copy<\/button>/);
  });
}
