import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Eyebrow, Section } from "@/components/landing/redesign/shared";
import { PUBLICATION_PDF, pdfAt } from "./pdf";
import { PdfLink } from "./whitepaper-link";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://telegraphprotocol.com";

const title = "Whitepaper & Protocol Specification | Telegraph";
const description =
  "Explore Telegraph's intelligence marketplace, independent evaluation, the Large Intelligence System (LIS) and its commercial, technological and economic foundations.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    title,
    description,
    url: `${baseUrl}/whitepaper`,
    type: "website",
    images: [
      {
        url: `${baseUrl}/telegraph-social-card.jpg`,
        width: 1200,
        height: 630,
        alt: "Telegraph Protocol",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${baseUrl}/telegraph-social-card.jpg`],
  },
  alternates: {
    canonical: `${baseUrl}/whitepaper`,
  },
};

// Start pages in the combined PDF (W.1, W.2, W.4, W.6, W.7, W.9)
const WHITEPAPER_PAGE = 4;
const WHITEPAPER_CONTENTS: [string, number][] = [
  ["The intelligence marketplace", 4],
  ["Independent evaluation and ranking", 5],
  ["The Large Intelligence System", 7],
  ["Scaling intelligence efficiently", 9],
  ["The intelligence and economic cycle", 11],
  ["Research and future direction", 13],
];

// Start pages of Parts I, II and III of the Protocol Specification
const SPECIFICATION_PAGE = 16;
const SPECIFICATION_PARTS: [string, string, number][] = [
  ["PART I", "Architecture & Mechanisms", 16],
  ["PART II", "Normative Reference", 76],
  ["PART III", "Genesis, Parameters & Appendices", 147],
];

function B({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-[var(--tg-fg)]">{children}</strong>;
}

const label = "text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]";
const card =
  "flex flex-col rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-6 md:p-8";
const cardTitle = "m-0 mt-3 text-[clamp(20px,2.2vw,26px)] font-normal leading-[1.2] text-[var(--tg-fg)]";
const cardBody = "m-0 mt-3 text-[15px] leading-[1.8] text-[var(--tg-fg-dim)]";
const itemLink =
  "text-[var(--tg-fg-dim)] no-underline underline-offset-4 hover:text-[var(--tg-fg)] hover:underline";
const btn =
  "inline-flex h-11 items-center gap-2 rounded-sm border px-5 text-[14px] font-semibold no-underline transition-opacity hover:opacity-85";
const btnPrimary = `${btn} border-[var(--tg-fg)] bg-[var(--tg-fg)] text-[var(--tg-bg)]`;
const btnSecondary = `${btn} border-[var(--tg-line-strong)] bg-transparent text-[var(--tg-fg)]`;

export default function WhitepaperPage() {
  return (
    <main
      id="main"
      className="text-[var(--tg-fg)] [--tg-fg-dim:#d4d4d4] [--tg-fg-faint:#a8a8a8] [[data-tg-theme=light]_&]:[--tg-fg-dim:#2b2b30] [[data-tg-theme=light]_&]:[--tg-fg-faint:#52525a]"
    >
      <section className="border-b border-[var(--tg-line)] px-4 pb-14 pt-28 md:px-8 md:pb-20 md:pt-40">
        <div className="mx-auto w-full max-w-[1180px]">
          <Eyebrow>Whitepaper &amp; Protocol Specification</Eyebrow>
          <h1 className="m-0 mt-5 max-w-[900px] text-[clamp(32px,5vw,60px)] font-normal leading-[1.08] tracking-[-0.01em]">
            Scaling intelligence through an open marketplace
          </h1>
          <div className="mt-8 flex max-w-[860px] flex-col gap-5 text-[15px] leading-[1.8] text-[var(--tg-fg-dim)] md:text-[16px]">
            <p className="m-0">
              <B>Telegraph is an open intelligence marketplace where people and businesses can produce, sell and purchase specialist intelligence.</B>{" "}
              Providers reach customers worldwide, while consumers gain access to new and better capabilities through one
              integration and pay only for what they use.
            </p>
            <p className="m-0">
              <B>Providers compete to deliver better intelligence, while independent evaluators compete to develop better ways of measuring its quality.</B>{" "}
              Consumers gain access to the best-performing available intelligence for each task without having to evaluate or
              integrate individual providers.
            </p>
            <p className="m-0">
              <B>By selecting and combining specialist intelligence, Telegraph has built a Large Intelligence System (LIS) that can grow in breadth, quality and complexity</B>,
              addressing increasingly sophisticated consumer objectives.
            </p>
            <p className="m-0">
              Specialist intelligence, independent evaluation, Telegraph&apos;s orchestration software and underlying language and
              reasoning models can improve independently and simultaneously. Telegraph can benefit from technological progress
              across entire industries without having to repeat the research, development and investment behind it.
            </p>
            <p className="m-0">
              <B>As the marketplace grows, LIS can become more capable, creating greater consumer value and paid demand.</B> This
              encourages further participation and technological development, laying the foundations for an economically
              sustainable cycle of continuously improving intelligence.
            </p>
          </div>
        </div>
      </section>

      <Section>
        <div className="mx-auto w-full max-w-[1180px]">
          <h2 className="m-0 text-[clamp(22px,2.6vw,32px)] font-normal leading-[1.2]">Publications</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <article className={card}>
              <span className={label}>December 2026 · PDF</span>
              <h3 className={cardTitle}>Whitepaper</h3>
              <p className={cardBody}>The commercial, technological and economic foundations of Telegraph.</p>
              <ul className="m-0 mt-6 flex list-none flex-col gap-2 p-0 text-[14px] leading-[1.6]">
                {WHITEPAPER_CONTENTS.map(([text, page]) => (
                  <li key={text}>
                    <PdfLink href={pdfAt(page)} className={itemLink}>{text}</PdfLink>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <PdfLink href={pdfAt(WHITEPAPER_PAGE)} className={btnPrimary}>Read the whitepaper</PdfLink>
              </div>
            </article>

            <article className={card}>
              <span className={label}>Version 2.2 · PDF</span>
              <h3 className={cardTitle}>Protocol Specification</h3>
              <p className={cardBody}>The architecture and formal operating rules of Telegraph&apos;s intelligence marketplace.</p>
              <ul className="m-0 mt-6 flex list-none flex-col gap-3 p-0 text-[14px] leading-[1.6]">
                {SPECIFICATION_PARTS.map(([part, text, page]) => (
                  <li key={part}>
                    <PdfLink href={pdfAt(page)} className={`${itemLink} block`}>
                      <span className={`${label} block`}>{part}</span>
                      <span>{text}</span>
                    </PdfLink>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <PdfLink href={pdfAt(SPECIFICATION_PAGE)} className={btnSecondary}>Read the specification</PdfLink>
              </div>
            </article>
          </div>

          <div className="mt-4 flex flex-col gap-4 rounded-sm border border-[var(--tg-line)] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className={label}>Complete publication</span>
              <p className="m-0 mt-2 text-[16px] font-semibold text-[var(--tg-fg)]">
                Telegraph Whitepaper &amp; Protocol Specification
              </p>
              <p className="m-0 mt-1 text-[14px] text-[var(--tg-fg-dim)]">V2.2 · December 2026 editorial edition</p>
            </div>
            <PdfLink href={PUBLICATION_PDF} className={`${itemLink} text-[14px] font-semibold !text-[var(--tg-fg)] underline`}>
              Download PDF
            </PdfLink>
          </div>
        </div>
      </Section>

      <Section className="border-b-0">
        <div className="mx-auto w-full max-w-[1180px]">
          <Eyebrow>Telegraph research</Eyebrow>
          <h2 className="m-0 mt-4 text-[clamp(22px,2.6vw,32px)] font-normal leading-[1.2]">The Specialist Advantage</h2>
          <p className="m-0 mt-4 max-w-[860px] text-[15px] leading-[1.8] text-[var(--tg-fg-dim)] md:text-[16px]">
            Explore how Telegraph&apos;s Large Intelligence System delivers intelligence by bringing together specialist
            capabilities through an open marketplace.
          </p>
          <p className="m-0 mt-6">
            <Link href="/specialist-advantage" className="text-[14px] font-semibold text-[var(--tg-fg)] underline underline-offset-4">
              Read the research
            </Link>
          </p>
        </div>
      </Section>
    </main>
  );
}
