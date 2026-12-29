"use client";

import { useId, useState, type KeyboardEvent } from "react";

const tabs = [
  { label: "Overview", content: "A quick look at what’s happening in your workspace." },
  { label: "Activity", content: "Updates from you and your teammates will appear here." },
  { label: "Settings", content: "Manage your workspace preferences in one place." },
];

export default function Tabs({ underline = false }: { underline?: boolean }) {
  const id = useId();
  const [active, setActive] = useState(0);

  function handleKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const indexByKey: Partial<Record<string, number>> = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const nextIndex = indexByKey[event.key];

    if (nextIndex === undefined) return;
    event.preventDefault();
    setActive(nextIndex);
    document.getElementById(`${id}-tab-${nextIndex}`)?.focus();
  }

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_8px_28px_#172d2210]">
      <div
        role="tablist"
        aria-label="Workspace sections"
        className={underline ? "flex border-b border-slate-200" : "flex gap-1 rounded-xl bg-slate-100 p-1"}
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            id={`${id}-tab-${index}`}
            role="tab"
            type="button"
            tabIndex={active === index ? 0 : -1}
            aria-selected={active === index}
            aria-controls={`${id}-panel-${index}`}
            onClick={() => setActive(index)}
            onKeyDown={(event) => handleKeys(event, index)}
            className={underline
              ? "flex-1 cursor-pointer border-b-2 border-transparent px-2 py-2 text-xs font-semibold text-slate-600 aria-selected:border-emerald-600 aria-selected:text-emerald-800"
              : "flex-1 cursor-pointer rounded-lg px-2 py-2 text-xs font-semibold text-slate-600 aria-selected:bg-white aria-selected:text-emerald-800 aria-selected:shadow-sm"}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          id={`${id}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          tabIndex={0}
          hidden={active !== index}
          className="p-4 text-sm leading-relaxed text-slate-600"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
