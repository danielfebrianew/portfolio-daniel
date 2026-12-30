"use client";

import { Check, Code2, Copy } from "lucide-react";
import { memo, useEffect, useState } from "react";
import { Refractor, registerLanguage } from "react-refractor";
import tsx from "refractor/tsx";
import styles from "./library.module.css";

registerLanguage(tsx);

type CodeFile = { filename: string; source: string };

export function CopyButton({ filename, source, onError }: CodeFile & { onError?: () => void }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const copied = status === "copied";
  const label = copied ? "Copied" : "Copy";

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setStatus("idle"), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(source);
      setStatus("copied");
    } catch {
      setStatus(onError ? "idle" : "error");
      onError?.();
    }
  }

  return (
    <>
      <button
        className={onError ? styles.copyButton : styles.copyIcon}
        type="button"
        title={`${label} ${filename}`}
        aria-label={`${label} ${filename}`}
        onClick={copy}
      >
        {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        {onError && label}
      </button>
      <span className={status === "error" ? styles.copyError : styles.visuallyHidden} role="status">
        {copied && `Copied ${filename}.`}
        {status === "error" && "Clipboard unavailable. Select the code below to copy it manually."}
      </span>
    </>
  );
}

export const CodePanel = memo(function CodePanel({ filename, source }: CodeFile) {
  const lines = source.split(/(?<=\n)/).map((_, i) => i + 1).join("\n");
  return (
    <section className={styles.codePanel} aria-label={filename}>
      <header className={styles.codeHeader}>
        <Code2 size={16} aria-hidden="true" />
        <h3>{filename}</h3>
        <CopyButton filename={filename} source={source} />
      </header>
      <pre className={styles.sourceScroll} tabIndex={0} aria-label={`Source code for ${filename}`}>
        <span className={styles.lineNumbers} aria-hidden="true" data-lines={lines} />
        <Refractor inline language="tsx" value={source} />
      </pre>
    </section>
  );
});
