"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "../fx/use-in-view";

const SOURCES = ["Specialized model", "API", "Dataset", "Tool"];

// Which sources answer each request: source index -> what it contributes
const EXAMPLES: { q: string; pick: Record<number, string>; a: string }[] = [
  { q: "Is this message a scam?", pick: { 0: "Scam detection" }, a: "Yes, it is a scam." },
  { q: "What is 100 euros in dollars?", pick: { 1: "Live exchange rates" }, a: "113.40 dollars" },
  { q: "Is this online shop safe?", pick: { 2: "Company register", 3: "Website check" }, a: "Yes, it is safe." },
];

// Stages of one playback, and when each starts (ms). Stage 7 is the finished picture. Each example lasts NEXT_AT.
const STAGE_AT = [160, 710, 1150, 1590, 2080, 2510, 3000];
const FULL = 7;
const FADE_AT = 4750;
const NEXT_AT = 5000;

type Geo = { w: number; from: number; ys: number[] };
type Geos = { link: Geo; rail: Geo } | null;

const node =
  "flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-sm border bg-[var(--tg-bg)] text-center text-[11px] leading-[1.4] text-[var(--tg-fg)] transition-colors duration-300 [overflow-wrap:anywhere] md:text-[13px]";
const eyebrow = "text-[9px] uppercase tracking-[0.12em] text-[var(--tg-fg-faint)] md:text-[10px]";
const signal = "text-emerald-500 [[data-tg-theme=light]_&]:text-emerald-700";

// Straight arrow that wipes in; horizontal in the wide layout, vertical in the stacked one
function Arrow({ shown, className = "" }: { shown: boolean; className?: string }) {
  return (
    <div
      aria-hidden
      className={`relative h-px w-full bg-[var(--tg-line-strong)] origin-left @max-[469px]:mx-auto @max-[469px]:h-5 @max-[469px]:w-px @max-[469px]:origin-top ${
        shown ? "scale-100 transition-transform duration-[440ms] ease-linear" : "scale-x-0 @max-[469px]:scale-x-100 @max-[469px]:scale-y-0"
      } ${className}`}
    >
      <span className="absolute -right-px top-1/2 -translate-y-1/2 border-y-4 border-l-[6px] border-y-transparent border-l-[var(--tg-line-strong)] @max-[469px]:hidden" />
      <span className="absolute -bottom-1 left-1/2 hidden -translate-x-1/2 border-x-4 border-t-[6px] border-x-transparent border-t-[var(--tg-line-strong)] @max-[469px]:block" />
    </div>
  );
}

export function AdvantageVisual() {
  const { ref, inView } = useInView<HTMLDivElement>(0.4, false);
  const linkRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const ansRef = useRef<HTMLDivElement>(null);
  const srcRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [geos, setGeos] = useState<Geos>(null);
  const [play, setPlay] = useState({ i: 0, stage: FULL, out: false });

  // The connector lines run hub -> chosen sources -> answer, so they are measured from the laid-out boxes
  useEffect(() => {
    const root = ref.current;
    const link = linkRef.current;
    const rail = railRef.current;
    const hub = hubRef.current;
    const ans = ansRef.current;
    if (!root || !link || !rail || !hub || !ans) return;
    const mid = (el: Element, r: DOMRect) => {
      const b = el.getBoundingClientRect();
      return Math.round(b.top + b.height / 2 - r.top) + 0.5;
    };
    const measure = () => {
      const a = link.getBoundingClientRect();
      const b = rail.getBoundingClientRect();
      const srcs = srcRefs.current.filter((s): s is HTMLDivElement => !!s);
      // The connectors are hidden in the stacked layout
      if (a.width === 0 || b.width === 0) return setGeos(null);
      setGeos({
        link: { w: a.width, from: mid(hub, a), ys: srcs.map((s) => mid(s, a)) },
        rail: { w: b.width, from: mid(ans, b), ys: srcs.map((s) => mid(s, b)) },
      });
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    // The connectors start at zero width until the container query settles, so they are watched too
    ro.observe(link);
    ro.observe(rail);
    return () => ro.disconnect();
  }, [ref]);

  // Plays the three requests in turn while on screen; shows the finished picture off screen and under reduced motion
  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const run = (i: number) => {
      setPlay({ i, stage: 0, out: false });
      STAGE_AT.forEach((at, k) => timers.push(window.setTimeout(() => setPlay({ i, stage: k + 1, out: false }), at)));
      timers.push(window.setTimeout(() => setPlay({ i, stage: FULL, out: true }), FADE_AT));
      timers.push(window.setTimeout(() => run((i + 1) % EXAMPLES.length), NEXT_AT));
    };
    run(0);
    return () => timers.forEach(window.clearTimeout);
  }, [inView]);

  const { i, stage: s, out } = inView ? play : { i: play.i, stage: FULL, out: false };
  const ex = EXAMPLES[i];
  const picked = Object.keys(ex.pick).map(Number);
  const fade = out ? "opacity-0 transition-opacity duration-[350ms]" : "";

  const lines = (g: Geo, drawn: boolean, toAnswer: boolean) =>
    picked.map((k) => {
      const w = g.w;
      const xm = Math.round(w / 2) + 0.5;
      const xe = w - 6;
      const [y0, y1] = toAnswer ? [g.ys[k], g.from] : [g.from, g.ys[k]];
      const length = Math.ceil(xe + Math.abs(y1 - y0)) + 1;
      return (
        <path
          key={k}
          d={`M0 ${y0}H${xm}V${y1}H${xe}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          shapeRendering="crispEdges"
          strokeDasharray={length}
          strokeDashoffset={drawn ? 0 : length}
          style={{ transition: drawn ? "stroke-dashoffset .45s linear" : "none" }}
        />
      );
    });
  const head = (g: Geo, y: number, shown: boolean) => (
    <path
      d={`M${g.w - 6} ${y - 4}L${g.w} ${y}L${g.w - 6} ${y + 4}Z`}
      fill="currentColor"
      style={{ opacity: shown ? 1 : 0, transition: "opacity .2s" }}
    />
  );

  return (
    <div className="@container">
      <div
        ref={ref}
        role="img"
        aria-label="Telegraph picks the best source for each request and returns the answer. Three examples play in turn. Is this message a scam: Telegraph picks a specialized model for scam detection, and the answer is yes, it is a scam. What is 100 euros in dollars: Telegraph picks an API with live exchange rates, and the answer is 113.40 dollars. Is this online shop safe: Telegraph picks two sources, a dataset with the company register and a tool that checks the website, and the answer is yes, it is safe."
        className="grid grid-cols-[minmax(0,1.12fr)_18px_minmax(0,112px)_20px_minmax(0,1.16fr)_20px_minmax(0,.92fr)] items-center gap-[5px] text-center @max-[469px]:grid-cols-1 @max-[469px]:gap-1.5"
      >
        <div className={`${node} ${s >= 1 && !out ? "border-[var(--tg-fg)]" : "border-[var(--tg-line-strong)]"} min-h-[104px] px-2 py-3 @max-[469px]:min-h-[88px]`}>
          <span className={eyebrow}>Your request</span>
          <strong
            className={`mt-1.5 block text-[12px] font-medium leading-[1.4] @max-[469px]:text-[13px] ${s >= 1 && !out ? "" : "opacity-0"} transition-opacity duration-[400ms]`}
          >
            &quot;{ex.q}&quot;
          </strong>
        </div>

        <Arrow shown={s >= 2} className={fade} />

        <div ref={hubRef} className={`${node} ${s >= 3 && !out ? "border-[var(--tg-fg)]" : "border-[var(--tg-line-strong)]"} min-h-[104px] px-2 py-3 @max-[469px]:min-h-14`}>
          Telegraph
          <em className="text-[9px] not-italic leading-[1.35] text-[var(--tg-fg-faint)]">
            Finds the right intelligence for your request
          </em>
        </div>

        <div ref={linkRef} aria-hidden className={`relative self-stretch text-[var(--tg-line-strong)] @max-[469px]:hidden ${fade}`}>
          {geos ? (
            <svg className="absolute inset-0 h-full w-full overflow-visible" focusable="false">
              {lines(geos.link, s >= 4, false)}
              {picked.map((k) => (
                <g key={k}>{head(geos.link, geos.link.ys[k], s >= 5)}</g>
              ))}
            </svg>
          ) : null}
        </div>

        <Arrow shown={s >= 4} className={`hidden @max-[469px]:block ${fade}`} />

        <div className="grid gap-2 @max-[469px]:grid-cols-2 @max-[469px]:gap-1.5">
          {SOURCES.map((type, k) => {
            const chosen = s >= 5 && !out && k in ex.pick;
            return (
              <div
                key={type}
                ref={(el) => {
                  srcRefs.current[k] = el;
                }}
                className={`${node} relative h-[68px] min-h-0 px-1 py-1.5 text-[12px] ${
                  chosen
                    ? "border-[var(--tg-fg)]"
                    : "border-dashed border-[var(--tg-line)] bg-transparent text-[var(--tg-fg-faint)] !transition-none"
                } @max-[469px]:h-16`}
              >
                {chosen ? (
                  <>
                    <span className="text-[10px] uppercase leading-[1.3] tracking-[0.12em] text-[var(--tg-fg-faint)]">{type}</span>
                    <em className="mt-1 text-[12px] font-medium not-italic leading-[1.4] text-[var(--tg-fg)]">{ex.pick[k]}</em>
                    <b className={`absolute right-[5px] top-[3px] text-[11px] font-normal leading-none ${signal}`}>✓</b>
                  </>
                ) : (
                  type
                )}
              </div>
            );
          })}
        </div>

        <div ref={railRef} aria-hidden className={`relative self-stretch text-[var(--tg-line-strong)] @max-[469px]:hidden ${fade}`}>
          {geos ? (
            <svg className="absolute inset-0 h-full w-full overflow-visible" focusable="false">
              {lines(geos.rail, s >= 6, true)}
              {head(geos.rail, geos.rail.from, s >= 7)}
            </svg>
          ) : null}
        </div>

        <Arrow shown={s >= 6} className={`hidden @max-[469px]:block ${fade}`} />

        <div
          ref={ansRef}
          className={`${node} ${s >= 7 && !out ? "border-[var(--tg-fg)]" : "border-[var(--tg-line-strong)]"} min-h-[104px] px-1.5 py-3 @max-[469px]:min-h-[84px] @max-[469px]:px-2.5`}
        >
          <span className={eyebrow}>Answer</span>
          <strong
            className={`mt-1.5 block text-[12px] font-medium leading-[1.4] transition-opacity duration-[400ms] @max-[469px]:text-[13px] ${s >= 7 && !out ? "" : "opacity-0"}`}
          >
            {ex.a}
          </strong>
        </div>
      </div>
    </div>
  );
}
