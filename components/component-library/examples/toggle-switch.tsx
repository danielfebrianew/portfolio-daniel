"use client";

// Save as components/toggle-switch.tsx. Use Tailwind CSS v4.
import { useId, useState } from "react";

export default function ToggleSwitch({ compact = false }: { compact?: boolean }) {
  const id = useId();
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_28px_#172d2210]">
      <div>
        <p id={id} className="text-sm font-semibold text-slate-900">Email updates</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">Get a weekly workspace summary.</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-labelledby={id}
        aria-checked={enabled}
        onClick={() => setEnabled((current) => !current)}
        className={`relative shrink-0 cursor-pointer rounded-full bg-slate-300 transition-colors aria-checked:bg-emerald-700 ${compact ? "h-5 w-9" : "h-6 w-11"}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 rounded-full bg-white shadow-sm transition-transform ${compact ? "size-4" : "size-5"}`}
          style={{ transform: enabled ? `translateX(${compact ? 16 : 20}px)` : undefined }}
        />
      </button>
    </div>
  );
}
