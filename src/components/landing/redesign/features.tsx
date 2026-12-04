import { Blocks, Eye, Plug, Receipt } from "lucide-react";
import Link from "next/link";
import { CtaButton } from "../cta-button";
import { Reveal } from "../fx/reveal";
import { Section, SectionHeading } from "./shared";

const FEATURES = [
  {
    eyebrow: "Integration",
    icon: Plug,
    title: "2,000+ providers. One integration.",
    body: "Connect your existing app, agent or model to the marketplace via API or MCP.",
  },
  {
    eyebrow: "Capability",
    icon: Blocks,
    title: "Add new capabilities as you grow.",
    body: "Access new specialist models, APIs, datasets and tools as they join the marketplace, without integrating each one separately.",
  },
  {
    eyebrow: "Spending",
    icon: Receipt,
    title: "Pay for what you use.",
    body: "Pay per request and track your usage and billing in one place.",
  },
  {
    eyebrow: "Transparency",
    icon: Eye,
    title: "Know where your intelligence comes from.",
    body: "See how providers rank, who answered your requests and what each request cost. Providers compete on independently measured performance.",
  },
];

export function Features() {
  return (
    <Section id="also">
      <SectionHeading>Everything you need.</SectionHeading>

      {/* The 1px gap shows the background through, drawing the dividers at every breakpoint */}
      <Reveal delay={150} className="mt-8">
        <div className="grid gap-px overflow-hidden rounded-sm border border-[var(--tg-line)] bg-[var(--tg-line)] md:grid-cols-2 xl:grid-cols-4">
          {FEATURES.map(({ eyebrow, icon: Icon, title, body }, i) => (
            <div
              key={eyebrow}
              className="relative min-w-0 bg-[var(--tg-surface)] px-6 py-6 xl:px-5"
            >
              {/* Top edge lights up card by card */}
              <div
                aria-hidden
                style={{ animationDelay: `${i * 500}ms` }}
                className="tg-line-chase absolute inset-x-0 top-0 h-px bg-[var(--tg-line-strong)]"
              />
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.13em] text-[var(--tg-fg-faint)]">
                  {eyebrow}
                </span>
                <Icon aria-hidden className="h-4 w-4 text-[var(--tg-fg-dim)]" />
              </div>
              <h3 className="m-0 mb-3 text-balance text-[18px] font-medium leading-[1.3] text-[var(--tg-fg)] md:text-[20px] xl:text-[18px]">
                {title}
              </h3>
              <p className="m-0 text-[13px] leading-[1.7] text-[var(--tg-fg-dim)]">
                {body}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={250} className="mt-6 flex flex-wrap items-center gap-3">
        <CtaButton
          href="https://anjoman.ai/docs"
          target="_blank"
          variant="themed"
          className="hover:!animate-none"
        >
          Read the docs
        </CtaButton>
        <Link
          href="#closing"
          className="inline-flex items-center whitespace-nowrap rounded-sm border border-[var(--tg-line-strong)] px-[18px] py-[11px] text-[14px] font-medium leading-none text-[var(--tg-fg)] no-underline transition-all hover:bg-[var(--tg-line)]"
        >
          Talk to the team
        </Link>
      </Reveal>
    </Section>
  );
}
