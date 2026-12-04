"use client";

import { useState } from "react";
import { CtaButton } from "../cta-button";
import { Reveal } from "../fx/reveal";
import { useInView } from "../fx/use-in-view";
import { Section, SectionHeading } from "./shared";

const SHOW_MS = 3000;

const DEMOS = [
  {
    label: "Transaction risk",
    question: "Screen this incoming deposit for sanctions and fraud.",
    title: "FREEZE: sanctions match",
    red: true,
    detail: "The sender matched an OFAC entry for Lazarus Group.",
    providers: [
      ["Transaction lookup", "PREFLIGHT"],
      ["Sanctions & fraud", "RiskWire"],
      ["Wallet balance", "ChainWire"],
      ["ETH price", "Argus Strike"],
    ],
  },
  {
    label: "Fraud & scam detection",
    question: "Is this message asking for a wallet recovery phrase a scam?",
    title: "SCAM: malicious link identified",
    red: true,
    detail: "URL and domain intelligence flagged the link. Do not open it or disclose the recovery phrase.",
    providers: [
      ["URL safety", "Counterproof"],
      ["Domain threat intelligence", "DataWire"],
    ],
  },
  {
    label: "Business verification",
    question: "Verify this supplier: registry, sanctions, website.",
    title: "ACTIVE: checks returned",
    red: false,
    detail: "Active registration and a valid certificate were returned. No OFAC match was found.",
    providers: [
      ["Corporate registry", "TxLens"],
      ["Sanctions screening", "ChainSight"],
      ["Certificate check", "NetWire"],
      ["Website safety", "Counterproof"],
    ],
  },
  {
    label: "Software security",
    question: "Look up the severity and affected versions of CVE-2021-44228.",
    title: "CRITICAL: CVSS 10.0",
    red: true,
    detail: "NVD-backed intelligence identified critical severity in Log4j, with the affected versions listed.",
    providers: [["Vulnerability lookup", "ChainSight"]],
  },
];

function Eyebrow({ children }: { children: string }) {
  return (
    <span className="mb-[7px] block text-[10px] uppercase leading-[1.5] tracking-[0.13em] text-[var(--tg-fg-faint)]">
      {children}
    </span>
  );
}

export function Demo() {
  const [active, setActive] = useState(0);
  // Examples rotate on their own until the visitor picks one
  const [auto, setAuto] = useState(true);
  const [hold, setHold] = useState(false);
  const { ref, inView } = useInView<HTMLDivElement>(0.3, false);

  return (
    <Section id="demo">
      <div className="mx-auto max-w-[780px]">
        <SectionHeading align="center">You ask. The best specialists answer.</SectionHeading>
      </div>

      <Reveal delay={150} className="mx-auto mt-8 flex max-w-[900px] flex-col items-center">
        <div
          ref={ref}
          // Rotation pauses while the visitor points at or tabs into the box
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
                onClick={() => {
                  setAuto(false);
                  setActive(i);
                }}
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

          <div className="h-0.5 bg-[var(--tg-line-soft)]">
            {auto ? (
              <i
                key={active}
                onAnimationEnd={() => setActive((active + 1) % DEMOS.length)}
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
            {DEMOS.map((d, i) => (
              <div
                key={d.label}
                aria-hidden={i !== active}
                inert={i !== active}
                className={`grid content-start gap-[18px] p-3.5 [grid-area:1/1] md:p-5 ${i === active ? "" : "invisible"}`}
              >
                <div className="min-w-0">
                  <Eyebrow>Request</Eyebrow>
                  <div className="rounded-[3px] border border-[var(--tg-line)] bg-[var(--tg-bg)] px-3.5 py-[13px] text-[14px] leading-[1.5] text-[var(--tg-fg)] [overflow-wrap:anywhere]">
                    {d.question}
                  </div>
                </div>

                <div className="min-w-0">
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

                <div className="min-w-0">
                  <Eyebrow>Answered by</Eyebrow>
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {d.providers.map(([label, provider]) => (
                      <div
                        key={label}
                        className="flex min-w-0 items-center justify-between gap-2 rounded-[3px] border border-[var(--tg-line)] bg-[var(--tg-bg)] px-2.5 py-2 text-[11px] leading-[1.4]"
                      >
                        <span className="text-[var(--tg-fg-faint)]">{label}</span>
                        <strong className="whitespace-nowrap font-medium text-[var(--tg-fg)]">
                          {provider} ✓
                        </strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center border-t border-[var(--tg-line)] px-3.5 py-[11px] text-[11px] text-[var(--tg-fg-faint)]">
            Real results, recorded on testnet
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
