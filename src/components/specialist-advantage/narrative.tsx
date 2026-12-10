import { Section, SectionHeading } from "@/components/landing/redesign/shared"

// The explanatory story (how Telegraph works, why it scales, what the results mean) lives in the synopsis at /specialist-advantage.
// This page keeps the evidence.

export function SynopsisLink() {
  return (
    <Section id="overview" className="py-10! md:py-12!">
      <p className="m-0 max-w-[860px] text-[14px] leading-[1.85] text-[var(--tg-fg-dim)]">
        How Telegraph works, why it scales and what the results mean are covered in the{" "}
        <a className="text-[var(--tg-fg)] underline underline-offset-2" href="/specialist-advantage">
          synopsis
        </a>
        . This page holds the full benchmark evidence.
      </p>
    </Section>
  )
}

export function Economics() {
  return (
    <Section id="economics">
      <SectionHeading eyebrow="Economics">Commercial workflows, 8 to 9 December</SectionHeading>
      <dl className="m-0 mt-10 grid gap-4 md:grid-cols-3">
        {[
          ["30.4% → 50.0%", "Commercial workflows fulfilled (14 → 23 of 46)"],
          ["3.39 → 2.54 test USDC (−25.1%)", "Recorded payer charges"],
          ["105.9 → 123.9 s", "Median latency (increased)"],
        ].map(([value, label]) => (
          <div key={label} className="rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-5">
            <dd className="m-0 text-[26px] leading-[1.2] text-[var(--tg-fg)]">{value}</dd>
            <dt className="mt-2 text-[12px] text-[var(--tg-fg-dim)]">{label}</dt>
          </div>
        ))}
      </dl>
      <p className="m-0 mt-4 max-w-[860px] text-[12px] leading-[1.7] text-[var(--tg-fg-faint)]">
        Between the same runs, using the same recorded coordinating model and unchanged commercial assessment requirements. Recorded test payments exclude Telegraph’s own AI and infrastructure costs. The dates show when the tests ran, not how long development took.
      </p>
      <p className="m-0 mt-5 max-w-[860px] text-[13px] leading-[1.85] text-[var(--tg-fg-dim)]">
        These results illustrate the improvements that can be achieved across <strong className="font-semibold text-[var(--tg-fg)]">successive development iterations</strong>. Further opportunities remain across intelligence supply, evaluation, ranking and orchestration.
      </p>
    </Section>
  )
}

export function Meaning() {
  return (
    <Section id="meaning" className="py-10! md:py-12!">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {/* Same destination as the site navbar's "Start now" */}
        <a
          href="https://anjoman.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center rounded-sm border border-[var(--tg-fg)] bg-[var(--tg-fg)] px-5 text-[13px] font-semibold text-[var(--tg-bg)] no-underline transition-opacity hover:opacity-85"
        >
          Start now
        </a>
        <a className="inline-flex min-h-[44px] items-center text-[13px] text-[var(--tg-fg)] underline underline-offset-2" href="/specialist-advantage/files/The_Specialist_Advantage.pdf">
          Read the full report (PDF)
        </a>
      </div>
    </Section>
  )
}
