import { readFile, stat } from "node:fs/promises"
import path from "node:path"

const DIR = path.join(process.cwd(), "src/content/specialist-advantage")

export { MODES, SYSTEM_ORDER } from "./specialist-advantage-shared"

export type Metric = {
  test: string
  suite: string
  system: string
  n: number
  success: number
  success_pct: number
  complete_delivery: number
  verified_success: number
  requirements: number
  usable_requirements: number
  verified_requirements: number
  unverified_requirements: number
  incorrect_requirements: number
  contradicted_requirements: number
  latency_count: number
  median_s: number
  p95_s: number
  cost_records: number
  recorded_cost_total: number
  recorded_cost_per_success: number | null // null when no outcome was fulfilled
  cost_basis: string
}

export type Category = {
  test: string
  suite: string
  dimension: string
  category: string
  system: string
  n: number
  success: number
  verified_success: number
}

export type Pair = {
  test: string
  suite: string
  comparator: string
  telegraph_only: number
  comparator_only: number
  both_success: number
  neither_success: number
  difference_pp: number
  bootstrap_low_pp: number
  bootstrap_high_pp: number
}

export type Progression = {
  before: string
  after: string
  suite: string
  cohort: string
  n: number
  before_success: number
  after_success: number
  gains: number
  losses: number
}

export type Mission = Record<string, string>

export type Results = {
  tests: Record<string, string>
  models: Record<string, string>
  metrics: Metric[]
  categories: Category[]
  pairs: Pair[]
  progression: Progression[]
  missions: Mission[]
}

export async function loadResults(): Promise<Results> {
  return JSON.parse(await readFile(path.join(DIR, "data/results.json"), "utf8"))
}

// Case rows are fetched lazily by the explorer. Columns: see CASE_COLUMNS.
export const CASE_COLUMNS = [
  "test",
  "suite",
  "case_id",
  "domain",
  "capability",
  "system",
  "verdict",
  "success",
  "verified_success",
  "usable_requirements",
  "requirements",
  "latency_ms",
] as const

function parseCsv(text: string): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ""
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"'
        i++
      } else if (c === '"') quoted = false
      else cell += c
    } else if (c === '"') quoted = true
    else if (c === ",") {
      row.push(cell)
      cell = ""
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++
      row.push(cell)
      cell = ""
      if (row.length > 1 || row[0] !== "") rows.push(row)
      row = []
    } else cell += c
  }
  if (cell !== "" || row.length) {
    row.push(cell)
    rows.push(row)
  }
  return rows
}

export async function loadCases(): Promise<(string | number | null)[][]> {
  const [head, ...body] = parseCsv(await readFile(path.join(DIR, "data/case_results.csv"), "utf8"))
  const idx = CASE_COLUMNS.map((c) => head.indexOf(c))
  const numeric = new Set(["success", "verified_success", "usable_requirements", "requirements", "latency_ms"])
  return body.map((r) =>
    CASE_COLUMNS.map((c, i) => {
      const v = r[idx[i]]
      if (!numeric.has(c)) return v
      return v === "" ? null : Number(v)
    }),
  )
}

// Fixed allowlist: only these package files can be downloaded.
export const FILES: Record<string, { file: string; type: string; label: string; group: string }> = {
  "The_Specialist_Advantage.pdf": { file: "The_Specialist_Advantage.pdf", type: "application/pdf", label: "Report (PDF)", group: "Reports" },
  "The_Specialist_Advantage.docx": { file: "The_Specialist_Advantage.docx", type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", label: "Report (Word)", group: "Reports" },
  "The_Specialist_Advantage.html": { file: "The_Specialist_Advantage.html", type: "text/html; charset=utf-8", label: "Report (HTML)", group: "Reports" },
  "Technical_Appendix.pdf": { file: "Technical_Appendix.pdf", type: "application/pdf", label: "Technical appendix (PDF)", group: "Reports" },
  "Technical_Appendix.html": { file: "Technical_Appendix.html", type: "text/html; charset=utf-8", label: "Technical appendix (HTML)", group: "Reports" },
  "results.json": { file: "data/results.json", type: "application/json", label: "Machine-readable results (JSON)", group: "Data" },
  "case_results.csv": { file: "data/case_results.csv", type: "text/csv; charset=utf-8", label: "Case-level results (CSV)", group: "Data" },
  "metrics.csv": { file: "data/metrics.csv", type: "text/csv; charset=utf-8", label: "Headline metrics (CSV)", group: "Data" },
  "category_results.csv": { file: "data/category_results.csv", type: "text/csv; charset=utf-8", label: "Category results (CSV)", group: "Data" },
  "paired_results.csv": { file: "data/paired_results.csv", type: "text/csv; charset=utf-8", label: "Paired results (CSV)", group: "Data" },
  "progression.csv": { file: "data/progression.csv", type: "text/csv; charset=utf-8", label: "Progression (CSV)", group: "Data" },
  "grade_changes.csv": { file: "data/grade_changes.csv", type: "text/csv; charset=utf-8", label: "Grade changes (CSV)", group: "Data" },
  "commercial_missions.csv": { file: "data/commercial_missions.csv", type: "text/csv; charset=utf-8", label: "Commercial missions (CSV)", group: "Data" },
  "Industry_Profiles.md": { file: "Industry_Profiles.md", type: "text/markdown; charset=utf-8", label: "Industry and capability profiles", group: "Data" },
  "reproduce.py": { file: "reproduce.py", type: "text/plain; charset=utf-8", label: "Numerical reproduction script", group: "Method" },
  "original-locked-rubric-v1.0.md": { file: "methodology/reference/original-locked-rubric-v1.0.md", type: "text/markdown; charset=utf-8", label: "Original locked rubric v1.0", group: "Method" },
  "01-lock-requirements.md": { file: "methodology/prompts/01-lock-requirements.md", type: "text/markdown; charset=utf-8", label: "Prompt: lock requirements", group: "Method" },
  "02-grade-answer.md": { file: "methodology/prompts/02-grade-answer.md", type: "text/markdown; charset=utf-8", label: "Prompt: grade answer", group: "Method" },
  "03-audit.md": { file: "methodology/prompts/03-audit.md", type: "text/markdown; charset=utf-8", label: "Prompt: audit", group: "Method" },
  "assessment.schema.json": { file: "methodology/schemas/assessment.schema.json", type: "application/json", label: "Assessment schema", group: "Method" },
  "dataset.schema.json": { file: "methodology/schemas/dataset.schema.json", type: "application/json", label: "Dataset schema", group: "Method" },
  "requirements.schema.json": { file: "methodology/schemas/requirements.schema.json", type: "application/json", label: "Requirements schema", group: "Method" },
}

export const FIGURES = [
  "overall_comparisons",
  "standard_comparisons",
  "commercial_comparisons",
  "standard_domains_tools",
  "commercial_domains_raw",
  "telegraph_progression",
  "telegraph_latency",
  "provider_charges",
  "verification_scope",
]

for (const f of FIGURES) {
  FILES[`${f}.svg`] = { file: `figures/${f}.svg`, type: "image/svg+xml", label: `${f.replaceAll("_", " ")} (SVG)`, group: "Figures" }
  FILES[`${f}.png`] = { file: `figures/${f}.png`, type: "image/png", label: `${f.replaceAll("_", " ")} (PNG)`, group: "Figures" }
}

export async function loadFileSizes(): Promise<Record<string, number>> {
  const sizes = await Promise.all(Object.entries(FILES).map(async ([name, f]) => [name, (await stat(path.join(DIR, f.file))).size] as const))
  return Object.fromEntries(sizes)
}

export async function readPackageFile(name: string) {
  const entry = Object.hasOwn(FILES, name) ? FILES[name] : undefined
  if (!entry) return null
  return { body: await readFile(path.join(DIR, entry.file)), type: entry.type }
}
