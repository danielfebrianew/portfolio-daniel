"use client";

// Save as components/continuous-pagination.tsx. Use Tailwind CSS v4.
// Install the dependencies with bun add framer-motion lucide-react
import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface ContinuousPaginationProps {
  totalPages?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
}

const buttonClass =
  "relative flex aspect-square w-full min-w-0 cursor-pointer items-center justify-center rounded-lg border border-slate-500/20 shadow-[0_4px_10px_rgba(0,0,0,0.12)] @min-[30rem]:rounded-xl [.dark_&]:border-zinc-800";
const idleClass =
  "bg-white text-[#706f78] hover:text-gray-800 [.dark_&]:bg-zinc-900 [.dark_&]:text-zinc-400 [.dark_&]:hover:text-zinc-200";

function PageButton({ label, disabled, onClick, children }: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`${buttonClass} ${idleClass} disabled:cursor-default disabled:opacity-45`}
      whileHover={disabled || reduceMotion ? undefined : { scale: 1.08, y: -6 }}
      whileTap={disabled || reduceMotion ? undefined : { scale: 0.92 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
    >
      {children}
    </motion.button>
  );
}

export function ContinuousPagination({
  totalPages = 5,
  defaultPage = 1,
  onPageChange,
}: ContinuousPaginationProps) {
  const [page, setPage] = useState(defaultPage);
  const indicatorId = useId();
  const reduceMotion = useReducedMotion();
  const active = Math.max(1, Math.min(page, totalPages));

  function paginate(next: number) {
    if (next < 1 || next > totalPages || next === active) return;
    setPage(next);
    onPageChange?.(next);
  }

  if (totalPages < 1) return null;

  return (
    <nav aria-label="Pagination" className="@container w-full">
      <div
        className="mx-auto grid w-full items-center gap-1.5 @min-[30rem]:gap-3"
        style={{
          gridTemplateColumns: `repeat(${totalPages + 2}, minmax(0, 1fr))`,
          maxWidth: (totalPages + 2) * 76 - 12,
        }}
      >
        <PageButton label="Previous page" disabled={active === 1} onClick={() => paginate(active - 1)}>
          <ChevronLeft aria-hidden="true" className="size-5 @min-[30rem]:size-7" />
        </PageButton>

        {Array.from({ length: totalPages }, (_, index) => {
          const number = index + 1;
          const isActive = active === number;
          return (
            <motion.button
              key={number}
              type="button"
              aria-label={`Page ${number}`}
              aria-current={isActive ? "page" : undefined}
              onClick={() => paginate(number)}
              className={`${buttonClass} ${isActive ? "z-10 text-white" : idleClass}`}
              whileHover={isActive || reduceMotion ? undefined : { y: -6 }}
              whileTap={reduceMotion ? undefined : { scale: 0.92 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.span
                    aria-hidden="true"
                    layoutId={reduceMotion ? undefined : indicatorId}
                    className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] border border-[#3a3a3e]"
                    initial={reduceMotion ? false : { scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 24, mass: 0.8 }}
                    style={{
                      background: "linear-gradient(135deg, #2a2a2e, #1a1a1c 50%, #0a0a0c)",
                      boxShadow: "0 8px 16px -4px rgba(0,0,0,.7), inset 0 1px 1px rgba(255,255,255,.15), inset 0 -4px 8px rgba(0,0,0,.6)",
                    }}
                  >
                    {!reduceMotion && (
                      <motion.span
                        className="absolute -inset-full skew-x-12 bg-linear-to-tr from-transparent via-white/10 to-transparent"
                        animate={{ x: ["-100%", "200%"] }}
                        transition={{ duration: 3, repeat: Infinity, repeatDelay: 5, ease: "easeInOut" }}
                      />
                    )}
                  </motion.span>
                )}
              </AnimatePresence>
              <span className="relative z-10 font-semibold @min-[30rem]:text-xl">{number}</span>
            </motion.button>
          );
        })}

        <PageButton label="Next page" disabled={active === totalPages} onClick={() => paginate(active + 1)}>
          <ChevronRight aria-hidden="true" className="size-5 @min-[30rem]:size-7" />
        </PageButton>
      </div>
    </nav>
  );
}
