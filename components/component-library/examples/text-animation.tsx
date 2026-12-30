"use client";

// Save as components/text-animation.tsx. Run bun add framer-motion lucide-react.
// Use <TextAnimate text="Hello there" type="rollIn" /> inside your heading.
import { useState } from "react";
import { motion, useReducedMotion, type Target } from "framer-motion";
import { RotateCw } from "lucide-react";

const effects = {
  rollIn: { label: "Roll In", from: { x: "-55%", rotate: -100 } },
  whipIn: { label: "Whip In", from: { x: "-100%", skewX: 38, filter: "blur(5px)" } },
  fadeIn: { label: "Fade In", from: {} },
  popIn: { label: "Pop In", from: { scale: 0.2 } },
  fadeInUp: { label: "Fade In Up", from: { y: "55%" } },
  shiftInUp: { label: "Shift In Up", from: { y: "110%" } },
  whipInUp: { label: "Whip In Up", from: { y: "100%", rotate: 25, skewY: 28 } },
  calmInUp: { label: "Calm In Up", from: { y: "25%", filter: "blur(8px)" } },
} satisfies Record<string, { label: string; from: Target }>;

export type TextEffect = keyof typeof effects;
const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });

export function TextAnimate({
  text,
  type = "fadeInUp",
  byWord = false,
  stagger = byWord ? 0.18 : 0.055,
  className,
}: {
  text: string;
  type?: TextEffect;
  byWord?: boolean;
  stagger?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const spring = type === "popIn" || type === "whipIn" || type === "whipInUp";
  let position = 0;

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        key={JSON.stringify([text, type, byWord])}
        aria-hidden="true"
        className="whitespace-pre-wrap"
        initial={reduced ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true }}
      >
        {text.split(/(\s+)/).map((word, index) => {
          if (!word.trim()) return word;
          const parts = byWord ? [word] : Array.from(segmenter.segment(word), (item) => item.segment);
          return (
            <span
              key={index}
              className={type === "shiftInUp" ? "inline-block overflow-hidden align-bottom" : "inline-block"}
            >
              {parts.map((part, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  variants={{
                    hidden: { opacity: 0, ...effects[type].from },
                    visible: {
                      opacity: 1,
                      x: "0%",
                      y: "0%",
                      rotate: 0,
                      skewX: 0,
                      skewY: 0,
                      scale: 1,
                      filter: "blur(0px)",
                    },
                  }}
                  animate={reduced ? "visible" : undefined}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : {
                          delay: position++ * stagger,
                          ...(spring
                            ? { type: "spring", stiffness: 320, damping: 15 }
                            : { duration: type === "calmInUp" ? 0.85 : 0.48, ease: "easeOut" }),
                        }
                  }
                >
                  {part}
                </motion.span>
              ))}
            </span>
          );
        })}
      </motion.span>
    </span>
  );
}

export function TextAnimationDemo({ byWord = false }: { byWord?: boolean }) {
  const [replay, setReplay] = useState(0);
  const reduced = useReducedMotion();

  return (
    <div className="@container rounded-3xl bg-white p-4 text-zinc-900 shadow-lg [font-family:system-ui,sans-serif]">
      <div className="mb-3 flex items-center justify-between px-1">
        <span className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">Text effects</span>
        <motion.button
          type="button"
          aria-label="Replay animations"
          onClick={() => setReplay((count) => count + 1)}
          whileHover={reduced ? undefined : "hover"}
          whileTap={reduced ? undefined : { scale: 0.95 }}
          className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-zinc-300 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100"
        >
          <motion.span variants={{ hover: { rotate: 360 } }} transition={{ duration: 0.4 }}>
            <RotateCw size={14} aria-hidden />
          </motion.span>
          Replay
        </motion.button>
      </div>
      <div key={replay} className="grid gap-2 @min-[23rem]:grid-cols-2">
        {(Object.keys(effects) as TextEffect[]).map((type) => (
          <div key={type} className="overflow-hidden rounded-2xl bg-zinc-50 p-4">
            <p className="mb-4 text-xs font-medium text-zinc-500">{effects[type].label}</p>
            <TextAnimate
              text={effects[type].label}
              type={type}
              byWord={byWord}
              className="text-2xl font-semibold tracking-tight"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
