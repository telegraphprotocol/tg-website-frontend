import { ArrowDownToLine } from "lucide-react"
import { Section, SectionHeading } from "@/components/landing/redesign/shared"
import { FIGURES, FILES } from "@/lib/specialist-advantage"

const href = (name: string) => `/specialist-advantage/files/${name}`

const size = (bytes: number) => (bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`)
const ext = (name: string) => name.split(".").pop()!.toUpperCase()

const PRIMARY = [
  { name: "The_Specialist_Advantage.pdf", title: "The Specialist Advantage", detail: "Report" },
  { name: "Technical_Appendix.pdf", title: "Technical appendix", detail: "Every model comparison, category table, matched outcome, delivery measurement and requirement-level factual assessment table" },
]

function Badge({ children }: { children: string }) {
  return (
    <span className="inline-flex h-6 min-w-[44px] items-center justify-center rounded-sm border border-[var(--tg-line-strong)] px-1.5 text-[10px] font-medium tracking-[0.08em] text-[var(--tg-fg-dim)]">
      {children}
    </span>
  )
}

function FileRow({ name, label, bytes }: { name: string; label: string; bytes: number }) {
  return (
    <li>
      <a
        href={href(name)}
        className="group flex min-h-[44px] items-center gap-3 rounded-sm px-2 py-2.5 text-[13px] text-[var(--tg-fg)] no-underline transition-colors hover:bg-[var(--tg-surface-hi)]"
      >
        <Badge>{ext(name)}</Badge>
        <span className="min-w-0 flex-1 leading-[1.4]">{label}</span>
        <span className="shrink-0 text-[11px] tabular-nums text-[var(--tg-fg-faint)]">{size(bytes)}</span>
        <ArrowDownToLine className="h-3.5 w-3.5 shrink-0 text-[var(--tg-fg-faint)] transition-colors group-hover:text-[var(--tg-fg)]" aria-hidden />
      </a>
    </li>
  )
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-4 md:p-5">
      <h3 className="m-0 mb-2 px-2 text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">{title}</h3>
      <ul className="m-0 list-none p-0">{children}</ul>
    </div>
  )
}

export const EVIDENCE_PATH = "/specialist-advantage/benchmark-evidence"

// Prominent entry point to the prompt-and-response explorer, placed after the numerical results
export function ExploreEvidence() {
  return (
    <Section id="explore-evidence">
      <div className="rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-surface)] p-6 md:p-10">
        <p className="m-0 text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">Benchmark evidence</p>
        <h2 className="m-0 mt-4 max-w-[760px] text-[clamp(24px,3vw,36px)] font-normal leading-[1.2] text-[var(--tg-fg)]">Explore benchmark prompts and responses</h2>
        <p className="m-0 mt-5 max-w-[780px] text-[13px] leading-[1.85] text-[var(--tg-fg-dim)]">
          See what was asked, what each system delivered and how it was assessed. All 299 original prompts are searchable, with the delivered responses for all four executions (all 5,382 outcomes, including eight non-200 executions, are retained), the individual assessments, the assessment requirements and the available reference evidence. Some reference material and 12 actual Test 2 Telegraph request files are missing. Copy any prompt and try it yourself on Anjoman.
        </p>
        <p className="m-0 mt-3 text-[12px] text-[var(--tg-fg-faint)]">253 standard requests · 46 commercial workflows · 5,382 response and assessment records</p>
        <a
          href={EVIDENCE_PATH}
          className="mt-7 inline-flex h-11 items-center rounded-sm border border-[var(--tg-fg)] bg-[var(--tg-fg)] px-6 text-[13px] font-semibold text-[var(--tg-bg)] no-underline transition-opacity hover:opacity-85"
        >
          Explore benchmark prompts and responses
        </a>
      </div>
    </Section>
  )
}

export function Evidence({ sizes }: { sizes: Record<string, number> }) {
  const primary = new Set(PRIMARY.map((p) => p.name))
  const rows = (group: string) => Object.entries(FILES).filter(([n, f]) => f.group === group && !primary.has(n))

  return (
    <Section id="downloads">
      <SectionHeading eyebrow="Evidence access">Reports, data and method files</SectionHeading>
      <p className="m-0 mt-6 max-w-[860px] text-[13px] leading-[1.85] text-[var(--tg-fg-dim)]">
        The technical appendix covers <strong className="font-semibold text-[var(--tg-fg)]">every model comparison and category table</strong>. The datasets and reproduction script let you <strong className="font-semibold text-[var(--tg-fg)]">recalculate the reported statistics</strong> from 5,382 assessed responses. The original requests, delivered responses, assessments and assessment requirements are available in the repository and the benchmark evidence explorer. Reference coverage remains incomplete for some requests, and 12 actual Test 2 Telegraph request files are missing (see the research limitations).
      </p>
      <p className="m-0 mt-5">
        <a
          className="inline-flex h-11 items-center rounded-sm border border-[var(--tg-fg)] bg-[var(--tg-fg)] px-5 text-[13px] font-semibold text-[var(--tg-bg)] no-underline transition-opacity hover:opacity-85"
          href="https://github.com/telegraphprotocol/specialist-advantage"
          target="_blank"
          rel="noopener noreferrer"
        >
          Benchmark repository ↗
        </a>
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {PRIMARY.map((p) => (
          <a
            key={p.name}
            href={href(p.name)}
            className="group flex flex-col justify-between gap-6 rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-surface)] p-5 no-underline transition-colors hover:border-[var(--tg-fg)] hover:bg-[var(--tg-surface-hi)] md:p-6"
          >
            <span>
              <span className="block text-[16px] leading-[1.3] text-[var(--tg-fg)]">{p.title}</span>
              <span className="mt-2 block text-[12px] leading-[1.6] text-[var(--tg-fg-dim)]">{p.detail}</span>
            </span>
            <span className="flex items-center gap-3 text-[12px] text-[var(--tg-fg)]">
              <Badge>{ext(p.name)}</Badge>
              <span className="tabular-nums text-[var(--tg-fg-faint)]">{size(sizes[p.name])}</span>
              <span className="ml-auto inline-flex items-center gap-1.5 underline underline-offset-2">
                Open <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden />
              </span>
            </span>
          </a>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Group title="Reports">
          {rows("Reports").map(([n, f]) => (
            <FileRow key={n} name={n} label={f.label} bytes={sizes[n]} />
          ))}
        </Group>
        <Group title="Method">
          {rows("Method").map(([n, f]) => (
            <FileRow key={n} name={n} label={f.label} bytes={sizes[n]} />
          ))}
        </Group>
        <Group title="Data">
          {rows("Data").map(([n, f]) => (
            <FileRow key={n} name={n} label={f.label.replace(/ \((CSV|JSON)\)$/, "")} bytes={sizes[n]} />
          ))}
        </Group>
        <Group title="Figures">
          {FIGURES.map((fig) => (
            <li key={fig} className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-2 py-2.5 text-[13px] text-[var(--tg-fg)] sm:flex-nowrap">
              <span className="w-full min-w-0 capitalize leading-[1.4] sm:w-auto sm:flex-1">{fig.replaceAll("_", " ")}</span>
              {(["svg", "png"] as const).map((e) => (
                <a
                  key={e}
                  href={href(`${fig}.${e}`)}
                  aria-label={`${fig.replaceAll("_", " ")} (${e.toUpperCase()}, ${size(sizes[`${fig}.${e}`])})`}
                  className="inline-flex h-11 w-[96px] shrink-0 items-center justify-between md:h-6 rounded-sm border border-[var(--tg-line-strong)] px-2 text-[10px] font-medium tracking-[0.08em] text-[var(--tg-fg-dim)] no-underline transition-colors hover:bg-[var(--tg-surface-hi)] hover:text-[var(--tg-fg)]"
                >
                  {e.toUpperCase()}
                  <span className="font-normal tabular-nums text-[var(--tg-fg-faint)]">{size(sizes[`${fig}.${e}`])}</span>
                </a>
              ))}
            </li>
          ))}
        </Group>
      </div>

      <p className="m-0 mt-8 rounded-sm border border-l-2 border-[var(--tg-line)] border-l-[var(--tg-fg)] bg-[var(--tg-surface)] px-5 py-4 text-[12px] leading-[1.7] text-[var(--tg-fg-dim)]">
        <strong className="font-semibold text-[var(--tg-fg)]">Independent substantive review of the combined assessments is outstanding.</strong> Numerical reproducibility alone is not full independent assessment.
      </p>
    </Section>
  )
}
