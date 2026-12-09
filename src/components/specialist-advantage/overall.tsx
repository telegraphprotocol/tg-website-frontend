import { Section, SectionHeading } from "@/components/landing/redesign/shared"
import type { Results } from "@/lib/specialist-advantage"
import { MODES, SYSTEM_ORDER } from "@/lib/specialist-advantage-shared"
import { SystemMark } from "./comparison-chart"

// Combined fulfilment = standard + commercial fulfilment in the same execution (n = 299).
// Systems that were not run in an execution have no entry, and no bar.
export function Overall({ data }: { data: Results }) {
  const tests = Object.keys(data.tests)
  const cell = (t: string, s: string) => {
    const parts = data.metrics.filter((m) => m.test === t && m.system === s)
    if (parts.length === 0) return null
    return { success: parts.reduce((a, m) => a + m.success, 0), n: parts.reduce((a, m) => a + m.n, 0) }
  }
  const tgLatest = cell("t3r", "TELEGRAPH")
  const claudeLatest = cell("t3r", "CLAUDE")

  return (
    <Section id="overall">
      <SectionHeading eyebrow="Overall comparative performance">Combined fulfilment per execution</SectionHeading>
      <p className="m-0 mt-6 max-w-[860px] text-[13px] leading-[1.85] text-[var(--tg-fg-dim)]">
        The combined count adds complete, usable standard answers to commercial workflows judged fulfilled. The combined result uses the respective fulfilment criteria for each suite.
      </p>
      <div className="mt-8 overflow-x-auto rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-5 md:p-6 [&_table]:min-w-[560px]">
        <table className="w-full table-fixed border-collapse text-[12px]">
          <caption className="sr-only">Combined fulfilment per execution, out of 299</caption>
          <colgroup>
            <col className="w-[24%] min-w-[130px]" />
            {tests.map((t) => (
              <col key={t} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className="bg-[var(--tg-fg)] px-3 py-3 text-left font-semibold text-[var(--tg-bg)]">
                System
              </th>
              {tests.map((t) => (
                <th key={t} scope="col" className="bg-[var(--tg-fg)] px-2 py-3 text-left font-semibold text-[var(--tg-bg)]">
                  {data.tests[t]}
                  <span className="block text-[11px] font-normal opacity-70">{MODES[t]}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SYSTEM_ORDER.map((s) => (
              <tr key={s} className={`border-b border-[var(--tg-line-soft)] transition-colors ${s === "TELEGRAPH" ? "bg-[var(--tg-surface-hi)]" : "hover:bg-[var(--tg-surface-hi)]"}`}>
                <th scope="row" className={`border-l-2 px-3 py-4 text-left font-medium text-[var(--tg-fg)] ${s === "TELEGRAPH" ? "border-[var(--tg-fg)]" : "border-transparent"}`}>
                  <span className="flex items-center gap-2.5">
                    <SystemMark id={s} size={18} />
                    {data.models[s]}
                  </span>
                </th>
                {tests.map((t) => {
                  const c = cell(t, s)
                  return (
                    <td key={t} className="px-2 py-4">
                      {c ? (
                        <div className="flex flex-col gap-2">
                          <span className="flex items-baseline gap-2 tabular-nums">
                            <span className={`text-[14px] text-[var(--tg-fg)] ${s === "TELEGRAPH" ? "font-semibold" : ""}`}>
                              {c.success}/{c.n}
                            </span>
                            <span className="text-[11px] text-[var(--tg-fg-dim)]">{Math.round((100 * c.success) / c.n)}%</span>
                          </span>
                          <span className="h-[6px] w-full max-w-[130px] rounded-full bg-[var(--tg-line)]" aria-hidden>
                            <span
                              className={`block h-full rounded-full ${s === "TELEGRAPH" ? "bg-[var(--tg-fg)]" : "bg-[var(--tg-fg-faint)]"}`}
                              style={{ width: `${(100 * c.success) / c.n}%` }}
                            />
                          </span>
                        </div>
                      ) : (
                        <span className="text-[var(--tg-fg-faint)]" aria-label="not run">
                          —
                        </span>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="m-0 mt-4 text-[11px] text-[var(--tg-fg-faint)]">
          Combined fulfilment across the four tests. A missing bar indicates a model was not tested.
        </p>
      </div>
      {tgLatest && claudeLatest ? (
        <p className="m-0 mt-6 max-w-[860px] text-[13px] leading-[1.85] text-[var(--tg-fg-dim)]">
          In the latest standalone run, Telegraph fulfilled {tgLatest.success}/{tgLatest.n} ({((100 * tgLatest.success) / tgLatest.n).toFixed(1)}%) and Claude fulfilled {claudeLatest.success}/{claudeLatest.n} ({((100 * claudeLatest.success) / claudeLatest.n).toFixed(1)}%): approximately three times as many requests.
        </p>
      ) : null}
    </Section>
  )
}
