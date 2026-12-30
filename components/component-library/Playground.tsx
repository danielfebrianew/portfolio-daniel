"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Code2, Download, Eye, FileCode2, Monitor, RotateCcw, Smartphone } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { TechPill } from "@/components/shared/TechPill";
import type { CatalogEntry } from "./catalog";
import { CodePanel, CopyButton } from "./CodePanel";
import { ContinuousPagination } from "./examples/continuous-pagination";
import Accordion from "./examples/accordion";
import RoomCarousel, { rooms } from "./examples/carousel";
import { ExpandablesDemo } from "./examples/expandables";
import FilterChips from "./examples/filter-chips";
import { KanbanBoardDemo } from "./examples/kanban-board";
import { ManageRoomsDemo } from "./examples/manage-rooms-table";
import { CopyButtonDemo } from "./examples/morphing-copy-button";
import { SidebarDemo } from "./examples/sidebar";
import { TextAnimationDemo } from "./examples/text-animation";
import ToggleSwitch from "./examples/toggle-switch";
import { DateRangePickerDemo } from "./examples/workspace-date-range-picker";
import { WorkspaceTabsDemo } from "./examples/workspace-segmented-tabs";
import styles from "./library.module.css";

export const previews = {
  accordion: (alternate: boolean) => <Accordion multiple={alternate} />,
  carousel: (alternate: boolean) => <RoomCarousel fullWidth={alternate} />,
  expandables: (alternate: boolean) => <ExpandablesDemo heightOnly={alternate} />,
  "kanban-board": (alternate: boolean) => <KanbanBoardDemo compact={alternate} />,
  "morphing-copy-button": (alternate: boolean) => <CopyButtonDemo showLabel={alternate} />,
  "text-animation": (alternate: boolean) => <TextAnimationDemo byWord={alternate} />,
  "workspace-segmented-tabs": (alternate: boolean) => <WorkspaceTabsDemo compact={alternate} />,
  "continuous-pagination": (alternate: boolean) => <ContinuousPagination key={String(alternate)} totalPages={alternate ? 3 : 5} defaultPage={2} />,
  sidebar: (alternate: boolean) => <SidebarDemo staff={alternate} />,
  "workspace-date-range-picker": (alternate: boolean) => <DateRangePickerDemo showFullDates={alternate} />,
  "manage-rooms-table": (alternate: boolean) => <ManageRoomsDemo vacantOnly={alternate} />,
  "filter-chips": (alternate: boolean) => <FilterChips single={alternate} />,
  "toggle-switch": (alternate: boolean) => <ToggleSwitch compact={alternate} />,
};

export function getDemoSource(entry: CatalogEntry, alternate: boolean) {
  const name = "demoExport" in entry ? entry.demoExport : entry.component;
  const imported = "demoExport" in entry ? `{ ${name} }` : name;
  const props = Object.entries(previews[entry.slug](alternate).props)
    .map(([key, value]) => `${key}={${JSON.stringify(value)}}`)
    .join(" ");

  return `"use client";

// Save as components/demo.tsx beside ${entry.filename}.
// Import Demo from "../components/demo" in app/page.tsx and render <Demo />.
import ${imported} from "./${entry.slug}";

export default function Demo() {
  return (
    <div className="mx-auto w-full max-w-xl">
      <${name} ${props} />
    </div>
  );
}
`;
}

function SelectionIndicator({ second }: { second: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.span
      aria-hidden="true"
      className={styles.indicator}
      initial={false}
      animate={{ x: second ? "100%" : "0%" }}
      transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 480, damping: 36 }}
    />
  );
}

export function Playground({ entry, source }: { entry: CatalogEntry; source: string }) {
  const { filename, prop } = entry;
  const [view, setView] = useState<"preview" | "code">("preview");
  const [manualCopy, setManualCopy] = useState(false);
  const [viewport, setViewport] = useState<"wide" | "narrow">("wide");
  const [alternate, setAlternate] = useState(false);
  const [dotted, setDotted] = useState(true);
  const [resetKey, setResetKey] = useState(0);
  const propValue = "options" in prop ? prop.options[Number(alternate)] : alternate;

  function resetPreview() {
    setViewport("wide");
    setAlternate(false);
    setDotted(true);
    setResetKey((value) => value + 1);
  }

  return (
    <section className={styles.workspace} aria-labelledby="component-title">
      <div className={styles.componentHeader}>
        <div>
          <h2 id="component-title">
            {entry.title} <span className={styles.category}>{"// "}{entry.category}</span>
          </h2>
          <p className={styles.componentDescription}>{entry.description}</p>
        </div>
        <div style={{ visibility: view === "preview" ? "visible" : "hidden" }}>
          <CopyButton filename={filename} source={source} onError={() => {
            setManualCopy(true);
            setView("code");
          }} />
        </div>
      </div>

      <div className={styles.panel}>
        <div className={styles.toolbar}>
          <div className={styles.viewOptions} role="group" aria-label="Component view">
            <SelectionIndicator second={view === "code"} />
            <button type="button" aria-pressed={view === "preview"} onClick={() => {
              setManualCopy(false);
              setView("preview");
            }}>
              <Eye size={16} aria-hidden="true" /> Preview
            </button>
            <button type="button" aria-pressed={view === "code"} onClick={() => setView("code")}>
              <Code2 size={16} aria-hidden="true" /> Code
            </button>
          </div>
          <span className={styles.fileLabel}>
            <FileCode2 size={15} aria-hidden="true" />
            <span>{view === "code" ? entry.component : filename}</span>
          </span>
        </div>

        <div hidden={view !== "preview"}>
          <div className={styles.canvas} data-dotted={dotted}>
            <div className={styles.canvasTitle}><span aria-hidden="true" /> Live preview</div>
            <div className={styles.demo} data-viewport={viewport} data-example={entry.slug} key={resetKey}>
              {previews[entry.slug](alternate)}
            </div>
          </div>
          <div className={styles.settings} role="group" aria-label="Playground">
            <fieldset className={styles.setting}>
              <legend>Preview width</legend>
              <div className={styles.options}>
                <SelectionIndicator second={viewport === "narrow"} />
                <button type="button" aria-pressed={viewport === "wide"} onClick={() => setViewport("wide")}>
                  <Monitor size={15} aria-hidden="true" /> Wide
                </button>
                <button type="button" aria-pressed={viewport === "narrow"} onClick={() => setViewport("narrow")}>
                  <Smartphone size={14} aria-hidden="true" /> Narrow
                </button>
              </div>
            </fieldset>
            <fieldset className={styles.setting}>
              <legend>{prop.name}</legend>
              <div className={styles.options}>
                <SelectionIndicator second={alternate} />
                {prop.values.map((value, index) => (
                  <button
                    type="button"
                    aria-pressed={alternate === Boolean(index)}
                    key={value}
                    onClick={() => {
                      if (alternate === Boolean(index)) return;
                      setAlternate(Boolean(index));
                      if (entry.slug === "accordion" || entry.slug === "filter-chips") {
                        setResetKey((current) => current + 1);
                      }
                    }}
                  >{value}</button>
                ))}
              </div>
              <code>{prop.code}=<span>{String(propValue)}</span></code>
            </fieldset>
            <fieldset className={styles.setting}>
              <legend>Canvas</legend>
              <div className={styles.options}>
                <SelectionIndicator second={!dotted} />
                <button type="button" aria-pressed={dotted} onClick={() => setDotted(true)}>Grid</button>
                <button type="button" aria-pressed={!dotted} onClick={() => setDotted(false)}>Plain</button>
              </div>
            </fieldset>
            <button className={styles.resetButton} type="button" onClick={resetPreview}>
              <RotateCcw size={14} aria-hidden="true" /> Reset preview
            </button>
          </div>
        </div>
      </div>

      {view === "code" && (
        <div className={styles.codeFiles}>
          {manualCopy && <p className={styles.copyError} role="status">Clipboard unavailable. Select the code below to copy it manually.</p>}
          <CodePanel filename={filename} source={source} />
          <CodePanel filename="demo.tsx" source={getDemoSource(entry, alternate)} />
          {entry.slug === "carousel" && (
            <section className={styles.assets}>
              <h3>Room images</h3>
              <p>Save these files in <code>public/rooms/</code>.</p>
              {rooms.map(({ image }) => (
                <a key={image} href={image} download>
                  <Image src={image} alt="" width={60} height={40} />
                  <span>{image.split("/").pop()}</span>
                  <Download size={16} aria-hidden />
                </a>
              ))}
            </section>
          )}
        </div>
      )}

      <div className={styles.requirements}>
        <span>Requirements</span>
        <TechPill name="React" />
        <TechPill name="Tailwind CSS" />
        {"dependencies" in entry && entry.dependencies.map(name => <TechPill key={name} name={name} />)}
      </div>
    </section>
  );
}
