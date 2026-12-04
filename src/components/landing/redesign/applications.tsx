import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { CtaButton } from "../cta-button";
import { Reveal } from "../fx/reveal";
import { Section, SectionHeading } from "./shared";

const APPS = [
  {
    name: "Truvian Shield",
    href: "https://truvian.xyz/",
    image: "/images/landing/apps/truvian-shield.jpg",
    alt: "Truvian Shield commercial assessment interface",
    proof: "Sanctioned counterparty rejected",
    proofDetail: "The builder reported rejecting Garantex based on OFAC evidence.",
    copy: "Check counterparties, sanctions and transaction risks before committing funds.",
  },
  {
    name: "Triad",
    href: "https://triad-five-steel.vercel.app/",
    image: "/images/landing/apps/triad.jpg",
    alt: "Triad payment change investigation interface",
    proof: "0/20 fraudulent releases",
    proofDetail:
      "Compared with 11 out of 20 for the baseline in a builder-reported controlled benchmark.",
    copy: "Check changes to payment instructions and hold suspicious payments before money moves.",
  },
  {
    name: "Supplier Buyer Check",
    href: "https://supplier-buyer-check.vercel.app/",
    image: "/images/landing/apps/supplier-buyer-check.jpg",
    alt: "Supplier Buyer Check procurement interface",
    proof: "$24,000 deposit blocked",
    proofDetail: "The builder reported blocking a simulated deposit to a sanctioned supplier.",
    copy: "Verify suppliers before committing to orders, paying deposits or accepting deliveries.",
  },
];

const MORE = [
  { name: "Northstar", use: "trade profitability", href: "https://northstar.16-192-237-212.sslip.io" },
  { name: "Ballast", use: "mining economics", href: "https://ballast-app.up.railway.app/" },
  { name: "MONEY OWED", use: "SLA service credits", href: "https://moneyowed.vercel.app/" },
  { name: "Scam Shield", use: "scam detection", href: "https://scam-shield-rouge.vercel.app/" },
];

export function Applications() {
  return (
    <Section id="applications">
      <SectionHeading lede="Independent developers use Telegraph to build products for payment protection, international trade, mining and more. Here are some of their results.">
        150+ applications built on Telegraph.
      </SectionHeading>

      <Reveal delay={200} className="mt-10">
        <div className="grid gap-4 md:grid-cols-3">
          {APPS.map((app) => (
            <a
              key={app.name}
              href={app.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-0 flex-col overflow-hidden rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] no-underline transition-colors hover:border-[var(--tg-line-strong)]"
            >
              {/* Screenshots are 1100×894: the frame matches, so they fill the card width.
                  A slight scale crops the 2px light border baked into two of them. */}
              <div className="relative aspect-[1100/894] overflow-hidden border-b border-[var(--tg-line)] bg-[var(--tg-surface-strong)]">
                <Image
                  src={app.image}
                  alt={app.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="scale-[1.008] object-cover transition-transform duration-500 group-hover:scale-[1.048]"
                />
              </div>
              <div className="grid gap-1.5 border-b border-[var(--tg-line)] px-[18px] py-4 md:min-h-[120px]">
                <strong className="text-[17px] font-medium leading-[1.4] text-[var(--tg-fg)]">
                  {app.proof}
                </strong>
                <small className="text-[11px] leading-[1.65] text-[var(--tg-fg-dim)]">
                  {app.proofDetail}
                </small>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-[18px]">
                <h3 className="m-0 text-[16px] font-normal text-[var(--tg-fg)] [overflow-wrap:anywhere]">
                  {app.name}
                </h3>
                <p className="m-0 text-[13px] leading-[1.7] text-[var(--tg-fg-dim)]">
                  {app.copy}
                </p>
                <span className="mt-auto flex items-center gap-2 pt-3 text-[13px] font-medium text-[var(--tg-fg)]">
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

        <p className="m-0 mt-3.5 text-[12px] leading-[1.8] text-[var(--tg-fg-dim)]">
          Explore more:{" "}
          {MORE.map((app, i) => (
            <span key={app.name}>
              {i > 0 ? " · " : null}
              <a
                href={app.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--tg-fg-dim)] underline underline-offset-[3px] hover:text-[var(--tg-fg)]"
              >
                {app.name} · {app.use}
              </a>
            </span>
          ))}
        </p>

        <CtaButton
          href="https://anjoman.ai/dashboard/apps"
          target="_blank"
          variant="themed"
          className="mt-6 hover:!animate-none"
        >
          See all apps
        </CtaButton>
      </Reveal>
    </Section>
  );
}
