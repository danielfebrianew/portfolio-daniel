"use client";

// Save as components/expandables.tsx. Run bun add framer-motion lucide-react.
// Put a short summary in the trigger and interactive controls in the children.
import { useId, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Battery,
  Bluetooth,
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  Cloud,
  Droplets,
  Fingerprint,
  MapPin,
  MessageSquare,
  Mic,
  ShoppingCart,
  Star,
  Sun,
  Users,
  Video,
  Wind,
} from "lucide-react";

export function ExpandableCard({
  label,
  summary,
  children,
  heightOnly = false,
  collapsedWidth = 320,
  expandedWidth = 480,
  defaultOpen = false,
  onOpenChange,
}: {
  label: string;
  summary: ReactNode;
  children: ReactNode;
  heightOnly?: boolean;
  collapsedWidth?: number;
  expandedWidth?: number;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const id = useId();
  const [open, setOpen] = useState(defaultOpen);
  const reduced = useReducedMotion();
  const transition = { duration: reduced ? 0 : 0.32, ease: "easeInOut" } as const;

  return (
    <motion.article
      initial={false}
      animate={{ maxWidth: open || heightOnly ? expandedWidth : collapsedWidth }}
      transition={transition}
      className="mx-auto w-full overflow-hidden rounded-3xl border border-black/5 bg-white text-sm text-zinc-900 shadow-md [font-family:system-ui,sans-serif]"
    >
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          setOpen(!open);
          onOpenChange?.(!open);
        }}
        className="relative block w-full cursor-pointer rounded-3xl p-5 text-left hover:bg-zinc-50 focus-visible:-outline-offset-4"
      >
        <motion.span
          aria-hidden="true"
          animate={{ rotate: open ? 180 : 0 }}
          transition={transition}
          className="absolute top-4 right-4 grid size-8 place-items-center rounded-full bg-zinc-100 text-zinc-600"
        >
          <ChevronDown size={17} />
        </motion.span>
        {summary}
      </button>
      <motion.div
        initial={false}
        id={id}
        inert={!open}
        aria-hidden={!open}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={transition}
        className="overflow-hidden"
      >
        <motion.div
          initial={false}
          animate={{ y: open || reduced ? 0 : 10, filter: open || reduced ? "blur(0px)" : "blur(4px)" }}
          transition={transition}
          className="mx-5 space-y-4 border-t border-zinc-100 py-5 text-zinc-600"
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.article>
  );
}

const action =
  "flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-3 text-sm font-semibold";

function MeetingCard({ heightOnly }: { heightOnly: boolean }) {
  // These demo actions only change local state. Connect your meeting service here.
  const [joined, setJoined] = useState(false);
  const [chat, setChat] = useState(false);
  return (
    <ExpandableCard
      label="Design Sync"
      expandedWidth={420}
      heightOnly={heightOnly}
      summary={
        <>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
            <CalendarDays size={14} aria-hidden />
            In 15 mins
          </span>
          <span className="mt-3 block text-xl font-semibold tracking-tight">Design Sync</span>
          <span className="mt-1 flex items-center gap-2 text-zinc-600">
            <Clock size={15} aria-hidden />
            1:30 PM → 2:30 PM
          </span>
        </>
      }
    >
      <p className="flex items-center gap-2">
        <MapPin size={16} aria-hidden />
        Conference Room A
      </p>
      <p>Review this week’s designs, share progress, and flag anything blocking the next release.</p>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2">
          <Users size={16} aria-hidden />
          Attendees
        </span>
        <div className="flex -space-x-1.5">
          {["Alice", "Bob", "Charlie", "David"].map((name, index) => (
            <span
              key={name}
              role="img"
              aria-label={name}
              title={name}
              className={`grid size-8 place-items-center rounded-full border-2 border-white text-xs font-semibold text-zinc-800 ${["bg-orange-100", "bg-sky-100", "bg-violet-100", "bg-emerald-100"][index]}`}
            >
              {name[0]}
            </span>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <button
          type="button"
          className={`${action} bg-red-600 text-white hover:bg-red-700`}
          onClick={() => setJoined(!joined)}
        >
          <Video size={16} aria-hidden />
          {joined ? "Leave Meeting" : "Join Meeting"}
        </button>
        <button
          type="button"
          className={`${action} border border-zinc-200 hover:bg-zinc-50`}
          aria-expanded={chat}
          onClick={() => setChat(!chat)}
        >
          <MessageSquare size={16} aria-hidden />
          {chat ? "Close Chat" : "Open Chat"}
        </button>
        {chat && (
          <p className="rounded-xl bg-zinc-50 p-3">
            <strong>Alice</strong> Can we start with the mobile layouts?
          </p>
        )}
      </div>
      <p className="flex justify-between text-xs">
        <span>Weekly</span>
        <span>Next Mon, 1:30 PM</span>
      </p>
    </ExpandableCard>
  );
}

function Headphones() {
  const finish = useId();
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="size-[26%] max-w-28 shrink-0 rounded-2xl bg-[#edf0f4]"
    >
      <defs>
        <linearGradient id={finish}>
          <stop stopColor="#16181e" />
          <stop offset=".4" stopColor="#555a63" />
          <stop offset="1" stopColor="#17191e" />
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="87" rx="30" ry="3" fill="#101222" opacity=".08" />
      <path d="M18 61V48a32 32 0 0 1 64 0v13" stroke={`url(#${finish})`} strokeWidth="7" fill="none" />
      {[0, 1].map((side) => (
        <g key={side} transform={side ? "translate(100 0) scale(-1 1)" : undefined}>
          <g transform="rotate(-15 24 65)">
            <rect x="12" y="48" width="20" height="33" rx="10" fill={`url(#${finish})`} />
            <rect x="24" y="45" width="13" height="39" rx="6" fill="#191b21" />
            <rect x="26" y="47" width="9" height="35" rx="5" fill={`url(#${finish})`} />
          </g>
        </g>
      ))}
    </svg>
  );
}

function ProductCard({ heightOnly }: { heightOnly: boolean }) {
  const [added, setAdded] = useState(false);
  return (
    <ExpandableCard
      label="Sony Headphones"
      collapsedWidth={330}
      expandedWidth={500}
      heightOnly={heightOnly}
      summary={
        <>
          <span className="flex flex-wrap items-center justify-between gap-1 pr-9 font-semibold">
            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs text-blue-700">New Arrival</span>
            $129.99
          </span>
          <span className="mt-4 flex items-center gap-3">
            <Headphones />
            <span>
              <span className="block text-lg leading-tight font-semibold tracking-tight">Sony Headphones</span>
              <span className="mt-1 flex flex-wrap items-center gap-1 text-xs text-zinc-500">
                <span className="flex text-amber-400" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={14} fill="currentColor" aria-hidden />
                  ))}
                </span>
                (128)
              </span>
            </span>
          </span>
        </>
      }
    >
      <p>Noise-cancelling headphones for focused work, long flights, and quiet evenings.</p>
      <ul className="space-y-2">
        <li className="flex items-center gap-2">
          <Battery size={16} aria-hidden />
          30-hour battery life
        </li>
        <li className="flex items-center gap-2">
          <Bluetooth size={16} aria-hidden />
          Bluetooth 5.0
        </li>
        <li className="flex items-center gap-2">
          <Fingerprint size={16} aria-hidden />
          Touch controls
        </li>
        <li className="flex items-center gap-2">
          <Mic size={16} aria-hidden />
          Voice assistant compatible
        </li>
      </ul>
      <button
        type="button"
        className={`${action} bg-blue-600 text-white hover:bg-blue-700`}
        onClick={() => setAdded(!added)}
        aria-pressed={added}
      >
        {added ? (
          <>
            <Check size={16} aria-hidden />
            Remove from Cart
          </>
        ) : (
          <>
            <ShoppingCart size={16} aria-hidden />
            Add to Cart
          </>
        )}
      </button>
      <p className="flex flex-wrap justify-between gap-1 text-xs">
        <span>Free shipping</span>
        <span>30-day returns</span>
      </p>
    </ExpandableCard>
  );
}

function WeatherCard({ heightOnly }: { heightOnly: boolean }) {
  return (
    <ExpandableCard
      label="Today's Weather"
      heightOnly={heightOnly}
      collapsedWidth={300}
      expandedWidth={500}
      summary={
        <>
          <span className="flex items-center gap-2 pr-9 font-semibold">
            <Sun size={22} className="text-amber-500" aria-hidden />
            Today’s Weather
          </span>
          <span className="mt-3 flex items-center justify-between">
            <strong className="text-3xl tracking-tight">72°F</strong>Sunny
          </span>
          <span className="text-zinc-500">Feels like 75°F</span>
        </>
      }
    >
      <p className="font-medium">High 78° / Low 65°</p>
      <ul className="space-y-2">
        <li className="flex items-center gap-2">
          <Cloud size={16} aria-hidden />
          Humidity<span className="ml-auto">45%</span>
        </li>
        <li className="flex items-center gap-2">
          <Wind size={16} aria-hidden />
          Wind<span className="ml-auto">8 mph</span>
        </li>
        <li className="flex items-center gap-2">
          <Droplets size={16} aria-hidden />
          Precipitation<span className="ml-auto">0%</span>
        </li>
      </ul>
      <h4 className="font-semibold text-zinc-900">5-Day Forecast</h4>
      <div className="grid grid-cols-5 rounded-xl bg-sky-50 py-3 text-xs">
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => (
          <div key={day} className="grid justify-items-center gap-2">
            {day}
            <Sun size={17} className="text-amber-500" aria-hidden />
            {70 + i}°F
          </div>
        ))}
      </div>
      <p className="text-xs">Last updated 5 minutes ago</p>
    </ExpandableCard>
  );
}

export function ExpandablesDemo({ heightOnly = false }: { heightOnly?: boolean }) {
  return (
    <div className="space-y-5">
      <MeetingCard heightOnly={heightOnly} />
      <ProductCard heightOnly={heightOnly} />
      <WeatherCard heightOnly={heightOnly} />
    </div>
  );
}
