"use client";

// Save as components/filter-chips.tsx. Use Tailwind CSS v4.
import { useState } from "react";

const filters = ["Design", "React", "TypeScript"];

export default function FilterChips({ single = false }: { single?: boolean }) {
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(filter: string) {
    setSelected((current) => {
      if (current.includes(filter)) return current.filter((value) => value !== filter);
      return single ? [filter] : [...current, filter];
    });
  }

  const chip = "cursor-pointer rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-emerald-400 aria-pressed:border-emerald-200 aria-pressed:bg-emerald-50 aria-pressed:text-emerald-800";

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_28px_#172d2210]">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Project filters">
        <button className={chip} type="button" aria-pressed={!selected.length} onClick={() => setSelected([])}>
          All
        </button>
        {filters.map((filter) => (
          <button key={filter} className={chip} type="button" aria-pressed={selected.includes(filter)} onClick={() => toggle(filter)}>
            {filter}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-slate-600" aria-live="polite">
        {selected.length ? `Filtering by ${selected.join(", ")}` : "Showing all projects"}
      </p>
    </div>
  );
}
