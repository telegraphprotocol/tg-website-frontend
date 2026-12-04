import Link from "next/link";
import { Reveal } from "../fx/reveal";
import { CtaButton } from "../cta-button";
import { Section } from "./shared";

const outlineBtn =
  "inline-flex items-center whitespace-nowrap rounded-sm border border-[var(--tg-line-strong)] px-[18px] py-[11px] text-[14px] font-medium leading-none text-[var(--tg-fg)] no-underline transition-colors hover:bg-[var(--tg-line)]";

export function GetStarted() {
  return (
    <Section id="closing">
      <Reveal className="rounded-[3px] border border-[var(--tg-line)] bg-[var(--tg-surface)] px-3.5 py-[30px] text-center md:px-5 md:py-[42px]">
        <h2 className="m-0 mx-auto max-w-[900px] text-balance text-[clamp(25px,3.2vw,40px)] font-normal leading-[1.2] tracking-[0.005em] text-[var(--tg-fg)]">
          Build with Telegraph.
        </h2>
        <p className="m-0 mt-4 text-[14px] leading-[1.6] text-[var(--tg-fg-dim)]">
          Get started via API or MCP. Access specialist intelligence and pay per
          request.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <CtaButton
            href="https://anjoman.ai/docs"
            target="_blank"
            variant="themed"
            className="hover:!animate-none"
          >
            Start building
          </CtaButton>
          <Link href="mailto:info@telegraphprotocol.com" className={outlineBtn}>
            Talk to the team
          </Link>
        </div>
        <p className="m-0 mt-[22px] text-[14px] text-[var(--tg-fg-dim)]">
          Have a question? Email{" "}
          <a
            href="mailto:info@telegraphprotocol.com"
            className="whitespace-nowrap border-b border-[var(--tg-line)] pb-px text-[var(--tg-fg)] no-underline"
          >
            info@telegraphprotocol.com
          </a>
        </p>
      </Reveal>

      <Reveal delay={150}>
        <div className="mt-[18px] flex flex-wrap items-center justify-between gap-3.5 rounded-sm border border-[var(--tg-line)] p-5 text-[13px] text-[var(--tg-fg)]">
          <span>
            Have a model, API, dataset or tool? Earn by providing intelligence
            through Telegraph.
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="https://integrate.telegraphprotocol.com/register?mode=hash"
              target="_blank"
              rel="noopener noreferrer"
              className={outlineBtn}
            >
              Become a provider
            </Link>
            <Link
              href="https://integrate.telegraphprotocol.com/wasm"
              target="_blank"
              rel="noopener noreferrer"
              className={outlineBtn}
            >
              Build an evaluator
            </Link>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
