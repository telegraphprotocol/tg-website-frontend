import { CtaButton } from "../cta-button";
import { Reveal } from "../fx/reveal";
import { Section, SectionHeading } from "./shared";

const RANKS = [
  { rank: "#1", name: "Sanctions specialist", kind: "Specialist" },
  { rank: "#2", name: "Blockchain analytics specialist", kind: "Specialist" },
  { rank: "#3", name: "Large general model", kind: "General model" },
];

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
        <span>One task, one ranking</span>
        <span className="text-[10px] uppercase leading-[1.5] tracking-[0.06em] text-[var(--tg-fg-faint)]">
          Illustration
        </span>
      </div>

      <div>
        <BoardTitle>Sanctions check</BoardTitle>
        <div className="grid gap-[7px]">
          {RANKS.map(({ rank, name, kind }, i) => (
            <div
              key={rank}
              className={`grid min-w-0 grid-cols-[26px_minmax(0,1fr)_auto] items-center gap-2 rounded-sm border p-2.5 text-[11px] md:text-[12px] ${
                i === 0
                  ? "border-emerald-500/60 bg-emerald-500/10 text-[var(--tg-fg)]"
                  : i === RANKS.length - 1
                    ? "border-dashed border-[var(--tg-line)] bg-[var(--tg-bg)] text-[var(--tg-fg-faint)]"
                    : "border-[var(--tg-line)] bg-[var(--tg-bg)] text-[var(--tg-fg)]"
              }`}
            >
              <span className="text-[10px] text-[var(--tg-fg-faint)]">{rank}</span>
              <strong className="font-medium [overflow-wrap:anywhere]">{name}</strong>
              <span
                className={`whitespace-nowrap text-[10px] ${
                  i === 0
                    ? "text-emerald-500 [[data-tg-theme=light]_&]:text-emerald-700"
                    : "text-[var(--tg-fg-faint)]"
                }`}
              >
                {kind}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-[var(--tg-line)] pt-3.5 text-[10px] leading-[1.5] text-[var(--tg-fg-dim)]">
        <i aria-hidden className="h-[7px] w-[7px] shrink-0 rounded-full bg-emerald-500" />
        Your request goes to #1. Rankings are earned by performance.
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
            lede="Ask who is best at everything, and a large general model wins. Ask who is best at checking one wallet against sanctions lists, and a specialist wins. But finding the best specialist requires measuring performance at the task level, rather than overall model performance."
          >
            A specialist beats a general model on its own task.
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
