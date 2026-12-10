"use client"

import type { ReactElement } from "react"
import { CartesianGrid, LabelList, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import type { Results } from "@/lib/specialist-advantage"
import { MODES, SYSTEM_ORDER, oneDecimal } from "@/lib/specialist-advantage-shared"
import { SystemMark } from "./comparison-chart"

export type ExecutionMetric = "success" | "verified_success" | "complete_delivery" | "median_s" | "p95_s"

// One fixed colour per system (never re-assigned when a filter changes). Telegraph is the subject, so it takes the
// neutral ink at a heavier weight; comparators use categorical slots 2-5, validated for both themes. Dash patterns are
// a second cue so identity never rests on colour alone.
const SERIES: Record<string, { color: string; width: number; dash?: string }> = {
  TELEGRAPH: { color: "var(--tg-fg)", width: 3 },
  CLAUDE: { color: "var(--sa-2)", width: 2 },
  GPT: { color: "var(--sa-3)", width: 2, dash: "7 4" },
  KIMI: { color: "var(--sa-4)", width: 2, dash: "2 4" },
  GEMINI: { color: "var(--sa-5)", width: 2, dash: "11 3 2 3" },
}

// Dark values first; light values apply under the site's light theme
const PALETTE =
  "[--sa-2:#e76624] [--sa-3:#00a888] [--sa-4:#d28e05] [--sa-5:#e24d8b] " +
  "[[data-tg-theme=light]_&]:[--sa-2:#f47230] [[data-tg-theme=light]_&]:[--sa-3:#00b894] [[data-tg-theme=light]_&]:[--sa-4:#f2a600] [[data-tg-theme=light]_&]:[--sa-5:#ee7fac]"

type Row = Record<string, string | number | null>

export function ExecutionsChart({
  data,
  suite,
  metric,
  metricLabel,
}: {
  data: Results
  suite: string
  metric: ExecutionMetric
  metricLabel: string
}) {
  const tests = Object.keys(data.tests)
  const isTime = metric === "median_s" || metric === "p95_s"
  const cell = (t: string, s: string) => data.metrics.find((m) => m.test === t && m.suite === suite && m.system === s)
  // Rows are keyed by test id, because two executions share the label "Test 2"
  const modeOf = MODES

  // Case counts are plotted and shown as a percentage of that suite's requests
  const rows: Row[] = tests.map((t) => {
    const r: Row = { test: t }
    for (const s of SYSTEM_ORDER) {
      const m = cell(t, s)
      r[s] = m ? (isTime ? m[metric] : (100 * Number(m[metric])) / m.n) : null
    }
    return r
  })
  const present = SYSTEM_ORDER.filter((s) => rows.some((r) => r[s] !== null))
  const fmt = (v: number | null) => {
    if (v === null) return "—"
    return isTime ? `${oneDecimal(v)} s` : `${oneDecimal(v)}%`
  }

  const Tick = ({ x: rx = 0, y: ry = 0, payload }: { x?: number | string; y?: number | string; payload?: { value: string } }): ReactElement => {
    const x = Number(rx)
    const y = Number(ry)
    return (
      <g>
        <text x={x} y={y + 14} textAnchor="middle" fontSize={12} fill="var(--tg-fg)">
          {data.tests[payload?.value ?? ""]}
        </text>
        {/* Shorter wording and a smaller size on narrow screens, so neighbouring labels don't collide */}
        <text x={x} y={y + 29} textAnchor="middle" fontSize={11} fill="var(--tg-fg-faint)" className="hidden sm:block">
          {modeOf[payload?.value ?? ""]}
        </text>
        <text x={x} y={y + 29} textAnchor="middle" fontSize={10} fill="var(--tg-fg-faint)" className="sm:hidden">
          {modeOf[payload?.value ?? ""]?.startsWith("Custom") ? "Tools on" : modeOf[payload?.value ?? ""]}
        </text>
      </g>
    )
  }

  return (
    <div className={PALETTE}>
      <div role="img" aria-label={`${metricLabel} across all four executions, ${suite} suite. The values are in the table below.`} className="h-[340px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={rows} margin={{ left: 0, right: 44, top: 24, bottom: 8 }}>
            <CartesianGrid vertical={false} stroke="var(--tg-line-soft)" />
            <XAxis dataKey="test" tick={Tick} height={44} stroke="var(--tg-line)" tickLine={false} />
            <YAxis
              domain={[0, isTime ? "auto" : 100]}
              tick={{ fill: "var(--tg-fg-faint)", fontSize: 11 }}
              stroke="var(--tg-line)"
              tickLine={false}
              tickFormatter={(v: number) => (isTime ? `${v} s` : `${v}%`)}
              width={44}
            />
            <Tooltip
              cursor={{ stroke: "var(--tg-fg-faint)", strokeDasharray: "3 3" }}
              content={({ active, payload, label }) => {
                if (!active || !payload?.length) return null
                const row = payload[0].payload as Row
                const t = String(label)
                return (
                  <div className="rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-surface)] px-3 py-2 text-[12px] text-[var(--tg-fg)] shadow-lg">
                    <div className="mb-1.5 font-medium">
                      {data.tests[t]} <span className="font-normal text-[var(--tg-fg-faint)]">· {modeOf[t]}</span>
                    </div>
                    {present.map((s) => (
                      <div key={s} className="flex items-center justify-between gap-6 py-0.5">
                        <span className="flex items-center gap-2 text-[var(--tg-fg-dim)]">
                          <svg width="18" height="6" aria-hidden>
                            <line x1="0" y1="3" x2="18" y2="3" stroke={SERIES[s].color} strokeWidth={SERIES[s].width} strokeDasharray={SERIES[s].dash} />
                          </svg>
                          {data.models[s]}
                        </span>
                        <span className="tabular-nums">{fmt(row[s] as number | null)}</span>
                      </div>
                    ))}
                  </div>
                )
              }}
            />
            {present.map((s) => (
              <Line
                key={s}
                type="linear"
                dataKey={s}
                name={data.models[s]}
                stroke={SERIES[s].color}
                strokeWidth={SERIES[s].width}
                strokeDasharray={SERIES[s].dash}
                connectNulls={false}
                dot={{ r: 4, strokeWidth: 2, stroke: "var(--tg-surface)", fill: SERIES[s].color }}
                activeDot={{ r: 6, strokeWidth: 2, stroke: "var(--tg-surface)", fill: SERIES[s].color }}
                isAnimationActive={false}
              >
                {s === "TELEGRAPH" ? (
                  <LabelList dataKey={s} position="top" offset={10} fill="var(--tg-fg)" fontSize={12} formatter={(v: unknown) => fmt(Number(v))} />
                ) : null}
              </Line>
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <ul className="m-0 mt-4 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-[12px] text-[var(--tg-fg)]">
        {present.map((s) => (
          <li key={s} className="flex items-center gap-2">
            <svg width="26" height="8" aria-hidden>
              <line x1="0" y1="4" x2="26" y2="4" stroke={SERIES[s].color} strokeWidth={SERIES[s].width} strokeDasharray={SERIES[s].dash} />
            </svg>
            <SystemMark id={s} size={14} />
            {data.models[s]}
          </li>
        ))}
      </ul>

      <table className="mt-6 w-full table-fixed border-collapse text-[12px]">
        <caption className="sr-only">{`${metricLabel} for every system in every execution, ${suite} suite`}</caption>
        <colgroup>
          <col className="w-[26%] min-w-[130px]" />
          {tests.map((t) => (
            <col key={t} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <th scope="col" className="border-b border-[var(--tg-line-strong)] px-3 py-2.5 text-left font-normal text-[var(--tg-fg-faint)]">
              System
            </th>
            {tests.map((t) => (
              <th key={t} scope="col" className="border-b border-[var(--tg-line-strong)] px-2 py-2.5 text-left font-normal text-[var(--tg-fg)]">
                {data.tests[t]}
                <span className="block text-[11px] text-[var(--tg-fg-faint)]">{MODES[t]}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {present.map((s) => (
            <tr key={s} className={`border-b border-[var(--tg-line-soft)] ${s === "TELEGRAPH" ? "bg-[var(--tg-surface-hi)]" : ""}`}>
              <th scope="row" className="px-3 py-2.5 text-left font-medium text-[var(--tg-fg)]">
                <span className="flex items-center gap-2.5">
                  <SystemMark id={s} size={16} />
                  {data.models[s]}
                </span>
              </th>
              {tests.map((t) => (
                <td key={t} className={`px-2 py-2.5 tabular-nums text-[var(--tg-fg)] ${s === "TELEGRAPH" ? "font-medium" : ""}`}>
                  {fmt((rows.find((r) => r.test === t)?.[s] as number | null | undefined) ?? null)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
