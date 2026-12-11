import type { ReactNode } from "react"
import { Section, SectionHeading } from "@/components/landing/redesign/shared"
import type { Results } from "@/lib/specialist-advantage"
import { MODES, SYSTEM_ORDER } from "@/lib/specialist-advantage-shared"
import { SystemMark } from "./comparison-chart"

const file = (name: string) => `/specialist-advantage/files/${name}`

const FACTS = [
  { value: "5,382", label: "answer records matched" },
  { value: "13,176", label: "seal entries checked" },
  { value: "v1.0", label: "rubric" },
  { value: "Claude Opus 5.5", label: "grader" },
]

// Wording follows the consolidated editorial corrections (research limitations, section 6D)
const B = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-[var(--tg-fg)]">{children}</strong>

const LIMITATIONS: ReactNode[] = [
  <>
    The benchmark reuses the <B>same 299 original requests</B> across four executions. Observation dates, tool availability and some assessment requirements differ between executions.
  </>,
  <>
    All 46 commercial assessment requirements remained unchanged between the latest two runs. Of the 253 standard requests, <B>145 had revised assessment requirements</B>. The remaining 108 provide a matched comparison under identical requirements.
  </>,
  <>
    <B>Reference coverage is incomplete</B> for some requests. Standard reference labels remain proposed, with 43 flagged for review and 108 lacking contemporaneous captures per run. Twelve actual submitted Telegraph request files are missing from Test 2 provenance.
  </>,
  <>
    The experiments measure <B>end-to-end system performance</B>. Separate experiments would be required to measure the individual contributions of provider selection, ranking and orchestration.
  </>,
]

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-5 md:p-6">
      <h3 className="m-0 mb-4 text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">{title}</h3>
      {children}
    </div>
  )
}

const prose = "flex flex-col gap-3 text-[13px] leading-[1.8] text-[var(--tg-fg-dim)]"

export function Methodology({ data }: { data: Results }) {
  const tests = Object.keys(data.tests)
  const systemsFor = (t: string) => SYSTEM_ORDER.filter((s) => data.metrics.some((m) => m.test === t && m.system === s))

  return (
    <Section id="methodology">
      <SectionHeading eyebrow="Methodology, evidence and downloads">Methodology and reproducibility</SectionHeading>

      <div className="mt-8 grid gap-6">
        <Block title="Benchmark scope">
          <div className={prose}>
            <p className="m-0">
              The benchmark covers <B>253 standard intelligence requests</B> and <B>46 commercial workflows</B> derived from applications built on Telegraph. The commercial workflows were selected from applications with relevant specialist intelligence available through the marketplace.
            </p>
            <p className="m-0">
              The commercial workflows were created by translating the intelligence requirements of real applications built on Telegraph into individual prompts, and testing whether Telegraph could deliver that intelligence <B>without running the original applications</B>.
            </p>
            <p className="m-0">
              The standalone comparisons (Test 3, Test 2 rerun and Test 1) compare Telegraph with language models run through their inference APIs. The custom tool-enabled comparison (Test 2) gives the competing models custom tools. Telegraph used its integrated specialist providers; both latest Telegraph runs used <B>Claude Sonnet 5.5</B> to coordinate the work.
            </p>
          </div>
        </Block>

        <Block title="Model and tool configuration">
          <table className="w-full table-fixed border-collapse text-[12px]">
            <caption className="sr-only">Systems run in each execution</caption>
            <colgroup>
              <col className="w-[24%] min-w-[110px]" />
              <col className="w-[16%] min-w-[80px]" />
              <col />
            </colgroup>
            <thead>
              <tr className="text-left text-[var(--tg-fg-faint)]">
                {["Execution", "Mode", "Systems run"].map((h) => (
                  <th key={h} scope="col" className="border-b border-[var(--tg-line-strong)] px-2 py-2.5 font-normal first:px-0">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tests.map((t) => (
                <tr key={t} className="border-b border-[var(--tg-line-soft)]">
                  <th scope="row" className="py-3 pr-2 text-left align-top font-medium text-[var(--tg-fg)]">
                    {data.tests[t]}
                  </th>
                  <td className="px-2 py-3 align-top text-[var(--tg-fg-dim)]">{MODES[t]}</td>
                  <td className="px-2 py-3 align-top">
                    <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-2 p-0">
                      {systemsFor(t).map((s) => (
                        <li key={s} className="flex items-center gap-1.5 text-[var(--tg-fg)]">
                          <SystemMark id={s} size={14} />
                          {data.models[s]}
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={`mt-5 border-t border-[var(--tg-line-soft)] pt-4 ${prose}`}>
            <p className="m-0">Standalone comparisons used the model inference APIs without external tools.</p>
            <p className="m-0">
              The custom tool-enabled comparison (Test 2) supplied <B>Brave Search and HTTP fetching</B> for Claude and Kimi (six rounds, 12 calls, 8,000-token cap); Gemini used Google Search and URL context.
            </p>
            <p className="m-0">Later standalone configurations allow 16,000 output tokens. GPT 6.1 Terra joins Test 2 rerun and Test 3; it was not tested in Test 1 or Test 2.</p>
          </div>
        </Block>

        <Block title="Assessment">
          <dl className="m-0 grid grid-cols-2 gap-4 md:grid-cols-4">
            {FACTS.map((f) => (
              <div key={f.label} className="rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface-hi)] p-4">
                <dd className="m-0 text-[22px] leading-[1.2] text-[var(--tg-fg)]">{f.value}</dd>
                <dt className="mt-1 text-[12px] text-[var(--tg-fg-dim)]">{f.label}</dt>
              </div>
            ))}
          </dl>
          <div className={`mt-5 border-t border-[var(--tg-line-soft)] pt-4 ${prose}`}>
            <p className="m-0 text-[var(--tg-fg)]">
              <B>Fulfilment</B> measures whether the answer delivers the required intelligence to a usable standard. <B>Verified fulfilment</B> additionally requires all applicable factual requirements to be verified, with at least one factual requirement verified.
            </p>
            <p className="m-0">
              Standard fulfilment is the <code className="rounded-sm bg-[var(--tg-surface-hi)] px-1.5 py-0.5 text-[12px] text-[var(--tg-fg)]">COMPLETE_USABLE</code> verdict. Commercial workflow fulfilment is{" "}
              <code className="rounded-sm bg-[var(--tg-surface-hi)] px-1.5 py-0.5 text-[12px] text-[var(--tg-fg)]">FULLY_FULFILLED_ON_FACE</code>: all material deliverables judged usable from the answer, with no established material error.
            </p>
            <p className="m-0">
              <B>Fulfilled workflows were not all independently verified:</B> in the latest run, 154 Telegraph standard answers and two commercial answers met the verified-fulfilment criterion.
            </p>
            <p className="m-0">
              Strict verified success requires fulfilment, at least one independently verified factual requirement and all remaining requirements verified or not applicable. Not applicable includes undelivered and non-factual requirements. These classifications do not establish a comparative factual accuracy rate or guarantee factual correctness by LIS. The technical appendix gives complete requirement-level counts and limitations for all four runs.
            </p>
            <p className="m-0">
              The four executions use the same original requests. <B>Claude Opus 5.5</B> assessed answers under <B>rubric v1.0</B> using requirements established before grading, blinded answer identifiers, sealed grade records and subsequent unblinding. These classifications are produced by the grader. The rubric was originally scoped to Test 2 and applied to the combined series.
            </p>
            <p className="m-0">
              Numerical reconciliation matched <B>5,382 response records</B> to the historical execution archives and checked <B>13,176 seal entries</B>. The intervals in the head-to-head results describe these paired cases, not all possible intelligence requests.
            </p>
          </div>
        </Block>

        <Block title="Research limitations">
          <ol className="m-0 flex list-none flex-col gap-4 p-0 text-[13px] leading-[1.8] text-[var(--tg-fg-dim)]">
            {LIMITATIONS.map((p, i) => (
              <li key={i} className="flex gap-4">
                <span className="mt-[0.2em] shrink-0 text-[11px] tracking-[0.2em] text-[var(--tg-fg-faint)]">{String(i + 1).padStart(2, "0")}</span>
                <span>{p}</span>
              </li>
            ))}
          </ol>
        </Block>

        <Block title="Reproduce the results">
          <p className="m-0 text-[13px] leading-[1.8] text-[var(--tg-fg-dim)]">
            Run <code className="rounded-sm bg-[var(--tg-surface-hi)] px-1.5 py-0.5 text-[12px] text-[var(--tg-fg)]">python3 reproduce.py</code> to recalculate the reported counts from the case-level data.
          </p>
          <ul className="m-0 mt-4 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-[13px]">
            {[
              ["reproduce.py", "Reproduction script"],
              ["case_results.csv", "Case-level data (CSV)"],
              ["original-locked-rubric-v1.0.md", "Original locked rubric v1.0"],
              ["02-grade-answer.md", "Grading prompt"],
              ["assessment.schema.json", "Assessment schema"],
            ].map(([f, label]) => (
              <li key={f}>
                <a className="inline-flex min-h-[44px] items-center underline underline-offset-2 md:min-h-0" href={file(f)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </Section>
  )
}
