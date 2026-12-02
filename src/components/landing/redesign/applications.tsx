import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "../fx/reveal";
import { Section, SectionHeading } from "./shared";

const APPS = [
  {
    name: "Praman Desk",
    href: "https://praman-desk.vercel.app/",
    eyebrow: "Procurement controls",
    headline: "Check before release",
    detail: "Supplier checks · policy gates · evidence receipts",
    copy: "Check procurement and payment conditions before authorising a transaction.",
  },
  {
    name: "Triad",
    href: "https://triad-five-steel.vercel.app/",
    eyebrow: "Builder-reported benchmark",
    headline: "0 of 20",
    detail: "Fraud attempts released vs 11/20 baseline",
    copy: "Investigate changed payment instructions and hold suspicious releases.",
  },
  {
    name: "Supplier Buyer Check",
    href: "https://supplier-buyer-check.vercel.app/",
    eyebrow: "Supplier investigation",
    headline: "Check before deposit",
    detail: "Registry · sanctions · website · invoice",
    copy: "Investigate a supplier before paying a deposit or accepting delivery.",
  },
];

export function Applications() {
  return (
    <Section id="applications">
      <SectionHeading lede="Explore working applications for transaction risk, fraud prevention, supplier investigations and other commercial decisions.">
        Intelligence that solves real business problems.
      </SectionHeading>

      <Reveal delay={200}>
        <p className="m-0 mt-6 text-[14px] text-[var(--tg-fg-dim)]">
          <strong className="font-medium text-[var(--tg-fg)]">150+</strong>{" "}
          applications built on Telegraph.
        </p>
      </Reveal>

      <Reveal delay={250} className="mt-10">
        <div className="grid gap-4 md:grid-cols-3">
          {APPS.map((app) => (
            <a
              key={app.name}
              href={app.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] no-underline transition-colors hover:border-[var(--tg-line-strong)]"
            >
              <div className="flex min-h-[150px] flex-col justify-end gap-1.5 border-b border-[var(--tg-line)] bg-[var(--tg-bg)] p-5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">
                  {app.eyebrow}
                </span>
                <strong className="text-[22px] font-normal leading-[1.2] text-[var(--tg-fg)]">
                  {app.headline}
                </strong>
                <small className="text-[11px] leading-[1.5] text-[var(--tg-fg-dim)]">
                  {app.detail}
                </small>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="m-0 text-[16px] font-normal text-[var(--tg-fg)]">
                  {app.name}
                </h3>
                <p className="m-0 mt-2 text-[13px] leading-[1.7] text-[var(--tg-fg-dim)]">
                  {app.copy}
                </p>
                <span className="mt-auto flex items-center gap-2 pt-5 text-[13px] font-medium text-[var(--tg-fg)]">
                  Explore application
                  <ArrowRight
                    aria-hidden
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </div>
            </a>
          ))}
        </div>

        <Link
          href="https://anjoman.ai/dashboard/apps"
          target="_blank"
          className="group mt-8 inline-flex items-center gap-2.5 rounded-sm border border-[var(--tg-line-strong)] px-[18px] py-[11px] text-[14px] font-medium leading-none text-[var(--tg-fg)] no-underline transition-colors hover:bg-[var(--tg-line)]"
        >
          Discover more
          <ArrowRight
            aria-hidden
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </Reveal>
    </Section>
  );
}
