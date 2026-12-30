"use client";

// Save as components/sidebar.tsx. Use Tailwind CSS v4.
// Install the dependencies with bun add framer-motion lucide-react tailwind-merge
import { useState, type ElementType, type ReactNode } from "react";
import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BarChart2, BedSingle, CalendarDays, LayoutDashboard, LogOut, PanelLeftClose,
  PanelLeftOpen, Receipt, Settings, Sparkles,
} from "lucide-react";
import { twMerge as cn } from "tailwind-merge";

export type NavItem = {
  href: string;
  icon: ElementType;
  label: string;
  prefetch?: boolean;
};

export type NavSection = {
  label?: string;
  items: NavItem[];
};

export const NAV_SECTIONS: NavSection[] = [
  {
    items: [
      { href: "/owner/new-dashboard", icon: LayoutDashboard, label: "Dashboard" },
      { href: "/owner/new-booking", icon: CalendarDays, label: "Booking", prefetch: true },
      { href: "/owner/new-rooms", icon: BedSingle, label: "Room Management", prefetch: true },
      { href: "/owner/new-billing", icon: Receipt, label: "Billing", prefetch: true },
      { href: "/owner/new-reports", icon: BarChart2, label: "Reports", prefetch: true },
      { href: "/owner/new-night-audit", icon: Sparkles, label: "Night Audit" },
    ],
  },
];

export const SETTINGS_NAV_ITEM: NavItem = { href: "/owner/settings", icon: Settings, label: "Settings" };
export const NAV_ITEMS = [...NAV_SECTIONS.flatMap(section => section.items), SETTINGS_NAV_ITEM];

// Sample routes and menu visibility. Enforce actual permissions on the server.
export type StaffRole = "owner" | "staff";
const ownerOnly = new Set(["/owner/new-reports", "/owner/new-night-audit"]);
function getRoleRoute(role: StaffRole, href: string) {
  return href.replace(/^\/owner\//, `/${role}/`);
}

type Navigation = {
  activePath?: string;
  onNavigate?: (href: string) => void;
};

type SidebarProps = Navigation & {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  role: StaffRole;
  onExit: () => void;
};

export default function Sidebar({ isOpen, setIsOpen, role, onExit, ...navigation }: SidebarProps) {
  const sections = NAV_SECTIONS.map(section => ({
    ...section,
    items: section.items
      .filter(item => role === "owner" || !ownerOnly.has(item.href))
      .map(item => ({ ...item, href: getRoleRoute(role, item.href) })),
  })).filter(section => section.items.length > 0);

  return (
    <MorphingSidebarControls
      {...navigation}
      isOpen={isOpen}
      sections={sections}
      settings={{ ...SETTINGS_NAV_ITEM, href: getRoleRoute(role, SETTINGS_NAV_ITEM.href) }}
      onOpenChange={setIsOpen}
      onExit={onExit}
    />
  );
}

type MorphingSidebarControlsProps = Navigation & {
  isOpen: boolean;
  sections: NavSection[];
  settings: NavItem;
  onOpenChange: (isOpen: boolean) => void;
  onExit: () => void;
};

function SidebarLink({ item, active, isOpen, onNavigate, className, children }: {
  item: NavItem;
  active: boolean;
  isOpen: boolean;
  onNavigate?: (href: string) => void;
  className: string;
  children: ReactNode;
}) {
  const props = {
    "aria-current": active ? "page" as const : undefined,
    "aria-label": item.label,
    title: isOpen ? undefined : item.label,
    style: { color: active ? "#fff" : "#4b4640" },
    className: cn("cursor-pointer", className),
  };
  if (onNavigate) {
    return <button type="button" {...props} onClick={() => onNavigate(item.href)}>{children}</button>;
  }
  return (
    <Link href={item.href} prefetch={item.prefetch} {...props}>
      {children}
      <SidebarNavigationPending />
    </Link>
  );
}

const collapsedSidebarWidth = 72;

const sidebarTransition = {
  type: "spring",
  bounce: 0.18,
  duration: 0.45,
} as const;

const activeNavTransition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
} as const;

const sidebarHoverClass = "cursor-pointer motion-safe:transition-colors hover:bg-[#e7e4df]";

function SidebarNavigationPending() {
  const { pending } = useLinkStatus();
  return pending ? <span data-workspace-navigation-pending hidden /> : null;
}

function SidebarItemLabel({ isOpen, label }: { isOpen: boolean; label: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <AnimatePresence initial={false} mode="popLayout">
      {isOpen && (
        <motion.span
          initial={reduceMotion ? false : { opacity: 0, filter: "blur(4px)", x: -10 }}
          animate={{ opacity: 1, filter: "blur(0px)", x: 0 }}
          exit={{ opacity: 0, filter: "blur(4px)", x: -10 }}
          transition={reduceMotion ? { duration: 0 } : sidebarTransition}
          className="relative z-10 truncate"
        >
          {label}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

export function MorphingSidebarControls({
  activePath,
  onNavigate,
  isOpen,
  sections,
  settings,
  onOpenChange,
  onExit,
}: MorphingSidebarControlsProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const staffPath = activePath ?? pathname ?? "";
  const settingsActive = staffPath === settings.href;
  const footerItemClass = cn(
    "relative flex h-11 w-full items-center rounded-xl px-3 text-[13px] font-medium",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67635e]",
    isOpen ? "gap-3" : "justify-center",
  );

  return (
    <motion.aside
      initial={false}
      aria-label="Hotel management"
      animate={{ width: isOpen ? 260 : collapsedSidebarWidth }}
      className="flex h-full max-w-full shrink-0 flex-col overflow-hidden bg-[#f6f5f2] text-[#30271f]"
      transition={reduceMotion ? { duration: 0 } : sidebarTransition}
    >
      <div className="flex h-16 shrink-0 items-center">
        <div className="grid shrink-0 place-items-center" style={{ width: collapsedSidebarWidth }}>
          {isOpen ? (
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-xl bg-[#2f2c29] text-xs font-extrabold tracking-tight text-white shadow-[0_8px_20px_rgb(47_44_41/18%)]">
              UH
            </span>
          ) : (
            <button
              type="button"
              aria-label="Buka sidebar"
              title="Buka sidebar"
              onClick={() => onOpenChange(true)}
              className={cn("grid size-9 place-items-center rounded-xl text-[#756d64]", sidebarHoverClass)}
            >
              <PanelLeftOpen size={18} aria-hidden="true" />
            </button>
          )}
        </div>
        {isOpen && (
          <>
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, filter: "blur(4px)", x: -10 }}
              animate={{ opacity: 1, filter: "blur(0px)", x: 0 }}
              transition={reduceMotion ? { duration: 0 } : sidebarTransition}
              className="min-w-0 flex-1"
            >
              <p className="truncate text-sm font-bold tracking-[-0.02em] text-[#30271f]">de urban hotel</p>
              <p className="mt-0.5 truncate text-[10px] font-medium tracking-wide text-[#827a72]">Hotel Management</p>
            </motion.div>
            <button
              type="button"
              aria-label="Tutup sidebar"
              title="Tutup sidebar"
              onClick={() => onOpenChange(false)}
              className={cn(
                "mx-3 flex size-9 shrink-0 items-center justify-center rounded-xl",
                "text-[#756d64] hover:text-[#30271f]",
                sidebarHoverClass,
              )}
            >
              <PanelLeftClose size={18} />
            </button>
          </>
        )}
      </div>

      <nav aria-label="Navigasi admin" className="min-h-0 flex-1 overflow-y-auto px-3 py-4">
        <div className="flex flex-col gap-4">
          {sections.map((section, sectionIndex) => {
            const activeIndex = section.items.findIndex(
              (item) => staffPath === item.href || staffPath.startsWith(`${item.href}/`),
            );
            return (
              <div
                key={section.label ?? sectionIndex}
                role="group"
                aria-label={section.label ?? "Navigasi utama"}
                className="relative flex flex-col gap-1"
              >
                {activeIndex >= 0 && (
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{ y: `${activeIndex * 3}rem` }}
                    transition={reduceMotion ? { duration: 0 } : activeNavTransition}
                    className="pointer-events-none absolute inset-x-0 top-0 h-11 rounded-xl bg-[#2f2c29] shadow-[0_8px_18px_rgb(47_44_41_/_16%)]"
                  />
                )}
                {section.items.map((item, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <SidebarLink
                      key={item.href}
                      item={item}
                      active={isActive}
                      isOpen={isOpen}
                      onNavigate={onNavigate}
                      className={cn(
                        "relative flex h-11 shrink-0 items-center overflow-hidden rounded-xl px-3",
                        "text-[13px] font-medium",
                        isOpen ? "gap-3" : "justify-center",
                        !isActive && sidebarHoverClass,
                      )}
                    >
                      <item.icon size={18} aria-hidden="true" className="relative z-10 shrink-0" />
                      <SidebarItemLabel isOpen={isOpen} label={item.label} />
                    </SidebarLink>
                  );
                })}
              </div>
            );
          })}
        </div>
      </nav>

      <div className="mx-3 flex shrink-0 flex-col gap-1 border-t border-[#ddd9d3] py-3">
        <SidebarLink
          item={settings}
          active={settingsActive}
          isOpen={isOpen}
          onNavigate={onNavigate}
          className={cn(
            footerItemClass,
            settingsActive ? "bg-[#2f2c29] shadow-[0_8px_18px_rgb(47_44_41_/_16%)]" : sidebarHoverClass,
          )}
        >
          <settings.icon size={18} aria-hidden="true" className="shrink-0" />
          <SidebarItemLabel isOpen={isOpen} label={settings.label} />
        </SidebarLink>
        <button
          type="button"
          title={isOpen ? undefined : "Log out"}
          aria-label="Log out"
          onClick={onExit}
          className={cn(footerItemClass, sidebarHoverClass, "text-[#4b4640]")}
        >
          <LogOut size={18} aria-hidden="true" className="shrink-0" />
          <SidebarItemLabel isOpen={isOpen} label="Log out" />
        </button>
      </div>
    </motion.aside>
  );
}

// Demo navigation stays on the current page. Omit activePath and onNavigate to use Next.js routes.
export function SidebarDemo({ staff = false }: { staff?: boolean }) {
  const [isOpen, setIsOpen] = useState(true);
  const [path, setPath] = useState("/owner/new-dashboard");
  const [exited, setExited] = useState(false);
  const role = staff ? "staff" : "owner";
  const active = staff && ownerOnly.has(path) ? "/owner/new-dashboard" : path;

  return (
    <div className="flex h-[32rem] items-center justify-center">
      {exited ? (
        <div className="rounded-2xl bg-[#f6f5f2] p-6 text-center text-sm text-[#30271f] shadow-sm">
          <p>Signed out of the demo.</p>
          <button
            type="button"
            className="mt-3 cursor-pointer rounded-xl bg-[#2f2c29] px-4 py-2 font-medium text-white"
            onClick={() => {
              setPath("/owner/new-dashboard");
              setIsOpen(true);
              setExited(false);
            }}
          >
            Restart demo
          </button>
        </div>
      ) : (
        <div className="h-full max-w-full overflow-hidden rounded-2xl border border-[#ddd9d3] shadow-md">
          <Sidebar
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            role={role}
            activePath={getRoleRoute(role, active)}
            onNavigate={href => setPath(href.replace(/^\/staff\//, "/owner/"))}
            onExit={() => setExited(true)}
          />
        </div>
      )}
    </div>
  );
}
