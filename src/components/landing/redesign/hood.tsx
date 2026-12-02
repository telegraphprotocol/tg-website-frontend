import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Section, SectionHeading } from "./shared";

const specs: {
  heading: string;
  text: string;
  link?: { label: string; href: string };
}[] = [
  {
    heading: "Evaluation and ranking",
    text: "Providers are measured and ranked for individual tasks, independently of buyer requests. A provider can lead one task and rank differently for another.",
  },
  {
    heading: "Open supply and verification",
    text: "Providers compete on performance. Evaluators compete to improve the measurement standard. The validator architecture is designed to support independently verifiable evaluation and consensus.",
  },
  {
    heading: "Network economics",
    text: "Buyers pay for intelligence per request in USDC. The protocol's MACHINA economics, settlement and incentives are described in the whitepaper.",
  },
  {
    heading: "Why quality matters",
    text: "Different models, data and tools can serve the same task with different quality. Continuous evaluation makes that supply comparable.",
    link: { label: "Read the thesis", href: "/why" },
  },
  {
    heading: "Participation",
    text: "Providers supply intelligence, evaluators improve measurement, and validators support network integrity.",
    link: { label: "Validator opportunity", href: "/node" },
  },
  {
    heading: "Network development",
    text: "Explore the network, protocol documentation and media for network progress and launch updates.",
    link: { label: "Media", href: "/media" },
  },
];

export function Hood() {
  return (
    <Section id="hood" className="border-b-0 bg-[var(--tg-surface)]">
      <details className="group/hood">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
          <div>
            <SectionHeading lede="For anyone who wants to go deeper. The full detail is in the whitepaper.">
              Under the Hood
            </SectionHeading>
          </div>
          <span
            aria-hidden
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-bg)] text-[var(--tg-fg)] transition-colors group-hover/hood:bg-[var(--tg-line)]"
          >
            <ChevronDown className="h-5 w-5 transition-transform duration-200 group-open/hood:rotate-180" />
          </span>
        </summary>

        <div className="mt-14">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {specs.map((spec, i) => (
            <div
              key={spec.heading}
              className="flex flex-col rounded-md border border-[var(--tg-line-strong)] bg-[var(--tg-bg)] p-6"
            >
              <span className="font-mono text-[11px] text-[var(--tg-fg-faint)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="m-0 mt-3 text-[16px] font-normal text-[var(--tg-fg)]">
                {spec.heading}
              </h3>
              <p className="m-0 mt-2 text-[13px] leading-[1.7] text-[var(--tg-fg-dim)]">
                {spec.text}
              </p>
              {spec.link ? (
                <Link
                  href={spec.link.href}
                  className="group mt-auto inline-flex items-center gap-2 pt-4 text-[13px] font-medium text-[var(--tg-fg)] no-underline"
                >
                  {spec.link.label}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              ) : null}
            </div>
          ))}
        </div>

        <Link
          href="/whitepaper"
          className="group mt-8 inline-flex items-center gap-2.5 rounded-sm border border-[var(--tg-line-strong)] px-[18px] py-[11px] text-[14px] font-medium leading-none text-[var(--tg-fg)] no-underline transition-colors hover:bg-[var(--tg-line)]"
        >
          Read the whitepaper
          <ArrowRight
            aria-hidden
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
        </div>
      </details>
    </Section>
  );
}
