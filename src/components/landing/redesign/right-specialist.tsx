import { ArrowRight, Trophy } from "lucide-react";
import Link from "next/link";
import { Reveal } from "../fx/reveal";
import { Section, SectionHeading } from "./shared";

const RANKS = [
  { task: "Wallet fraud intelligence", provider: "RiskWire", result: "2/2 passed" },
  { task: "Corporate identity", provider: "TxLens", result: "2/2 passed" },
  { task: "Vulnerability intelligence", provider: "ChainSight", result: "2/2 passed" },
];

function Rankings() {
  return (
    <div className="w-full max-w-[560px] rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-5 md:p-6">
      <div className="mb-4 text-[13px] font-medium text-[var(--tg-fg)]">
        Example rankings by task
      </div>
      <div className="grid gap-2">
        {RANKS.map((r, i) => (
          <div
            key={r.provider}
            style={{ animationDelay: `${i * 500}ms` }}
            className="tg-chase grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-bg)] p-3"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-[var(--tg-surface-hi)] text-[var(--tg-fg)]">
              <Trophy className="h-3.5 w-3.5" />
            </span>
            <span className="min-w-0">
              <span className="block text-[10px] text-[var(--tg-fg-faint)]">
                #1 · {r.task}
              </span>
              <span className="block truncate text-[14px] text-[var(--tg-fg)]">
                {r.provider}
              </span>
            </span>
            <span className="flex items-center gap-1.5 whitespace-nowrap text-[11px] text-emerald-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {r.result}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RightSpecialist() {
  return (
    <Section id="performance">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] md:gap-16">
        <div>
          <SectionHeading lede="No single provider is best at everything. Specialists compete on measured task performance. Continuous evaluation informs which providers serve your requests.">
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
                Earned by performance, not paid placement.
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
