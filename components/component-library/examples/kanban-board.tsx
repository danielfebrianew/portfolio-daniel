"use client";

// Save as components/kanban-board.tsx. Run bun add framer-motion lucide-react.
// Keep columns in the parent so you can save changes in onChange.
import { useId, useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { CalendarDays, ChevronDown, Circle, CircleCheck, CircleDot } from "lucide-react";

const statuses = {
  todo: { icon: Circle, color: "text-zinc-500" },
  "in-progress": { icon: CircleDot, color: "text-amber-600" },
  done: { icon: CircleCheck, color: "text-emerald-600" },
};
const tagColors = {
  feature: "bg-blue-50 text-blue-700",
  bug: "bg-rose-50 text-rose-700",
  docs: "bg-zinc-100 text-zinc-700",
  design: "bg-violet-50 text-violet-700",
  improvement: "bg-amber-50 text-amber-800",
  done: "bg-emerald-50 text-emerald-700",
};

export type Task = {
  id: string;
  title: string;
  tags: { label: string; variant: keyof typeof tagColors }[];
  assignee: { name: string };
  date: string;
};

export type ColumnData = {
  id: string;
  title: string;
  status: keyof typeof statuses;
  cards: Task[];
};

export function moveCard(columns: ColumnData[], cardId: string, destination: string) {
  const source = columns.find((column) => column.cards.some((card) => card.id === cardId));
  const task = source?.cards.find((card) => card.id === cardId);
  if (!task || source?.id === destination || !columns.some((column) => column.id === destination)) {
    return columns;
  }
  return columns.map((column) => {
    if (column === source) return { ...column, cards: column.cards.filter((card) => card !== task) };
    if (column.id === destination) return { ...column, cards: [...column.cards, task] };
    return column;
  });
}

export function KanbanBoard({
  columns,
  onChange,
  compact = false,
}: {
  columns: ColumnData[];
  onChange: (columns: ColumnData[]) => void;
  compact?: boolean;
}) {
  const boardId = useId();
  const reduced = useReducedMotion();
  const [dragging, setDragging] = useState<string | null>(null);
  const [target, setTarget] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  function finishDrag() {
    setDragging(null);
    setTarget(null);
  }

  function move(taskId: string, columnId: string) {
    finishDrag();
    const next = moveCard(columns, taskId, columnId);
    if (next === columns) return;
    onChange(next);
    const column = next.find((item) => item.id === columnId);
    setAnnouncement(`${column?.cards.at(-1)?.title} moved to ${column?.title}`);
  }

  return (
    <LayoutGroup id={boardId}>
      <div
        role="region"
        aria-label="Kanban board"
        className="flex items-stretch gap-2 overflow-x-auto rounded-3xl bg-[#f2f3f5] p-2 text-zinc-900 antialiased [font-family:system-ui,sans-serif]"
      >
        {columns.map((column) => {
          const { icon: Status, color } = statuses[column.status];
          return (
            <section
              key={column.id}
              aria-label={column.title}
              onDragOver={(event) => {
                if (dragging === null) return;
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
                setTarget(column.id);
              }}
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setTarget(null);
              }}
              onDrop={(event) => {
                event.preventDefault();
                if (dragging !== null) move(dragging, column.id);
              }}
              className={`min-h-44 min-w-40 flex-1 rounded-2xl p-1.5 transition-colors ${target === column.id ? "bg-blue-100 ring-1 ring-blue-300" : ""}`}
            >
              <h3 className="mb-3 flex items-center gap-1.5 px-1 pt-1 text-sm font-semibold">
                <Status size={15} aria-hidden className={color} />
                {column.title}
                <span className="ml-auto rounded-md bg-black/5 px-1.5 text-xs font-medium text-zinc-600">
                  {column.cards.length}
                </span>
              </h3>
              <div className="grid gap-2">
                {column.cards.map((task) => (
                  <motion.div
                    key={task.id}
                    layout={reduced ? false : "position"}
                    layoutId={reduced ? undefined : task.id}
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  >
                    <article
                      draggable
                      onDragStart={(event) => {
                        event.dataTransfer.effectAllowed = "move";
                        event.dataTransfer.setData("text/plain", task.title);
                        setDragging(task.id);
                      }}
                      onDragEnd={finishDrag}
                      className={`cursor-grab rounded-xl border border-black/5 bg-white p-3 shadow-sm active:cursor-grabbing ${dragging === task.id ? "opacity-45" : ""}`}
                    >
                      <div className="flex items-start justify-between gap-1">
                        <div className="flex flex-wrap gap-1">
                          {task.tags.map((tag) => (
                            <span
                              key={tag.label}
                              className={`rounded-md px-1.5 py-1 text-[10px] leading-tight font-semibold ${tagColors[tag.variant]}`}
                            >
                              {tag.label}
                            </span>
                          ))}
                        </div>
                        <label
                          title="Move task"
                          className="relative -mt-1 -mr-1 grid size-7 shrink-0 place-items-center rounded-md text-zinc-500 hover:bg-zinc-100 focus-within:ring-2"
                        >
                          <ChevronDown size={15} aria-hidden />
                          <select
                            aria-label={`Move ${task.title}`}
                            className="absolute inset-0 size-full cursor-pointer opacity-0"
                            value={column.id}
                            onChange={(event) => move(task.id, event.target.value)}
                          >
                            {columns.map((option) => (
                              <option key={option.id} value={option.id}>
                                {option.title}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                      <h4 className="mt-1 text-[13px] leading-snug font-medium [overflow-wrap:anywhere]">
                        {task.title}
                      </h4>
                      {!compact && (
                        <div className="mt-4 flex items-center gap-1 text-[11px] text-zinc-500">
                          <CalendarDays size={13} aria-hidden />
                          {task.date}
                          <span
                            title={task.assignee.name}
                            aria-label={task.assignee.name}
                            role="img"
                            className="ml-auto grid size-6 place-items-center rounded-full bg-slate-100 text-[10px] font-semibold text-slate-700"
                          >
                            {task.assignee.name
                              .split(" ")
                              .map((part) => part[0])
                              .slice(0, 2)
                              .join("")}
                          </span>
                        </div>
                      )}
                    </article>
                  </motion.div>
                ))}
                {!column.cards.length && (
                  <p className="rounded-xl border border-dashed border-zinc-300 p-4 text-center text-xs text-zinc-600">
                    Drop a task here
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </LayoutGroup>
  );
}

// Replace this sample with your own columns. Give each task a unique id across the board.
export const sampleColumns: ColumnData[] = [
  {
    id: "todo",
    title: "Backlog",
    status: "todo",
    cards: [
      {
        id: "1",
        title: "Draft Q2 nurture email series",
        tags: [{ label: "Campaign", variant: "feature" }],
        assignee: { name: "Méschac Irung" },
        date: "Jan 8",
      },
      {
        id: "2",
        title: "Fix broken UTMs on paid search ads",
        tags: [{ label: "Tracking", variant: "bug" }],
        assignee: { name: "Bernard Ngandu" },
        date: "Jan 5",
      },
      {
        id: "6",
        title: "Refresh one-pager for enterprise pitch",
        tags: [{ label: "Collateral", variant: "docs" }],
        assignee: { name: "Anika Patel" },
        date: "Jan 9",
      },
    ],
  },
  {
    id: "in-progress",
    title: "In flight",
    status: "in-progress",
    cards: [
      {
        id: "3",
        title: "Homepage hero & social proof block",
        tags: [{ label: "Creative", variant: "design" }],
        assignee: { name: "Théo Balick" },
        date: "Jan 6",
      },
      {
        id: "7",
        title: "A/B test LinkedIn lead-gen forms",
        tags: [{ label: "Growth", variant: "improvement" }],
        assignee: { name: "Liam Chen" },
        date: "Jan 7",
      },
    ],
  },
  {
    id: "done",
    title: "Launched",
    status: "done",
    cards: [
      {
        id: "4",
        title: "Spring launch landing page live",
        tags: [{ label: "Launch", variant: "done" }],
        assignee: { name: "Méschac Irung" },
        date: "Jan 3",
      },
    ],
  },
];

export function KanbanBoardDemo({ compact = false }: { compact?: boolean }) {
  const [columns, setColumns] = useState(sampleColumns);
  return <KanbanBoard columns={columns} onChange={setColumns} compact={compact} />;
}
