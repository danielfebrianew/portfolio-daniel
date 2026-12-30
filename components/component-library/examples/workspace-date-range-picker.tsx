"use client";

// Save as components/workspace-date-range-picker.tsx. Use Tailwind CSS v4.
// Install the dependencies with bun add @base-ui/react react-day-picker@9 lucide-react tailwind-merge
import { useState } from "react";
import { Popover } from "@base-ui/react/popover";
import { CalendarDays, ChevronDown } from "lucide-react";
import { DayPicker, type DateRange } from "react-day-picker";
import { id } from "react-day-picker/locale/id";
import { twMerge as cn } from "tailwind-merge";

const workspaceFilterControlClass =
  "max-w-full min-h-10 cursor-pointer gap-2 rounded-xl border border-[#dedbd7] bg-[#fff] px-3 py-2 text-sm font-medium text-[#30271f] shadow-sm hover:border-[#aaa49c] focus-visible:outline-2 focus-visible:outline-[#67635e]";
const workspaceFilterIconClass = "shrink-0 text-[#67635e]";
const monthButton = "grid size-8 cursor-pointer place-items-center rounded-lg hover:bg-[#f3f1ed]";
const endpoint = "[&>button]:bg-[#30271f] [&>button]:text-[#fff]";

type Preset =
  "today" | "yesterday" | "this_week" | "last_7_days" | "last_28_days" | "this_month" | "last_month" | "this_year";

export type WorkspaceDateRange = {
  from: string;
  to: string;
};

const presets: { value: Preset; label: string }[] = [
  { value: "today", label: "Hari ini" },
  { value: "yesterday", label: "Kemarin" },
  { value: "this_week", label: "Minggu ini" },
  { value: "last_7_days", label: "7 hari terakhir" },
  { value: "last_28_days", label: "28 hari terakhir" },
  { value: "this_month", label: "Bulan ini" },
  { value: "last_month", label: "Bulan lalu" },
  { value: "this_year", label: "Tahun ini" },
];
const presetClass = cn(
  "cursor-pointer rounded-lg px-2.5 py-2 text-left text-sm font-medium text-[#67635e]",
  "hover:bg-[#ece9e5] hover:text-[#211e1b]",
  "aria-pressed:bg-[#ece9e5] aria-pressed:text-[#211e1b]",
  "focus-visible:outline-2 focus-visible:outline-[#67635e]",
);

const shortDate = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" });
const mediumDate = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" });
const longDate = new Intl.DateTimeFormat("id-ID", { dateStyle: "long" });

function formatRangeLabel(start: Date, end: Date, formatter: Intl.DateTimeFormat) {
  const first = formatter.format(start);
  if (dateKey(start) === dateKey(end)) return first;
  return `${first} – ${formatter.format(end)}`;
}

export function parseDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function addDays(date: Date, amount: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

function startOfWeek(date: Date) {
  const next = new Date(date);
  const offset = (next.getDay() + 6) % 7;
  next.setDate(next.getDate() - offset);
  return next;
}

export function jakartaToday() {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === type)?.value ?? "";
  return new Date(Number(part("year")), Number(part("month")) - 1, Number(part("day")));
}

export function currentMonthToDate() {
  return rangeForPreset("this_month", jakartaToday());
}

export function rangeForPreset(preset: Preset, today: Date): WorkspaceDateRange {
  const endOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0);

  switch (preset) {
    case "today":
      return { from: dateKey(today), to: dateKey(today) };
    case "yesterday": {
      const yesterday = addDays(today, -1);
      return { from: dateKey(yesterday), to: dateKey(yesterday) };
    }
    case "this_week":
      return { from: dateKey(startOfWeek(today)), to: dateKey(today) };
    case "last_7_days":
      return { from: dateKey(addDays(today, -6)), to: dateKey(today) };
    case "last_28_days":
      return { from: dateKey(addDays(today, -27)), to: dateKey(today) };
    case "this_month":
      return { from: dateKey(new Date(today.getFullYear(), today.getMonth(), 1)), to: dateKey(today) };
    case "last_month": {
      const previousMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      return { from: dateKey(previousMonth), to: dateKey(endOfMonth(previousMonth)) };
    }
    case "this_year":
      return { from: dateKey(new Date(today.getFullYear(), 0, 1)), to: dateKey(today) };
  }
}

export default function WorkspaceDateRangePicker({
  from,
  to,
  onChange,
  onClear,
  showLabel = true,
  showFullDates = false,
  showYear = true,
  iconClassName,
  triggerClassName,
}: {
  from?: string;
  to?: string;
  onChange: (range: WorkspaceDateRange) => void;
  onClear?: () => void;
  showLabel?: boolean;
  showFullDates?: boolean;
  showYear?: boolean;
  iconClassName?: string;
  triggerClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<DateRange>();
  const [today, setToday] = useState(jakartaToday);
  const [month, setMonth] = useState(today);
  const [activePreset, setActivePreset] = useState<Preset>();
  const canConfirm = draft ? Boolean(draft.from && draft.to) : Boolean(onClear);
  const formatter = showFullDates ? longDate : showYear ? mediumDate : shortDate;
  const rangeLabel = from && to
    ? formatRangeLabel(parseDate(from), parseDate(to), formatter)
    : "All dates";
  const draftLabel = draft?.from
    ? draft.to
      ? formatRangeLabel(draft.from, draft.to, formatter)
      : `${formatter.format(draft.from)} – Pilih tanggal akhir`
    : onClear ? "All dates" : "Pilih tanggal mulai";

  function changeOpen(nextOpen: boolean) {
    if (nextOpen) {
      const now = jakartaToday();
      const applied = from && to ? { from: parseDate(from), to: parseDate(to) } : undefined;
      setToday(now);
      setDraft(applied);
      setMonth(applied?.from ?? now);
      setActivePreset(undefined);
    }
    setOpen(nextOpen);
  }

  function selectPreset(preset: Preset) {
    const range = rangeForPreset(preset, today);
    const end = parseDate(range.to);
    setDraft({ from: parseDate(range.from), to: end });
    setMonth(end);
    setActivePreset(preset);
  }

  function selectRange(range: DateRange | undefined) {
    setActivePreset(undefined);
    setDraft(range);
  }

  function confirm() {
    if (draft?.from && draft.to) {
      onChange({ from: dateKey(draft.from), to: dateKey(draft.to) });
    } else if (!draft && onClear) {
      onClear();
    } else {
      return;
    }
    changeOpen(false);
  }

  return (
    <Popover.Root open={open} onOpenChange={changeOpen}>
      <div className="min-w-0">
        {showLabel && <span className="mb-2 block text-xs font-semibold text-[#67635e]">Date</span>}
        <Popover.Trigger
          type="button"
          aria-label={`Date, ${rangeLabel}`}
          className={cn(
            workspaceFilterControlClass,
            "relative flex items-center text-left",
            showFullDates ? "w-[22.5rem]" : "w-[17rem]",
            triggerClassName,
          )}
        >
          <CalendarDays size={15} aria-hidden="true" className={cn(workspaceFilterIconClass, iconClassName)} />
          <span className="min-w-0 flex-1 whitespace-normal text-balance tabular-nums">
            {rangeLabel}
          </span>
          <ChevronDown size={15} aria-hidden="true" className={workspaceFilterIconClass} />
        </Popover.Trigger>
      </div>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="start" sideOffset={8} className="z-60">
          <Popover.Popup
            aria-label="Pilih rentang tanggal"
            className={cn(
              "max-h-[var(--available-height)] w-[min(calc(100vw-2rem),28rem)] overflow-auto rounded-2xl border border-[#ece9e5] bg-[#fff]",
              "[font-family:ui-sans-serif,system-ui,sans-serif] text-[#30271f] shadow-xl outline-none",
              "origin-[var(--transform-origin)] transition-[opacity,scale] duration-200 ease-out motion-reduce:transition-none",
              "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
              "data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[ending-style]:ease-in",
            )}
          >
            <div className="grid sm:grid-cols-[minmax(0,1fr)_auto]">
              <div className="border-b border-[#ece9e5] bg-[#faf9f7] p-3 sm:border-r sm:border-b-0">
                <div className="grid grid-cols-2 gap-1 sm:grid-cols-1">
                  {onClear && (
                    <button
                      type="button"
                      aria-pressed={!draft}
                      onClick={() => selectRange(undefined)}
                      className={presetClass}
                    >
                      All dates
                    </button>
                  )}
                  {presets.map((preset) => (
                    <button
                      key={preset.value}
                      type="button"
                      aria-pressed={activePreset === preset.value}
                      onClick={() => selectPreset(preset.value)}
                      className={presetClass}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex min-w-0 flex-col items-center gap-3 p-3">
                <DayPicker
                  mode="range"
                  required
                  resetOnSelect
                  selected={draft}
                  month={month}
                  onMonthChange={setMonth}
                  onSelect={selectRange}
                  numberOfMonths={1}
                  locale={id}
                  weekStartsOn={1}
                  today={today}
                  classNames={{
                    root: "relative w-[min(15.75rem,calc(100vw-4rem))] text-sm",
                    nav: "absolute inset-x-0 top-0 flex justify-between",
                    button_previous: monthButton,
                    button_next: monthButton,
                    chevron: "size-5 fill-current",
                    month_caption: "mb-1 flex h-8 items-center justify-center font-semibold",
                    month_grid: "w-full table-fixed border-separate border-spacing-y-0.5",
                    weekday: "h-8 text-xs font-medium text-[#67635e]",
                    day: "p-0 text-center tabular-nums",
                    day_button: "h-9 w-full cursor-pointer rounded-lg hover:bg-[#f3f1ed] focus-visible:-outline-offset-2",
                    today: "font-bold underline underline-offset-4",
                    range_start: endpoint,
                    range_end: endpoint,
                    range_middle: "bg-[#f3f1ed]",
                    selected: draft?.to ? "font-semibold" : endpoint,
                  }}
                />
                <div className="mt-auto w-full border-t border-[#ece9e5] pt-3">
                  <p role="status" className="mb-2 text-center text-xs text-[#67635e]">{draftLabel}</p>
                  <button
                    type="button"
                    disabled={!canConfirm}
                    onClick={confirm}
                    className="w-full cursor-pointer rounded-lg bg-[#30271f] px-3 py-2 text-sm font-semibold text-[#fff] hover:bg-[#49443f] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Confirm
                  </button>
                </div>
              </div>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

export function DateRangePickerDemo({ showFullDates = false }: { showFullDates?: boolean }) {
  const [range, setRange] = useState<WorkspaceDateRange>();

  return (
    <div className="mx-auto w-fit max-w-full rounded-2xl bg-[#faf9f7] p-4">
      <WorkspaceDateRangePicker
        from={range?.from}
        to={range?.to}
        onChange={setRange}
        onClear={() => setRange(undefined)}
        showFullDates={showFullDates}
      />
    </div>
  );
}
