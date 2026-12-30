"use client";

// Save as components/accordion.tsx. Use Tailwind CSS v4.
import { useId, useState } from "react";

const items = [
  {
    title: "What can I use this for?",
    content: "Group related information into sections your readers can open on demand.",
  },
  {
    title: "Can I open multiple items?",
    content: "Set the multiple prop to let more than one section stay open at a time.",
  },
  {
    title: "Does it work with a keyboard?",
    content: "Use Tab to focus each heading and Enter or Space to toggle it.",
  },
];

export default function Accordion({ multiple = false }: { multiple?: boolean }) {
  const id = useId();
  const [openItems, setOpenItems] = useState<number[]>([0]);

  function toggle(index: number) {
    setOpenItems((current) => {
      if (current.includes(index)) return current.filter((item) => item !== index);
      return multiple ? [...current, index] : [index];
    });
  }

  return (
    <div className="w-full divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_28px_#172d2210]">
      {items.map((item, index) => {
        const open = openItems.includes(index);
        const trigger = `${id}-trigger-${index}`;
        const panel = `${id}-panel-${index}`;

        return (
          <div key={item.title}>
            <h3>
              <button
                type="button"
                id={trigger}
                aria-expanded={open}
                aria-controls={panel}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-slate-900 hover:bg-emerald-50 focus-visible:-outline-offset-2 sm:px-5"
                onClick={() => toggle(index)}
              >
                {item.title}
                <span className="shrink-0 text-lg leading-none text-emerald-700" aria-hidden="true">
                  {open ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div id={panel} role="region" aria-labelledby={trigger} hidden={!open}>
              <p className="px-4 pb-4 text-sm leading-relaxed text-slate-600 sm:px-5">
                {item.content}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
