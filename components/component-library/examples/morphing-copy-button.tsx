"use client";

// Save as components/morphing-copy-button.tsx. Run bun add framer-motion.
// Place <CopyButton value={yourText} /> next to the text to copy.
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Matching path commands let the front sheet unfold into a check or a cross.
const paths = {
  idle: "M9 9 L21 9 L21 21 L9 21 L9 9",
  copied: "M4 12 L7 15 L10 18 L15 12 L21 5",
  error: "M5 5 L12 12 L19 19 L12 12 L19 5",
};
const labels = { idle: "Copy", copied: "Copied", error: "Retry" };

export function CopyButton({
  value,
  showLabel = false,
  resetAfter = 1800,
  className = "",
}: {
  value: string;
  showLabel?: boolean;
  resetAfter?: number;
  className?: string;
}) {
  const [status, setStatus] = useState<keyof typeof paths>("idle");
  const reduced = useReducedMotion();
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const request = useRef(0);

  useEffect(
    () => () => {
      request.current++;
      clearTimeout(timer.current);
    },
    [],
  );

  async function copy() {
    const id = ++request.current;
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      if (request.current !== id) return;
      setStatus("copied");
    } catch {
      if (request.current !== id) return;
      setStatus("error");
    }
    timer.current = setTimeout(() => setStatus("idle"), resetAfter);
  }

  const message = status === "error" ? "Copy failed. Select the text manually." : labels[status];
  const transition = { duration: reduced ? 0 : 0.24 };
  return (
    <button
      type="button"
      onClick={copy}
      title={message}
      aria-label={labels[status] + " " + value}
      className={`inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-xl text-xs font-semibold hover:bg-black/5
        ${showLabel ? "w-21" : "w-9"}
        ${status === "copied" ? "text-emerald-700" : status === "error" ? "text-red-700" : "text-zinc-600"} ${className}`}
    >
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <motion.path
          d="M5 15 H3 V3 H15 V5"
          initial={false}
          animate={{ opacity: status === "idle" ? 1 : 0, scale: status === "idle" ? 1 : 0.6 }}
          transition={transition}
        />
        <motion.path initial={false} animate={{ d: paths[status] }} transition={transition} />
        <motion.path
          d="M5 19 L12 12"
          initial={false}
          animate={{ opacity: status === "error" ? 1 : 0 }}
          transition={transition}
        />
      </svg>
      {showLabel && labels[status]}
      <span role="status" className="sr-only">
        {status === "idle" ? "" : message}
      </span>
    </button>
  );
}

export function CopyButtonDemo({ showLabel = false }: { showLabel?: boolean }) {
  const command = "npm install @radix-ui/react-slot";
  const url = "https://github.com/vercel/next.js";
  return (
    <div className="grid gap-4 [font-family:system-ui,sans-serif]">
      {[command, url].map((value) => (
        <div
          key={value}
          className="flex min-w-0 items-stretch overflow-hidden rounded-2xl border border-zinc-200 bg-linear-to-b from-white to-zinc-50 text-sm text-zinc-900 shadow-sm transition-shadow hover:shadow-md"
        >
          <div className="min-w-0 flex-1 self-center px-4 py-3.5 [overflow-wrap:anywhere]">
            {value === command ? (
              <code className="tracking-tight [font-family:ui-monospace,monospace]">{value}</code>
            ) : (
              <span className="text-zinc-600">{value}</span>
            )}
          </div>
          <div className="flex items-center border-l border-zinc-200 bg-zinc-100/60 p-1">
            <CopyButton value={value} showLabel={showLabel} />
          </div>
        </div>
      ))}
    </div>
  );
}
