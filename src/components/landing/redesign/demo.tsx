"use client";

import { useState } from "react";
import { Reveal } from "../fx/reveal";
import { useInView } from "../fx/use-in-view";
import { DEMOS } from "./demos";
import { Section, SectionHeading } from "./shared";

const SHOW_MS = 3000;

function Eyebrow({ children }: { children: string }) {
  return (
    <span className="mb-[7px] block text-[10px] uppercase leading-[1.5] tracking-[0.13em] text-[var(--tg-fg-faint)]">
      {children}
    </span>
  );
}

function Row({ step, children }: { step: number; children: React.ReactNode }) {
  return (
    <div style={{ animationDelay: `${step * 120}ms` }} className="tg-row-in min-w-0">
      {children}
    </div>
  );
}

function DemoBody({ d }: { d: (typeof DEMOS)[number] }) {
  return (
    <>
      <Row step={0}>
        <Eyebrow>{d.channel}</Eyebrow>
        <div className="rounded-[3px] border border-[var(--tg-line)] bg-[var(--tg-bg)] px-3.5 py-3 text-[13px] leading-[1.5] text-[var(--tg-fg)] [overflow-wrap:anywhere] md:text-[14px]">
          {d.question}
        </div>
        {d.prompt ? (
          <details className="mt-2 text-[11px] text-[var(--tg-fg-dim)]">
            <summary className="cursor-pointer underline underline-offset-[3px]">
              View the full test request
            </summary>
            <p className="m-0 mt-[7px] text-[12px] leading-[1.65] [overflow-wrap:anywhere]">
              {d.prompt}
            </p>
          </details>
        ) : null}
      </Row>

      <Row step={1}>
        <Eyebrow>Result</Eyebrow>
        <h3
          className={`m-0 mb-1.5 text-[19px] font-medium leading-[1.35] ${
            d.red ? "text-[#ff8a80] [[data-tg-theme=light]_&]:text-[#b3261e]" : "text-emerald-500 [[data-tg-theme=light]_&]:text-emerald-700"
          }`}
        >
          {d.title}
        </h3>
        <p className="m-0 text-[13px] leading-[1.6] text-[var(--tg-fg-dim)]">{d.detail}</p>
      </Row>

      <Row step={2}>
        <Eyebrow>Intelligence sources</Eyebrow>
        <div className="grid gap-1.5 sm:grid-cols-2">
          {d.providers.map(([label, provider], i) => (
            <div
              key={label}
              style={{ animationDelay: `${360 + i * 90}ms` }}
              className="tg-row-in flex min-w-0 items-start justify-between gap-2 rounded-[3px] border border-[var(--tg-line)] bg-[var(--tg-bg)] px-2.5 py-2 text-[11px] leading-[1.4]"
            >
              <span className="text-[var(--tg-fg-faint)]">{label}</span>
              <strong className="max-w-[60%] text-right font-medium text-[var(--tg-fg)] [overflow-wrap:anywhere]">
                {provider}
              </strong>
            </div>
          ))}
        </div>
      </Row>

      <Row step={3}>
        <div className="border-t border-[var(--tg-line)] pt-3 text-[11px] leading-[1.55]">
          <strong className="font-medium text-[var(--tg-fg)]">{d.metrics}</strong>
          <p className="m-0 mt-[5px] text-[var(--tg-fg-dim)]">{d.limit}</p>
        </div>
      </Row>
    </>
  );
}

export function Demo() {
  const [active, setActive] = useState(0);
  // Examples rotate on their own until the visitor picks one
  const [auto, setAuto] = useState(true);
  const [hold, setHold] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const { ref, inView } = useInView<HTMLDivElement>(0.3, false);
  const d = DEMOS[active];

  const show = (i: number) => {
    setActive(i);
    setCopyStatus("");
  };

  const copy = async () => {
    if (!d.prompt) return;
    try {
      await navigator.clipboard.writeText(d.prompt);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Copy failed");
    }
  };

  return (
    <Section id="demo">
      <div className="mx-auto max-w-[780px]">
        <SectionHeading
          align="center"
          lede="Ask for the intelligence you need. See how multiple specialists can help you decide whether to accept a payment, onboard a supplier or place an order."
        >
          You ask. The best specialists answer.
        </SectionHeading>
      </div>

      <Reveal delay={150} className="mx-auto mt-8 max-w-[1000px]">
        <div
          ref={ref}
          // Rotation pauses while the visitor points at or tabs into the box
          onMouseEnter={() => setHold(true)}
          onMouseLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setHold(false);
          }}
          className="overflow-hidden rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] text-left"
        >
          <div
            role="group"
            aria-label="Example requests"
            className="flex flex-wrap gap-1 border-b border-[var(--tg-line)] px-3.5 py-3 md:gap-1.5"
          >
            {DEMOS.map((x, i) => (
              <button
                key={x.label}
                type="button"
                aria-pressed={i === active}
                onClick={() => {
                  setAuto(false);
                  show(i);
                }}
                className={`rounded-[3px] border px-2 py-1.5 text-[11px] md:px-2.5 md:py-2 md:text-[12px] ${
                  i === active
                    ? "border-[var(--tg-line-strong)] bg-[var(--tg-bg)] font-medium text-[var(--tg-fg)]"
                    : "border-transparent text-[var(--tg-fg-dim)] hover:text-[var(--tg-fg)]"
                }`}
              >
                {x.label}
              </button>
            ))}
          </div>

          <div className="h-0.5 bg-[var(--tg-line-soft)]">
            {auto ? (
              <i
                key={active}
                onAnimationEnd={() => show((active + 1) % DEMOS.length)}
                style={{
                  animationDuration: `${SHOW_MS}ms`,
                  animationPlayState: inView && !hold ? "running" : "paused",
                }}
                className="tg-progress block h-0.5 origin-left bg-[var(--tg-fg)]"
              />
            ) : null}
          </div>

          {/* Every example sits in the same cell, so the box keeps the tallest one's height */}
          <div className="grid">
            {DEMOS.map((x, i) => (
              <div
                // Re-keyed on activation so the rows settle in one after another
                key={`${i}-${i === active}`}
                aria-hidden={i !== active}
                inert={i !== active}
                className={`grid gap-3.5 p-3.5 [grid-area:1/1] md:p-5 ${i === active ? "" : "invisible"}`}
              >
                <DemoBody d={x} />
              </div>
            ))}
          </div>

          <div className="flex min-h-[54px] flex-wrap items-center justify-between gap-2.5 border-t border-[var(--tg-line)] px-3.5 py-[11px] text-[11px] text-[var(--tg-fg-faint)]">
            <span>Recorded examples</span>
            {d.prompt ? (
              <button
                type="button"
                onClick={copy}
                className="rounded-[3px] border border-[var(--tg-line-strong)] bg-[var(--tg-bg)] px-2 py-1.5 text-[11px] text-[var(--tg-fg)]"
              >
                {copyStatus || "Copy request"}
              </button>
            ) : null}
            <span role="status" className="sr-only">
              {copyStatus}
            </span>
            {d.url ? (
              <a href={d.url} target="_blank" rel="noreferrer" className="text-[var(--tg-fg)] underline underline-offset-[3px]">
                Explore application ↗
              </a>
            ) : null}
            {d.evidence ? (
              <a href={d.evidence} target="_blank" rel="noreferrer" className="text-[var(--tg-fg)] underline underline-offset-[3px]">
                View source ↗
              </a>
            ) : null}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
