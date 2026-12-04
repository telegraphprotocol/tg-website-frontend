import { CtaButton } from "../cta-button";
import { Reveal } from "../fx/reveal";
import { Section, SectionHeading } from "./shared";

const EXAMPLES = [
  {
    question: "Is this wallet address on a sanctions list?",
    source: "Sanctions records",
    detail: "Address matches and evidence",
  },
  {
    question: "What will this order cost to import?",
    source: "Trade & pricing data",
    detail: "Exchange rates and duties",
  },
  {
    question: "Is this package vulnerable?",
    source: "Security advisories",
    detail: "Known vulnerabilities",
  },
];

// Each row lights question then source in turn, then hands off to the next row
const STEP_MS = 270;
const ROW_MS = STEP_MS * 3;

function Examples() {
  return (
    <div className="w-full max-w-[560px] rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-4 md:p-[22px]">
      <div className="flex items-start justify-between gap-3 pb-3 text-[11px] text-[var(--tg-fg-dim)]">
        <span>The right intelligence for the job</span>
        <span className="text-[10px] uppercase tracking-[0.13em] text-[var(--tg-fg-faint)]">
          Examples
        </span>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_28px_minmax(0,1fr)] gap-x-2 pb-2 text-[10px] uppercase tracking-[0.055em] text-[var(--tg-fg-faint)] md:gap-x-3">
        <span>Your question</span>
        <span />
        <span>Specialist intelligence</span>
      </div>

      <div className="grid gap-[9px]">
        {EXAMPLES.map(({ question, source, detail }, i) => (
          <div
            key={source}
            className="grid grid-cols-[minmax(0,1fr)_28px_minmax(0,1fr)] items-stretch gap-x-2 md:gap-x-3"
          >
            <div
              style={{ animationDelay: `${i * ROW_MS}ms` }}
              className="tg-chase flex min-h-16 items-center rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-bg)] px-2.5 py-3 text-[11px] leading-[1.5] text-[var(--tg-fg)] [overflow-wrap:anywhere] md:text-[12px]"
            >
              {question}
            </div>
            {/* Dashes flow from the question into the specialist */}
            <div className="relative flex items-center">
              <div className="tg-flow-x h-px w-[calc(100%-7px)]" />
              <span
                aria-hidden
                className="absolute right-0 top-1/2 -translate-y-1/2 border-y-[4px] border-l-[7px] border-y-transparent border-l-[var(--tg-fg-dim)]"
              />
            </div>
            <div
              style={{ animationDelay: `${i * ROW_MS + STEP_MS * 2}ms` }}
              className="tg-chase flex min-h-16 flex-col justify-center rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-bg)] px-2.5 py-3 text-[11px] leading-[1.5] text-[var(--tg-fg)] [overflow-wrap:anywhere] md:text-[12px]"
            >
              {source}
              <em className="mt-0.5 text-[9px] not-italic text-[var(--tg-fg-faint)] md:text-[10px]">
                {detail}
              </em>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-3.5 text-[10px] leading-[1.6] text-[var(--tg-fg-dim)]">
        Each task has its own ranking.
      </div>
    </div>
  );
}

export function Advantage() {
  return (
    <Section id="advantage">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] md:gap-16">
        <div>
          <SectionHeading lede="Get the right intelligence for each task. A specialist model, dataset or dedicated tool can often deliver more accurate answers at a lower cost than a general-purpose AI model. When an answer comes directly from a reliable source, there is less room for hallucinations.">
            Better intelligence. Lower cost. Fewer hallucinations.
          </SectionHeading>
          <Reveal delay={250} className="mt-8">
            <CtaButton
              href="https://anjoman.ai/"
              target="_blank"
              variant="themed"
              className="hover:!animate-none"
            >
              Try Anjoman
            </CtaButton>
          </Reveal>
        </div>

        <Reveal delay={150} className="md:justify-self-end">
          <Examples />
        </Reveal>
      </div>
    </Section>
  );
}
