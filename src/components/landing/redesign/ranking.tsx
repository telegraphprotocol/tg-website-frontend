import { CtaButton } from "../cta-button";
import { Reveal } from "../fx/reveal";
import { Section, SectionHeading } from "./shared";

const OTHER_PROVIDERS = 17;
const CYCLE = ["Providers compete", "Performance is measured", "Rankings are updated"];

function FlowArrow() {
  return (
    <div aria-hidden className="relative flex w-5 shrink-0 items-center">
      <div className="tg-flow-x h-px w-[calc(100%-7px)]" />
      <span className="absolute right-0 top-1/2 -translate-y-1/2 border-y-[4px] border-l-[7px] border-y-transparent border-l-[var(--tg-fg-dim)]" />
    </div>
  );
}

function BoardTitle({ children }: { children: string }) {
  return (
    <h3 className="m-0 mb-[7px] text-[11px] font-normal uppercase tracking-[0.1em] text-[var(--tg-fg-faint)]">
      {children}
    </h3>
  );
}

function Rankings() {
  return (
    <div className="w-full max-w-[560px] rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-4 md:p-[22px]">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 text-[11px] text-[var(--tg-fg-dim)]">
        <span>Rankings based on performance</span>
        <span className="text-[10px] uppercase leading-[1.5] tracking-[0.06em] text-[var(--tg-fg-faint)]">
          Historical testnet rankings
        </span>
      </div>

      <div className="grid gap-[17px]">
        <div>
          <BoardTitle>Sanctions screening</BoardTitle>
          <div className="grid min-w-0 grid-cols-[26px_minmax(0,1fr)_auto] items-center gap-2 rounded-sm border border-emerald-500/60 bg-emerald-500/10 p-2.5 text-[11px] text-[var(--tg-fg)] md:text-[12px]">
            <span className="text-[10px] text-[var(--tg-fg-faint)]">#1</span>
            <strong className="font-medium [overflow-wrap:anywhere]">
              Counterproof Sanctions Screener
              <small className="mt-[3px] block text-[10px] font-normal leading-[1.45] text-[var(--tg-fg-dim)]">
                Ranked first among 18 providers · round 2052
              </small>
            </strong>
            <span className="whitespace-nowrap text-[10px] text-emerald-500 [[data-tg-theme=light]_&]:text-emerald-700">1 / 18</span>
          </div>
          <div className="mt-2 rounded-sm border border-[var(--tg-line)] bg-[var(--tg-bg)] px-3 py-2.5">
            <div className="flex justify-between gap-2 text-[11px] text-[var(--tg-fg-dim)]">
              <span>Other ranked providers</span>
              <span>{OTHER_PROVIDERS}</span>
            </div>
            {/* A highlight sweeps across the field: every provider is being measured */}
            <div
              aria-hidden
              className="mt-2 grid gap-[3px]"
              style={{ gridTemplateColumns: `repeat(${OTHER_PROVIDERS}, 1fr)` }}
            >
              {Array.from({ length: OTHER_PROVIDERS }, (_, i) => (
                <i
                  key={i}
                  style={{ animationDelay: `${i * 120}ms` }}
                  className="tg-line-chase h-1.5 rounded-[1px] bg-[var(--tg-line-strong)]"
                />
              ))}
            </div>
          </div>
        </div>

        <div>
          <BoardTitle>Invoice-to-ledger reconciliation</BoardTitle>
          <div className="grid min-w-0 grid-cols-[26px_minmax(0,1fr)_auto] items-center gap-2 rounded-sm border border-[var(--tg-line)] bg-[var(--tg-bg)] p-2.5 text-[11px] text-[var(--tg-fg)] md:text-[12px]">
            <span className="text-[10px] text-[var(--tg-fg-faint)]">#2</span>
            <strong className="font-medium [overflow-wrap:anywhere]">
              Praman · provider #5289
              <small className="mt-[3px] block text-[10px] font-normal leading-[1.45] text-[var(--tg-fg-dim)]">
                Epoch 2107 · evaluation score
              </small>
            </strong>
            <span className="whitespace-nowrap text-[10px] text-emerald-500 [[data-tg-theme=light]_&]:text-emerald-700">0.9986</span>
          </div>
        </div>
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-1.5 text-[10px] leading-[1.5] text-[var(--tg-fg-dim)]">
        {CYCLE.map((step, i) => (
          <div key={step} className="contents">
            {i > 0 ? <FlowArrow /> : null}
            <span
              style={{ animationDelay: `${i * 800}ms` }}
              className="tg-chase flex-1 rounded-sm border border-[var(--tg-line)] bg-[var(--tg-bg)] px-1 py-[7px] text-center"
            >
              {step}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-3 border-t border-[var(--tg-line)] pt-3.5 text-[10px] leading-[1.5] text-[var(--tg-fg-dim)]">
        <span className="flex-1 basis-[220px]">
          Builder-reported rankings from different tasks and evaluation periods.
        </span>
        <a
          href="https://anjoman.ai/dashboard/explore"
          target="_blank"
          rel="noreferrer"
          className="shrink-0 border-b border-[var(--tg-line)] pb-0.5 text-[var(--tg-fg)] no-underline"
        >
          Current rankings ↗
        </a>
      </div>
    </div>
  );
}

export function Ranking() {
  return (
    <Section id="ranking">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] md:gap-16">
        <div className="md:order-2">
          <SectionHeading
            lede={
              <>
                Specialists can outperform even the most powerful general-purpose AI
                models on specific tasks. But finding the best specialist requires
                measuring performance at the task level, rather than overall model
                performance.
                <br />
                <br />
                Telegraph independently evaluates and ranks specialist models, APIs,
                datasets and tools for individual tasks, automatically routing each
                request to the best-performing available provider.
                <br />
                <br />
                As better specialists emerge, your application benefits
                automatically, without changing your integration.
              </>
            }
          >
            The right intelligence for every task.
          </SectionHeading>
          <Reveal delay={250} className="mt-8">
            <CtaButton
              href="https://anjoman.ai/dashboard/explore"
              target="_blank"
              variant="themed"
              className="hover:!animate-none"
            >
              Explore rankings
            </CtaButton>
          </Reveal>
        </div>

        <Reveal delay={150} className="md:order-1">
          <Rankings />
        </Reveal>
      </div>
    </Section>
  );
}
