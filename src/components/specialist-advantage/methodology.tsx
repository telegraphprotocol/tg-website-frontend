import type { ReactNode } from "react"
import { Section, SectionHeading } from "@/components/landing/redesign/shared"
import type { Results } from "@/lib/specialist-advantage"
import { MODES, SYSTEM_ORDER } from "@/lib/specialist-advantage-shared"
import { SystemMark } from "./comparison-chart"

const file = (name: string) => `/specialist-advantage/files/${name}`

const FACTS = [
  { value: "5,382", label: "answer records matched" },
  { value: "13,176", label: "seal entries checked" },
  { value: "v1.0", label: "original rubric" },
  { value: "Claude Opus 5.5", label: "grader" },
]

// The report's research-limitations paragraphs, split at sentence boundaries without changing the wording
const SCOPE = [
  "The workload was reused and Test 1 observation dates differ.",
  "The study has no fresh holdout or direct-provider/simple-selection comparison.",
  "Standard reference labels are proposed: 43 have review flags and 108 lack contemporaneous captures per run.",
  "Commercial references include case-author notes.",
  "A 12-answer same-grader repeat agreed on 12/12 primary verdicts and 10/12 exact verdicts; broader independent calibration is outstanding.",
  "The original rubric was scoped to Test 2 and applied to the consolidated series; 145 standard grading requirements changed between the final runs.",
  "Twelve actual submitted Telegraph request files are missing from Test 2 provenance.",
]

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-5 md:p-6">
      <h3 className="m-0 mb-4 text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">{title}</h3>
      {children}
    </div>
  )
}

export function Methodology({ data }: { data: Results }) {
  const tests = Object.keys(data.tests)
  const systemsFor = (t: string) => SYSTEM_ORDER.filter((s) => data.metrics.some((m) => m.test === t && m.system === s))

  return (
    <Section id="methodology">
      <SectionHeading eyebrow="Methods and evidence">Methodology and reproducibility</SectionHeading>

      <div className="mt-8 grid gap-6">
        <Block title="Assessment record">
          <dl className="m-0 grid grid-cols-2 gap-4 md:grid-cols-4">
            {FACTS.map((f) => (
              <div key={f.label} className="border-l border-[var(--tg-line-strong)] pl-4">
                <dd className="m-0 text-[22px] leading-[1.2] text-[var(--tg-fg)]">{f.value}</dd>
                <dt className="mt-1 text-[12px] text-[var(--tg-fg-dim)]">{f.label}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-col gap-3 border-t border-[var(--tg-line-soft)] pt-4 text-[13px] leading-[1.8] text-[var(--tg-fg-dim)]">
            <p className="m-0">
              The four executions use the same original requests. Claude Opus 5.5 assessed answers under rubric v1.0 using requirements established before grading, blinded answer identifiers, sealed grade records and subsequent unblinding.
            </p>
            <p className="m-0">
              Numerical reconciliation matched 5,382 answer records to the historical execution archives and checked 13,176 seal entries. The accompanying case-level data, tables and offline calculation script reproduce the reported counts from the consolidated grades.
            </p>
          </div>
        </Block>

        <Block title="Comparator configurations">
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
          <div className="mt-5 flex flex-col gap-3 border-t border-[var(--tg-line-soft)] pt-4 text-[13px] leading-[1.8] text-[var(--tg-fg-dim)]">
            <p className="m-0">Standalone runs used the model inference APIs without external tools.</p>
            <p className="m-0">
              Test 2 supplied Brave Search and HTTP fetching for Claude and Kimi (six rounds, 12 calls, 8,000-token cap); Gemini used Google Search and URL context.
            </p>
            <p className="m-0">Later standalone configurations allow 16,000 output tokens. GPT 6.1 Terra joins Tests 3 and 3 rerun.</p>
            <p className="m-0 text-[var(--tg-fg)]">
              The benchmark is not a comparison against consumer assistant products or identical data access across all systems.
            </p>
          </div>
        </Block>

        <Block title="Research limitations">
          <ul className="m-0 list-none space-y-2.5 p-0 text-[13px] leading-[1.75] text-[var(--tg-fg-dim)]">
            {SCOPE.map((s) => (
              <li key={s} className="flex gap-3">
                <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-[var(--tg-fg-faint)]" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
          <p className="m-0 mt-5 border-t border-[var(--tg-line-soft)] pt-4 text-[13px] leading-[1.8] text-[var(--tg-fg)]">
            The study does not establish generalisation, isolate ranking effects or quantify total economic superiority. LIS describes an architecture, not an empirically established scaling law.
          </p>
        </Block>

        <Block title="Reproduce and verify">
          <p className="m-0 text-[13px] leading-[1.8] text-[var(--tg-fg-dim)]">
            Run <code className="rounded-sm bg-[var(--tg-surface-hi)] px-1.5 py-0.5 text-[12px] text-[var(--tg-fg)]">python3 reproduce.py</code> to recompute the reported counts from the case-level data. The script checks numerical evidence, not semantic factual accuracy.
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
                <a className="underline underline-offset-2" href={file(f)}>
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
