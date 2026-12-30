"use client";

// Save as components/workspace-segmented-tabs.tsx. Use Tailwind CSS v4.
// Install the dependencies with bun add framer-motion
import { useId, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

const workspaceSelectionSpring = { type: "spring", stiffness: 480, damping: 36 } as const;

type SegmentedOption<T extends string> = { value: T; label: ReactNode };

export default function WorkspaceSegmentedTabs<T extends string>({
  label,
  options,
  value,
  onChange,
  compact = false,
}: {
  label: string;
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  compact?: boolean;
}) {
  const name = useId();
  const reduceMotion = useReducedMotion();
  const selectedIndex = options.findIndex((option) => option.value === value);

  return (
    <fieldset className="min-w-0 max-w-full">
      <legend className="sr-only">{label}</legend>
      <div className="relative isolate inline-grid max-w-full auto-cols-fr grid-flow-col rounded-[14px] bg-[#e7e4e0] p-0.5 shadow-[inset_0_1px_3px_rgb(47_44_41/11%)]">
        {selectedIndex >= 0 && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0.5">
            <motion.span
              initial={false}
              animate={{ x: `${selectedIndex * 100}%` }}
              transition={reduceMotion ? { duration: 0 } : workspaceSelectionSpring}
              style={{ width: `${100 / options.length}%` }}
              className="absolute inset-y-0 left-0 rounded-[12px] border border-[#fff]/80 bg-[#fff] shadow-[0_2px_4px_rgb(47_44_41/18%),0_5px_10px_rgb(47_44_41/10%)]"
            />
          </div>
        )}
        {options.map((option) => (
          <label key={option.value} className="relative min-w-0 cursor-pointer">
            <input
              type="radio"
              className="peer sr-only"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
            />
            <span
              className={`flex h-full items-center justify-center rounded-[12px] text-center text-xs
                font-medium text-[#67635e] transition-colors peer-checked:text-[#211e1b]
                peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-[#67635e]
                ${compact ? "min-h-8 px-2" : "min-h-9 px-2.5 sm:px-3.5 sm:text-sm"}`}
            >
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const workspaceViews = [
  { value: "list", label: "List" },
  { value: "board", label: "Board" },
  { value: "grid", label: "Grid" },
] as const;

const stages = [
  { label: "To do", color: "bg-[#857f79]" },
  { label: "In progress", color: "bg-[#c47a1b]" },
  { label: "Done", color: "bg-[#348366]" },
] as const;

const tasks = [
  { title: "Write release notes", owner: "Nadia", status: "To do" },
  { title: "Update pricing", owner: "Raka", status: "In progress" },
  { title: "Test checkout", owner: "Alya", status: "In progress" },
  { title: "Review icons", owner: "Dimas", status: "Done" },
] as const;

function TaskStatus({ status }: { status: (typeof stages)[number]["label"] }) {
  const stage = stages.find(item => item.label === status)!;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs whitespace-nowrap text-[#67635e]">
      <span aria-hidden="true" className={`size-2 rounded-full ${stage.color}`} />
      {status}
    </span>
  );
}

export function WorkspaceTabsDemo({ compact = false }: { compact?: boolean }) {
  const [view, setView] = useState<(typeof workspaceViews)[number]["value"]>("list");
  const done = tasks.filter(task => task.status === "Done").length;

  return (
    <section className="@container w-full rounded-2xl border border-[#e7e4e0] bg-[#faf9f7] p-4 text-sm text-[#211e1b] shadow-sm">
      <div className="flex justify-center">
        <WorkspaceSegmentedTabs
          label="Workspace view"
          options={workspaceViews}
          value={view}
          onChange={setView}
          compact={compact}
        />
      </div>
      <header className="mt-5 mb-3 flex items-center justify-between gap-2">
        <h3 className="font-semibold">Launch tasks</h3>
        <span className="text-xs text-[#67635e]">{done} of {tasks.length} done</span>
      </header>

      {view === "board" ? (
        <div aria-label="Task board" role="group" className="grid gap-2 @min-[21rem]:grid-cols-3">
          {stages.map(stage => (
            <div key={stage.label} className="rounded-xl bg-[#efedea] p-2">
              <TaskStatus status={stage.label} />
              <ul className="mt-2 grid gap-2">
                {tasks.filter(task => task.status === stage.label).map(task => (
                  <li key={task.title} className="rounded-lg bg-[#fff] p-2 text-xs shadow-sm">
                    <p className="font-medium">{task.title}</p>
                    <p className="mt-1 text-[#67635e]">{task.owner}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <ul
          aria-label={view === "grid" ? "Task grid" : "Task list"}
          className={view === "grid"
            ? "grid grid-cols-2 gap-2"
            : "divide-y divide-[#ece9e5] rounded-xl border border-[#e7e4e0] bg-[#fff]"}
        >
          {tasks.map(task => (
            <li key={task.title} className={view === "grid"
              ? "flex flex-col justify-between gap-3 rounded-xl border border-[#e7e4e0] bg-[#fff] p-2.5"
              : "flex items-center justify-between gap-2 px-3 py-2"}>
              <div>
                <p className="font-medium">{task.title}</p>
                <p className="text-xs text-[#67635e]">{task.owner}</p>
              </div>
              <TaskStatus status={task.status} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
