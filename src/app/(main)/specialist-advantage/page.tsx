import type { Metadata } from "next"
import { EVIDENCE_PATH, Evidence, ExploreEvidence } from "@/components/specialist-advantage/evidence"
import { Explorer } from "@/components/specialist-advantage/explorer"
import { Methodology } from "@/components/specialist-advantage/methodology"
import { Economics, Meaning, Overview } from "@/components/specialist-advantage/narrative"
import { Eyebrow } from "@/components/landing/redesign/shared"
import { ThemeScope } from "@/components/landing/redesign/theme-scope"
import { loadFileSizes, loadResults } from "@/lib/specialist-advantage"

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://telegraphprotocol.com"
const description =
  "Telegraph is an open intelligence marketplace where specialist intelligence is independently evaluated, ranked and acquired on demand. Telegraph was built by a small engineering team on the premise that intelligence can scale through open participation, independent evaluation, competition and composition. We tested this approach against established language models across 299 intelligence requests, including 46 commercial workflows."

export const metadata: Metadata = {
  title: "The Specialist Advantage",
  description,
  openGraph: {
    title: "The Specialist Advantage | Telegraph",
    description,
    url: `${baseUrl}/specialist-advantage`,
    type: "article",
    images: [{ url: `${baseUrl}/telegraph-social-card.jpg`, width: 1200, height: 630, alt: "The Specialist Advantage" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Specialist Advantage | Telegraph",
    description,
    images: [`${baseUrl}/telegraph-social-card.jpg`],
  },
  alternates: { canonical: `${baseUrl}/specialist-advantage` },
  robots: { index: false, follow: false },
}

export default async function SpecialistAdvantagePage() {
  const [data, sizes] = await Promise.all([loadResults(), loadFileSizes()])
  const get = (test: string, suite: string) => data.metrics.find((m) => m.test === test && m.suite === suite && m.system === "TELEGRAPH")!
  const headline = [
    { m: get("t2", "standard"), text: "Standard requests fulfilled — custom tools enabled" },
    { m: get("t3r", "standard"), text: "Standard requests fulfilled — latest standalone comparison" },
    { m: get("t3r", "commercial"), text: "Commercial workflows fulfilled — latest run" },
  ]

  return (
    <ThemeScope>
      <main className="text-[var(--tg-fg)]">
        <header className="flex min-h-[100svh] flex-col justify-center border-b border-[var(--tg-line)] px-4 pb-16 pt-28 md:px-8 md:pb-20 md:pt-32">
          <div className="mx-auto max-w-[1180px]">
            <Eyebrow>Telegraph / Research</Eyebrow>
            <h1 className="m-0 mt-5 text-[clamp(32px,5vw,60px)] font-normal leading-[1.08] tracking-[-0.01em]">The Specialist Advantage</h1>
            <p className="m-0 mt-6 max-w-[780px] text-[14px] leading-[1.85] text-[var(--tg-fg-dim)]">{description}</p>
            <p className="m-0 mt-3 text-[12px] text-[var(--tg-fg-faint)]">Benchmark results · 3–9 December 2026</p>
            <dl className="m-0 mt-10 grid gap-4 md:grid-cols-3">
              {headline.map(({ m, text }) => (
                <div key={text} className="rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-5">
                  <dt className="order-2 mt-2 text-[12px] leading-[1.6] text-[var(--tg-fg-dim)]">{text}</dt>
                  <dd className="m-0 text-[34px] leading-[1.2]">
                    {m.success}/{m.n}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="m-0 mt-6 max-w-[860px] text-[12px] leading-[1.7] text-[var(--tg-fg-faint)]">
              Fulfilment and factual verification are separate measures. Tests 1, 3 and the rerun used standalone comparison models; Test 2 had custom tools enabled.
            </p>
            <p className="m-0 mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px]">
              <a
                className="inline-flex h-10 items-center rounded-sm border border-[var(--tg-fg)] bg-[var(--tg-fg)] px-5 font-semibold text-[var(--tg-bg)] no-underline transition-opacity hover:opacity-85"
                href={EVIDENCE_PATH}
              >
                Explore benchmark prompts and responses
              </a>
              <a className="underline underline-offset-2" href="/specialist-advantage/files/The_Specialist_Advantage.pdf">
                Report (PDF)
              </a>
              <a className="underline underline-offset-2" href="/specialist-advantage/files/Technical_Appendix.pdf">
                Technical appendix
              </a>
              <a className="underline underline-offset-2" href="#downloads">
                All downloads
              </a>
            </p>
          </div>
        </header>

        <Overview />

        <Explorer data={data} improvement={<Economics />} />

        <ExploreEvidence />

        <Meaning />

        <Methodology data={data} />

        <Evidence sizes={sizes} />
      </main>
    </ThemeScope>
  )
}
