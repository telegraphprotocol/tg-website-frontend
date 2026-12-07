"use client";

import { useEffect, useState } from "react";
import { CtaButton } from "../cta-button";
import { Reveal } from "../fx/reveal";
import { useInView } from "../fx/use-in-view";
import { Section, SectionHeading } from "./shared";

// Step timings (ms): question, then each intelligence in turn, then the result, then a pause before the next example.
// Every example lasts CYCLE_MS in total, so the rows share the time between the question and the result.
const CYCLE_MS = 5000;
const QUESTION_AT = 250;
const FIRST_USED_AT = 800;
const RESULT_GAP = 300;
const RESULT_AT = 3200;
const FULL = 99;

const DEMOS = [
  {
    label: "Money recovery",
    question: "Am I owed money for a service that stopped working?",
    title: "$250 the customer could claim back",
    red: false,
    detail: "Checking outage records against the supplier's service agreement uncovered $250 in potentially recoverable credits.",
    used: ["Service outage records", "Contract analysis", "Compensation calculation"],
  },
  {
    label: "Scam detection",
    question: "Is this message a scam?",
    title: "Malicious link identified",
    red: true,
    detail: "Two specialist sources flagged the link as dangerous. Do not open it or share your private information.",
    used: ["Website safety", "Domain reputation"],
  },
  {
    label: "Import costs",
    question: "What will it actually cost me to import these T-shirts?",
    title: "$1,741 in overlooked import costs",
    red: true,
    detail: "Combining pricing, shipping and trade intelligence uncovered import duties missing from the buyer's original estimate.",
    used: ["Exchange rates", "Shipping conditions", "Supplier checks", "Import duties"],
  },
  {
    label: "Advertising checks",
    question: "Is this advertisement accurate and ready to publish?",
    title: "Incorrect product price detected",
    red: true,
    detail: "Specialist intelligence identified an incorrect price in an advertisement that had already passed human review twice.",
    used: ["Image analysis", "Product information", "Price verification"],
  },
];

function Eyebrow({ children }: { children: string }) {
  return (
    <span className="mb-[7px] block text-[10px] uppercase leading-[1.5] tracking-[0.13em] text-[var(--tg-fg-faint)]">
      {children}
    </span>
  );
}

// Each part fades in once its step is reached
const reveal = (hidden: boolean) =>
  `transition-[opacity,transform] duration-300 ${hidden ? "translate-y-1 opacity-0" : ""}`;

export function Demo() {
  const [active, setActive] = useState(0);
  // How far the active example has played; it only counts for the example it was recorded for
  const [progress, setProgress] = useState({ id: 0, step: FULL });
  const [hold, setHold] = useState(false);
  const { ref, inView } = useInView<HTMLDivElement>(0.3, false);
  const step = progress.id === active ? progress.step : 0;

  // Each example plays in turn: question, the intelligence used one by one, then the result.
  // It shows complete while the visitor points at the box, off screen, and under reduced motion.
  useEffect(() => {
    if (!inView || hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress({ id: active, step: FULL });
      return;
    }
    const n = DEMOS[active].used.length;
    const gap = (RESULT_AT - RESULT_GAP - FIRST_USED_AT) / n;
    const timers: number[] = [window.setTimeout(() => setProgress({ id: active, step: 1 }), QUESTION_AT)];
    for (let k = 0; k < n; k++) {
      timers.push(window.setTimeout(() => setProgress({ id: active, step: 2 + k }), FIRST_USED_AT + k * gap));
    }
    timers.push(window.setTimeout(() => setProgress({ id: active, step: 2 + n }), RESULT_AT));
    timers.push(window.setTimeout(() => setActive((active + 1) % DEMOS.length), CYCLE_MS));
    return () => timers.forEach(window.clearTimeout);
  }, [active, inView, hold]);

  return (
    <Section id="demo">
      <div className="mx-auto max-w-[780px]">
        <SectionHeading align="center">You ask. The best specialists answer.</SectionHeading>
      </div>

      <Reveal delay={150} className="mx-auto mt-8 flex max-w-[900px] flex-col items-center">
        <div
          ref={ref}
          // Playback pauses while the visitor points at or tabs into the box
          onMouseEnter={() => setHold(true)}
          onMouseLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setHold(false);
          }}
          className="w-full overflow-hidden rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] text-left"
        >
          <div
            role="group"
            aria-label="Example requests"
            className="flex flex-wrap gap-1.5 border-b border-[var(--tg-line)] px-3.5 py-3"
          >
            {DEMOS.map((x, i) => (
              <button
                key={x.label}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={`rounded-[3px] border px-1.5 py-1.5 text-left text-[11px] md:px-[7px] ${
                  i === active
                    ? "border-[var(--tg-line-strong)] bg-[var(--tg-bg)] font-medium text-[var(--tg-fg)]"
                    : "border-transparent text-[var(--tg-fg-dim)] hover:text-[var(--tg-fg)]"
                }`}
              >
                {x.label}
              </button>
            ))}
          </div>

          {/* Every example sits in the same cell, so the box keeps the tallest one's height */}
          <div className="grid">
            {DEMOS.map((d, i) => {
              const shown = i === active ? step : FULL;
              const n = d.used.length;
              return (
                <div
                  key={d.label}
                  aria-hidden={i !== active}
                  inert={i !== active}
                  className={`grid content-start gap-[18px] p-3.5 [grid-area:1/1] md:p-5 ${i === active ? "" : "invisible"}`}
                >
                  <div className="min-w-0">
                    <Eyebrow>Request</Eyebrow>
                    <div
                      className={`rounded-[3px] border border-[var(--tg-line)] bg-[var(--tg-bg)] px-3.5 py-[13px] text-[14px] leading-[1.5] text-[var(--tg-fg)] [overflow-wrap:anywhere] ${reveal(shown < 1)}`}
                    >
                      {d.question}
                    </div>
                  </div>

                  <div className="min-w-0">
                    <Eyebrow>Intelligence used</Eyebrow>
                    <div className="grid gap-1.5 sm:grid-cols-2">
                      {d.used.map((label, k) => (
                        <div
                          key={label}
                          className={`flex min-w-0 items-center justify-between gap-2 rounded-[3px] border border-[var(--tg-line)] bg-[var(--tg-bg)] px-2.5 py-2 text-[11px] leading-[1.4] ${reveal(shown < 2 + k)}`}
                        >
                          <span className="text-[var(--tg-fg-dim)]">{label}</span>
                          <strong className="font-medium text-[var(--tg-fg)]">✓</strong>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={`min-w-0 ${reveal(shown < 2 + n)}`}>
                    <Eyebrow>Result</Eyebrow>
                    <h3
                      className={`m-0 mb-1.5 text-[19px] font-medium leading-[1.35] ${
                        d.red
                          ? "text-[#ff8a80] [[data-tg-theme=light]_&]:text-[#b3261e]"
                          : "text-emerald-500 [[data-tg-theme=light]_&]:text-emerald-700"
                      }`}
                    >
                      {d.title}
                    </h3>
                    <p className="m-0 text-[13px] leading-[1.6] text-[var(--tg-fg-dim)]">{d.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center border-t border-[var(--tg-line)] px-3.5 py-[11px] text-[11px] text-[var(--tg-fg-faint)]">
            Real results from tests and applications built on Telegraph
          </div>
        </div>

        <CtaButton
          href="https://anjoman.ai/"
          target="_blank"
          variant="themed"
          className="mt-7 hover:!animate-none"
        >
          Start now
        </CtaButton>
      </Reveal>
    </Section>
  );
}
