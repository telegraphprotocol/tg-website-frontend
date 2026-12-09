"use client"

import type { ReactElement } from "react"
import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { SiClaude, SiGooglegemini, SiOpenai } from "react-icons/si"
import { oneDecimal } from "@/lib/specialist-advantage-shared"

export type ChartRow = { key: string; system: string; value: number; n: number }

const ICON = 22
const PAD = 14
const AXIS_WIDTH = 184

function Logo({ id, x, y }: { id: string; x: number; y: number }) {
  const common = { x, y, width: ICON, height: ICON, "aria-hidden": true as const }
  if (id === "TELEGRAPH")
    return <image href="/t-logo.png" {...common} className="[[data-tg-theme=light]_&]:invert" />
  const icon = { x, y, size: ICON, color: "var(--tg-fg)", "aria-hidden": true as const }
  if (id === "CLAUDE") return <SiClaude {...icon} />
  if (id === "GPT") return <SiOpenai {...icon} />
  if (id === "GEMINI") return <SiGooglegemini {...icon} />
  // No Kimi mark is available in the installed icon sets, so use a neutral monogram
  return (
    <g aria-hidden>
      <rect x={x} y={y} width={ICON} height={ICON} rx={4} fill="none" stroke="var(--tg-fg)" strokeWidth={1.4} />
      <text x={x + ICON / 2} y={y + ICON / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={600} fill="var(--tg-fg)">
        K
      </text>
    </g>
  )
}

export function SystemMark({ id, size = ICON }: { id: string; size?: number }) {
  return (
    <svg width={ICON} height={ICON} viewBox={`0 0 ${ICON} ${ICON}`} style={{ width: size, height: size }} aria-hidden>
      <Logo id={id} x={0} y={0} />
    </svg>
  )
}

export function ComparisonChart({
  rows,
  isTime,
  label,
}: {
  rows: ChartRow[]
  isTime: boolean
  label: string
}) {
  const byName = new Map(rows.map((r) => [r.system, r]))
  const max = isTime ? undefined : rows[0]?.n

  const Tick = ({ x: rawX = 0, y: rawY = 0, payload }: { x?: number | string; y?: number | string; payload?: { value: string } }): ReactElement => {
    const x = Number(rawX)
    const y = Number(rawY)
    const row = byName.get(payload?.value ?? "")
    return (
      <g>
        <Logo id={row?.key ?? ""} x={x - AXIS_WIDTH + PAD} y={y - ICON / 2} />
        <text
          x={x - AXIS_WIDTH + PAD + ICON + 10}
          y={y}
          dy={4}
          fontSize={12}
          fontWeight={row?.key === "TELEGRAPH" ? 600 : 400}
          fill="var(--tg-fg)"
        >
          {payload?.value}
        </text>
      </g>
    )
  }

  return (
    <div role="img" aria-label={`${label}. Values are in the table below.`} className="w-full" style={{ height: 64 + rows.length * 48 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows} layout="vertical" margin={{ left: 8, right: 96, top: 8, bottom: 4 }} barCategoryGap={12}>
          <CartesianGrid horizontal={false} stroke="var(--tg-line-soft)" />
          <XAxis
            type="number"
            domain={[0, max ?? "auto"]}
            tick={{ fill: "var(--tg-fg-faint)", fontSize: 11 }}
            stroke="var(--tg-line)"
            tickLine={false}
          />
          <YAxis type="category" dataKey="system" width={AXIS_WIDTH} tick={Tick} stroke="var(--tg-line)" tickLine={false} />
          <Tooltip
            cursor={{ fill: "var(--tg-surface-hi)", opacity: 0.6 }}
            content={({ active, payload }) => {
              const r = active ? (payload?.[0]?.payload as ChartRow | undefined) : undefined
              if (!r) return null
              return (
                <div className="rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-surface)] px-3 py-2 text-[12px] text-[var(--tg-fg)] shadow-lg">
                  <div className="font-medium">{r.system}</div>
                  <div className="text-[var(--tg-fg-dim)]">
                    {isTime ? `${oneDecimal(r.value)} s` : `${r.value}/${r.n} · ${((r.value / r.n) * 100).toFixed(1)}%`}
                  </div>
                </div>
              )
            }}
          />
          <Bar
            dataKey="value"
            barSize={26}
            radius={[0, 3, 3, 0]}
            background={{ fill: "var(--tg-surface-hi)", radius: 3 }}
            isAnimationActive={false}
          >
            {rows.map((r) => (
              <Cell key={r.key} fill={r.key === "TELEGRAPH" ? "var(--tg-fg)" : "var(--tg-line-strong)"} />
            ))}
            <LabelList
              dataKey="value"
              position="right"
              fill="var(--tg-fg)"
              fontSize={12}
              formatter={(v: unknown) => {
                const row = rows.find((r) => r.value === v)
                return isTime ? `${oneDecimal(Number(v))} s` : `${v}/${row?.n} · ${((Number(v) / (row?.n ?? 1)) * 100).toFixed(0)}%`
              }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
