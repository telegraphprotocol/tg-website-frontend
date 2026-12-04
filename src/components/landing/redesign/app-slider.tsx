"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { ReactNode, useCallback, useEffect, useRef, useState } from "react";

const GAP_PX = 16;
const AUTO_MS = 5000;

// How many whole cards fit in view: a page is that many cards
function layout(el: HTMLDivElement) {
  const cards = el.children.length;
  const step = (el.children[0] as HTMLElement | undefined)?.offsetWidth ?? el.clientWidth;
  const perPage = Math.max(1, Math.round((el.clientWidth + GAP_PX) / (step + GAP_PX)));
  return { cards, step: step + GAP_PX, perPage, pages: Math.max(1, Math.ceil(cards / perPage)) };
}

export function AppSlider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  // Scroll events from our own smooth scroll are ignored until it settles, so the page doesn't flicker
  const ignoreUntil = useRef(0);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [hold, setHold] = useState(false);

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const l = layout(el);
    setPages(l.pages);
    if (Date.now() < ignoreUntil.current) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    setPage(atEnd ? l.pages - 1 : Math.round(el.scrollLeft / l.step / l.perPage));
  }, []);

  const goTo = useCallback((p: number) => {
    const el = ref.current;
    if (!el) return;
    const l = layout(el);
    const next = (p + l.pages) % l.pages;
    // Scroll to the page's first card, so it lands on a snap point at every breakpoint
    ignoreUntil.current = Date.now() + 900;
    el.scrollTo({ left: next * l.perPage * l.step, behavior: "smooth" });
    setPage(next);
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  // The next page slides in every 5s, except while the visitor points at or tabs into the slider,
  // and never under reduced motion
  useEffect(() => {
    if (hold || pages < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => goTo(page + 1), AUTO_MS);
    return () => clearTimeout(t);
  }, [page, pages, hold, goTo]);

  const arrow =
    "absolute top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--tg-line-strong)] bg-[var(--tg-surface)] text-[var(--tg-fg)] opacity-0 shadow-sm transition-opacity hover:bg-[var(--tg-line)] focus-visible:opacity-100 group-hover/slider:opacity-100";

  return (
    <div
      // The side padding reaches under the arrows, so they stay visible while the pointer moves onto them
      className="group/slider relative md:-mx-14 md:px-14"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHold(false);
      }}
    >
      {/* Cards flow in columns over four shared rows, so their sections stay aligned across the whole track.
          The top padding leaves room for the hover lift. */}
      <div
        ref={ref}
        onScroll={measure}
        className="grid snap-x snap-mandatory auto-cols-[85%] grid-flow-col grid-rows-[auto_auto_auto_1fr] gap-x-4 gap-y-0 overflow-x-auto pt-1 [scrollbar-width:none] md:auto-cols-[calc((100%-1rem)/2)] xl:auto-cols-[calc((100%-2rem)/3)] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>

      {/* Arrows sit beside the cards (inside the edges on small screens) and show on hover or keyboard focus */}
      {pages > 1 ? (
        <>
          <button type="button" aria-label="Previous applications" onClick={() => goTo(page - 1)} className={`${arrow} left-2 md:left-0`}>
            <ChevronLeft aria-hidden className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Next applications" onClick={() => goTo(page + 1)} className={`${arrow} right-2 md:right-0`}>
            <ChevronRight aria-hidden className="h-5 w-5" />
          </button>
        </>
      ) : null}
    </div>
  );
}
