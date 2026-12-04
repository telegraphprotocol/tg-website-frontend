import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { CtaButton } from "../cta-button";
import { Reveal } from "../fx/reveal";
import { AppSlider } from "./app-slider";
import { Section, SectionHeading } from "./shared";

const APPS = [
  {
    company: null,
    name: "Gold Rush",
    href: "https://oathcastcourt.duckdns.org/gold-rush",
    image: "/images/landing/use-cases/gold-rush.png",
    alt: "Gold Rush map of historical gold workings in Queensland",
    headline: "Discover overlooked gold mining opportunities.",
    copy: "Turn decades of fragmented geological records into actionable mining intelligence. Investigate historical mines, understand why they closed and identify opportunities worth exploring today.",
  },
  {
    company: "Alibaba",
    name: "Praman Desk",
    href: "https://praman-desk.vercel.app/",
    image: "/images/landing/use-cases/praman-desk.png",
    alt: "Praman Desk delivery verification interface",
    headline: "Trade with confidence, anywhere in the world.",
    copy: "Verify suppliers, assess commercial risks and check whether deliveries meet agreed terms before releasing payments. Give businesses greater confidence when trading with unfamiliar suppliers.",
  },
  {
    company: "NVIDIA",
    name: "Dependency.Guard",
    href: "https://adversarialeval.vercel.app/dependency-guard",
    image: "/images/landing/use-cases/dependency-guard.png",
    alt: "Dependency.Guard package security interface",
    headline: "Make autonomous software development safer.",
    copy: "Give applications and AI agents the specialist intelligence to identify vulnerable software before installation, reducing security risks as autonomous software development scales.",
  },
  {
    company: "Tencent",
    name: "MONEY OWED",
    href: "https://moneyowed.38-49-216-59.sslip.io/check/a4lYkfBx",
    image: "/images/landing/use-cases/money-owed.png",
    alt: "MONEY OWED supplier monitoring interface",
    headline: "Recover revenue hiding in your supplier contracts.",
    copy: "Continuously monitor supplier performance and contractual obligations to uncover unclaimed refunds, missed service credits and money your business is owed.",
  },
  {
    company: "ByteDance",
    name: "AdversarialEval Creative QA",
    href: "https://adversarialeval.vercel.app/",
    image: "/images/landing/use-cases/creative-qa.png",
    alt: "AdversarialEval overview interface",
    headline: "Scale AI-generated advertising without compromising brand trust.",
    copy: "Independently check AI-generated advertisements against actual product information, pricing and campaign requirements. Catch misleading claims before they reach customers.",
  },
  {
    company: "Virtuals",
    name: "Truvian Shield",
    href: "https://truvian.xyz/",
    image: "/images/landing/apps/truvian-shield.jpg",
    alt: "Truvian Shield commercial assessment interface",
    headline: "Turn autonomous agents into businesses.",
    copy: "Build agents that sell specialist intelligence, purchase the expertise they need from other providers and generate revenue through autonomous commercial transactions.",
  },
];

const MORE = [
  { name: "Northstar", use: "trade profitability", href: "https://northstar.16-192-237-212.sslip.io" },
  { name: "Ballast", use: "mining economics", href: "https://ballast-app.up.railway.app/" },
  { name: "Scam Shield", use: "scam detection", href: "https://scam-shield-rouge.vercel.app/" },
];

export function Applications() {
  return (
    <Section id="applications">
      <SectionHeading lede="Independent developers use Telegraph to build products for payment protection, international trade, mining and more. Here are some of their results.">
        150+ applications built on Telegraph.
      </SectionHeading>

      <Reveal delay={200} className="mt-10">
        <AppSlider>
          {APPS.map((app) => (
            <div
              key={app.name}
              className="group relative row-span-4 snap-start grid min-w-0 grid-rows-subgrid gap-0 overflow-hidden rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--tg-line-strong)]"
            >
              {/* Top edge lights up on hover */}
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 z-10 h-px bg-[var(--tg-fg)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              {/* Screenshots are 1100×894: the frame matches, so they fill the card width */}
              <div className="relative aspect-[1100/894] overflow-hidden border-b border-[var(--tg-line)] bg-[var(--tg-surface-strong)]">
                <Image
                  src={app.image}
                  alt={app.alt}
                  fill
                  sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="grid content-start gap-1.5 px-[18px] pb-3.5 pt-4">
                {app.company ? (
                  <span className="text-[11px] uppercase tracking-[0.08em] text-[var(--tg-fg-faint)]">
                    {app.company}
                  </span>
                ) : null}
                <h3 className="m-0 text-[16px] font-normal text-[var(--tg-fg)] [overflow-wrap:anywhere]">
                  {app.name}
                </h3>
              </div>
              <div className="border-y border-[var(--tg-line)] px-[18px] py-4">
                <strong className="text-[20px] font-medium leading-[1.3] text-[var(--tg-fg)]">
                  {app.headline}
                </strong>
              </div>
              <div className="flex flex-col gap-2 p-[18px]">
                <p className="m-0 text-[13px] leading-[1.7] text-[var(--tg-fg-dim)]">
                  {app.copy}
                </p>
                <div className="mt-auto pt-4">
                  <a
                    href={app.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center justify-between rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-bg)] px-3.5 py-2.5 text-[13px] font-medium text-[var(--tg-fg)] no-underline transition-colors hover:bg-[var(--tg-line)]"
                  >
                    Explore application
                    <ArrowRight
                      aria-hidden
                      className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                    />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </AppSlider>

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
