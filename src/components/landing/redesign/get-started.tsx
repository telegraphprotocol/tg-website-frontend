import Link from "next/link";
import { ArrowUpRight, Gauge, Plug, type LucideIcon } from "lucide-react";
import { Reveal } from "../fx/reveal";
import { CtaButton } from "../cta-button";
import { Section, SectionHeading } from "./shared";

type Item = {
  label: string;
  text: string;
  who: string;
  href: string;
  icon: LucideIcon;
};

// The two ways to put intelligence on the network, side by side
const SUPPLY_SIDE: Item[] = [
  {
    label: "Supply",
    text: "Become a provider",
    who: "Providers",
    href: "https://integrate.telegraphprotocol.com/register?mode=hash",
    icon: Plug,
  },
  {
    label: "Evaluate",
    text: "Build an evaluator",
    who: "Evaluators",
    href: "https://integrate.telegraphprotocol.com/wasm",
    icon: Gauge,
  },
];

const cardBase =
  "group flex h-full flex-col rounded-md border text-left no-underline transition-all duration-200 hover:-translate-y-0.5";

const outlineBtn =
  "inline-flex items-center whitespace-nowrap rounded-sm border border-[var(--tg-line-strong)] px-[18px] py-[11px] text-[14px] font-medium leading-none text-[var(--tg-fg)] no-underline transition-colors hover:bg-[var(--tg-line)]";

function Tag({ children }: { children: string }) {
  return (
    <span className="rounded-full border border-[var(--tg-line-strong)] bg-[var(--tg-bg)] px-3 py-1 text-[11px] text-[var(--tg-fg-dim)]">
      {children}
    </span>
  );
}

function Card({ item }: { item: Item }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cardBase} min-h-[170px] border-[var(--tg-line-strong)] bg-[var(--tg-surface)] p-6 hover:bg-[var(--tg-surface-hi)]`}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-bg)]">
        <Icon className="h-[18px] w-[18px] text-[var(--tg-fg)]" />
      </span>
      <h3 className="m-0 mt-5 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">
        {item.label}
      </h3>
      <p className="m-0 mt-2 text-[17px] leading-[1.4] text-[var(--tg-fg)]">
        {item.text}
      </p>
      <div className="mt-auto flex items-center justify-between pt-5">
        <Tag>{item.who}</Tag>
        <ArrowUpRight className="h-4 w-4 text-[var(--tg-fg-dim)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--tg-fg)]" />
      </div>
    </Link>
  );
}

export function GetStarted() {
  return (
    <Section>
      <SectionHeading lede="One integration. Pay per request. Avoid maintaining a separate connection to every specialist, and control consumption through the intelligence you request.">
        Build with Telegraph.
      </SectionHeading>

      <Reveal delay={200}>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <CtaButton
            href="https://anjoman.ai/"
            target="_blank"
            variant="themed"
            className="hover:!animate-none"
          >
            Buy intelligence
          </CtaButton>
          <Link href="mailto:info@telegraphprotocol.com" className={outlineBtn}>
            Contact team
          </Link>
          <Link
            href="https://anjoman.ai/docs"
            target="_blank"
            rel="noopener noreferrer"
            className={outlineBtn}
          >
            Read the docs
          </Link>
        </div>
      </Reveal>

      <div className="mt-14">
        <Reveal>
          <span className="mb-5 block text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">
            Have intelligence to offer?
          </span>
        </Reveal>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {SUPPLY_SIDE.map((item, i) => (
            <Reveal key={item.label} delay={(i + 1) * 100} className="h-full">
              <Card item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
