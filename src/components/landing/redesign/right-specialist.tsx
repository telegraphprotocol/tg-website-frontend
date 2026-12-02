"use client";

import { ArrowRight, Bug, FileCheck, ShieldAlert, Trophy } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Reveal } from "../fx/reveal";
import { useInView } from "../fx/use-in-view";
import { Section, SectionHeading } from "./shared";

// Top three per intent from the live Anjoman leaderboard, epoch 101
const TASKS = [
  {
    label: "Fraud risk",
    task: "Fraud risk",
    icon: ShieldAlert,
    top: [
      { name: "TxLens", score: 0.858 },
      { name: "Riskwire Fraud Risk", score: 0.357 },
      { name: "Telegraph Intent Miner", score: 0.292 },
    ],
  },
  {
    label: "Security review",
    task: "Security review",
    icon: Bug,
    top: [
      { name: "Codewire Security Review", score: 0.201 },
      { name: "Zk Pysec", score: 0.201 },
      { name: "Telegraph Intent Miner", score: 0.175 },
    ],
  },
  {
    label: "Contract audit",
    task: "Contract obligation audit",
    icon: FileCheck,
    top: [
      { name: "ChainSight Oracle", score: 0.97 },
      { name: "Contract Fedreg Agencies", score: 0.619 },
      { name: "A1 Preflight", score: 0.262 },
    ],
  },
];

const CYCLE_MS = 2800;

function Rankings() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2, false);
  const [index, setIndex] = useState(0);
  const [grown, setGrown] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % TASKS.length),
      CYCLE_MS,
    );
    return () => clearInterval(id);
  }, [inView]);

  // Bars restart from zero whenever the task changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restart the bar animation for the new task
    setGrown(false);
    const id = setTimeout(() => setGrown(true), 60);
    return () => clearTimeout(id);
  }, [index]);

  const t = TASKS[index];

  return (
    <div
      ref={ref}
      className="w-full max-w-[560px] overflow-hidden rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)]"
    >
      <div
        role="group"
        aria-label="Tasks"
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
              onClick={() => setIndex(i)}
              className={`flex cursor-pointer flex-col items-center gap-1.5 px-2 py-3 text-center text-[11px] transition-colors not-last:border-r not-last:border-[var(--tg-line)] sm:flex-row sm:justify-center sm:gap-2 sm:text-[12px] ${
                on
                  ? "bg-[var(--tg-bg)] text-[var(--tg-fg)]"
                  : "text-[var(--tg-fg-faint)] hover:bg-[var(--tg-surface-hi)] hover:text-[var(--tg-fg)]"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {x.label}
            </button>
          );
        })}
      </div>

      <div className="p-4 sm:p-5">
        <div className="text-[11px] uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">
          Leaderboard · Epoch 101
        </div>
        <div className="mt-1 text-[15px] text-[var(--tg-fg)]">{t.task}</div>

        <ol className="m-0 mt-5 grid list-none gap-2 p-0">
          {t.top.map((miner, i) => (
            <li
              key={i}
              className={`rounded-sm border px-3 py-3 transition-colors ${
                i === 0
                  ? "border-[var(--tg-fg)] bg-[var(--tg-bg)]"
                  : "border-[var(--tg-line)]"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-6 min-w-6 items-center justify-center rounded-sm px-1.5 text-[11px] font-medium ${
                    i === 0
                      ? "bg-[var(--tg-fg)] text-[var(--tg-bg)]"
                      : "border border-[var(--tg-line-strong)] text-[var(--tg-fg-dim)]"
                  }`}
                >
                  #{i + 1}
                </span>
                <span
                  className={`min-w-0 flex-1 truncate text-[14px] ${
                    i === 0 ? "text-[var(--tg-fg)]" : "text-[var(--tg-fg-dim)]"
                  }`}
                >
                  {miner.name}
                </span>
                {i === 0 ? (
                  <Trophy className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                ) : null}
                <span className="w-10 shrink-0 text-right text-[12px] tabular-nums text-[var(--tg-fg-dim)]">
                  {miner.score.toFixed(3)}
                </span>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-[var(--tg-line)]">
                <div
                  className={`h-full rounded-full transition-[width] duration-500 ease-out ${
                    i === 0 ? "bg-emerald-500" : "bg-[var(--tg-line-strong)]"
                  }`}
                  style={{
                    width: grown ? `${miner.score * 100}%` : "0%",
                    transitionDelay: `${i * 150}ms`,
                  }}
                />
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-5 flex items-center gap-2 text-[12px] text-[var(--tg-fg-dim)]">
          <ArrowRight className="h-4 w-4 shrink-0 text-[var(--tg-fg)]" />
          Your request goes to #1.
        </div>
      </div>
    </div>
  );
}

export function RightSpecialist() {
  return (
    <Section id="performance">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] md:gap-16">
        <div>
          <SectionHeading lede="Specialists compete on measured task performance. Continuous evaluation informs which providers serve your requests.">
            The right specialist for each task.
          </SectionHeading>
          <Reveal delay={200}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="https://anjoman.ai/dashboard/explore/miners/leaderboard"
                target="_blank"
                className="group inline-flex items-center gap-2.5 rounded-sm border border-[var(--tg-line-strong)] px-[18px] py-[11px] text-[14px] font-medium leading-none text-[var(--tg-fg)] no-underline transition-colors hover:bg-[var(--tg-line)]"
              >
                Explore provider rankings
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
              <a
                href="#comparison"
                className="group inline-flex items-center gap-2.5 rounded-sm border border-[var(--tg-line-strong)] px-[18px] py-[11px] text-[14px] font-medium leading-none text-[var(--tg-fg)] no-underline transition-colors hover:bg-[var(--tg-line)]"
              >
                Why not just use Claude or ChatGPT?
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>
            </div>
            <div className="mt-6 grid max-w-[490px] gap-1 border-l-2 border-[var(--tg-line-strong)] pl-3 text-[12px] leading-[1.6]">
              <strong className="font-medium text-[var(--tg-fg)]">
                Rankings are earned by performance.
              </strong>
              <span className="text-[var(--tg-fg-dim)]">
                Evaluation methods can also compete, so the standard can improve
                as new intelligence becomes available.
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="w-full max-w-[560px] md:justify-self-end">
          <Rankings />
        </Reveal>
      </div>
    </Section>
  );
}
