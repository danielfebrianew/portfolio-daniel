"use client";

// Save as components/manage-rooms-table.tsx. Use Tailwind CSS v4.
// Install the dependencies with bun add lucide-react tailwind-merge
import { useRef, useState } from "react";
import {
  BedDouble, CalendarDays, Check, ChevronRight, CircleCheck, DoorOpen,
  ShieldCheck, Sparkles, Timer, Wrench, X, type LucideIcon,
} from "lucide-react";
import { twMerge as cn } from "tailwind-merge";

const tones = {
  attention: "bg-[#fff1d6] text-[#88500d]",
  neutral: "bg-[#f3f1ee] text-[#605b55]",
  success: "bg-[#e7f6ec] text-[#2f6d4c]",
  info: "bg-[#e8f3fe] text-[#285e85]",
};

const roomCleaningStatus = {
  clean: { icon: CircleCheck, label: "Clean", tone: "success" },
  needs_cleaning: { icon: Sparkles, label: "Needs cleaning", tone: "attention" },
  in_progress: { icon: Timer, label: "In progress", tone: "info" },
} as const;

const roomOccupancyStatus = {
  occupied: { icon: BedDouble, label: "Occupied", tone: "info" },
  vacant: { icon: DoorOpen, label: "Vacant", tone: "neutral" },
} as const;

export type CleaningStatus = keyof typeof roomCleaningStatus;
export type RoomInventoryEntry = {
  number: string;
  type: string;
  floor: number;
  capacity: number;
  occupied: boolean;
  cleaning: CleaningStatus;
};
export type RoomMaintenanceBlock = { roomNumber: string; startDate: string; endDate: string };

function WorkspaceStatusPill({ icon: Icon, label, tone }: {
  icon: LucideIcon;
  label: string;
  tone: keyof typeof tones;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", tones[tone])}>
      <Icon size={14} aria-hidden="true" />
      {label}
    </span>
  );
}

function MaintenancePill({ number, today, maintenance }: {
  number: string;
  today: string;
  maintenance: readonly RoomMaintenanceBlock[];
}) {
  const blocks = maintenance.filter(block => block.roomNumber === number);
  if (blocks.some(block => block.startDate <= today && today <= block.endDate)) {
    return <WorkspaceStatusPill icon={Wrench} label="Blocked" tone="attention" />;
  }
  if (blocks.some(block => block.startDate > today)) {
    return <WorkspaceStatusPill icon={CalendarDays} label="Scheduled" tone="neutral" />;
  }
  return <WorkspaceStatusPill icon={ShieldCheck} label="No maintenance" tone="neutral" />;
}

const workspaceTableClass = "w-full text-left text-sm whitespace-nowrap text-[#49443f]";
const workspaceTableHeadClass = "bg-[#faf9f7] text-xs text-[#67635e]";
const workspaceTableHeadingRowClass = "border-b border-[#ece9e5] [&>th]:px-3 [&>th]:py-3 [&>th]:font-semibold";
const workspaceTableBodyClass = "divide-y divide-[#ece9e5]";
const workspaceTableCellClass = "px-3 py-3";
const controlCellClass = cn(workspaceTableCellClass, "[&>*]:w-40 [&>button]:justify-between");
const workspaceTableReferenceClass = "text-xs tabular-nums text-[#77716a]";
const workspaceTableActionClass =
  "inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#e7e4e0] bg-[#fff] px-2.5 py-2 text-xs font-semibold shadow-sm hover:bg-[#f3f1ee]";

const cleaningActions = {
  clean: { icon: Sparkles, label: "Mark for cleaning", className: "" },
  needs_cleaning: { icon: Timer, label: "Start cleaning", className: "text-[#285e85]" },
  in_progress: { icon: Check, label: "Mark clean", className: "text-[#2f6d4c]" },
};

export function RoomCleaningAction({
  status,
  onClick,
  variant = "details",
}: {
  status: CleaningStatus;
  onClick: () => void;
  variant?: "details" | "table";
}) {
  const { icon: Icon, label, className } = cleaningActions[status];
  const isTableAction = variant === "table";

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(workspaceTableActionClass, !isTableAction && className)}
    >
      {!isTableAction && <Icon size={14} aria-hidden="true" />}
      {label}
      {isTableAction && <ChevronRight size={14} aria-hidden="true" className="text-[#67635e]" />}
    </button>
  );
}

export function RoomCleaningPill({ status }: { status: CleaningStatus }) {
  const { icon, label, tone } = roomCleaningStatus[status];

  return (
    <WorkspaceStatusPill icon={icon} label={label} tone={tone} />
  );
}

export default function ManageRoomsTable({
  rooms,
  maintenance,
  today,
  firstRowNumber,
  onOpenDetails,
  onAdvanceCleaning,
}: {
  rooms: readonly RoomInventoryEntry[];
  maintenance: readonly RoomMaintenanceBlock[];
  today: string;
  firstRowNumber: number;
  onOpenDetails: (number: string, trigger: HTMLElement) => void;
  onAdvanceCleaning: (number: string, status: CleaningStatus) => void;
}) {
  return (
    <div
      role="region"
      aria-label="Manage rooms table"
      tabIndex={0}
      className="overflow-x-auto rounded-xl border border-[#ece9e5] bg-[#fff] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#67635e]"
    >
      <table className={cn(workspaceTableClass, "min-w-220")}>
        <thead className={workspaceTableHeadClass}>
          <tr className={workspaceTableHeadingRowClass}>
            <th scope="col" className="w-11">
              No.
            </th>
            <th scope="col">Room</th>
            <th scope="col">Type</th>
            <th scope="col">Floor</th>
            <th scope="col">Capacity</th>
            <th scope="col">Occupancy</th>
            <th scope="col">Housekeeping</th>
            <th scope="col">Maintenance</th>
            <th scope="col" className="text-right">
              Action
            </th>
          </tr>
        </thead>
        <tbody className={workspaceTableBodyClass}>
          {rooms.map((room, index) => {
            const { number, occupied, cleaning, capacity } = room;
            const occupancy = occupied ? "occupied" : "vacant";

            return (
              <tr
                key={number}
                onClick={(event) => {
                  if (
                    !(event.target instanceof Element) ||
                    !event.currentTarget.contains(event.target) ||
                    event.target.closest("button, a")
                  ) {
                    return;
                  }
                  onOpenDetails(number, event.currentTarget);
                }}
                className="cursor-pointer transition-colors hover:bg-[#faf9f7] focus-within:bg-[#faf9f7]"
              >
                <td className={cn(workspaceTableCellClass, workspaceTableReferenceClass)}>
                  {String(firstRowNumber + index).padStart(2, "0")}
                </td>
                <th scope="row" className={cn(workspaceTableCellClass, "font-medium whitespace-nowrap text-[#211e1b]")}>
                  <button
                    type="button"
                    aria-label={`View details for room ${number}`}
                    aria-haspopup="dialog"
                    onClick={(event) => onOpenDetails(number, event.currentTarget)}
                    className={cn(
                      "group inline-flex cursor-pointer items-center gap-1.5 rounded-md text-left",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67635e]",
                    )}
                  >
                    <span className="group-hover:underline group-focus-visible:underline">Room {number}</span>
                    <ChevronRight size={14} aria-hidden="true" className="text-[#67635e]" />
                  </button>
                </th>
                <td className={workspaceTableCellClass}>{room.type}</td>
                <td className={cn(workspaceTableCellClass, "tabular-nums")}>{room.floor}</td>
                <td className={cn(workspaceTableCellClass, "whitespace-nowrap tabular-nums")}>
                  {capacity} {capacity === 1 ? "guest" : "guests"}
                </td>
                <td className={workspaceTableCellClass}>
                  <WorkspaceStatusPill {...roomOccupancyStatus[occupancy]} />
                </td>
                <td className={controlCellClass}>
                  <RoomCleaningPill status={cleaning} />
                </td>
                <td className={controlCellClass}>
                  <MaintenancePill number={number} today={today} maintenance={maintenance} />
                </td>
                <td className={cn(controlCellClass, "text-right")}>
                  <RoomCleaningAction
                    status={cleaning}
                    onClick={() => onAdvanceCleaning(number, cleaning)}
                    variant="table"
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {rooms.length === 0 && (
        <p className="py-8 text-center text-sm text-[#67635e]">No rooms match the search or filter.</p>
      )}
    </div>
  );
}

// Fixed demo dates keep all three maintenance states visible.
const today = "2026-06-15";
const maintenance = [
  { roomNumber: "102", startDate: "2026-06-14", endDate: "2026-06-16" },
  { roomNumber: "201", startDate: "2026-06-18", endDate: "2026-06-19" },
];

const sampleRooms: RoomInventoryEntry[] = [
  { number: "101", type: "Single", floor: 1, capacity: 1, occupied: true, cleaning: "clean" },
  { number: "102", type: "Twin", floor: 1, capacity: 2, occupied: false, cleaning: "needs_cleaning" },
  { number: "201", type: "Deluxe", floor: 2, capacity: 2, occupied: false, cleaning: "in_progress" },
  { number: "202", type: "Family", floor: 2, capacity: 4, occupied: true, cleaning: "needs_cleaning" },
  { number: "301", type: "Suite", floor: 3, capacity: 3, occupied: false, cleaning: "clean" },
];

const nextStatus: Record<CleaningStatus, CleaningStatus> = {
  clean: "needs_cleaning",
  needs_cleaning: "in_progress",
  in_progress: "clean",
};

export function ManageRoomsDemo({ vacantOnly = false }: { vacantOnly?: boolean }) {
  const [rooms, setRooms] = useState(sampleRooms);
  const [selected, setSelected] = useState<string>();
  const dialog = useRef<HTMLDialogElement>(null);
  const room = rooms.find(item => item.number === selected);

  function advanceCleaning(number: string) {
    setRooms(current => current.map(item => item.number === number
      ? { ...item, cleaning: nextStatus[item.cleaning] }
      : item,
    ));
  }

  return (
    <>
      <ManageRoomsTable
        rooms={vacantOnly ? rooms.filter(item => !item.occupied) : rooms}
        maintenance={maintenance}
        today={today}
        firstRowNumber={1}
        onOpenDetails={number => {
          setSelected(number);
          dialog.current?.showModal();
        }}
        onAdvanceCleaning={advanceCleaning}
      />
      <dialog
        ref={dialog}
        aria-label={`Room ${selected} details`}
        className="m-auto w-[min(22rem,90vw)] rounded-2xl bg-[#fff] p-5 text-sm text-[#30271f] shadow-xl backdrop:bg-black/40"
      >
        {room && (
          <>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Room {room.number}</h3>
              <button type="button" aria-label="Close details" className="cursor-pointer rounded-lg p-2 hover:bg-[#f3f1ee]" onClick={() => dialog.current?.close()}>
                <X size={16} aria-hidden="true" />
              </button>
            </div>
            <p className="mb-4 text-[#67635e]">
              {room.type} · Floor {room.floor} · {room.capacity} {room.capacity === 1 ? "guest" : "guests"}
            </p>
            <div className="mb-5 flex flex-wrap gap-2" aria-live="polite">
              <WorkspaceStatusPill {...roomOccupancyStatus[room.occupied ? "occupied" : "vacant"]} />
              <RoomCleaningPill status={room.cleaning} />
              <MaintenancePill number={room.number} today={today} maintenance={maintenance} />
            </div>
            <RoomCleaningAction status={room.cleaning} onClick={() => advanceCleaning(room.number)} />
          </>
        )}
      </dialog>
    </>
  );
}
