// One decimal place, rounding halves up (as the report does): plain toFixed(1) turns 105.85 into "105.8".
export const oneDecimal = (v: number) => (Math.round(Number((v * 10).toPrecision(12))) / 10).toFixed(1)

export const pct = (part: number, whole: number) => `${oneDecimal((100 * part) / whole)}%`

export const SYSTEM_ORDER = ["TELEGRAPH", "CLAUDE", "GPT", "KIMI", "GEMINI"] as const

// Execution mode per test, as stated in the supplied explorer
export const MODES: Record<string, string> = {
  t1: "Standalone",
  t2: "Custom tools enabled",
  t3: "Standalone",
  t3r: "Standalone",
}
