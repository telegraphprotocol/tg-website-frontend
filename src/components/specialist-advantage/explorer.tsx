"use client"

import { ReactNode, useEffect, useId, useMemo, useState } from "react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { Section, SectionHeading } from "@/components/landing/redesign/shared"
import { ComparisonChart, SystemMark } from "./comparison-chart"
import { ExecutionsChart } from "./executions-chart"
import { Overall } from "./overall"
import type { Mission, Results } from "@/lib/specialist-advantage"
import { MODES, SYSTEM_ORDER, oneDecimal, pct } from "@/lib/specialist-advantage-shared"

const SUITES = [
  { id: "standard", label: "Standard (253)" },
  { id: "commercial", label: "Commercial (46)" },
]

const METRICS = [
  { id: "success", label: "Fulfilment" },
  { id: "verified_success", label: "Verified fulfilment" },
  { id: "complete_delivery", label: "Complete delivery" },
  { id: "median_s", label: "Median latency (seconds)" },
  { id: "p95_s", label: "95th percentile latency (seconds)" },
] as const

const DIMENSIONS = [
  { id: "domain", label: "Domain" },
  { id: "capability", label: "Intelligence capability" },
  { id: "category", label: "Request complexity" },
]

// Public wording for the grader's verdict identifiers (the identifiers stay in the methodology and raw data)
const VERDICT_LABELS: Record<string, string> = {
  FULLY_FULFILLED_ON_FACE: "fulfilled",
  COMPLETE_USABLE: "fulfilled",
}
const verdict = (v: string) => VERDICT_LABELS[v] ?? v.replaceAll("_", " ").toLowerCase()

// Every option is visible at once, so nothing is hidden behind a menu
export function Segmented({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: { id: string; label: string; sub?: string }[]
}) {
  const labelId = useId()
  return (
    <div className="flex flex-col gap-1.5 text-[12px] text-[var(--tg-fg-dim)]">
      <span id={labelId}>{label}</span>
      <div role="group" aria-labelledby={labelId} className="flex flex-wrap gap-1.5">
        {options.map((o) => {
          const on = o.id === value
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(o.id)}
              className={`min-h-[44px] rounded-sm border px-3 py-1.5 text-left text-[12px] leading-[1.3] transition-colors md:min-h-0 ${
                on
                  ? "border-[var(--tg-fg)] bg-[var(--tg-fg)] text-[var(--tg-bg)]"
                  : "border-[var(--tg-line)] text-[var(--tg-fg)] hover:bg-[var(--tg-surface-hi)]"
              }`}
            >
              {o.label}
              {o.sub ? <span className={`block text-[10px] ${on ? "opacity-70" : "text-[var(--tg-fg-faint)]"}`}>{o.sub}</span> : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}

type MetricRow = Results["metrics"][number]

type MatrixGroup = { title: string; items: { label: string; value: (r: MetricRow) => string }[] }

// Measures run down the side and systems across, so every measure fits without sideways scrolling
const attainmentGroups: MatrixGroup[] = [
    {
      title: "Cases",
      items: [
        { label: "Fulfilment", value: (r) => `${pct(r.success, r.n)} (${r.success})` },
        { label: "Complete delivery", value: (r) => `${pct(r.complete_delivery, r.n)} (${r.complete_delivery})` },
        { label: "Verified fulfilment", value: (r) => `${pct(r.verified_success, r.n)} (${r.verified_success})` },
      ],
    },
    {
      title: "Requirement counts",
      items: [
        { label: "Requirements", value: (r) => String(r.requirements) },
        { label: "Usable", value: (r) => String(r.usable_requirements) },
        { label: "Verified", value: (r) => String(r.verified_requirements) },
        { label: "Unverified", value: (r) => String(r.unverified_requirements) },
        { label: "Incorrect", value: (r) => String(r.incorrect_requirements) },
        { label: "Contradicted", value: (r) => String(r.contradicted_requirements) },
        { label: "N/A", value: (r) => String(r.requirements - r.verified_requirements - r.unverified_requirements - r.incorrect_requirements - r.contradicted_requirements) },
      ],
    },
]

// Units follow the report: Telegraph's charges are test USDC; comparators are USD estimates
const unit = (r: MetricRow) => (r.cost_basis.includes("test USDC") ? "test USDC" : "USD estimate")

const costGroups: MatrixGroup[] = [
  {
    title: "Latency",
    items: [
      { label: "Median (s)", value: (r) => oneDecimal(r.median_s) },
      { label: "95th percentile (s)", value: (r) => oneDecimal(r.p95_s) },
    ],
  },
  {
    title: "Recorded charges",
    items: [
      { label: "Charge records", value: (r) => `${pct(r.cost_records, r.n)} (${r.cost_records})` },
      { label: "Unit", value: unit },
      { label: "Recorded total", value: (r) => r.recorded_cost_total.toFixed(2) },
      { label: "Per fulfilled outcome", value: (r) => (r.recorded_cost_per_success === null ? "—" : r.recorded_cost_per_success.toFixed(4)) },
    ],
  },
]

function SystemMatrix({
  rows,
  name,
  groups,
  caption,
}: {
  rows: MetricRow[]
  name: (s: string) => string
  groups: MatrixGroup[]
  caption: string
}) {
  const tg = (r: MetricRow) => (r.system === "TELEGRAPH" ? "bg-[var(--tg-surface-hi)]" : "")
  return (
    <table className="w-full table-fixed border-collapse text-[12px]">
      <caption className="sr-only">{caption}</caption>
      <colgroup>
        <col className="w-[26%] min-w-[130px]" />
        {rows.map((r) => (
          <col key={r.system} />
        ))}
      </colgroup>
      <thead>
        <tr>
          <th scope="col" className="border-b border-[var(--tg-line-strong)] px-3 py-3 text-left font-normal text-[var(--tg-fg-faint)]">
            Measure
          </th>
          {rows.map((r) => (
            <th key={r.system} scope="col" className={`border-b border-[var(--tg-line-strong)] px-2 py-3 text-left font-medium text-[var(--tg-fg)] ${tg(r)}`}>
              <span className="flex flex-col items-start gap-1.5">
                <SystemMark id={r.system} size={18} />
                <span className="break-words leading-[1.3]">{name(r.system)}</span>
              </span>
            </th>
          ))}
        </tr>
      </thead>
      {groups.map((g) => (
        <tbody key={g.title}>
          <tr>
            <th scope="colgroup" colSpan={rows.length + 1} className="px-3 pb-1 pt-5 text-left text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">
              {g.title}
            </th>
          </tr>
          {g.items.map((it) => (
            <tr key={it.label} className="border-b border-[var(--tg-line-soft)]">
              <th scope="row" className="px-3 py-2.5 text-left font-normal text-[var(--tg-fg-dim)]">
                {it.label}
              </th>
              {rows.map((r) => (
                <td key={r.system} className={`px-2 py-2.5 tabular-nums text-[var(--tg-fg)] ${tg(r)} ${r.system === "TELEGRAPH" ? "font-medium" : ""}`}>
                  {it.value(r)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      ))}
    </table>
  )
}

const COHORTS: Record<string, string> = {
  all: "All cases",
  identical: "Unchanged assessment requirements",
  relocked: "Revised assessment requirements",
}

function ProgressionPanel({
  progression,
  tests,
  suite,
}: {
  progression: Results["progression"]
  tests: Record<string, string>
  suite: string
}) {
  const [picked, setPicked] = useState("all")
  // A cohort that covers exactly the same cases as "All cases" (e.g. commercial) would change nothing, so it is not offered
  const sameAsAll = (c: string) =>
    c !== "all" && progression.filter((p) => p.cohort === c).every((p) => progression.find((a) => a.cohort === "all" && a.before === p.before && a.after === p.after)?.n === p.n)
  const available = Object.keys(COHORTS).filter((c) => progression.some((p) => p.cohort === c) && !sameAsAll(c))
  const cohort = available.includes(picked) ? picked : "all"
  const rows = progression.filter((p) => p.cohort === cohort)
  const data = rows.map((p) => ({
    transition: `${tests[p.before]} → ${tests[p.after]}`,
    gains: p.gains,
    losses: -p.losses,
  }))
  const axis = { fill: "var(--tg-fg-faint)", fontSize: 11 }

  return (
    <>
      {available.length > 1 ? (
        <div role="group" aria-label="Assessment requirements" className="mt-8 inline-flex flex-wrap gap-1.5">
          {available.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={c === cohort}
              onClick={() => setPicked(c)}
              className={`min-h-[44px] rounded-sm border px-3 py-1.5 text-[12px] transition-colors md:min-h-0 ${
                c === cohort
                  ? "border-[var(--tg-fg)] bg-[var(--tg-fg)] text-[var(--tg-bg)]"
                  : "border-[var(--tg-line)] text-[var(--tg-fg)] hover:bg-[var(--tg-surface-hi)]"
              }`}
            >
              {COHORTS[c]}
            </button>
          ))}
        </div>
      ) : null}

      <Panel>
        <div
          role="img"
          aria-label={`Telegraph cases gained and lost between successive executions, ${suite} suite, ${COHORTS[cohort].toLowerCase()}. Values are in the table below.`}
          className="h-[300px] w-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} stackOffset="sign" margin={{ left: 0, right: 16, top: 24, bottom: 4 }} barCategoryGap="30%">
              <CartesianGrid vertical={false} stroke="var(--tg-line-soft)" />
              <XAxis dataKey="transition" tick={axis} stroke="var(--tg-line)" tickLine={false} />
              <YAxis allowDecimals={false} tick={axis} stroke="var(--tg-line)" tickLine={false} tickFormatter={(v: number) => String(Math.abs(v))} />
              <ReferenceLine y={0} stroke="var(--tg-fg-faint)" />
              <Tooltip
                cursor={{ fill: "var(--tg-surface-hi)", opacity: 0.6 }}
                formatter={(v) => Math.abs(Number(v))}
                contentStyle={{ background: "var(--tg-surface)", border: "1px solid var(--tg-line-strong)", fontSize: 12 }}
                labelStyle={{ color: "var(--tg-fg)" }}
                itemStyle={{ color: "var(--tg-fg)" }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="gains" name="Gains" stackId="s" fill="var(--tg-fg)" radius={[3, 3, 0, 0]} isAnimationActive={false}>
                <LabelList dataKey="gains" position="top" fill="var(--tg-fg)" fontSize={12} />
              </Bar>
              <Bar dataKey="losses" name="Losses" stackId="s" fill="var(--tg-fg-faint)" radius={[0, 0, 3, 3]} isAnimationActive={false}>
                <LabelList dataKey="losses" position="bottom" fill="var(--tg-fg)" fontSize={12} formatter={(v: unknown) => Math.abs(Number(v))} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel>
        <table className="w-full table-fixed border-collapse text-[12px]">
          <caption className="sr-only">{`Progression between executions, ${suite} suite, ${COHORTS[cohort].toLowerCase()}`}</caption>
          <colgroup>
            <col className="w-[28%] min-w-[130px]" />
            <col className="w-[8%] min-w-[40px]" />
            <col className="w-[26%] min-w-[110px]" />
            <col className="w-[10%] min-w-[44px]" />
            <col className="w-[14%] min-w-[56px]" />
            <col className="w-[14%] min-w-[56px]" />
          </colgroup>
          <thead>
            <tr className="text-left font-normal text-[var(--tg-fg-faint)]">
              {["Transition", "N", "Fulfilled, before → after", "Net", "Gains", "Losses"].map((h, i) => (
                <th key={h} scope="col" className={`border-b border-[var(--tg-line-strong)] py-3 font-normal ${i === 0 ? "px-3" : "px-2"}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => {
              const net = p.after_success - p.before_success
              return (
                <tr key={`${p.before}-${p.after}`} className="border-b border-[var(--tg-line-soft)]">
                  <th scope="row" className="px-3 py-3.5 text-left align-top font-medium text-[var(--tg-fg)]">
                    {tests[p.before]} → {tests[p.after]}
                  </th>
                  <td className="px-2 py-3.5 align-top tabular-nums text-[var(--tg-fg-dim)]">{p.n}</td>
                  <td className="px-2 py-3.5 align-top">
                    <span className="tabular-nums text-[var(--tg-fg)]">
                      {p.before_success} → {p.after_success}
                    </span>
                    <span className="mt-2 block h-[3px] w-full max-w-[120px] rounded-full bg-[var(--tg-line)]" aria-hidden>
                      <span className="block h-full rounded-full bg-[var(--tg-fg-faint)]" style={{ width: `${(100 * p.before_success) / p.n}%` }} />
                    </span>
                    <span className="mt-1.5 block h-[3px] w-full max-w-[120px] rounded-full bg-[var(--tg-line)]" aria-hidden>
                      <span className="block h-full rounded-full bg-[var(--tg-fg)]" style={{ width: `${(100 * p.after_success) / p.n}%` }} />
                    </span>
                  </td>
                  <td className="px-2 py-3.5 align-top tabular-nums font-medium text-[var(--tg-fg)]">{net > 0 ? `+${net}` : net}</td>
                  <td className="px-2 py-3.5 align-top tabular-nums text-[var(--tg-fg)]">{p.gains}</td>
                  <td className="px-2 py-3.5 align-top tabular-nums text-[var(--tg-fg)]">{p.losses}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <p className="m-0 mt-4 text-[11px] text-[var(--tg-fg-faint)]">
          Counts are Telegraph requests judged fulfilled. Net is the change; gains were unfulfilled before and fulfilled after, losses the reverse. Top bar: before; lower bar: after.
        </p>
      </Panel>
    </>
  )
}

const OUTCOMES = [
  { key: "telegraph_only", label: "Telegraph only", fill: "var(--tg-fg)" },
  { key: "both_success", label: "Both", fill: "var(--tg-fg-faint)" },
  { key: "comparator_only", label: "Competing system only", fill: "var(--tg-line-strong)" },
  { key: "neither_success", label: "Neither", fill: "var(--tg-line-soft)" },
] as const

const signed = (v: number) => `${v > 0 ? "+" : ""}${v.toFixed(1)}`

function HeadToHead({ pairs, name }: { pairs: Results["pairs"]; name: (s: string) => string }) {
  // One shared axis across rows so the intervals can be compared by eye
  const lo = Math.min(0, ...pairs.map((p) => p.bootstrap_low_pp)) - 5
  const hi = Math.max(0, ...pairs.map((p) => p.bootstrap_high_pp)) + 5
  const at = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`

  return (
    <div>
      <ul className="m-0 mb-6 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[11px] text-[var(--tg-fg-dim)]">
        {OUTCOMES.map((o) => (
          <li key={o.key} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-[2px] border border-[var(--tg-line-strong)]" style={{ background: o.fill }} aria-hidden />
            {o.label}
          </li>
        ))}
      </ul>

      <ul className="m-0 list-none divide-y divide-[var(--tg-line-soft)] p-0">
        {pairs.map((p) => {
          const n = p.telegraph_only + p.comparator_only + p.both_success + p.neither_success
          return (
            <li key={p.comparator} className="grid gap-4 py-5 first:pt-0 md:grid-cols-[170px_1fr_1fr] md:items-center md:gap-8">
              <div className="flex items-center gap-2.5 text-[13px] text-[var(--tg-fg)]">
                <SystemMark id={p.comparator} size={20} />
                <span className="leading-[1.3]">{name(p.comparator)}</span>
              </div>

              <div>
                <div
                  className="flex h-5 w-full overflow-hidden rounded-[3px] border border-[var(--tg-line-strong)]"
                  role="img"
                  aria-label={OUTCOMES.map((o) => `${o.label} ${p[o.key]}`).join(", ") + ` of ${n} matched cases`}
                >
                  {OUTCOMES.map((o) => (
                    <span key={o.key} style={{ width: `${(100 * p[o.key]) / n}%`, background: o.fill }} />
                  ))}
                </div>
                <p className="m-0 mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] tabular-nums text-[var(--tg-fg-dim)]">
                  {OUTCOMES.map((o) => (
                    <span key={o.key}>
                      {o.label} <span className="text-[var(--tg-fg)]">{p[o.key]}</span>
                    </span>
                  ))}
                </p>
              </div>

              <div>
                <p className="m-0 text-[13px] tabular-nums text-[var(--tg-fg)]">
                  {signed(p.difference_pp)} percentage points{" "}
                  <span className="text-[11px] text-[var(--tg-fg-dim)]">
                    (95% interval {p.bootstrap_low_pp.toFixed(1)} to {p.bootstrap_high_pp.toFixed(1)})
                  </span>
                </p>
                <div
                  className="relative mt-2.5 h-4"
                  role="img"
                  aria-label={`Difference ${signed(p.difference_pp)} percentage points, 95% interval ${oneDecimal(p.bootstrap_low_pp)} to ${oneDecimal(p.bootstrap_high_pp)}`}
                >
                  <span className="absolute left-0 right-0 top-1/2 h-px bg-[var(--tg-line)]" />
                  <span className="absolute top-0 h-full w-px bg-[var(--tg-fg-faint)]" style={{ left: at(0) }} />
                  <span
                    className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-[var(--tg-fg-dim)]"
                    style={{ left: at(p.bootstrap_low_pp), width: `${((p.bootstrap_high_pp - p.bootstrap_low_pp) / (hi - lo)) * 100}%` }}
                  />
                  <span
                    className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--tg-fg)]"
                    style={{ left: at(p.difference_pp) }}
                  />
                </div>
              </div>
            </li>
          )
        })}
      </ul>

      <div className="mt-2 hidden md:grid md:grid-cols-[170px_1fr_1fr] md:gap-8" aria-hidden>
        <span />
        <span />
        <div className="relative h-4 text-[11px] tabular-nums text-[var(--tg-fg-faint)]">
          {lo + 5 < 0 ? (
            <span className="absolute -translate-x-1/2" style={{ left: at(lo + 5) }}>{signed(lo + 5)}</span>
          ) : null}
          <span className="absolute -translate-x-1/2" style={{ left: at(0) }}>0</span>
          <span className="absolute -translate-x-1/2" style={{ left: at(hi - 5) }}>{signed(hi - 5)}</span>
        </div>
      </div>
      <p className="m-0 mt-3 text-[11px] text-[var(--tg-fg-faint)]">
        The difference in fulfilment is shown in percentage points: Telegraph minus the competing system. Dot: difference. Line: 95% interval. The axis is shared across rows.
      </p>
    </div>
  )
}

function CategoryMatrix({
  caption,
  groups,
  cats,
  name,
}: {
  caption: string
  groups: string[]
  cats: Results["categories"]
  name: (s: string) => string
}) {
  const tg = (s: string) => (s === "TELEGRAPH" ? "bg-[var(--tg-surface-hi)]" : "")
  return (
    <table className="w-full table-fixed border-collapse text-[12px]">
      <caption className="sr-only">{caption}</caption>
      <colgroup>
        <col className="w-[27%] min-w-[140px]" />
        <col className="w-[6%] min-w-[36px]" />
        {SYSTEM_ORDER.map((s) => (
          <col key={s} />
        ))}
      </colgroup>
      <thead>
        <tr>
          <th scope="col" className="border-b border-[var(--tg-line-strong)] px-3 py-3 text-left font-normal text-[var(--tg-fg-faint)]">
            Category
          </th>
          <th scope="col" className="border-b border-[var(--tg-line-strong)] px-2 py-3 text-left font-normal text-[var(--tg-fg-faint)]">
            N
          </th>
          {SYSTEM_ORDER.map((s) => (
            <th key={s} scope="col" className={`border-b border-[var(--tg-line-strong)] px-2 py-3 text-left font-medium text-[var(--tg-fg)] ${tg(s)}`}>
              <span className="flex flex-col items-start gap-1.5">
                <SystemMark id={s} size={18} />
                <span className="break-words leading-[1.3]">{name(s)}</span>
              </span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {groups.map((g) => {
          const n = cats.find((c) => c.category === g)?.n ?? 0
          return (
            <tr key={g} className="border-b border-[var(--tg-line-soft)]">
              <th scope="row" className="px-3 py-3 text-left font-normal leading-[1.4] text-[var(--tg-fg)]">
                {g}
              </th>
              <td className="px-2 py-3 tabular-nums text-[var(--tg-fg-dim)]">{n}</td>
              {SYSTEM_ORDER.map((s) => {
                const c = cats.find((x) => x.category === g && x.system === s)
                return (
                  <td key={s} className={`px-2 py-3 ${tg(s)}`}>
                    {c ? (
                      <div className="flex flex-col gap-1.5">
                        <span className={`tabular-nums text-[var(--tg-fg)] ${s === "TELEGRAPH" ? "font-medium" : ""}`}>{c.success}</span>
                        <span className="h-[3px] w-full max-w-[90px] rounded-full bg-[var(--tg-line)]" aria-hidden>
                          <span
                            className={`block h-full rounded-full ${s === "TELEGRAPH" ? "bg-[var(--tg-fg)]" : "bg-[var(--tg-fg-faint)]"}`}
                            style={{ width: `${(100 * c.success) / (c.n || 1)}%` }}
                          />
                        </span>
                      </div>
                    ) : (
                      <span className="text-[var(--tg-fg-faint)]">—</span>
                    )}
                  </td>
                )
              })}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

function Note({ children }: { children: ReactNode }) {
  return <p className="m-0 mt-4 max-w-[860px] text-[12px] leading-[1.7] text-[var(--tg-fg-faint)]">{children}</p>
}

function Panel({ children }: { children: ReactNode }) {
  // Wide tables scroll inside their card on narrow screens instead of widening the page
  return <div className="mt-8 overflow-x-auto rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-5 md:p-6 [&_table]:min-w-[760px]">{children}</div>
}

type CaseData = { columns: string[]; rows: (string | number | null)[][] }

export function Explorer({ data, improvement }: { data: Results; improvement?: ReactNode }) {
  const [test, setTest] = useState("t3r")
  const [suite, setSuite] = useState("standard")
  const [metric, setMetric] = useState<(typeof METRICS)[number]["id"]>("success")
  const [dim, setDim] = useState("domain")
  const name = (s: string) => data.models[s] ?? s
  const testOptions = Object.entries(data.tests).map(([id, label]) => ({ id, label, sub: MODES[id] }))

  const rows = useMemo(
    () =>
      data.metrics
        .filter((m) => m.test === test && m.suite === suite)
        .sort((a, b) => SYSTEM_ORDER.indexOf(a.system as never) - SYSTEM_ORDER.indexOf(b.system as never)),
    [data, test, suite],
  )
  const isTime = metric === "median_s" || metric === "p95_s"
  const chart = rows.map((r) => ({ key: r.system, system: name(r.system), value: r[metric], n: r.n }))
  const modeNote =
    metric === "verified_success"
      ? "Fulfilment measures whether the answer delivers the required intelligence to a usable standard. Verified fulfilment additionally requires all applicable factual requirements to be verified, with at least one factual requirement verified."
      : metric === "success"
        ? suite === "standard"
          ? "Complete, usable answers."
          : "All material deliverables judged usable from the answer, with no established material error."
        : "Recorded measure from the same assigned workload."

  // Breakdowns that list exactly the same categories (all three do for commercial) would change nothing, so only one is offered
  const dimSignature = (d: string) =>
    [...new Set(data.categories.filter((c) => c.test === test && c.suite === suite && c.dimension === d).map((c) => c.category))].sort().join("|")
  const dims = DIMENSIONS.filter((d, i, all) => all.findIndex((x) => dimSignature(x.id) === dimSignature(d.id)) === i)
  const activeDim = dims.some((d) => d.id === dim) ? dim : dims[0].id
  const cats = data.categories.filter((c) => c.test === test && c.suite === suite && c.dimension === activeDim)
  const groups = [...new Set(cats.map((c) => c.category))]

  const progression = data.progression.filter((p) => p.suite === suite)

  return (
    <div>
      <Section id="compare">
        <SectionHeading
          eyebrow="Performance across all tests"
          lede="Telegraph led standard intelligence fulfilment in all four executions. In the custom tool-enabled comparison (Test 2), Telegraph fulfilled 89.7% of standard requests and Claude Sonnet 5.5 fulfilled 83.8%. Claude led commercial workflows, 63.0% to 37.0%."
        >
          Fulfilment, verification, latency
        </SectionHeading>
        <Panel>
          <h3 className="m-0 mb-4 text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">Choose a run to explore</h3>
          <div className="flex flex-wrap items-end gap-x-10 gap-y-4">
            <Segmented label="Benchmarks" value={test} onChange={setTest} options={testOptions} />
            <Segmented label="Suite" value={suite} onChange={setSuite} options={SUITES} />
          </div>
          <p className="m-0 mt-4 text-[12px] leading-[1.5] text-[var(--tg-fg-faint)]">Your choice applies to every chart and table below.</p>
        </Panel>
        <div className="mt-8">
          <Segmented label="Measure" value={metric} onChange={(v) => setMetric(v as typeof metric)} options={[...METRICS]} />
        </div>
        <Panel>
          <h3 className="m-0 mb-5 text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">All four executions · {SUITES.find((s) => s.id === suite)?.label}</h3>
          <ExecutionsChart data={data} suite={suite} metric={metric} metricLabel={METRICS.find((m) => m.id === metric)?.label ?? ""} />
        </Panel>
        <Note>Test 2 is the custom tool-enabled comparison: the comparison models had external tools. The other three executions are standalone comparisons. The lines join executions for readability; each point is a separate run.</Note>
        <h3 className="m-0 mt-12 text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">
          Selected execution · {data.tests[test]} · {MODES[test]}
        </h3>
        <Panel>
          <ComparisonChart
            rows={chart}
            isTime={isTime}
            label={`${METRICS.find((m) => m.id === metric)?.label}, ${data.tests[test]}, ${suite}`}
          />
        </Panel>
        <Note>
          {data.tests[test]} — {MODES[test]}. {modeNote}
        </Note>
        <Panel>
          <SystemMatrix rows={rows} name={name} groups={attainmentGroups} caption="Fulfilment, factual verification and requirement counts" />
        </Panel>
        <Panel>
          <SystemMatrix rows={rows} name={name} groups={costGroups} caption="Latency and recorded charges" />
          <dl className="m-0 mt-6 space-y-2 border-t border-[var(--tg-line-soft)] pt-4 text-[12px] leading-[1.7]">
            {[...new Set(rows.map((r) => r.cost_basis))].map((basis) => (
              <div key={basis} className="flex flex-col gap-0.5 md:flex-row md:gap-4">
                <dt className="shrink-0 text-[var(--tg-fg-faint)] md:w-[26%]">
                  {rows.filter((r) => r.cost_basis === basis).map((r) => name(r.system)).join(", ")}
                </dt>
                <dd className="m-0 text-[var(--tg-fg-dim)]">Cost basis: {basis}</dd>
              </div>
            ))}
          </dl>
          <Note>
            Telegraph’s recorded charges are test USDC charged to the payer, excluding node inference and infrastructure. The other models’ recorded costs estimate model usage and applicable tool fees. These figures represent different cost components. Missing charge records are not assumed to be zero.
          </Note>
        </Panel>
      </Section>

      <Overall data={data} />

      <Section id="head-to-head">
        <SectionHeading eyebrow="Head-to-head results">Telegraph against each competing system</SectionHeading>
        <Panel>
          <HeadToHead pairs={data.pairs.filter((p) => p.test === test && p.suite === suite)} name={name} />
        </Panel>
        <Note>“Neither” means neither system fully fulfilled the request.</Note>
      </Section>

      <Section id="progression">
        <SectionHeading eyebrow="Improvement over successive revisions">Telegraph across successive executions</SectionHeading>
        <ProgressionPanel progression={progression} tests={data.tests} suite={suite} />
        <Note>
          Between the last two runs, all 46 commercial assessment requirements were unchanged and 145 standard ones changed. The latest revision has not been tested against comparators with custom tools, so use the assessment-requirement groups for like-for-like comparison.
        </Note>
      </Section>

      {improvement}

      <Section id="industry">
        <SectionHeading eyebrow="Commercial outcomes and industries">Results by {DIMENSIONS.find((d) => d.id === activeDim)?.label.toLowerCase()}</SectionHeading>
        {dims.length > 1 ? (
          <div className="mt-8 flex flex-wrap items-end gap-4">
            <Segmented label="Breakdown" value={activeDim} onChange={setDim} options={dims} />
          </div>
        ) : null}
        <Panel>
          <CategoryMatrix
            caption={`${data.tests[test]} ${suite} results by ${activeDim}`}
            groups={groups}
            cats={cats}
            name={name}
          />
        </Panel>
        <Note>Results are reported by category, with the corresponding number of requests (N). A dash means the model was not run. Each bar shows the count as a share of N.</Note>
      </Section>

      <Missions key={test} missions={data.missions} test={test} name={name} testLabel={data.tests[test]} />

      <CaseExplorer test={test} testLabel={data.tests[test]} suite={suite} name={name} />
    </div>
  )
}

function Missions({
  missions,
  test,
  name,
  testLabel,
}: {
  missions: Mission[]
  test: string
  name: (s: string) => string
  testLabel: string
}) {
  const [page, setPage] = useState(0)
  const pages = Math.ceil(missions.length / MISSIONS_PER_PAGE)
  const start = page * MISSIONS_PER_PAGE
  const shown = missions.slice(start, start + MISSIONS_PER_PAGE)
  const tg = (s: string) => (s === "TELEGRAPH" ? "bg-[var(--tg-surface-hi)]" : "")

  return (
    <Section id="missions">
      <SectionHeading eyebrow="Commercial workflows">
        All {missions.length} commercial missions
      </SectionHeading>
      <Panel>
        <table className="w-full table-fixed border-collapse text-[12px]">
          <caption className="sr-only">{`Commercial mission verdicts, ${testLabel}, page ${page + 1} of ${pages}`}</caption>
          <colgroup>
            <col className="w-[8%] min-w-[56px]" />
            <col className="w-[19%] min-w-[110px]" />
            {SYSTEM_ORDER.map((s) => (
              <col key={s} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className="border-b border-[var(--tg-line-strong)] px-3 py-3 text-left font-normal text-[var(--tg-fg-faint)]">
                Mission
              </th>
              <th scope="col" className="border-b border-[var(--tg-line-strong)] px-2 py-3 text-left font-normal text-[var(--tg-fg-faint)]">
                Domain
              </th>
              {SYSTEM_ORDER.map((s) => (
                <th key={s} scope="col" className={`border-b border-[var(--tg-line-strong)] px-2 py-3 text-left font-medium text-[var(--tg-fg)] ${tg(s)}`}>
                  <span className="flex flex-col items-start gap-1.5">
                    <SystemMark id={s} size={18} />
                    <span className="break-words leading-[1.3]">{name(s)}</span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((m) => (
              <tr key={m.case_id} className="border-b border-[var(--tg-line-soft)]">
                <th scope="row" className="px-3 py-3 text-left align-top font-medium text-[var(--tg-fg)]">
                  {m.case_id}
                </th>
                <td className="px-2 py-3 align-top leading-[1.4] text-[var(--tg-fg-dim)]">{m.domain}</td>
                {SYSTEM_ORDER.map((s) => (
                  <td key={s} className={`px-2 py-3 align-top ${tg(s)}`}>
                    <VerdictMark value={m[`${test}_${s}`]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <VerdictLegend suite="commercial" />
        <Pager label="Commercial missions pages" page={page} pages={pages} total={missions.length} perPage={MISSIONS_PER_PAGE} onPage={setPage} />
      </Panel>
      <Note>Verdicts are as recorded by the grader. Commercial fulfilment is separate from independent factual verification.</Note>
    </Section>
  )
}

const MISSIONS_PER_PAGE = 10
const CASES_PER_PAGE = 10

const filled = <circle cx="6" cy="6" r="5" fill="currentColor" />
const half = (
  <>
    <circle cx="6" cy="6" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
    <path d="M6 1.4 A4.6 4.6 0 0 1 6 10.6 Z" fill="currentColor" />
  </>
)
const diamond = <rect x="2.2" y="2.2" width="7.6" height="7.6" transform="rotate(45 6 6)" fill="none" stroke="currentColor" strokeWidth="1.4" />
const hollow = <circle cx="6" cy="6" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
const dashed = <circle cx="6" cy="6" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2.2 1.8" />
const dash = <path d="M2 6h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />

// Distinct shapes rather than a good-to-bad colour scale: the grader's verdicts are categories, not a ranking
const VERDICT_SHAPES: Record<string, ReactNode> = {
  FULLY_FULFILLED_ON_FACE: filled,
  PARTIALLY_FULFILLED: half,
  JUSTIFIED_DEGRADED_OUTCOME: diamond,
  COMPLETE_USABLE: filled,
  PARTIAL: half,
  JUSTIFIED_UNAVAILABLE: diamond,
  INCONCLUSIVE: dashed,
  INCORRECT: hollow,
  NOT_RUN: dash,
}

const VERDICTS_BY_SUITE: Record<string, string[]> = {
  commercial: ["FULLY_FULFILLED_ON_FACE", "PARTIALLY_FULFILLED", "JUSTIFIED_DEGRADED_OUTCOME", "INCORRECT", "NOT_RUN"],
  standard: ["COMPLETE_USABLE", "PARTIAL", "JUSTIFIED_UNAVAILABLE", "INCORRECT", "INCONCLUSIVE"],
}

const LEGEND_DEFINITIONS: Record<string, string> = {
  "commercial:FULLY_FULFILLED_ON_FACE": "fulfilled — according to the defined commercial assessment criteria",
  "standard:COMPLETE_USABLE": "fulfilled — complete, usable answer",
}

function VerdictLegend({ suite }: { suite: string }) {
  return (
    <ul className="m-0 mt-5 flex list-none flex-wrap gap-x-5 gap-y-2 border-t border-[var(--tg-line-soft)] p-0 pt-4 text-[11px] text-[var(--tg-fg-dim)]">
      {(VERDICTS_BY_SUITE[suite] ?? []).map((v) => (
        <li key={v} className="flex items-center gap-2">
          <VerdictShape value={v} />
          {LEGEND_DEFINITIONS[`${suite}:${v}`] ?? verdict(v)}
        </li>
      ))}
    </ul>
  )
}

function Pager({
  label,
  page,
  pages,
  total,
  perPage,
  onPage,
}: {
  label: string
  page: number
  pages: number
  total: number
  perPage: number
  onPage: (p: number) => void
}) {
  const btn =
    "min-h-[44px] min-w-[44px] rounded-sm border px-2.5 py-1.5 text-[12px] tabular-nums md:min-h-0 md:min-w-[32px] transition-colors disabled:cursor-not-allowed disabled:opacity-40"
  const idle = "border-[var(--tg-line)] text-[var(--tg-fg)] enabled:hover:bg-[var(--tg-surface-hi)]"
  const start = page * perPage
  // Long lists show the first page, last page and a window around the current one
  const numbers = Array.from({ length: pages }, (_, i) => i).filter((i) => pages <= 7 || i === 0 || i === pages - 1 || Math.abs(i - page) <= 1)
  return (
    <nav aria-label={label} className="mt-5 flex flex-wrap items-center justify-between gap-3">
      <p className="m-0 text-[12px] text-[var(--tg-fg-dim)]" aria-live="polite">
        {total === 0 ? "No matching cases" : `Showing ${start + 1}–${Math.min(start + perPage, total)} of ${total}`}
      </p>
      {pages > 1 ? (
        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" className={`${btn} ${idle}`} disabled={page === 0} onClick={() => onPage(page - 1)}>
            Previous
          </button>
          {numbers.map((i, k) => (
            <span key={i} className="flex items-center gap-1.5">
              {k > 0 && i - numbers[k - 1] > 1 ? <span aria-hidden className="px-1 text-[var(--tg-fg-faint)]">…</span> : null}
              <button
                type="button"
                aria-label={`Page ${i + 1}`}
                aria-current={i === page ? "page" : undefined}
                className={`${btn} ${i === page ? "border-[var(--tg-fg)] bg-[var(--tg-fg)] text-[var(--tg-bg)]" : idle}`}
                onClick={() => onPage(i)}
              >
                {i + 1}
              </button>
            </span>
          ))}
          <button type="button" className={`${btn} ${idle}`} disabled={page === pages - 1} onClick={() => onPage(page + 1)}>
            Next
          </button>
        </div>
      ) : null}
    </nav>
  )
}

function VerdictShape({ value }: { value: string }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" className="shrink-0 text-[var(--tg-fg)]" aria-hidden>
      {VERDICT_SHAPES[value] ?? VERDICT_SHAPES.NOT_RUN}
    </svg>
  )
}

export function VerdictMark({ value }: { value?: string }) {
  const v = value || "NOT_RUN"
  return (
    <span className="flex items-start gap-2 leading-[1.4] text-[var(--tg-fg)]">
      <span className="mt-[2px]">
        <VerdictShape value={v} />
      </span>
      <span>{verdict(v)}</span>
    </span>
  )
}

function CaseExplorer({ test, testLabel, suite, name }: { test: string; testLabel: string; suite: string; name: (s: string) => string }) {
  const [page, setPage] = useState(0)
  const [data, setData] = useState<CaseData | null>(null)
  const [failed, setFailed] = useState(false)
  const [q, setQ] = useState("")
  const [filter, setFilter] = useState("all")
  const [open, setOpen] = useState<string | null>(null)

  useEffect(() => {
    fetch("/specialist-advantage/cases")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setData)
      .catch(() => setFailed(true))
  }, [])

  const cases = useMemo(() => {
    if (!data) return []
    const col = Object.fromEntries(data.columns.map((c, i) => [c, i]))
    const by = new Map<string, Record<string, string | number | null>[]>()
    for (const row of data.rows) {
      if (row[col.test] !== test) continue
      const rec = Object.fromEntries(data.columns.map((c, i) => [c, row[i]]))
      const id = String(rec.case_id)
      by.set(id, [...(by.get(id) ?? []), rec])
    }
    return [...by.entries()]
  }, [data, test])

  const shown = cases.filter(([id, rs]) => {
    const tg = rs.find((r) => r.system === "TELEGRAPH")
    const others = rs.filter((r) => r.system !== "TELEGRAPH")
    const text = `${id} ${tg?.capability ?? ""} ${tg?.domain ?? rs[0].domain}`.toLowerCase()
    // A search looks across both suites; without one, only the selected suite is listed
    const needle = q.trim().toLowerCase()
    if (!needle && rs[0].suite !== suite) return false
    if (!text.includes(needle)) return false
    if (filter === "win") return !!tg?.success && others.some((r) => !r.success)
    if (filter === "loss") return !tg?.success && others.some((r) => r.success)
    if (filter === "none") return rs.every((r) => !r.success)
    return true
  })
  const pages = Math.max(1, Math.ceil(shown.length / CASES_PER_PAGE))
  const current = Math.min(page, pages - 1)
  const visible = shown.slice(current * CASES_PER_PAGE, (current + 1) * CASES_PER_PAGE)
  const selected = cases.find(([id]) => id === open)
  const tg = (s: string) => (s === "TELEGRAPH" ? "bg-[var(--tg-surface-hi)]" : "")
  const head = "border-b border-[var(--tg-line-strong)] px-2 py-3 text-left"

  return (
    <Section id="requests">
      <SectionHeading eyebrow="Explore every request" lede={`${testLabel} · ${suite === "standard" ? "Standard" : "Commercial"} suite. Change the benchmark or suite in the card above.`}>
        Case-level verdicts
      </SectionHeading>
      <div className="mt-8 flex flex-wrap items-end gap-4">
        <label className="flex w-full flex-col gap-1.5 text-[12px] text-[var(--tg-fg-dim)] sm:w-auto">
          Search case ID, capability or domain (both suites)
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setPage(0)
            }}
            placeholder="e.g. KY02 or trade"
            className="min-h-[44px] w-full rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] px-3 py-2 text-[16px] text-[var(--tg-fg)] sm:w-[260px] md:min-h-0 md:text-[13px] outline-none placeholder:text-[var(--tg-fg-faint)] focus-visible:border-[var(--tg-line-strong)]"
          />
        </label>
        <Segmented
          label="Outcome"
          value={filter}
          onChange={(v) => {
            setFilter(v)
            setPage(0)
          }}
          options={[
            { id: "all", label: "All cases" },
            { id: "win", label: "Telegraph fulfilled; a competing system did not" },
            { id: "loss", label: "Fulfilled only by a competing system" },
            { id: "none", label: "No system fulfilled" },
          ]}
        />
      </div>
      <Panel>
        {failed ? (
          <p className="m-0 text-[13px] text-[var(--tg-fg-dim)]">Case data could not be loaded. The full set is available as a CSV download below.</p>
        ) : !data ? (
          <p className="m-0 text-[13px] text-[var(--tg-fg-dim)]">Loading case data…</p>
        ) : (
          <>
            <table className="w-full table-fixed border-collapse text-[12px]">
              <caption className="sr-only">{`Case verdicts, ${shown.length} cases, page ${current + 1} of ${pages}`}</caption>
              <colgroup>
                <col className="w-[120px] md:w-[11%] md:min-w-[84px]" />
                <col className="w-[17%] min-w-[110px]" />
                {SYSTEM_ORDER.map((s) => (
                  <col key={s} />
                ))}
              </colgroup>
              <thead>
                <tr>
                  <th scope="col" className={`${head} px-3 font-normal text-[var(--tg-fg-faint)]`}>
                    Case
                  </th>
                  <th scope="col" className={`${head} font-normal text-[var(--tg-fg-faint)]`}>
                    Domain
                  </th>
                  {SYSTEM_ORDER.map((s) => (
                    <th key={s} scope="col" className={`${head} font-medium text-[var(--tg-fg)] ${tg(s)}`}>
                      <span className="flex flex-col items-start gap-1.5">
                        <SystemMark id={s} size={18} />
                        <span className="break-words leading-[1.3]">{name(s)}</span>
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map(([id, rs]) => (
                  <tr key={id} className={`border-b border-[var(--tg-line-soft)] ${id === open ? "bg-[var(--tg-surface-strong)]" : ""}`}>
                    <th scope="row" className="px-3 py-3 text-left align-top font-medium text-[var(--tg-fg)]">
                      <button
                        type="button"
                        aria-pressed={id === open}
                        onClick={() => setOpen(id === open ? null : id)}
                        className="inline-flex min-h-[44px] items-center whitespace-nowrap text-left underline underline-offset-2 hover:text-[var(--tg-fg-dim)] md:min-h-0"
                      >
                        {id}
                      </button>
                    </th>
                    <td className="px-2 py-3 align-top leading-[1.4] text-[var(--tg-fg-dim)]">{rs[0].domain}</td>
                    {SYSTEM_ORDER.map((s) => {
                      const r = rs.find((x) => x.system === s)
                      return (
                        <td key={s} className={`px-2 py-3 align-top ${tg(s)}`}>
                          <VerdictMark value={r ? String(r.verdict) : "NOT_RUN"} />
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <VerdictLegend suite={suite} />
            <Pager label="Case verdicts pages" page={current} pages={pages} total={shown.length} perPage={CASES_PER_PAGE} onPage={setPage} />
          </>
        )}
      </Panel>

      <div aria-live="polite" className="mt-6 rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-5 md:p-6">
        {selected ? (
          <>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="m-0 text-[14px] font-medium text-[var(--tg-fg)]">
                {selected[0]} <span className="font-normal text-[var(--tg-fg-dim)]">· {selected[1][0].domain}</span>
              </h3>
              <span className="flex items-center gap-4 text-[12px]">
                <a className="text-[var(--tg-fg)] underline underline-offset-2" href={`/specialist-advantage/benchmark-evidence?case=${encodeURIComponent(selected[0])}&test=${test}`}>
                  Open the prompt and full responses
                </a>
                <button type="button" onClick={() => setOpen(null)} className="text-[var(--tg-fg-dim)] underline underline-offset-2 hover:text-[var(--tg-fg)]">
                  Close
                </button>
              </span>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-[12px]">
                <caption className="sr-only">Recorded verdicts and requirement counts for {selected[0]}</caption>
                <thead>
                  <tr className="text-left text-[var(--tg-fg-faint)]">
                    {["System", "Verdict", "Usable requirements", "Verified fulfilment", "Latency"].map((h) => (
                      <th key={h} scope="col" className="border-b border-[var(--tg-line-strong)] px-2 py-2 font-normal">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...selected[1]]
                    .sort((a, b) => SYSTEM_ORDER.indexOf(a.system as never) - SYSTEM_ORDER.indexOf(b.system as never))
                    .map((r) => (
                      <tr key={String(r.system)} className={`border-b border-[var(--tg-line-soft)] ${tg(String(r.system))}`}>
                        <th scope="row" className="px-2 py-2.5 text-left font-medium text-[var(--tg-fg)]">
                          <span className="flex items-center gap-2">
                            <SystemMark id={String(r.system)} size={16} />
                            {name(String(r.system))}
                          </span>
                        </th>
                        <td className="px-2 py-2.5">
                          <VerdictMark value={String(r.verdict)} />
                        </td>
                        <td className="px-2 py-2.5 tabular-nums text-[var(--tg-fg)]" title={`${r.usable_requirements} of ${r.requirements} requirements usable`}>
                          {Number(r.requirements) ? pct(Number(r.usable_requirements), Number(r.requirements)) : "—"}
                        </td>
                        <td className="px-2 py-2.5 text-[var(--tg-fg)]">{r.verified_success ? "yes" : "no"}</td>
                        <td className="px-2 py-2.5 tabular-nums text-[var(--tg-fg)]">
                          {r.latency_ms == null ? "unavailable" : `${oneDecimal(Number(r.latency_ms) / 1000)} s`}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <p className="m-0 text-[12px] text-[var(--tg-fg-dim)]">Select a case ID to see the exact recorded verdicts and requirement counts.</p>
        )}
      </div>
      <Note>The case table shows all recorded verdicts and requirement counts. Open a case to see its original prompt, the full delivered answers and the assessments in the benchmark evidence explorer.</Note>
    </Section>
  )
}
