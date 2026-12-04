"use client";

import { useState } from "react";
import { CtaButton } from "../cta-button";
import { Reveal } from "../fx/reveal";
import { Typewriter } from "../fx/typewriter";
import { DEMOS } from "./demos";
import { Section, SectionHeading } from "./shared";

// Indexes into DEMOS
const TRIALS = [
  { label: "Supplier onboarding", demo: 2 },
  { label: "Transaction risk", demo: 0 },
  { label: "Fraud & scams", demo: 1 },
];

export function TryAnjoman() {
  const [selected, setSelected] = useState(0);
  const [status, setStatus] = useState("");
  const [full, setFull] = useState(false);
  const d = DEMOS[TRIALS[selected].demo];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(d.prompt ?? "");
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
  };

  return (
    <Section id="anjoman">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] md:gap-16">
        <div>
          <SectionHeading lede="Use Telegraph directly through Anjoman. Ask a question in your own words, see the results and find out which providers answered.">
            Try it now. No integration needed.
          </SectionHeading>
          <Reveal delay={250} className="mt-8">
            <CtaButton
              href="https://anjoman.ai/"
              target="_blank"
              variant="themed"
              className="hover:!animate-none"
            >
              Open Anjoman
            </CtaButton>
          </Reveal>
        </div>

        <Reveal delay={150} className="md:justify-self-end">
          <div className="w-full max-w-[560px] rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-4 md:p-[22px]">
            <div className="flex items-start justify-between gap-3 pb-3 text-[11px] text-[var(--tg-fg-dim)]">
              <span>Try a real test request</span>
              <span className="text-[10px] uppercase tracking-[0.13em] text-[var(--tg-fg-faint)]">
                Anjoman
              </span>
            </div>

            <div role="group" aria-label="Choose a request" className="grid grid-cols-2 gap-1.5">
              {TRIALS.map((t, i) => (
                <button
                  key={t.label}
                  type="button"
                  aria-pressed={i === selected}
                  onClick={() => {
                    setSelected(i);
                    setStatus("");
                    setFull(false);
                  }}
                  className={`min-h-11 rounded-[3px] border p-[9px] text-left text-[10px] transition-colors md:min-h-0 md:text-[11px] ${
                    i === selected
                      ? "border-[var(--tg-fg)] bg-[var(--tg-surface-hi)] text-[var(--tg-fg)]"
                      : "border-[var(--tg-line)] bg-[var(--tg-bg)] text-[var(--tg-fg-dim)] hover:text-[var(--tg-fg)]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Fixed height: the full request scrolls inside the box, so the section never resizes.
                The question is retyped whenever another request is picked. */}
            <div className="mt-3 h-[110px] overflow-y-auto rounded-[3px] border border-[var(--tg-line)] bg-[var(--tg-bg)] px-3 py-3 text-[12px] leading-[1.5] text-[var(--tg-fg)] [overflow-wrap:anywhere] md:text-[13px]">
              {full ? (
                <p className="m-0 text-[12px] leading-[1.65]">{d.prompt}</p>
              ) : (
                <Typewriter key={selected} as="p" text={d.question} speed={14} className="m-0" />
              )}
            </div>

            <button
              type="button"
              aria-expanded={full}
              onClick={() => setFull(!full)}
              className="mt-2 text-[11px] text-[var(--tg-fg-dim)] underline underline-offset-[3px] hover:text-[var(--tg-fg)]"
            >
              {full ? "Show the question" : "View the full request"}
            </button>

            <p className="m-0 mt-2.5 text-[11px] leading-[1.65] text-[var(--tg-fg-dim)]">
              Choose an example, copy the request and try it in Anjoman. Results
              reflect the providers and evidence available at the time.
            </p>

            <div className="mt-3.5 flex flex-wrap items-center gap-[9px]">
              <button
                type="button"
                onClick={copy}
                className="inline-flex min-h-[42px] items-center rounded-sm border border-[var(--tg-line-strong)] px-4 text-[13px] font-medium text-[var(--tg-fg)] transition-colors hover:bg-[var(--tg-line)]"
              >
                {status || "Copy request"}
              </button>
              <span role="status" className="sr-only">
                {status}
              </span>
              <CtaButton
                href="https://anjoman.ai/"
                target="_blank"
                variant="themed"
                className="hover:!animate-none"
              >
                Open Anjoman
              </CtaButton>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
