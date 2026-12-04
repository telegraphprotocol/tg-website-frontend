"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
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
  // Scroll events from our own smooth scroll are ignored until it settles, so the dots don't flicker
  const ignoreUntil = useRef(0);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [hold, setHold] = useState(false);
  const [paused, setPaused] = useState(false);

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const l = layout(el);
    setPages(l.pages);
    if (Date.now() < ignoreUntil.current) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    setPage(atEnd ? l.pages - 1 : Math.round(el.scrollLeft / l.step / l.perPage));
  }, []);

  const goTo = (p: number) => {
    const el = ref.current;
    if (!el) return;
    const l = layout(el);
    const next = (p + l.pages) % l.pages;
    // Scroll to the page's first card, so it lands on a snap point at every breakpoint
    ignoreUntil.current = Date.now() + 900;
    el.scrollTo({ left: next * l.perPage * l.step, behavior: "smooth" });
    setPage(next);
  };

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const arrow =
    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--tg-line-strong)] bg-[var(--tg-surface)] text-[var(--tg-fg)] transition-colors hover:bg-[var(--tg-line)]";

  return (
    <div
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

      {pages > 1 ? (
        <div className="mt-5 flex items-center justify-center gap-4">
          <button type="button" aria-label="Previous applications" onClick={() => goTo(page - 1)} className={arrow}>
            <ChevronLeft aria-hidden className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show applications page ${i + 1} of ${pages}`}
                aria-current={i === page ? "true" : undefined}
                onClick={() => goTo(i)}
                className={`relative h-1.5 overflow-hidden rounded-full bg-[var(--tg-line-strong)] transition-all duration-300 ${
                  i === page ? "w-12" : "w-6 hover:bg-[var(--tg-fg-faint)]"
                }`}
              >
                {/* The active dot fills over 5s, then the next page slides in. It pauses while the
                    visitor points at or tabs into the slider, and stays still under reduced motion. */}
                {i === page ? (
                  <i
                    key={page}
                    onAnimationEnd={() => goTo(page + 1)}
                    style={{
                      animationDuration: `${AUTO_MS}ms`,
                      animationPlayState: hold || paused ? "paused" : "running",
                    }}
                    className="tg-progress absolute inset-0 block origin-left bg-[var(--tg-fg)]"
                  />
                ) : null}
              </button>
            ))}
          </div>
          <span className="w-10 text-center text-[12px] tabular-nums text-[var(--tg-fg-dim)]">
            {page + 1} / {pages}
          </span>
          <button type="button" aria-label="Next applications" onClick={() => goTo(page + 1)} className={arrow}>
            <ChevronRight aria-hidden className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            aria-pressed={paused}
            onClick={() => setPaused((p) => !p)}
            className={arrow}
          >
            {paused ? <Play aria-hidden className="h-4 w-4" /> : <Pause aria-hidden className="h-4 w-4" />}
          </button>
        </div>
      ) : null}
    </div>
  );
}
