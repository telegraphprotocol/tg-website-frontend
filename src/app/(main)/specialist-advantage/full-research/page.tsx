import type { Metadata } from "next"
import { EVIDENCE_PATH, Evidence, ExploreEvidence } from "@/components/specialist-advantage/evidence"
import { Explorer } from "@/components/specialist-advantage/explorer"
import { Methodology } from "@/components/specialist-advantage/methodology"
import { SectionHash } from "@/components/specialist-advantage/section-hash"
import { Economics, Meaning, SynopsisLink } from "@/components/specialist-advantage/narrative"
import { Eyebrow } from "@/components/landing/redesign/shared"
import { ThemeScope } from "@/components/landing/redesign/theme-scope"
import { loadFileSizes, loadResults } from "@/lib/specialist-advantage"
import { pct } from "@/lib/specialist-advantage-shared"

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://telegraphprotocol.com"
const description =
  "Telegraph is an open marketplace where you get specialist intelligence on demand, independently evaluated and ranked. Built by a small engineering team, it was tested against established language models across 299 intelligence requests, including 46 commercial workflows."

export const metadata: Metadata = {
  title: "The Specialist Advantage",
  description,
  openGraph: {
    title: "The Specialist Advantage | Telegraph",
    description,
    url: `${baseUrl}/specialist-advantage/full-research`,
    type: "article",
    images: [{ url: `${baseUrl}/telegraph-social-card.jpg`, width: 1200, height: 630, alt: "The Specialist Advantage" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Specialist Advantage | Telegraph",
    description,
    images: [`${baseUrl}/telegraph-social-card.jpg`],
  },
  alternates: { canonical: `${baseUrl}/specialist-advantage/full-research` },
  robots: { index: false, follow: false },
}

export default async function SpecialistAdvantagePage() {
  const [data, sizes] = await Promise.all([loadResults(), loadFileSizes()])
  const get = (test: string, suite: string) => data.metrics.find((m) => m.test === test && m.suite === suite && m.system === "TELEGRAPH")!
  const headline = [
    { m: get("t2", "standard"), text: "of standard requests fulfilled", note: "Custom tool-enabled comparison (Test 2)" },
    { m: get("t3r", "standard"), text: "of standard requests fulfilled", note: "Standalone comparison (Test 3)" },
    { m: get("t3r", "commercial"), text: "of commercial workflows fulfilled", note: "Standalone comparison (Test 3)" },
  ]

  return (
    <ThemeScope>
      <main className="text-[var(--tg-fg)]">
        <SectionHash />
        <header className="flex flex-col md:min-h-[100svh] border-b border-[var(--tg-line)] px-4 pb-16 pt-28 md:px-8 md:pb-20 md:pt-32">
          <div className="mx-auto flex w-full max-w-[1180px] flex-1 flex-col gap-14">
            <div>
            <a className="mb-5 inline-flex min-h-[44px] items-center text-[13px] underline underline-offset-2 md:min-h-0" href="/specialist-advantage">
              ← Read the synopsis
            </a>
            <Eyebrow>Telegraph / Specialist Advantage</Eyebrow>
            <h1 className="m-0 mt-5 text-[clamp(32px,5vw,60px)] font-normal leading-[1.08] tracking-[-0.01em]">The Specialist Advantage</h1>
            <dl className="m-0 mt-10 grid gap-4 md:grid-cols-3">
              {headline.map(({ m, text, note }) => (
                <div key={`${m.test}-${m.suite}`} className="rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-5">
                  <dd className="m-0 text-[34px] leading-[1.1] md:text-[44px]">{pct(m.success, m.n)}</dd>
                  <dt className="mt-2 text-[13px] leading-[1.6] text-[var(--tg-fg)]">{text}</dt>
                  <dd className="m-0 mt-1 text-[12px] leading-[1.6] text-[var(--tg-fg-dim)]">
                    {m.success} of {m.n} · {note}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="m-0 mt-8 max-w-[900px] text-[14px] leading-[1.85] text-[var(--tg-fg-dim)]">
              Telegraph is an open marketplace where you get <strong className="font-semibold text-[var(--tg-fg)]">specialist intelligence on demand</strong>,{" "}
              <strong className="font-semibold text-[var(--tg-fg)]">independently evaluated and ranked</strong>. Built by <strong className="font-semibold text-[var(--tg-fg)]">a small engineering team</strong>, it was tested against established
              language models across 299 intelligence requests, including 46 commercial workflows.
            </p>
            <p className="m-0 mt-3 text-[12px] text-[var(--tg-fg-faint)]">Benchmark results · 3–9 December 2026</p>
            </div>
            <div>
            <p className="m-0 max-w-[860px] text-[13px] leading-[1.7] text-[var(--tg-fg)]">
              Intelligence fulfilment is the primary benchmark measure. Separate factual assessments and strict verified success describe the recorded evidence, not an overall factual accuracy rate.{" "}
              <a className="underline underline-offset-2" href="/specialist-advantage/files/Technical_Appendix.pdf">
                How we tested
              </a>
            </p>
            <p className="m-0 mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px]">
              <a
                className="inline-flex h-11 items-center rounded-sm border border-[var(--tg-fg)] bg-[var(--tg-fg)] px-5 font-semibold text-[var(--tg-bg)] no-underline transition-opacity hover:opacity-85"
                href={EVIDENCE_PATH}
              >
                Explore benchmark prompts and responses
              </a>
              <a className="inline-flex min-h-[44px] items-center underline underline-offset-2 md:min-h-0" href="/specialist-advantage/files/The_Specialist_Advantage.pdf">
                Report (PDF)
              </a>
              <a className="inline-flex min-h-[44px] items-center underline underline-offset-2 md:min-h-0" href="/specialist-advantage/files/Technical_Appendix.pdf">
                Technical appendix
              </a>
              <a className="inline-flex min-h-[44px] items-center underline underline-offset-2 md:min-h-0" href="https://github.com/telegraphprotocol/specialist-advantage" target="_blank" rel="noopener noreferrer">
                GitHub repository ↗
              </a>
              <a className="inline-flex min-h-[44px] items-center underline underline-offset-2 md:min-h-0" href="#downloads">
                All downloads
              </a>
            </p>
            </div>
          </div>
        </header>

        <SynopsisLink />

        <Explorer data={data} improvement={<Economics />} />

        <ExploreEvidence />

        <Meaning />

        <Methodology data={data} />

        <Evidence sizes={sizes} />
      </main>
    </ThemeScope>
  )
}
