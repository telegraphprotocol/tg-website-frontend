import { CtaButton } from "../cta-button";
import { Reveal } from "../fx/reveal";
import { Section, SectionHeading } from "./shared";

const SOURCES = ["Specialized model", "API", "Dataset", "Tool"];

const node =
  "flex min-h-[42px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-sm border bg-[var(--tg-bg)] px-1 py-2.5 text-center text-[11px] leading-[1.4] text-[var(--tg-fg)] [overflow-wrap:anywhere] md:px-2.5 md:py-3 md:text-[13px]";
const note = "text-[9px] not-italic text-[var(--tg-fg-faint)] md:text-[10px]";

function Arrow() {
  return (
    <div aria-hidden className="relative flex items-center">
      <div className="tg-flow-x h-px w-[calc(100%-7px)]" />
      <span className="absolute right-0 top-1/2 -translate-y-1/2 border-y-[4px] border-l-[7px] border-y-transparent border-l-[var(--tg-fg-dim)]" />
    </div>
  );
}

function Examples() {
  return (
    <div className="w-full max-w-[560px] rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-4 md:p-[22px]">
      <div
        role="img"
        aria-label="Your request, for example: is this message a scam, goes to Telegraph, which picks the best source for it: a specialized model, API, dataset or tool."
        className="grid grid-cols-[minmax(0,1.2fr)_14px_minmax(0,1.1fr)_14px_minmax(0,1.2fr)] items-center gap-[5px] md:grid-cols-[minmax(0,1.2fr)_26px_minmax(0,1.2fr)_26px_minmax(0,1.05fr)] md:gap-2"
      >
        <div className={`${node} border-[var(--tg-line-strong)]`}>
          Your request
          <em className={note}>&quot;Is this message a scam?&quot;</em>
        </div>
        <Arrow />
        <div className={`${node} border-[var(--tg-fg)] md:py-[18px]`}>
          Telegraph
          <em className={note}>Finds the right intelligence for your request</em>
        </div>
        <Arrow />
        <div className="grid gap-2">
          {SOURCES.map((source) => (
            <div key={source} className={`${node} border-[var(--tg-line-strong)]`}>
              {source}
            </div>
          ))}
        </div>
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
