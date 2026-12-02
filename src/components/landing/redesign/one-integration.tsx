import { ArrowRight, Brain, Database, Plug, Wrench } from "lucide-react";
import Link from "next/link";
import { Reveal } from "../fx/reveal";
import { Section, SectionHeading } from "./shared";

const TYPES = [
  { label: "Models", icon: Brain },
  { label: "APIs", icon: Plug },
  { label: "Datasets", icon: Database },
  { label: "Tools", icon: Wrench },
];

function Diagram() {
  return (
    <div
      role="img"
      aria-label="One Telegraph integration connects to four types of intelligence: models, APIs, datasets and tools"
      className="w-full max-w-[560px] rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-5 md:p-6"
    >
      {/* No grid gap: cell padding spaces the cards, so each connector cell spans
          exactly column centre to column centre and the lines meet. */}
      <div className="grid grid-cols-4">
        {TYPES.map(({ label, icon: Icon }, i) => (
          <div key={label}>
            <div className="px-1 md:px-1.5">
              <div
                style={{ animationDelay: `${i * 150}ms` }}
                className="tg-chase flex flex-col items-center gap-2 rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-bg)] px-1 py-3.5 md:py-4"
              >
                <Icon className="h-[18px] w-[18px] text-[var(--tg-fg-dim)]" />
                <span className="text-[11px] text-[var(--tg-fg)] md:text-[12px]">
                  {label}
                </span>
              </div>
            </div>
            <div className="relative h-7">
              {/* Dashes travel down from the card, then along the bar toward the centre */}
              <div className="tg-flow-y absolute inset-y-0 left-1/2 w-px -translate-x-1/2" />
              <div
                className={`tg-flow-x absolute bottom-0 h-px ${
                  i === 0
                    ? "left-1/2 right-0"
                    : i === TYPES.length - 1
                      ? "left-0 right-1/2 -scale-x-100"
                      : i < TYPES.length / 2
                        ? "left-0 right-0"
                        : "left-0 right-0 -scale-x-100"
                }`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="tg-flow-y mx-auto h-5 w-px" />

      <div className="mx-auto max-w-[200px] rounded-sm border border-[var(--tg-fg)] bg-[var(--tg-bg)] px-3 py-3 text-center">
        <strong className="block text-[14px] font-medium text-[var(--tg-fg)]">
          Telegraph
        </strong>
        <div className="mt-2 flex items-center justify-center gap-1.5">
          {["One API", "MCP"].map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-[var(--tg-line-strong)] px-2 py-0.5 text-[10px] text-[var(--tg-fg-dim)]"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto h-9 w-px">
        <div className="tg-flow-y absolute inset-0" />
        <span
          aria-hidden
          className="absolute bottom-0 left-1/2 -translate-x-1/2 border-x-[4px] border-t-[7px] border-x-transparent border-t-[var(--tg-fg-dim)]"
        />
      </div>

      <div className="mx-auto max-w-[200px] rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-bg)] px-3 py-3 text-center text-[12px] text-[var(--tg-fg)]">
        Your app or agent
      </div>
    </div>
  );
}

export function OneIntegration() {
  return (
    <Section id="access">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] md:gap-16">
        <div>
          <SectionHeading lede="Connect once by API or MCP. Use specialist intelligence without managing a separate vendor or integration for every task. Pay per request.">
            Everything you need.
            <br />
            One integration.
          </SectionHeading>
          <Reveal delay={250} className="mt-8">
            <Link
              href="https://anjoman.ai/docs"
              target="_blank"
              className="group inline-flex items-center gap-2.5 rounded-sm border border-[var(--tg-line-strong)] px-[18px] py-[11px] text-[14px] font-medium leading-none text-[var(--tg-fg)] no-underline transition-colors hover:bg-[var(--tg-line)]"
            >
              Explore the API
              <ArrowRight
                aria-hidden
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={150} className="md:justify-self-end">
          <Diagram />
        </Reveal>
      </div>
    </Section>
  );
}
