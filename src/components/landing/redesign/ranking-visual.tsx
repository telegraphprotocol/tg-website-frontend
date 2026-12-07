"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "../fx/use-in-view";

// Timeline (ms) of one playback: the connector is drawn, the specialist lands at #1, then everything fades and restarts
const DRAW_AT = 580;
const LAND_AT = 1650;
const FADE_AT = 4630;
const RESTART_AT = 5000;

type Geo = { w: number; y1: number; y2: number };

const row =
  "grid min-w-0 min-h-10 grid-cols-[26px_minmax(0,1fr)_auto] items-center gap-2 rounded-sm border p-2.5 text-[11px] md:text-[12px]";
const plain = "border-[var(--tg-line)] bg-[var(--tg-bg)] text-[var(--tg-fg)]";
const general = "border-dashed border-[var(--tg-line)] bg-[var(--tg-bg)] text-[var(--tg-fg-faint)]";
const leader = "border-emerald-500/60 bg-emerald-500/10 text-[var(--tg-fg)]";
const signal = "text-emerald-500 [[data-tg-theme=light]_&]:text-emerald-700";

function BoardTitle({ children }: { children: string }) {
  return (
    <h3 className="m-0 mb-[7px] text-[11px] font-normal uppercase leading-[1.3] tracking-[0.1em] text-[var(--tg-fg-faint)]">
      {children}
    </h3>
  );
}

export function RankingVisual() {
  const { ref, inView } = useInView<HTMLDivElement>(0.4, false);
  const linkRef = useRef<HTMLDivElement>(null);
  const fromRef = useRef<HTMLDivElement>(null);
  const toRef = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);
  // drawn: connector line is drawn; landed: the specialist has taken #1; fading: playback is wiping out
  const [state, setState] = useState({ drawn: true, landed: true, fading: false });

  // The connector runs from the specialist's row on the left to its #1 row on the right
  useEffect(() => {
    const root = ref.current;
    const link = linkRef.current;
    const from = fromRef.current;
    const to = toRef.current;
    if (!root || !link || !from || !to) return;
    const measure = () => {
      const r = link.getBoundingClientRect();
      if (r.width === 0) return setGeo(null);
      const a = from.getBoundingClientRect();
      const b = to.getBoundingClientRect();
      setGeo({
        w: r.width,
        y1: Math.round(a.top + a.height / 2 - r.top) + 0.5,
        y2: Math.round(b.top + b.height / 2 - r.top) + 0.5,
      });
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, [ref]);

  // Plays while on screen; shows the finished picture off screen and under reduced motion
  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const play = () => {
      setState({ drawn: false, landed: false, fading: false });
      timers.push(window.setTimeout(() => setState((s) => ({ ...s, drawn: true })), DRAW_AT));
      timers.push(window.setTimeout(() => setState((s) => ({ ...s, landed: true })), LAND_AT));
      timers.push(window.setTimeout(() => setState({ drawn: true, landed: false, fading: true }), FADE_AT));
      timers.push(window.setTimeout(play, RESTART_AT));
    };
    play();
    return () => timers.forEach(window.clearTimeout);
  }, [inView]);

  const { drawn, landed, fading } = inView ? state : { drawn: true, landed: true, fading: false };
  const xm = geo ? Math.round(geo.w / 2) + 0.5 : 0;
  const xe = geo ? geo.w - 6 : 0;
  const length = geo ? Math.ceil(xe + Math.abs(geo.y2 - geo.y1)) + 1 : 0;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="The same providers in two rankings. In the overall rank, general models A, B and C come first and the specialist weather service is number 48. In the weather forecasting rank, the specialist weather service is number 1, a weather prediction model is number 2 and a general-purpose AI model is number 3."
      className="grid grid-cols-[minmax(0,1fr)_26px_minmax(0,1fr)] items-start gap-2 max-[420px]:grid-cols-1"
    >
      <div>
        <BoardTitle>Overall rank</BoardTitle>
        <div className="grid gap-[7px]">
          {["A", "B", "C"].map((x, i) => (
            <div key={x} className={`${row} ${plain}`}>
              <span className="text-[10px] text-[var(--tg-fg-faint)]">#{i + 1}</span>
              <strong className="font-medium [overflow-wrap:anywhere]">General model {x}</strong>
            </div>
          ))}
          <div aria-hidden className="grid justify-center gap-[3px] py-px">
            <i className="h-[3px] w-[3px] rounded-full bg-[var(--tg-fg-faint)]" />
            <i className="h-[3px] w-[3px] rounded-full bg-[var(--tg-fg-faint)]" />
            <i className="h-[3px] w-[3px] rounded-full bg-[var(--tg-fg-faint)]" />
          </div>
          <div ref={fromRef} className={`${row} ${leader}`}>
            <span className="text-[10px] text-[var(--tg-fg-faint)]">#48</span>
            <strong className="font-medium [overflow-wrap:anywhere]">Specialist weather service</strong>
          </div>
        </div>
      </div>

      <div
        ref={linkRef}
        aria-hidden
        className={`relative self-stretch transition-opacity duration-300 max-[420px]:hidden ${signal} ${fading ? "opacity-0" : ""}`}
      >
        {geo ? (
          <svg className="absolute inset-0 h-full w-full overflow-visible" focusable="false">
            <path
              d={`M0 ${geo.y1}H${xm}V${geo.y2}H${xe}`}
              fill="none"
              stroke="currentColor"
              strokeWidth={1}
              shapeRendering="crispEdges"
              strokeDasharray={length}
              strokeDashoffset={drawn ? 0 : length}
              style={{ transition: drawn ? "stroke-dashoffset 1.05s linear" : "none" }}
            />
            <path
              d={`M${xe} ${geo.y2 - 4}L${geo.w} ${geo.y2}L${xe} ${geo.y2 + 4}Z`}
              fill="currentColor"
              style={{ opacity: landed ? 1 : 0, transition: "opacity .2s" }}
            />
          </svg>
        ) : null}
      </div>

      {/* Stacked layout on narrow screens: a short arrow replaces the connector */}
      <div
        aria-hidden
        className={`relative mx-auto hidden h-[22px] w-px bg-emerald-500 transition-opacity duration-300 max-[420px]:block ${fading ? "opacity-0" : ""}`}
        style={{
          clipPath: drawn ? "inset(0 -6px -6px -6px)" : "inset(0 -6px 100% -6px)",
          transition: drawn ? "clip-path .9s linear" : "none",
        }}
      >
        <span className="absolute -bottom-1 -right-[3.5px] border-4 border-transparent border-t-emerald-500" />
      </div>

      <div>
        <BoardTitle>Weather forecasting</BoardTitle>
        <div className="grid gap-[7px]">
          <div ref={toRef} className={`${row} transition-colors duration-300 ${landed ? leader : plain}`}>
            <span className={`text-[10px] ${landed ? "text-emerald-500 [[data-tg-theme=light]_&]:text-emerald-700" : "text-[var(--tg-fg-faint)]"}`}>#1</span>
            <strong className="font-medium [overflow-wrap:anywhere]">Specialist weather service</strong>
            <span
              className={`text-[14px] leading-none transition-[opacity,transform] duration-300 ${signal} ${landed ? "" : "scale-50 opacity-0"}`}
            >
              ✓
            </span>
          </div>
          <div className={`${row} ${plain}`}>
            <span className="text-[10px] text-[var(--tg-fg-faint)]">#2</span>
            <strong className="font-medium [overflow-wrap:anywhere]">Weather prediction model</strong>
          </div>
          <div className={`${row} ${general}`}>
            <span className="text-[10px] text-[var(--tg-fg-faint)]">#3</span>
            <strong className="font-medium [overflow-wrap:anywhere]">General-purpose AI model</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
