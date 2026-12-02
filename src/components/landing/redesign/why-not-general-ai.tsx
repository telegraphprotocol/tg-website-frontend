"use client";

import { ArrowRight, Bug, Check, Pause, Play, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Reveal } from "../fx/reveal";
import { useInView } from "../fx/use-in-view";
import { Section, SectionHeading } from "./shared";

const EXAMPLES = [
  {
    label: "Transaction risk",
    icon: ShieldAlert,
    q: "Investigate a suspicious crypto wallet.",
    provider: "RiskWire · Fraud intelligence",
    out: "OFAC sanctions match identified",
  },
  {
    label: "Software security",
    icon: Bug,
    q: "Investigate a Log4j vulnerability.",
    provider: "ChainSight · Security intelligence",
    out: "Critical vulnerability · CVSS 10.0",
  },
];

const POINTS = [
  "Keep the models and agents you already use.",
  "Add competing specialist models, APIs, datasets and tools.",
  "Get intelligence ranked for each task.",
  "Claude, ChatGPT and other agents can connect to Telegraph.",
];

const DURATION = 11000;
const TICK = 100;

// Dashes flow down while the step above is working, solid once it is done
export function Down({ active, lit }: { active: boolean; lit: boolean }) {
  return (
    <div className="relative mx-auto h-6 w-px shrink-0">
      <div
        className={`absolute inset-0 ${
          active ? "tg-flow-y" : lit ? "bg-[var(--tg-fg-dim)]" : "bg-[var(--tg-line-strong)]"
        }`}
      />
      <span
        aria-hidden
        className="absolute bottom-0 left-1/2 -translate-x-1/2 border-x-[3px] border-t-[5px] border-x-transparent border-t-[var(--tg-fg-dim)]"
      />
    </div>
  );
}

export function Node({
  children,
  active,
  success,
  muted,
}: {
  children: React.ReactNode;
  active?: boolean;
  success?: boolean;
  muted?: boolean;
}) {
  const tone = success
    ? "border-emerald-500/60 text-[var(--tg-fg)]"
    : active
      ? "border-[var(--tg-fg)] text-[var(--tg-fg)]"
      : muted
        ? "border-[var(--tg-line)] text-[var(--tg-fg-faint)]"
        : "border-[var(--tg-line-strong)] text-[var(--tg-fg-dim)]";
  return (
    <div
      className={`flex min-h-[52px] items-center justify-center rounded-sm border bg-[var(--tg-bg)] px-3 py-2 text-center text-[12px] leading-[1.4] transition-colors ${tone}`}
    >
      {children}
    </div>
  );
}

function Comparison() {
  const { ref, inView } = useInView<HTMLDivElement>(0.18, false);
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial sync with the OS motion preference
    setPaused(true);
    setElapsed(DURATION);
  }, []);

  useEffect(() => {
    if (paused || !inView) return;
    const id = setInterval(() => {
      if (!document.hidden) setElapsed((e) => e + TICK);
    }, TICK);
    return () => clearInterval(id);
  }, [paused, inView]);

  useEffect(() => {
    if (elapsed < DURATION || paused) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- advance to the next example when one finishes
    setIndex((i) => (i + 1) % EXAMPLES.length);
    setElapsed(0);
  }, [elapsed, paused]);

  const select = (i: number) => {
    setIndex(i);
    setElapsed(DURATION);
    setPaused(true);
  };

  const ex = EXAMPLES[index];
  const phase = Math.min(5, Math.floor((elapsed / DURATION) * 6));

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)]"
    >
      <div
        role="group"
        aria-label="Comparison examples"
        className="grid grid-cols-2 border-b border-[var(--tg-line)]"
      >
        {EXAMPLES.map((e, i) => {
          const Icon = e.icon;
          const on = i === index;
          return (
            <button
              key={e.label}
              type="button"
              aria-pressed={on}
              onClick={() => select(i)}
              className={`relative flex cursor-pointer items-center justify-center gap-2 px-2 py-3 text-[12px] transition-colors first:border-r first:border-[var(--tg-line)] ${
                on
                  ? "bg-[var(--tg-bg)] text-[var(--tg-fg)]"
                  : "text-[var(--tg-fg-faint)] hover:bg-[var(--tg-surface-hi)] hover:text-[var(--tg-fg)]"
              }`}
            >
              <Icon className="h-4 w-4" />
              {e.label}
              {on ? (
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-px bg-[var(--tg-fg)] transition-[width] duration-100 ease-linear"
                  style={{ width: `${Math.min(1, elapsed / DURATION) * 100}%` }}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="p-4 sm:p-5">
        <div className="rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-bg)] p-3 text-center text-[14px] text-[var(--tg-fg)]">
          {ex.q}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
          <div className="flex flex-col">
            <h3 className="m-0 mb-3 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">
              General-purpose AI
            </h3>
            <Node active={phase >= 1} muted={phase < 1}>
              One model + its available tools
            </Node>
            <Down active={phase >= 1 && phase < 4} lit={phase >= 4} />
            <Node muted={phase < 4}>Answer from its available sources</Node>
          </div>

          <div className="flex flex-col">
            <h3 className="m-0 mb-3 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--tg-fg)]">
              Telegraph
            </h3>
            <Node active={phase >= 1}>Task-specific routing</Node>
            <Down active={phase >= 1 && phase < 2} lit={phase >= 2} />
            <Node active={phase >= 2} muted={phase < 2}>
              {phase >= 2 ? ex.provider : "Specialist selected for the task"}
            </Node>
            <Down active={phase >= 2 && phase < 4} lit={phase >= 4} />
            <Node success={phase >= 4} muted={phase < 4}>
              {phase >= 4 ? ex.out : "Specialist evidence"}
            </Node>
          </div>
        </div>

        <p className="m-0 mt-6 min-h-[22px] text-center text-[12px] text-[var(--tg-fg-dim)]">
          {phase >= 5
            ? "Claude, ChatGPT and other agents can connect to Telegraph."
            : "Any model or agent can access Telegraph."}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[var(--tg-line)] px-3 py-2">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">
          Architecture comparison
        </span>
        <button
          type="button"
          aria-label={paused ? "Play animation" : "Pause animation"}
          className="flex h-7 min-w-7 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[var(--tg-line)] px-1.5 text-[var(--tg-fg-dim)] transition-colors hover:text-[var(--tg-fg)]"
          onClick={() => {
            if (paused && elapsed >= DURATION) setElapsed(0);
            setPaused(!paused);
          }}
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
}

export function WhyNotGeneralAI() {
  return (
    <Section id="comparison" className="scroll-mt-20">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] md:gap-16">
        <div>
          <SectionHeading lede="Keep the models and agents you already use. Telegraph adds access to competing specialist models, APIs, datasets and tools, ranked for each task.">
            Why not just use Claude or ChatGPT?
          </SectionHeading>
          <Reveal delay={200}>
            <ul className="m-0 mt-8 grid list-none gap-4 p-0">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[14px] leading-[1.7] text-[var(--tg-fg-dim)]">
                    {p}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="https://anjoman.ai/"
              target="_blank"
              className="group mt-8 inline-flex items-center gap-2.5 rounded-sm border border-[var(--tg-line-strong)] px-[18px] py-[11px] text-[14px] font-medium leading-none text-[var(--tg-fg)] no-underline transition-colors hover:bg-[var(--tg-line)]"
            >
              Try Telegraph
              <ArrowRight
                aria-hidden
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>
        <Reveal delay={150} className="w-full max-w-[560px] md:justify-self-end">
          <Comparison />
        </Reveal>
      </div>
    </Section>
  );
}
