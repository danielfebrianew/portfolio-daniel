"use client";

// Save as components/carousel.tsx in a Next.js project with Tailwind CSS v4.
// Run bun add embla-carousel-react@8 lucide-react and put the three images in public/rooms/.
import { useEffect, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { BedDouble, ChevronLeft, ChevronRight, Sparkles, UsersRound } from "lucide-react";

export type Room = {
  name: string;
  image: string;
  alt: string;
  bed: string;
  guests: string;
  size: string;
  price: string;
};

// Sample inventory and rates. Pass your own rooms to replace these examples.
export const rooms: Room[] = [
  {
    name: "Garden Twin",
    image: "/rooms/garden-twin.webp",
    alt: "Two beds with sage runners and a view of the tropical garden",
    bed: "Twin",
    guests: "2 guests",
    size: "24 m²",
    price: "Rp 485.000",
  },
  {
    name: "Deluxe King",
    image: "/rooms/deluxe-king.webp",
    alt: "King bed with a batik runner against a warm teak headboard",
    bed: "King",
    guests: "2 guests",
    size: "32 m²",
    price: "Rp 725.000",
  },
  {
    name: "Terrace Suite",
    image: "/rooms/terrace-suite.webp",
    alt: "Spacious suite with a king bed, lounge and garden terrace",
    bed: "King",
    guests: "3 guests",
    size: "48 m²",
    price: "Rp 1.250.000",
  },
];

function RoomCard({ room, featured }: { room: Room; featured: boolean }) {
  return (
    <article
      className={`relative isolate aspect-[4/5] overflow-hidden rounded-2xl bg-[#362d26] text-white
        motion-safe:transition-[opacity,transform,scale] motion-safe:duration-500 @min-[24rem]:aspect-[3/2]
        ${featured ? "scale-100 opacity-100" : "scale-95 opacity-65"}`}
    >
      <Image
        src={room.image}
        alt={room.alt}
        fill
        sizes="(max-width: 768px) 90vw, 720px"
        draggable={false}
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-black/85 via-black/15 to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4 @min-[31rem]:flex-row @min-[31rem]:items-end @min-[31rem]:justify-between @min-[31rem]:p-6">
        <div>
          <h3 className="text-2xl leading-tight tracking-tight [font-family:Georgia,serif] @min-[31rem]:text-3xl">
            {room.name}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-white/95 @min-[24rem]:gap-x-3 @min-[24rem]:text-xs">
            <span className="flex items-center gap-1">
              <BedDouble size={15} aria-hidden />
              {room.bed}
            </span>
            <span className="flex items-center gap-1">
              <UsersRound size={15} aria-hidden />
              {room.guests}
            </span>
            <span className="flex items-center gap-1">
              <Sparkles size={14} aria-hidden />
              {room.size}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-2 @min-[31rem]:flex-col @min-[31rem]:items-end">
          <span className="text-[10px] tracking-widest text-white/85 uppercase">Mulai dari</span>
          <strong className="text-base font-semibold tabular-nums @min-[31rem]:text-lg">{room.price}</strong>
        </div>
      </div>
    </article>
  );
}

const arrowClass =
  "absolute top-1/2 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/70 bg-white/95 text-[#30271f] shadow-md hover:bg-white focus-visible:ring-2 focus-visible:ring-[#a37b49]";

export default function RoomCarousel({
  rooms: items = rooms,
  fullWidth = false,
}: {
  rooms?: readonly Room[];
  fullWidth?: boolean;
}) {
  const startIndex = items.length > 1 ? 1 : 0;
  const [selected, setSelected] = useState(startIndex);
  const [viewportRef, api] = useEmblaCarousel({
    align: "center",
    loop: true,
    startIndex,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });

  useEffect(() => {
    if (!api) return;
    const sync = () => setSelected(api.selectedScrollSnap());
    sync();
    api.on("select", sync).on("reInit", sync);
    return () => {
      api.off("select", sync).off("reInit", sync);
    };
  }, [api]);

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    if (event.key === "ArrowLeft") api?.scrollPrev();
    else api?.scrollNext();
  }

  if (!items.length) return null;
  const showFull = fullWidth || items.length < 3;
  // Center the second room before Embla applies its inline transform on hydration.
  const initialPosition =
    startIndex === 0 ? "" : showFull ? "transform-[translateX(-100%)]" : "transform-[translateX(-76%)]";

  return (
    <section
      aria-label="Rooms and suites"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="@container w-full overflow-hidden rounded-2xl bg-[#faf8f4] text-[#30271f] [font-family:system-ui,sans-serif]"
    >
      <header className="px-4 pt-6 pb-5 text-center">
        <p className="text-[10px] font-semibold tracking-[.22em] text-[#926238]">ROOMS &amp; SUITES</p>
        <h2 className="mt-1 text-[1.75rem] leading-tight tracking-tight [font-family:Georgia,serif] @min-[31rem]:text-4xl">
          Find your room.
        </h2>
      </header>

      <div className="relative">
        <div ref={viewportRef} className="overflow-hidden">
          <div className={`flex touch-pan-y cursor-grab active:cursor-grabbing ${initialPosition}`}>
            {items.map((room, index) => (
              <div
                key={room.name}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${items.length}`}
                aria-hidden={index !== selected}
                className={`min-w-0 shrink-0 px-1 ${showFull ? "basis-full" : "basis-[84%]"}`}
              >
                <RoomCard room={room} featured={index === selected} />
              </div>
            ))}
          </div>
        </div>
        {items.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous room"
              className={`${arrowClass} left-2`}
              onClick={() => api?.scrollPrev()}
            >
              <ChevronLeft size={19} aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next room"
              className={`${arrowClass} right-2`}
              onClick={() => api?.scrollNext()}
            >
              <ChevronRight size={19} aria-hidden />
            </button>
          </>
        )}
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {items[selected]?.name}
      </p>
      {items.length > 1 && (
        <div role="group" aria-label="Choose room" className="flex justify-center py-2.5">
          {items.map((room, index) => (
            <button
              type="button"
              key={room.name}
              aria-label={`Show ${room.name}`}
              aria-current={index === selected ? "true" : undefined}
              className="grid h-8 min-w-7 cursor-pointer place-items-center px-1"
              onClick={() => api?.scrollTo(index)}
            >
              <span
                className={`h-1.5 rounded-full motion-safe:transition-[width,background-color] ${index === selected ? "w-6 bg-[#87582f]" : "w-1.5 bg-[#c9bcae]"}`}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
