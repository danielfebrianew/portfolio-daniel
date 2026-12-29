"use client";

import { Check, Code2, Copy, Eye, FileCode2, Monitor, RotateCcw, Smartphone } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";
import type { ComponentQueryResult } from "@/sanity.types";
import type { CatalogEntry } from "./catalog";
import Accordion from "./examples/accordion";
import FilterChips from "./examples/filter-chips";
import Tabs from "./examples/tabs";
import ToggleSwitch from "./examples/toggle-switch";
import styles from "./library.module.css";

const previews = {
  accordion: (alternate: boolean) => <Accordion multiple={alternate} />,
  tabs: (alternate: boolean) => <Tabs underline={alternate} />,
  "filter-chips": (alternate: boolean) => <FilterChips single={alternate} />,
  "toggle-switch": (alternate: boolean) => <ToggleSwitch compact={alternate} />,
};

function SourceCode({ filename, source }: { filename: string; source: string }) {
  const tokens = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:import|from|export|default|function|const|return|type|extends|if|true|false|undefined)\b|<\/?[A-Za-z][\w-]*)/g;

  return (
    <div className={styles.source}>
      <div className={styles.sourceHeader}>
        <span><FileCode2 size={16} aria-hidden="true" /> {filename}</span>
        <span>TSX</span>
      </div>
      <pre className={styles.sourceScroll} tabIndex={0} aria-label={`Source code for ${filename}`}>
        <code>
          {source.trimEnd().split("\n").map((line, index) => (
            <span className={styles.codeLine} key={index}>
              <span className={styles.lineNumber} aria-hidden="true">{index + 1}</span>
              <span>{line.split(tokens).map((part, partIndex) => (
                partIndex % 2 === 0 ? part : (
                  <span
                    key={partIndex}
                    className={part.startsWith("<") ? styles.tokenTag : /^["'`]/.test(part) ? styles.tokenString : styles.tokenKeyword}
                  >{part}</span>
                )
              ))}{"\n"}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

export function Playground({ entry, preview }: {
  entry: NonNullable<ComponentQueryResult>;
  preview: CatalogEntry | null;
}) {
  const { source, screenshot, requirements } = entry;
  const filename = entry.slug + ".tsx";
  const hasPreview = Boolean(preview || screenshot);
  const [view, setView] = useState<"preview" | "code">(hasPreview ? "preview" : "code");
  const [viewport, setViewport] = useState<"wide" | "narrow">("wide");
  const [alternate, setAlternate] = useState(false);
  const [dotted, setDotted] = useState(true);
  const [resetKey, setResetKey] = useState(0);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (copyStatus !== "copied") return;
    const timer = window.setTimeout(() => setCopyStatus("idle"), 2500);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(source);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
      setView("code");
    }
  }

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
          <p className={styles.breadcrumb}>Components <span aria-hidden="true">/</span> {entry.category}</p>
          <h2 id="component-title">{entry.title}</h2>
          <p className={styles.componentDescription}>{entry.description}</p>
        </div>
        <button className={styles.copyButton} type="button" onClick={copyCode}>
          {copyStatus === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          {copyStatus === "copied" ? "Copied" : "Copy code"}
        </button>
        <span className={styles.visuallyHidden} role="status">{copyStatus === "copied" ? "Code copied to clipboard." : ""}</span>
      </div>

      <div className={styles.panel}>
        <div className={styles.toolbar}>
          <div className={styles.viewOptions} role="group" aria-label="Component view">
            {hasPreview && <button type="button" aria-pressed={view === "preview"} onClick={() => setView("preview")}>
              <Eye size={16} aria-hidden="true" /> Preview
            </button>}
            <button type="button" aria-pressed={view === "code"} onClick={() => setView("code")}>
              <Code2 size={16} aria-hidden="true" /> Code
            </button>
          </div>
          {view === "preview" && (
            <span className={styles.fileLabel}><FileCode2 size={15} aria-hidden="true" /> {filename}</span>
          )}
        </div>

        <div className={styles.previewLayout} hidden={view !== "preview"}>
          <div className={styles.canvas} data-dotted={dotted}>
            <div className={styles.canvasTitle}><span aria-hidden="true" /> {preview ? "Live preview" : "Screenshot"}</div>
            <div className={styles.demo} data-viewport={viewport} key={resetKey}>
              {preview ? previews[preview.slug](alternate) : screenshot && (
                <Image
                  src={screenshot.url}
                  alt={entry.alt || entry.title}
                  width={screenshot.width ?? 832}
                  height={screenshot.height ?? 468}
                  sizes="(max-width: 480px) 90vw, 416px"
                  style={{ width: "100%", height: "auto" }}
                />
              )}
            </div>
          </div>
          <div className={styles.settings}>
            <h3>Playground</h3>
            <fieldset className={styles.setting}>
              <legend>Preview width</legend>
              <div className={styles.options}>
                <button type="button" aria-pressed={viewport === "wide"} onClick={() => setViewport("wide")}>
                  <Monitor size={15} aria-hidden="true" /> Wide
                </button>
                <button type="button" aria-pressed={viewport === "narrow"} onClick={() => setViewport("narrow")}>
                  <Smartphone size={14} aria-hidden="true" /> Narrow
                </button>
              </div>
            </fieldset>
            {preview && <fieldset className={styles.setting}>
              <legend>{preview.prop.name}</legend>
              <div className={styles.options}>
                {preview.prop.values.map((value, index) => (
                  <button
                    type="button"
                    aria-pressed={alternate === Boolean(index)}
                    key={value}
                    onClick={() => {
                      if (alternate === Boolean(index)) return;
                      setAlternate(Boolean(index));
                      setResetKey((current) => current + 1);
                    }}
                  >{value}</button>
                ))}
              </div>
              <code>{preview.prop.code}={String(alternate)}</code>
            </fieldset>}
            <fieldset className={styles.setting}>
              <legend>Canvas</legend>
              <div className={styles.options}>
                <button type="button" aria-pressed={dotted} onClick={() => setDotted(true)}>Grid</button>
                <button type="button" aria-pressed={!dotted} onClick={() => setDotted(false)}>Plain</button>
              </div>
            </fieldset>
            <button className={styles.resetButton} type="button" onClick={resetPreview}>
              <RotateCcw size={14} aria-hidden="true" /> Reset preview
            </button>
          </div>
        </div>

        {view === "code" && (
          <>
            {copyStatus === "error" && <p className={styles.copyError} role="status">Clipboard unavailable. Select the source below to copy it manually.</p>}
            <SourceCode filename={filename} source={source} />
          </>
        )}
      </div>

      {requirements && requirements.length > 0 && (
        <div className={styles.requirements}>
          <span>Requirements</span>
          {requirements.map(name => <span key={name}>{name}</span>)}
        </div>
      )}
    </section>
  );
}
