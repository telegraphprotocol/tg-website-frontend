import { ArrowRight } from "lucide-react";
import Image from "next/image";
import type { ComponentType } from "react";
import { SiAlibabadotcom, SiBytedance, SiNvidia, SiTencentqq } from "react-icons/si";
import { CtaButton } from "../cta-button";
import { Reveal } from "../fx/reveal";
import { AppSlider } from "./app-slider";
import { Section, SectionHeading } from "./shared";

// Virtuals mark (from virtuals.io), redrawn in currentColor
function VirtualsLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 25 16" fill="currentColor" className={className} aria-hidden>
      <path
        fillRule="evenodd"
        d="M16.9188 8.58905C18.884 7.90331 20.736 6.73326 22.1515 5.4629L22.1526 5.46504C22.2077 5.41349 22.2418 5.34343 22.2482 5.26837C22.2546 5.19331 22.2329 5.11855 22.1872 5.05848C22.1416 4.99841 22.0753 4.95728 22.0011 4.943C21.9268 4.92873 21.8499 4.94233 21.7851 4.98117C20.3652 5.83011 18.7982 6.50217 17.1918 6.91238C17.2397 6.30147 17.2296 5.68669 17.1507 5.07538C16.9691 3.71799 16.5081 2.36168 15.5496 1.32865C14.488 0.154323 12.7451 -0.284584 11.2407 0.185362C9.43339 0.722749 7.9269 2.35097 7.86888 4.29391C7.79581 6.85239 10.1791 8.93772 12.6043 9.17216C12.8872 9.2031 13.1726 9.21818 13.4596 9.21855C13.0124 10.1958 12.4321 11.1294 11.8112 11.9939C9.90442 8.84861 7.04591 6.27247 3.64812 4.86342C2.8568 4.52864 2.03637 4.2667 1.19712 4.08089C0.911297 4.02201 0.639441 3.96956 0.337499 3.93637C0.264183 3.92945 0.190801 3.94889 0.130623 3.99118C0.0704461 4.03347 0.0274455 4.09582 0.00940102 4.16695C-0.00864343 4.23808 -0.000541923 4.3133 0.0322407 4.379C0.0650233 4.44469 0.120323 4.49653 0.188137 4.52514C2.08514 5.46315 3.82498 6.68802 5.34588 8.15626C7.3168 10.0524 8.86953 12.3368 9.90511 14.864C10.3618 15.9526 11.7941 16.3509 12.7526 15.6508C12.8998 15.5423 13.0342 15.4177 13.1534 15.2793C14.0127 14.3478 14.7692 13.3271 15.4099 12.2348C16.0645 11.1186 16.6037 9.87865 16.9188 8.58905ZM14.1293 7.29942C14.2794 6.65839 14.3539 6.00665 14.33 5.35049C14.2666 4.17295 13.8132 2.50941 12.4131 2.48371C11.2074 2.4698 10.0985 3.6088 10.4434 4.81846C10.954 6.58389 12.4787 7.2278 14.1293 7.29942Z"
      />
      <path d="M23.0831 4.2618C23.2067 4.83773 23.3969 5.20276 23.9524 5.1289C24.4295 5.06574 24.8228 4.58722 24.8228 4.10871C24.8228 3.6302 24.4274 3.32083 23.9524 3.39576C23.3496 3.49104 22.9821 3.79399 23.0831 4.2618Z" />
    </svg>
  );
}

const LOGOS: Record<string, ComponentType<{ className?: string }>> = {
  Alibaba: SiAlibabadotcom,
  NVIDIA: SiNvidia,
  Tencent: SiTencentqq,
  ByteDance: SiBytedance,
  Virtuals: VirtualsLogo,
};

const APPS = [
  {
    company: null,
    name: "Gold Rush",
    category: "Mining & Geological Intelligence",
    href: "https://oathcastcourt.duckdns.org/gold-rush",
    evidence: "https://github.com/fexx301/oathcast/blob/s2-gold-rush/docs/gold-rush.md",
    extra: null,
    image: "/images/landing/use-cases/gold-rush.png",
    alt: "Gold Rush map of historical gold workings in Queensland",
    metric: "8,132 historical gold workings mapped",
    headline: "Discover overlooked gold mining opportunities.",
    copy: "Turn decades of fragmented geological records into actionable mining intelligence. Investigate historical mines, understand why they closed and identify opportunities worth exploring today.",
  },
  {
    company: "Alibaba",
    name: "Praman Desk",
    category: "International Trade Assurance",
    href: "https://praman-desk.vercel.app/",
    evidence: "https://praman-desk.vercel.app/api/audit/case?case=po-ali-9021&format=html",
    extra: { label: "Watch demo", href: "https://praman-desk.vercel.app/praman-desk-walkthrough.mp4" },
    image: "/images/landing/use-cases/praman-desk.png",
    alt: "Praman Desk delivery verification interface",
    metric: "$20,000 payment discrepancy identified",
    headline: "Trade with confidence, anywhere in the world.",
    copy: "Verify suppliers, assess commercial risks and check whether deliveries meet agreed terms before releasing payments. Give businesses greater confidence when trading with unfamiliar suppliers.",
  },
  {
    company: "NVIDIA",
    name: "Dependency.Guard",
    category: "Software Security Intelligence",
    href: "https://adversarialeval.vercel.app/dependency-guard",
    evidence: "https://github.com/Ritapossible/AdversarialEval/blob/main/eval/reports/2026-11-29-nemotron-miner.md",
    extra: { label: "Watch demo", href: "https://x.com/RitaCryptoTips/status/2124809527354691608" },
    image: "/images/landing/use-cases/dependency-guard.png",
    alt: "Dependency.Guard package security interface",
    metric: "7.6× faster security assessments",
    headline: "Make autonomous software development safer.",
    copy: "Give applications and AI agents the specialist intelligence to identify vulnerable software before installation, reducing security risks as autonomous software development scales.",
  },
  {
    company: "Tencent",
    name: "MONEY OWED",
    category: "Enterprise Revenue Recovery",
    href: "https://moneyowed.38-49-216-59.sslip.io/check/a4lYkfBx",
    evidence: "https://github.com/Jennycruzy/moneyowed",
    extra: { label: "Showcase", href: "https://x.com/jennyoliver57/status/2126298275871420621" },
    image: "/images/landing/use-cases/money-owed.png",
    alt: "MONEY OWED supplier monitoring interface",
    metric: "17 software suppliers monitored",
    headline: "Recover revenue hiding in your supplier contracts.",
    copy: "Continuously monitor supplier performance and contractual obligations to uncover unclaimed refunds, missed service credits and money your business is owed.",
  },
  {
    company: "ByteDance",
    name: "AdversarialEval Creative QA",
    category: "Commercial Creative Intelligence",
    href: "https://adversarialeval.vercel.app/",
    evidence: "https://github.com/Ritapossible/AdversarialEval/blob/main/eval/reports/2026-11-29-creative-qa.md",
    extra: { label: "Showcase", href: "https://x.com/RitaCryptoTips/status/2127286847315341817" },
    image: "/images/landing/use-cases/creative-qa.png",
    alt: "AdversarialEval overview interface",
    metric: "9 invented advertising claims detected",
    headline: "Scale AI-generated advertising without compromising brand trust.",
    copy: "Independently check AI-generated advertisements against actual product information, pricing and campaign requirements. Catch misleading claims before they reach customers.",
  },
  {
    company: "Virtuals",
    name: "Truvian Shield",
    category: "Autonomous Commercial Intelligence",
    href: "https://truvian.xyz/",
    evidence: "https://github.com/mrnetwork0001/Truvian/blob/main/docs/COMMERCE.md",
    extra: { label: "Business ledger", href: "https://truvian.xyz/api/business" },
    image: "/images/landing/apps/truvian-shield.jpg",
    alt: "Truvian Shield commercial assessment interface",
    metric: "Real-USDC mainnet commerce demonstrated",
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
                {/* Ecosystem badge: the first thing the eye lands on */}
                {/* Fixed dark badge with a white ring: stands out on both light and dark screenshots */}
                {app.company ? (
                  <span className="absolute right-3 top-3 flex items-center gap-2 rounded-sm bg-neutral-950 px-3 py-1.5 text-[13px] font-bold uppercase leading-none tracking-[0.14em] text-white shadow-[0_4px_16px_rgba(0,0,0,0.45)] ring-2 ring-white/90">
                    {(() => {
                      const Logo = LOGOS[app.company];
                      return Logo ? <Logo className="h-4 w-4 shrink-0" /> : null;
                    })()}
                    {app.company}
                  </span>
                ) : null}
              </div>
              <div className="grid content-start gap-1.5 px-[18px] pb-3.5 pt-4">
                <h3 className="m-0 text-[16px] font-normal text-[var(--tg-fg)] [overflow-wrap:anywhere]">
                  {app.name}
                </h3>
                <span className="text-[11px] uppercase tracking-[0.08em] text-[var(--tg-fg-faint)]">
                  {app.category}
                </span>
              </div>
              <div className="border-y border-[var(--tg-line)] px-[18px] py-4">
                <strong className="text-[20px] font-medium leading-[1.3] text-emerald-500 [[data-tg-theme=light]_&]:text-emerald-700">
                  {app.metric}
                </strong>
              </div>
              <div className="flex flex-col gap-2 p-[18px]">
                <h4 className="m-0 text-[15px] font-medium leading-[1.4] text-[var(--tg-fg)]">
                  {app.headline}
                </h4>
                <p className="m-0 text-[13px] leading-[1.7] text-[var(--tg-fg-dim)]">
                  {app.copy}
                </p>
                <div className="mt-auto grid gap-3 pt-4">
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
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px]">
                    {[
                      { label: "View evidence", href: app.evidence },
                      ...(app.extra ? [app.extra] : []),
                    ].map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--tg-fg-dim)] underline underline-offset-[3px] hover:text-[var(--tg-fg)]"
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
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
