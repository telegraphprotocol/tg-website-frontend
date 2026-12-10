import type { Metadata } from "next"
import { BenchmarkEvidence } from "@/components/specialist-advantage/benchmark-evidence"
import { Eyebrow } from "@/components/landing/redesign/shared"
import { ThemeScope } from "@/components/landing/redesign/theme-scope"

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://telegraphprotocol.com"
const description =
  "Browse all 299 original intelligence requests and compare the delivered responses and assessments across four executions."

export const metadata: Metadata = {
  title: "Benchmark evidence | The Specialist Advantage",
  description,
  alternates: { canonical: `${baseUrl}/specialist-advantage/benchmark-evidence` },
  robots: { index: false, follow: false },
}

export default function BenchmarkEvidencePage() {
  return (
    <ThemeScope>
      <main className="min-h-screen px-4 pb-24 pt-28 text-[var(--tg-fg)] md:px-8 md:pt-32">
        <div className="mx-auto max-w-[1280px]">
          <header className="mb-10 border-b border-[var(--tg-line)] pb-8">
            <Eyebrow>Telegraph Research / The Specialist Advantage</Eyebrow>
            <h1 className="m-0 mt-5 text-[clamp(28px,4vw,48px)] font-normal leading-[1.1] tracking-[-0.01em]">Explore the benchmark</h1>
            <p className="m-0 mt-5 max-w-[780px] text-[14px] leading-[1.85] text-[var(--tg-fg-dim)]">{description}</p>
            <p className="m-0 mt-3 text-[12px] text-[var(--tg-fg-faint)]">253 standard requests · 46 commercial workflows · 5,382 response and assessment records</p>
            <p className="m-0 mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
              <a className="underline underline-offset-2" href="/specialist-advantage/full-research">
                Back to the research
              </a>
              <a className="underline underline-offset-2" href="https://github.com/telegraphprotocol/specialist-advantage" target="_blank" rel="noopener noreferrer">
                Benchmark repository
              </a>
              <a className="underline underline-offset-2" href="https://anjoman.ai/" target="_blank" rel="noopener noreferrer">
                Try Telegraph on Anjoman
              </a>
            </p>
          </header>
          <BenchmarkEvidence />
        </div>
      </main>
    </ThemeScope>
  )
}
