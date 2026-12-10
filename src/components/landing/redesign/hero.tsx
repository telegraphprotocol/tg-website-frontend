import Image from "next/image";
import Link from "next/link";
import { CtaButton } from "../cta-button";
import { getNetworkStats } from "@/lib/network-stats";
import { HeroStats } from "./hero-stats";

export async function RedesignHero() {
  const stats = await getNetworkStats();
  return (
    <section className="relative flex min-h-[calc(100vh-72px)] flex-col items-center justify-center border-b border-[var(--tg-line)] px-4 py-20 text-center md:px-8">
      <Image
        src="/images/landing/telegraph-mascot.png"
        alt=""
        aria-hidden
        width={640}
        height={638}
        priority
        draggable={false}
        className="mx-auto mb-6 h-auto max-h-[32vh] w-auto max-w-[260px] select-none object-contain md:max-w-[340px]"
      />

      <h1 className="m-0 mb-6 max-w-[900px] text-balance text-[clamp(27px,4.8vw,58px)] font-normal leading-[1.1] tracking-[0.005em] text-[var(--tg-fg)]">
        The marketplace for the world&apos;s intelligence.
      </h1>

      <p className="m-0 mx-auto max-w-[690px] text-pretty text-[clamp(14px,1.3vw,17px)] leading-[1.7] text-[var(--tg-fg-dim)]">
        Give your app or agent access to specialist models, APIs, datasets and
        tools through one integration. Telegraph selects and combines the right
        intelligence for your request. Pay only for what you use.
      </p>

      <HeroStats initial={stats} />

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <CtaButton
          href="https://anjoman.ai/"
          target="_blank"
          variant="themed"
          className="hover:!animate-none"
        >
          Start now
        </CtaButton>
        <Link
          href="mailto:info@telegraphprotocol.com"
          className="inline-flex items-center whitespace-nowrap rounded-sm border border-[var(--tg-line-strong)] px-[18px] py-[11px] text-[14px] font-medium leading-none text-[var(--tg-fg)] no-underline transition-all hover:bg-[var(--tg-line)]"
        >
          Talk to the team
        </Link>
      </div>
    </section>
  );
}
