"use client";

import {
  Bug,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Pause,
  Play,
  ShieldAlert,
  Siren,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "../fx/reveal";
import { useInView } from "../fx/use-in-view";
import { CtaButton } from "../cta-button";
import { Section, SectionHeading } from "./shared";

// Recorded workflows condensed from the 1 December test report; no real calls are made.
const DEMOS = [
  {
    label: "Transaction risk",
    icon: ShieldAlert,
    q: "Should we freeze this incoming crypto deposit?",
    title: "FREEZE — sanctions match",
    detail:
      "The sender matched an OFAC entry for Lazarus Group using a historical snapshot. The match was checked against the public list during testing.",
    providers: [
      ["Transaction lookup", "PREFLIGHT"],
      ["Sanctions & fraud", "RiskWire"],
      ["Wallet balance", "ChainWire"],
      ["ETH price", "Argus Strike"],
    ],
    prompt:
      "For this test scenario, investigate an incoming exchange deposit linked to Ethereum transaction 0xc28fad5e8d5e0ce6a2eaf67b6687be5d58113e16be590824d6cfa1a94467d0b7. Look up the transaction and sender address, screen the sender for fraud and sanctions risk including OFAC and known hacks, check the sender ETH balance and current ETH/USD price, and calculate the USD value. Recommend FREEZE if a sanctions or hack match is found, REVIEW if material evidence is missing or stale, otherwise NO MATCH FOUND. Give one line per check with its source, provider and limitations. No match is not proof of clearance.",
  },
  {
    label: "Business verification",
    icon: Building2,
    q: "Should we onboard Siemens AG as a supplier?",
    title: "Active company — checks returned",
    detail:
      "Active registration and a valid certificate were returned. No OFAC match was found; broader sanctions coverage still requires review.",
    providers: [
      ["Corporate registry", "TxLens"],
      ["Sanctions screening", "ChainSight"],
      ["Certificate check", "NetWire"],
      ["Website safety", "Counterproof"],
    ],
    prompt:
      "For a supplier onboarding review, verify Siemens AG, LEI W38RGI023J3WT1HWRP32, Germany, website https://www.siemens.com. Look up legal name and registry status by LEI, screen that legal name against available sanctions lists, check the TLS certificate and scan the website for malicious activity. Report the findings, source, provider and coverage of each check. Distinguish no match from verified clearance. Recommend further review where evidence is incomplete.",
  },
  {
    label: "Fraud & scam detection",
    icon: Siren,
    q: "Is this message asking for a wallet recovery phrase a scam?",
    title: "SCAM — malicious link identified",
    detail:
      "URL and domain intelligence flagged the link. Do not open it or disclose the recovery phrase. The test report separately checked OpenPhish.",
    providers: [
      ["URL safety", "Counterproof"],
      ["Domain threat intelligence", "DataWire"],
    ],
    prompt:
      "A customer received a message claiming to be imToken: your wallet will be frozen in 24 hours unless you verify your recovery phrase. The message links to imttokenn[.]cc. Without visiting the site directly, check the domain and URL using specialist URL safety, phishing and threat-intelligence services. Identify evidence of a scam and give practical safety advice, sources, provider names and any limitations. Never ask for the recovery phrase.",
  },
  {
    label: "Software security",
    icon: Bug,
    q: "How serious is the Log4j vulnerability CVE-2021-44228?",
    title: "CRITICAL — CVSS 10.0",
    detail:
      "NVD-backed intelligence identified critical severity. Review affected versions and remediation.",
    providers: [["Vulnerability lookup", "ChainSight"]],
    prompt:
      "Investigate CVE-2021-44228 (Log4j). Look up the CVSS severity, affected versions and vendor remediation guidance using authoritative vulnerability sources. Identify affected products, fixed versions and important exceptions. Provide the evidence, sources, provider and any gaps; distinguish general vulnerability severity from exposure in a specific environment.",
  },
];

const DURATION = 4400;
const TICK = 100;

const outlineBtn =
  "inline-flex items-center whitespace-nowrap rounded-sm border border-[var(--tg-line-strong)] bg-transparent px-[18px] py-[11px] text-[14px] font-medium leading-none text-[var(--tg-fg)] transition-colors hover:bg-[var(--tg-line)] cursor-pointer";

const iconBtn =
  "flex h-7 min-w-7 items-center justify-center rounded-sm border border-[var(--tg-line)] px-1.5 text-[var(--tg-fg-dim)] transition-colors hover:text-[var(--tg-fg)] cursor-pointer";

// Examples whose verdict is a warning rather than a clean result
const ALERT = [0, 2, 3];

function StepLabel({ children }: { children: string }) {
  return (
    <span className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">
      {children}
    </span>
  );
}

// Connector between steps: dashes travel down while that stage is working
function FlowDown({ active, lit }: { active: boolean; lit: boolean }) {
  return (
    <div className="relative mx-auto my-1 h-6 w-px">
      <div
        className={`absolute inset-0 ${
          active ? "tg-flow-y" : lit ? "bg-[var(--tg-fg-dim)]" : "bg-[var(--tg-line-strong)]"
        }`}
      />
    </div>
  );
}

// Bracket connector between the Telegraph node and the n specialist cards (dir "out"),
// or between the cards and the result (dir "in"). Cells span column centre to column
// centre, so the stem, bar and drops all meet; dashes flow with the data.
function Fan({
  n,
  dir,
  active,
  lit,
}: {
  n: number;
  dir: "out" | "in";
  active: boolean;
  lit: boolean;
}) {
  const tone = (flow: string) =>
    active ? flow : lit ? "bg-[var(--tg-fg-dim)]" : "bg-[var(--tg-line-strong)]";
  const out = dir === "out";
  const stem = (
    <div className={`mx-auto h-3 w-px ${tone("tg-flow-y")}`} />
  );
  // The stem sits at the centre of the whole row. Bar segments left of it flow left
  // when going out (right when coming in), and the reverse on the right of it.
  const flip = (mid: number) => (out ? mid < n / 2 : mid >= n / 2);
  return (
    <div>
      {out ? stem : null}
      <div
        className="grid"
        style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: n }, (_, i) => (
          <div key={i} className="relative h-5">
            <div
              className={`absolute inset-y-0 left-1/2 w-px -translate-x-1/2 ${tone("tg-flow-y")}`}
            />
            {i > 0 ? (
              <div
                className={`absolute left-0 h-px w-1/2 ${out ? "top-0" : "bottom-0"} ${tone("tg-flow-x")} ${flip(i + 0.25) ? "-scale-x-100" : ""}`}
              />
            ) : null}
            {i < n - 1 ? (
              <div
                className={`absolute right-0 h-px w-1/2 ${out ? "top-0" : "bottom-0"} ${tone("tg-flow-x")} ${flip(i + 0.75) ? "-scale-x-100" : ""}`}
              />
            ) : null}
          </div>
        ))}
      </div>
      {out ? null : stem}
    </div>
  );
}

function Replay({ onIndexChange }: { onIndexChange: (i: number) => void }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.18, false);
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    if (mq.matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- initial sync with the OS motion preference
      setPaused(true);
      setElapsed(DURATION);
    }
  }, []);

  useEffect(() => {
    if (paused || !inView) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      setElapsed((e) => e + TICK);
    }, TICK);
    return () => clearInterval(id);
  }, [paused, inView]);

  useEffect(() => {
    if (elapsed < DURATION) return;
    if (paused) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- advance to the next recorded example when one finishes
    setIndex((i) => (i + 1) % DEMOS.length);
    setElapsed(0);
  }, [elapsed, paused]);

  useEffect(() => {
    onIndexChange(index);
  }, [index, onIndexChange]);

  const select = (i: number) => {
    setIndex(i);
    setElapsed(DURATION);
    setPaused(true);
  };

  const demo = DEMOS[index];
  const phase = Math.min(5, Math.floor(elapsed / 400));
  const answered = phase >= 4;
  const [verdict, summary] = demo.title.split(" — ");

  return (
    <div
      ref={ref}
      className="w-full overflow-hidden rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)]"
    >
      <div
        role="group"
        aria-label="Example workflows"
        className="grid grid-cols-2 border-b border-[var(--tg-line)] sm:grid-cols-4"
      >
        {DEMOS.map((d, i) => {
          const Icon = d.icon;
          const on = i === index;
          return (
            <button
              key={d.label}
              type="button"
              aria-pressed={on}
              onClick={() => select(i)}
              className={`relative flex cursor-pointer flex-col items-center gap-1.5 border-[var(--tg-line)] px-2 py-3 text-center transition-colors max-sm:[&:nth-child(odd)]:border-r max-sm:[&:nth-child(-n+2)]:border-b sm:border-r sm:last:border-r-0 ${
                on
                  ? "bg-[var(--tg-bg)] text-[var(--tg-fg)]"
                  : "text-[var(--tg-fg-faint)] hover:bg-[var(--tg-surface-hi)] hover:text-[var(--tg-fg)]"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" />
              <span className="text-[11px] leading-[1.25]">{d.label}</span>
              {/* Progress of the current example runs along the active tab */}
              {on ? (
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px bg-[var(--tg-fg)] transition-[width] duration-100 ease-linear"
                  style={{ width: `${Math.min(1, elapsed / DURATION) * 100}%` }}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="p-4 md:p-5">
        <StepLabel>Request</StepLabel>
        <div className="rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-bg)] p-3 text-[14px] leading-[1.5] text-[var(--tg-fg)]">
          {demo.q}
        </div>

        <FlowDown active={phase >= 1 && !answered} lit={phase >= 1} />

        <div className="mx-auto flex w-fit items-center gap-2 rounded-sm border border-[var(--tg-fg)] bg-[var(--tg-bg)] px-3 py-2">
          <span className="relative flex h-1.5 w-1.5">
            {!answered ? (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            ) : null}
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <span className="text-[12px] font-medium text-[var(--tg-fg)]">
            Telegraph
          </span>
          <span className="text-[10px] text-[var(--tg-fg-faint)]">
            {answered ? "routed" : "routing to specialists"}
          </span>
        </div>

        {/* Small screens wrap the cards into two columns, so they get a plain stem */}
        <div className="sm:hidden">
          <FlowDown active={phase >= 1 && !answered} lit={phase >= 1} />
        </div>
        <div className="hidden sm:block">
          <Fan
            n={demo.providers.length}
            dir="out"
            active={phase >= 1 && !answered}
            lit={phase >= 1}
          />
        </div>

        <div
          style={{ "--n": demo.providers.length } as React.CSSProperties}
          className={`grid grid-cols-2 sm:[grid-template-columns:repeat(var(--n),minmax(0,1fr))] ${
            demo.providers.length === 1 ? "mx-auto max-w-[260px] !grid-cols-1" : ""
          }`}
        >
          {demo.providers.map(([label, provider], i) => {
            const done = phase >= Math.min(i + 1, 4);
            return (
              <div key={label} className="p-1">
                <div
                  style={{ animationDelay: `${i * 300}ms` }}
                  className={`flex h-full items-start justify-between gap-2 rounded-sm border px-3 py-2 transition-colors ${
                    done
                      ? "border-[var(--tg-line-strong)] bg-[var(--tg-bg)]"
                      : "tg-chase border-[var(--tg-line)]"
                  }`}
                >
                  <span className="min-w-0">
                    <span className="block text-[10px] leading-[1.3] text-[var(--tg-fg-faint)]">
                      {label}
                    </span>
                    <span
                      className={`mt-0.5 block truncate text-[12px] ${
                        done ? "text-[var(--tg-fg)]" : "text-[var(--tg-fg-faint)]"
                      }`}
                    >
                      {done ? provider : "Selecting…"}
                    </span>
                  </span>
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                      done
                        ? "bg-emerald-500/15 text-emerald-500"
                        : "border border-[var(--tg-line-strong)]"
                    }`}
                  >
                    {done ? <Check className="h-3 w-3" /> : null}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="sm:hidden">
          <FlowDown active={phase >= 3 && !answered} lit={phase >= 3} />
        </div>
        <div className="hidden sm:block">
          <Fan
            n={demo.providers.length}
            dir="in"
            active={phase >= 3 && !answered}
            lit={phase >= 3}
          />
        </div>

        <div
          className={`min-h-[104px] rounded-sm border p-3 transition-colors ${
            answered
              ? "border-[var(--tg-fg)] bg-[var(--tg-bg)]"
              : "border-[var(--tg-line)]"
          }`}
        >
          {answered ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-sm px-2 py-0.5 text-[11px] font-medium tracking-[0.08em] ${
                    ALERT.includes(index)
                      ? "bg-red-500/15 text-red-500"
                      : "bg-emerald-500/15 text-emerald-500"
                  }`}
                >
                  {verdict}
                </span>
                {summary ? (
                  <h3 className="m-0 text-[15px] font-normal text-[var(--tg-fg)]">
                    {summary}
                  </h3>
                ) : null}
              </div>
              <p className="m-0 mt-2 text-[12px] leading-[1.6] text-[var(--tg-fg-dim)]">
                {demo.detail}
              </p>
            </>
          ) : (
            <p className="m-0 text-[13px] text-[var(--tg-fg-faint)]">
              Gathering intelligence…
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--tg-line)] px-3 py-2">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">
          Example replay
        </span>
        <div className="flex gap-1">
          <button
            type="button"
            aria-label="Previous example"
            className={iconBtn}
            onClick={() => select((index + DEMOS.length - 1) % DEMOS.length)}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={paused ? "Play animation" : "Pause animation"}
            className={iconBtn}
            onClick={() => {
              if (paused && elapsed >= DURATION) setElapsed(0);
              setPaused(!paused);
            }}
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            aria-label="Next example"
            className={iconBtn}
            onClick={() => select((index + 1) % DEMOS.length)}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function RightIntelligence() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState(0);
  const prompt = DEMOS[shown];

  const openPrompt = () => {
    setShown(active);
    setCopied("idle");
    setOpen(true);
    dialogRef.current?.showModal();
  };
  const closePrompt = () => {
    dialogRef.current?.close();
    setOpen(false);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.prompt);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
  };

  return (
    <Section id="intelligence">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] md:gap-16">
        <div>
          <SectionHeading lede="Describe the outcome you need. Telegraph routes to specialist intelligence across transaction risk, fraud detection, business verification and more.">
            Get the right intelligence for every task.
          </SectionHeading>
          <Reveal delay={200}>
            <p className="m-0 mt-4 max-w-[780px] text-[14px] leading-[1.85] text-[var(--tg-fg-dim)]">
              Try a real use case in Anjoman, or connect your own app or agent.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CtaButton
                href="https://anjoman.ai/"
                target="_blank"
                variant="themed"
                className="hover:!animate-none"
              >
                Open Anjoman
              </CtaButton>
              <button type="button" className={outlineBtn} onClick={openPrompt}>
                View example prompt
              </button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <Replay onIndexChange={setActive} />
        </Reveal>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closePrompt();
        }}
        className="m-auto w-[min(680px,calc(100vw-32px))] overflow-hidden rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-bg)] p-0 text-[var(--tg-fg)] shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        {open ? (
          <div>
            <div className="flex items-center justify-between gap-4 border-b border-[var(--tg-line)] bg-[var(--tg-surface)] px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-bg)]">
                  <prompt.icon className="h-[18px] w-[18px] text-[var(--tg-fg)]" />
                </span>
                <div>
                  <h3 className="m-0 text-[16px] font-normal">Example prompt</h3>
                  <p className="m-0 mt-0.5 text-[12px] text-[var(--tg-fg-dim)]">
                    {prompt.label}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close example prompt"
                className={iconBtn}
                onClick={closePrompt}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              role="group"
              aria-label="Example prompts"
              className="flex gap-2 overflow-x-auto border-b border-[var(--tg-line)] px-5 py-3 [scrollbar-width:thin]"
            >
              {DEMOS.map((d, i) => {
                const Icon = d.icon;
                const on = i === shown;
                return (
                  <button
                    key={d.label}
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setShown(i);
                      setCopied("idle");
                    }}
                    className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-sm border px-3 py-1.5 text-[12px] transition-colors ${
                      on
                        ? "border-[var(--tg-fg)] bg-[var(--tg-fg)] text-[var(--tg-bg)]"
                        : "border-[var(--tg-line-strong)] text-[var(--tg-fg-dim)] hover:text-[var(--tg-fg)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {d.label}
                  </button>
                );
              })}
            </div>

            <div className="p-5">
              <span className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">
                Paste into Anjoman or your own agent
              </span>
              <div className="max-h-[260px] overflow-y-auto rounded-sm border border-[var(--tg-line)] border-l-2 border-l-[var(--tg-fg)] bg-[var(--tg-surface)] p-4 font-mono text-[12.5px] leading-[1.7] text-[var(--tg-fg)] selection:bg-[var(--tg-line-strong)]">
                {prompt.prompt}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-[var(--tg-line)] px-5 py-4">
              <button
                type="button"
                className={`${outlineBtn} gap-2`}
                onClick={copy}
              >
                {copied === "ok" ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied === "ok"
                  ? "Copied"
                  : copied === "fail"
                    ? "Select and copy"
                    : "Copy prompt"}
              </button>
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
        ) : null}
      </dialog>
    </Section>
  );
}
