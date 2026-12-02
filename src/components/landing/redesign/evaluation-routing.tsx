"use client";

import {
  ArrowRight,
  Building2,
  Bug,
  Check,
  Pause,
  Play,
  ShieldAlert,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Reveal } from "../fx/reveal";
import { useInView } from "../fx/use-in-view";
import { Section, SectionHeading } from "./shared";
import { Down } from "./why-not-general-ai";

const TASKS = [
  { label: "Transaction risk", icon: ShieldAlert, task: "Wallet fraud intelligence", provider: "RiskWire" },
  { label: "Business verification", icon: Building2, task: "Corporate registry", provider: "TxLens" },
  { label: "Cybersecurity", icon: Bug, task: "Vulnerability intelligence", provider: "ChainSight" },
];

const SUPPLY = ["Models", "APIs", "Datasets", "Tools"];
const RANK_BARS = ["62%", "46%", "30%"];
const STEPS = [
  "Providers compete on measured performance.",
  "Evaluation identifies improved performance.",
  "A new leader moves up the ranking, and the next request routes to it.",
];
const DURATION = 5500;
const TICK = 100;

function Stage({
  n,
  title,
  active,
  success,
  children,
}: {
  n: number;
  title: string;
  active: boolean;
  success?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`flex flex-col rounded-sm border bg-[var(--tg-bg)] p-4 transition-colors ${
        success
          ? "border-emerald-500/60"
          : active
            ? "border-[var(--tg-fg)]"
            : "border-[var(--tg-line-strong)]"
      }`}
    >
      <div className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">
        <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[var(--tg-line-strong)] text-[10px] tracking-normal text-[var(--tg-fg-dim)]">
          {n}
        </span>
        {title}
      </div>
      {children}
    </div>
  );
}

function Diagram() {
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
    setIndex((i) => (i + 1) % TASKS.length);
    setElapsed(0);
  }, [elapsed, paused]);

  const select = (i: number) => {
    setIndex(i);
    setElapsed(DURATION);
    setPaused(true);
  };

  const t = TASKS[index];
  const phase = Math.min(5, Math.floor((elapsed / DURATION) * 6));
  const changed = phase >= 3;
  const leader = t.provider;
  const note =
    phase < 2
      ? "Providers compete on measured performance."
      : phase < 3
        ? "Evaluation identifies improved performance."
        : phase < 5
          ? "A new leader moves up the ranking."
          : `The next request routes to the new leader, ${t.provider}.`;

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)]"
    >
      <div
        role="group"
        aria-label="Task-specific rankings"
        className="grid grid-cols-3 border-b border-[var(--tg-line)]"
      >
        {TASKS.map((x, i) => {
          const Icon = x.icon;
          const on = i === index;
          return (
            <button
              key={x.label}
              type="button"
              aria-pressed={on}
              onClick={() => select(i)}
              className={`relative flex cursor-pointer flex-col items-center gap-1.5 px-2 py-3 text-center text-[11px] transition-colors not-last:border-r not-last:border-[var(--tg-line)] sm:flex-row sm:justify-center sm:gap-2 sm:text-[12px] ${
                on
                  ? "bg-[var(--tg-bg)] text-[var(--tg-fg)]"
                  : "text-[var(--tg-fg-faint)] hover:bg-[var(--tg-surface-hi)] hover:text-[var(--tg-fg)]"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {x.label}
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

      <div className="p-4 md:p-6">
        <div className="flex flex-col">
          <Stage n={1} title="Evaluate" active={phase >= 1 && phase <= 3}>
            <div className="text-[14px] text-[var(--tg-fg)]">
              Continuous evaluation
            </div>
            <div className="mt-0.5 text-[11px] text-[var(--tg-fg-faint)]">
              Measured by task
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {SUPPLY.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-[var(--tg-line-strong)] px-2.5 py-1 text-[11px] text-[var(--tg-fg-dim)]"
                >
                  {s}
                </span>
              ))}
            </div>
          </Stage>

          <Down active={phase >= 2 && phase < 3} lit={phase >= 3} />

          <Stage n={2} title="Rank" active={phase >= 3 && phase < 5}>
            <div className="text-[14px] text-[var(--tg-fg)]">
              Task-specific ranking
            </div>
            <div className="mt-0.5 text-[11px] text-[var(--tg-fg-faint)]">
              {t.task}
            </div>
            <div className="mt-4 grid gap-1.5">
              {RANK_BARS.map((width, i) => (
                <div
                  key={i}
                  className={`flex h-8 items-center gap-3 rounded-sm border px-2.5 text-[11px] transition-colors ${
                    i === 0
                      ? "border-[var(--tg-fg)] text-[var(--tg-fg)]"
                      : "border-[var(--tg-line)] text-[var(--tg-fg-dim)]"
                  }`}
                >
                  <span>#{i + 1}</span>
                  <span
                    className="h-1.5 rounded-full bg-[var(--tg-line-strong)]"
                    style={{ width }}
                  />
                  {i === 0 && changed ? (
                    <span className="ml-auto flex items-center gap-2">
                      {leader}
                      <span className="text-emerald-500">Leading</span>
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </Stage>

          <Down active={phase >= 4 && phase < 5} lit={phase >= 5} />

          <Stage
            n={3}
            title="Route"
            active={phase >= 4}
            success={phase >= 5}
          >
            <div className="text-[11px] text-[var(--tg-fg-faint)]">
              App or agent request
            </div>
            <div className="mt-0.5 text-[14px] text-[var(--tg-fg)]">
              {phase >= 4 ? leader : "Selected provider"}
            </div>
            <div className="mt-auto flex items-center gap-2 border-t border-[var(--tg-line)] pt-3 text-[12px] text-[var(--tg-fg-dim)]">
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                  phase >= 5
                    ? "bg-emerald-500/15 text-emerald-500"
                    : "border border-[var(--tg-line-strong)]"
                }`}
              >
                {phase >= 5 ? <Check className="h-3 w-3" /> : null}
              </span>
              <span className={phase >= 5 ? "text-[var(--tg-fg)]" : ""}>
                Intelligence delivered
              </span>
            </div>
          </Stage>
        </div>

        <p className="m-0 mt-6 min-h-[40px] text-center text-[12px] leading-[1.6] text-[var(--tg-fg-dim)]">
          {note}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[var(--tg-line)] px-3 py-2">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">
          Live rankings in Explorer
        </span>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            aria-label={paused ? "Play animation" : "Pause animation"}
            className="flex h-7 min-w-7 cursor-pointer items-center justify-center rounded-sm border border-[var(--tg-line)] px-1.5 text-[var(--tg-fg-dim)] transition-colors hover:text-[var(--tg-fg)]"
            onClick={() => {
              if (paused && elapsed >= DURATION) setElapsed(0);
              setPaused(!paused);
            }}
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}

export function EvaluationRouting() {
  return (
    <Section id="network" className="scroll-mt-20">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] md:gap-16">
        <div>
          <SectionHeading lede="Provider performance is evaluated independently of individual buyer requests.">
            How continuous evaluation informs routing
          </SectionHeading>
          <Reveal delay={200}>
            <ol className="m-0 mt-8 grid list-none gap-4 p-0">
              {STEPS.map((s, i) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--tg-line-strong)] text-[11px] text-[var(--tg-fg-dim)]">
                    {i + 1}
                  </span>
                  <span className="text-[14px] leading-[1.7] text-[var(--tg-fg-dim)]">
                    {s}
                  </span>
                </li>
              ))}
            </ol>
            <Link
              href="https://anjoman.ai/dashboard/explore"
              target="_blank"
              className="group mt-8 inline-flex items-center gap-2.5 rounded-sm border border-[var(--tg-line-strong)] px-[18px] py-[11px] text-[14px] font-medium leading-none text-[var(--tg-fg)] no-underline transition-colors hover:bg-[var(--tg-line)]"
            >
              Explore rankings
              <ArrowRight
                aria-hidden
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>
        <Reveal delay={150} className="w-full max-w-[560px] md:justify-self-end">
          <Diagram />
        </Reveal>
      </div>
    </Section>
  );
}
