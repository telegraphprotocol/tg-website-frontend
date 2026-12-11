"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { MODES, SYSTEM_ORDER, oneDecimal } from "@/lib/specialist-advantage-shared"
import { SystemMark } from "./comparison-chart"
import { Segmented, VerdictMark } from "./explorer"

const BASE = "/specialist-advantage/benchmark-evidence"
const ANJOMAN = "https://anjoman.ai/"

const NAMES: Record<string, string> = {
  TELEGRAPH: "Telegraph",
  CLAUDE: "Claude Sonnet 5.5",
  GPT: "GPT 6.1 Terra",
  KIMI: "Kimi K2.5",
  GEMINI: "Gemini 2.5 Flash",
}
const TESTS: Record<string, string> = { t3r: "Test 3", t3: "Test 2 rerun", t2: "Test 2", t1: "Test 1" }

type CaseIndex = { case_id: string; suite: "standard" | "commercial"; category: string; request: string }
type Metrics = Record<string, string | number | null | undefined>
type Response = { system: string; http_status: number | string; consumer_output: unknown; grade: unknown; metrics: Metrics }
type Execution = { requirements: unknown; references: unknown; responses: Response[] }
type CaseDetail = CaseIndex & { executions: Record<string, Execution> }

const getJson = async <T,>(path: string): Promise<T> => {
  const r = await fetch(path)
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  return r.json()
}

// Delivered responses are shown as plain text, never interpreted as HTML
const toText = (v: unknown) => (typeof v === "string" ? v : JSON.stringify(v, null, 2))
const primaryText = (o: unknown): string => {
  if (typeof o === "object" && o !== null) {
    const r = o as Record<string, unknown>
    if (typeof r.answer === "string") return r.answer
    if (typeof r.result === "string") return r.result
  }
  return toText(o)
}

const PRE =
  "m-0 overflow-auto whitespace-pre-wrap break-words rounded-sm bg-[var(--tg-surface-hi)] p-3 text-[12px] leading-[1.65] text-[var(--tg-fg)]"

// The (sometimes very large) JSON is only built when the section is opened
function Disclosure({ label, value }: { label: string; value: unknown }) {
  const [open, setOpen] = useState(false)
  return (
    <details className="mt-3 border-t border-[var(--tg-line-soft)]" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary className="cursor-pointer py-2.5 text-[12px] font-medium text-[var(--tg-fg)]">{label}</summary>
      {open ? <pre className={`${PRE} max-h-[520px]`}>{toText(value)}</pre> : null}
    </details>
  )
}

function ResponseCard({ r }: { r: Response }) {
  const [full, setFull] = useState(false)
  const m = r.metrics
  const verified = String(m.verified_success) === "1"
  const basis = String(m.cost_basis ?? "")
  const unit = basis.includes("test USDC") ? "test USDC" : "USD estimate"
  const latency = m.latency_ms ? `${oneDecimal(Number(m.latency_ms) / 1000)} s` : "Latency unavailable"
  // Display only: four significant digits hides floating-point noise; the data itself is untouched
  const cost = m.recorded_cost ? `${Number(Number(m.recorded_cost).toPrecision(4))} ${unit}` : "Charge not recorded"
  const o = r.consumer_output

  return (
    <article className={`min-w-0 rounded-sm border p-4 ${r.system === "TELEGRAPH" ? "border-[var(--tg-line-strong)] bg-[var(--tg-surface)]" : "border-[var(--tg-line)]"}`}>
      <h3 className="m-0 flex items-center gap-2.5 text-[14px] font-medium text-[var(--tg-fg)]">
        <SystemMark id={r.system} size={18} />
        {NAMES[r.system] ?? r.system}
      </h3>
      <div className="mt-3 flex flex-col gap-1.5 text-[12px] text-[var(--tg-fg-dim)]">
        <VerdictMark value={String(m.verdict)} />
        <span>{verified ? "Verified fulfilment" : "Verified-fulfilment criterion not met"}</span>
        <span className="tabular-nums">
          HTTP {r.http_status} · {latency} · {cost}
        </span>
        {basis ? <span className="text-[11px] text-[var(--tg-fg-faint)]">{basis}</span> : null}
      </div>
      <div className="mt-3">
        <pre className={`${PRE} ${full ? "" : "max-h-[520px]"}`}>{primaryText(o)}</pre>
        <button
          type="button"
          onClick={() => setFull(!full)}
          className="mt-2 rounded-sm border border-[var(--tg-line)] px-3 py-1.5 text-[12px] text-[var(--tg-fg)] transition-colors hover:bg-[var(--tg-surface-hi)]"
        >
          {full ? "Collapse response" : "Expand response"}
        </button>
      </div>
      {typeof o === "object" && o !== null ? <Disclosure label="Complete delivered response (JSON)" value={o} /> : null}
      <Disclosure label="Individual assessment" value={r.grade} />
    </article>
  )
}

function Detail({ c, test, setTest }: { c: CaseDetail; test: string; setTest: (t: string) => void }) {
  const [system, setSystem] = useState("ALL")
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle")
  const e = c.executions[test]
  const present = SYSTEM_ORDER.filter((s) => e.responses.some((r) => r.system === s))
  const shown = system === "ALL" || !present.includes(system as never) ? "ALL" : system

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.request)
      setCopied("done")
    } catch {
      setCopied("failed")
    }
  }

  return (
    <div>
      <p className="m-0 text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">
        {c.suite === "standard" ? "Standard intelligence" : "Commercial workflow"}
      </p>
      <h2 className="m-0 mt-2 text-[22px] font-normal leading-[1.25] text-[var(--tg-fg)]">
        {c.case_id} · {c.category}
      </h2>

      <p className="m-0 mt-5 mb-1.5 text-[12px] text-[var(--tg-fg-dim)]">What was asked</p>
      <div className="whitespace-pre-wrap break-words rounded-sm bg-[var(--tg-surface-hi)] p-4 text-[13px] leading-[1.75] text-[var(--tg-fg)]">{c.request}</div>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px]">
        <button
          type="button"
          onClick={copy}
          className="rounded-sm border border-[var(--tg-fg)] bg-[var(--tg-fg)] px-3 py-1.5 text-[12px] font-medium text-[var(--tg-bg)] transition-opacity hover:opacity-85"
        >
          {copied === "done" ? "Copied" : copied === "failed" ? "Select the prompt above to copy" : "Copy prompt"}
        </button>
        <a className="text-[var(--tg-fg)] underline underline-offset-2" href={ANJOMAN} target="_blank" rel="noopener noreferrer">
          Open Anjoman to try it
        </a>
        <a
          className="text-[var(--tg-fg)] underline underline-offset-2"
          href={`${BASE}/cases/${encodeURIComponent(c.case_id)}.json`}
          download={`${c.case_id}.json`}
        >
          Download complete case JSON
        </a>
      </div>

      <div className="mt-6 flex flex-wrap items-end gap-x-10 gap-y-3">
        <Segmented
          label="Execution"
          value={test}
          onChange={(t) => {
            setTest(t)
            setSystem("ALL")
          }}
          options={Object.keys(TESTS).map((k) => ({ id: k, label: TESTS[k], sub: MODES[k] }))}
        />
        <Segmented
          label="Systems"
          value={shown}
          onChange={setSystem}
          options={[{ id: "ALL", label: "Compare all systems" }, ...present.map((s) => ({ id: s, label: NAMES[s] }))]}
        />
      </div>

      <p className="m-0 mt-4 text-[12px] text-[var(--tg-fg-faint)]">
        {test === "t2" ? "Custom tool-enabled comparison: the competing models had custom tools." : "Standalone comparison: the competing models used their inference APIs only."} Telegraph used its integrated specialist providers.
      </p>

      <div className="mt-4 flex flex-col gap-4">
        {SYSTEM_ORDER.map((s) => {
          const r = e.responses.find((x) => x.system === s)
          return r && (shown === "ALL" || shown === s) ? <ResponseCard key={`${test}-${s}`} r={r} /> : null
        })}
      </div>

      <Disclosure label="Assessment requirements" value={e.requirements} />
      <Disclosure label="Archived grading references" value={e.references} />
    </div>
  )
}

export function BenchmarkEvidence() {
  const [index, setIndex] = useState<CaseIndex[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [q, setQ] = useState("")
  const [suite, setSuite] = useState("all")
  const [test, setTest] = useState("t3r")
  const [active, setActive] = useState<CaseDetail | null>(null)
  const [loading, setLoading] = useState<string | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const cache = useRef(new Map<string, CaseDetail>())
  const generation = useRef(0)

  const open = async (id: string) => {
    const n = ++generation.current
    setLoading(id)
    setLoadError(null)
    try {
      const c = cache.current.get(id) ?? (await getJson<CaseDetail>(`${BASE}/cases/${encodeURIComponent(id)}.json`))
      cache.current.set(id, c)
      if (n !== generation.current) return
      setActive(c)
      const u = new URL(window.location.href)
      u.searchParams.set("case", id)
      window.history.replaceState(null, "", u)
    } catch (e) {
      if (n === generation.current) setLoadError(`Could not load ${id}: ${(e as Error).message}`)
    } finally {
      if (n === generation.current) setLoading(null)
    }
  }

  // Load the catalogue once, then open the case named in ?case= (or the first one)
  useEffect(() => {
    getJson<CaseIndex[]>(`${BASE}/cases.json`)
      .then((rows) => {
        setIndex(rows)
        const params = new URL(window.location.href).searchParams
        const wanted = params.get("case")
        const wantedTest = params.get("test")
        if (wantedTest && wantedTest in TESTS) setTest(wantedTest)
        const first = rows.find((r) => r.case_id === wanted) ?? rows[0]
        if (first) void open(first.case_id)
      })
      .catch((e: Error) => setError(e.message))
  }, [])

  const rows = useMemo(() => {
    if (!index) return []
    const needle = q.toLowerCase().trim()
    return index.filter(
      (x) => (suite === "all" || x.suite === suite) && (!needle || [x.case_id, x.category, x.request].some((v) => v.toLowerCase().includes(needle))),
    )
  }, [index, q, suite])

  if (error) {
    return <p className="m-0 text-[13px] text-[var(--tg-fg-dim)]">Could not load the benchmark: {error}.</p>
  }

  const list: ReactNode = !index ? (
    <p className="m-0 text-[13px] text-[var(--tg-fg-dim)]">Loading benchmark requests…</p>
  ) : rows.length === 0 ? (
    <p className="m-0 text-[13px] text-[var(--tg-fg-dim)]">No matching requests.</p>
  ) : (
    rows.map((c) => (
      <button
        key={c.case_id}
        type="button"
        aria-current={active?.case_id === c.case_id}
        onClick={() => void open(c.case_id)}
        className={`w-full rounded-sm border px-3 py-2.5 text-left transition-colors ${
          active?.case_id === c.case_id ? "border-[var(--tg-fg)] bg-[var(--tg-surface-hi)]" : "border-[var(--tg-line)] hover:bg-[var(--tg-surface-hi)]"
        }`}
      >
        <span className="block text-[12px] font-medium leading-[1.4] text-[var(--tg-fg)]">
          {c.case_id} · {c.category}
        </span>
        <span className="mt-1 block text-[11px] leading-[1.5] text-[var(--tg-fg-faint)] [overflow-wrap:anywhere]">
          {c.request.slice(0, 105)}
          {c.request.length > 105 ? "…" : ""}
        </span>
      </button>
    ))
  )

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(260px,340px)_minmax(0,1fr)]">
      {/* The box runs the full height of the page; its contents stay pinned in view while scrolling */}
      <aside className="min-w-0 rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-4">
        <div className="lg:sticky lg:top-20 lg:flex lg:h-[calc(100vh-8rem)] lg:flex-col">
        <h2 className="m-0 text-[14px] font-medium text-[var(--tg-fg)]">Requests</h2>
        <label htmlFor="evidence-search" className="mt-4 block text-[12px] text-[var(--tg-fg-dim)]">
          Search prompts
        </label>
        <input
          id="evidence-search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search request, domain or case ID"
          className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[var(--tg-line)] bg-[var(--tg-bg)] px-3 py-2 text-[16px] text-[var(--tg-fg)] md:min-h-0 md:text-[13px] outline-none placeholder:text-[var(--tg-fg-faint)] focus-visible:border-[var(--tg-line-strong)]"
        />
        <div className="mt-4">
          <Segmented
            label="Suite"
            value={suite}
            onChange={setSuite}
            options={[
              { id: "all", label: "All" },
              { id: "standard", label: "Standard" },
              { id: "commercial", label: "Commercial" },
            ]}
          />
        </div>
        <p className="m-0 mt-4 text-[12px] text-[var(--tg-fg-faint)]" aria-live="polite">
          {index ? `${rows.length} of ${index.length} requests` : "Loading…"}
        </p>
        <div className="mt-2 grid max-h-[240px] grid-cols-[minmax(0,1fr)] content-start gap-1.5 overflow-auto lg:max-h-none lg:min-h-0 lg:flex-1">{list}</div>
        </div>
      </aside>

      <section className="min-w-0 rounded-sm border border-[var(--tg-line)] p-4 md:p-6" aria-live="polite">
        {loadError ? (
          <p className="m-0 text-[13px] text-[var(--tg-fg-dim)]">{loadError}</p>
        ) : active ? (
          <div className={loading ? "opacity-60 transition-opacity" : ""}>
            <Detail key={active.case_id} c={active} test={test} setTest={setTest} />
          </div>
        ) : (
          <p className="m-0 text-[13px] text-[var(--tg-fg-dim)]">{loading ? `Loading ${loading}…` : "Loading benchmark requests…"}</p>
        )}
      </section>
    </div>
  )
}
