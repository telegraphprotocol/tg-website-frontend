import type { Metadata } from "next"
import type { ReactNode } from "react"
import { ArrowUpRight, BookOpen, FileText } from "lucide-react"
import { ArrowDownLine, ArrowRightLine, Box, Eyebrow, Section, SectionHeading } from "@/components/landing/redesign/shared"
import { ThemeScope } from "@/components/landing/redesign/theme-scope"
import { SectionHash } from "@/components/specialist-advantage/section-hash"
import { OpenOnHash } from "./open-on-hash"

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://telegraphprotocol.com"
const description = "How an Open Intelligence Marketplace Enabled Telegraph’s Large Intelligence System (LIS) to Fulfil 82.9% of Intelligence Tasks, Outperforming Frontier Models Like Claude, ChatGPT, Gemini, and Kimi."

export const metadata: Metadata = {
  title: { absolute: "The Specialist Advantage | Telegraph" },
  description,
  openGraph: {
    title: "The Specialist Advantage | Telegraph",
    description,
    url: `${baseUrl}/specialist-advantage`,
    type: "article",
    images: [{ url: `${baseUrl}/telegraph-social-card.jpg`, width: 1200, height: 630, alt: "The Specialist Advantage" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Specialist Advantage | Telegraph",
    description,
    images: [`${baseUrl}/telegraph-social-card.jpg`],
  },
  alternates: { canonical: `${baseUrl}/specialist-advantage` },
}

const FULL_RESEARCH = "/specialist-advantage/full-research"
const EVIDENCE_REPO = "https://github.com/telegraphprotocol/specialist-advantage"

const RESOURCES = [
  { label: "Full research", href: FULL_RESEARCH, Icon: BookOpen },
  { label: "Report", tag: "PDF", href: "/specialist-advantage/files/The_Specialist_Advantage.pdf", Icon: FileText },
  { label: "Appendix", tag: "PDF", href: "/specialist-advantage/files/Technical_Appendix.pdf", Icon: FileText },
  { label: "GitHub", href: EVIDENCE_REPO, Icon: ArrowUpRight, external: true },
]

// One line of buttons to the report, PDFs, evidence explorer and repository, used at the top and the end of the page.
// Scrolls sideways instead of wrapping when the screen is too narrow.
function ResourceButtons({ className = "" }: { className?: string }) {
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:px-0 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
      {RESOURCES.map(({ label, tag, href, Icon, external }) => (
        <a
          key={label}
          className={`inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-surface)] px-4 text-[13px] font-medium text-[var(--tg-fg)] no-underline transition-colors hover:border-[var(--tg-fg)] hover:bg-[var(--tg-surface-strong)] ${className}`}
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          <Icon className="h-4 w-4 text-[var(--tg-fg-dim)]" aria-hidden />
          {label}
          {tag && <span className="rounded-sm border border-[var(--tg-line-strong)] px-1 text-[10px] font-medium tracking-[0.08em] text-[var(--tg-fg-dim)]">{tag}</span>}
        </a>
      ))}
    </div>
  )
}

const bars = [
  { name: "Telegraph (LIS)", count: "248/299", pct: "82.9%", width: "82.94314381%", highlight: true },
  { name: "Claude Sonnet 5.5", count: "82/299", pct: "27.4%", width: "27.42474916%" },
  { name: "GPT 6.1 Terra", count: "70/299", pct: "23.4%", width: "23.41137124%" },
  { name: "Kimi K2.5", count: "58/299", pct: "19.4%", width: "19.39799331%" },
  { name: "Gemini 2.5 Flash", count: "50/299", pct: "16.7%", width: "16.72240803%" },
]

// Test 2, the tool-enabled comparison (5 December): combined fulfilment out of 299 requests
const toolBars = [
  { name: "Telegraph (LIS)", count: "244/299", pct: "81.6%", width: "81.60535117%", highlight: true },
  { name: "Claude Sonnet 5.5", count: "241/299", pct: "80.6%", width: "80.60200669%" },
  { name: "Kimi K2.5", count: "176/299", pct: "58.9%", width: "58.86287625%" },
  { name: "Gemini 2.5 Flash", count: "128/299", pct: "42.8%", width: "42.80936455%" },
]

const comparison = [
  ["Quality", "Improve the model through research, training and testing.", "Improve how intelligence is selected, combined and verified, while benefiting from better-performing providers and evaluators."],
  ["Speed of development", "Overcome research barriers, experiment and train.", "Improve intelligence delivery through software and orchestration updates without retraining underlying models, while incorporating independently developed capabilities."],
  ["Development cost", "Fund research, specialist teams and model development.", "Independent providers and evaluators undertake their own development."],
  ["Computing resources", "Build and operate infrastructure to train and run the model.", "Providers operate their own infrastructure; Telegraph maintains a lean core."],
  ["Expansion", "Develop new capabilities within the model.", "Independent participants introduce intelligence and evaluation across entire industries."],
  ["Parallel development", "Research and engineering teams improve the model.", "Providers, evaluators and Telegraph's orchestration system improve independently and simultaneously."],
]

const runs = [
  ["Telegraph", "77.6%", "81.6%", "78.6%", "82.9%"],
  ["Claude Sonnet 5.5", "28.4%", "80.6%", "27.8%", "27.4%"],
  ["GPT 6.1 Terra", "—", "—", "23.1%", "23.4%"],
  ["Kimi K2.5", "21.1%", "58.9%", "19.1%", "19.4%"],
  ["Gemini 2.5 Flash", "14.7%", "42.8%", "14.7%", "16.7%"],
]

const split = [
  ["Telegraph (LIS)", "216/253 / 16/46", "227/253 / 17/46", "221/253 / 14/46", "225/253 / 23/46"],
  ["Claude Sonnet 5.5", "75/253 / 10/46", "212/253 / 29/46", "73/253 / 10/46", "72/253 / 10/46"],
  ["GPT 6.1 Terra", "—", "—", "63/253 / 6/46", "61/253 / 9/46"],
  ["Kimi K2.5", "59/253 / 4/46", "172/253 / 4/46", "54/253 / 3/46", "56/253 / 2/46"],
  ["Gemini 2.5 Flash", "44/253 / 0/46", "127/253 / 1/46", "43/253 / 1/46", "47/253 / 3/46"],
]

const latest = [
  ["Telegraph", "225/253", "23/46", "123.9s", "2.540", "154 / 2"],
  ["Claude Sonnet 5.5", "72/253", "10/46", "25.4s", "1.707", "49 / 2"],
  ["GPT 6.1 Terra", "61/253", "9/46", "12.4s", "0.415", "52 / 5"],
  ["Kimi K2.5", "56/253", "2/46", "12.5s", "0.202", "40 / 0"],
  ["Gemini 2.5 Flash", "47/253", "3/46", "17.0s", "0.338", "34 / 3"],
]

// Requirement-level factual assessment, latest standalone run (Test 3): 726 requirements per system
const factual = [
  ["Telegraph (LIS)", "726", "373", "266", "12", "7", "68"],
  ["Claude Sonnet 5.5", "726", "214", "174", "8", "1", "329"],
  ["GPT 6.1 Terra", "726", "218", "96", "7", "0", "405"],
  ["Kimi K2.5", "726", "180", "178", "64", "8", "296"],
  ["Gemini 2.5 Flash", "726", "168", "109", "46", "3", "400"],
]

const body = "m-0 text-[14px] leading-[1.85] text-[var(--tg-fg-dim)]"
const lead = "m-0 text-[14px] font-medium leading-[1.85] text-[var(--tg-fg)] md:font-semibold"
const small = "m-0 text-[13px] leading-[1.7] text-[var(--tg-fg-dim)]"
const label = "m-0 text-[12px] font-normal uppercase tracking-[0.18em] text-[var(--tg-fg-faint)]"
const tight = "py-12! md:py-16!"

function Br() {
  return <br />
}

function B({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-[var(--tg-fg)]">{children}</strong>
}

// Collapsed by default; the heading doubles as the toggle, so the closed state stays one line tall
function Expandable({ id, n, title, children }: { id: string; n: string; title: string; children: ReactNode }) {
  return (
    <details
      id={id}
      className="group scroll-mt-24 rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] transition-colors hover:border-[var(--tg-fg-faint)] open:border-[var(--tg-fg-faint)]"
    >
      <summary className="flex cursor-pointer select-none list-none items-center gap-4 px-5 py-4 transition-colors hover:bg-[var(--tg-surface-strong)] group-open:bg-[var(--tg-surface-strong)] md:gap-5 md:px-6 md:py-5 [&::-webkit-details-marker]:hidden">
        <span className="w-6 shrink-0 text-[12px] tracking-[0.2em] text-[var(--tg-fg-faint)]">{n}</span>
        <h2 className="m-0 flex-1 text-[clamp(16px,1.9vw,22px)] font-normal leading-[1.25] text-[var(--tg-fg)]">{title}</h2>
        <span
          aria-hidden
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--tg-line)] bg-[var(--tg-bg)] text-[18px] leading-none text-[var(--tg-fg-dim)] transition-transform group-open:rotate-45 group-open:border-[var(--tg-fg-faint)] group-hover:text-[var(--tg-fg)]"
        >
          +
        </span>
      </summary>
      <div className="border-t border-[var(--tg-line)] px-5 pb-8 md:px-6">{children}</div>
    </details>
  )
}

function DataTable({ label: aria, head, rows, minWidth }: { label: string; head: ReactNode[]; rows: string[][]; minWidth: string }) {
  return (
    <div aria-label={aria} className="mt-4 overflow-x-auto" role="region" tabIndex={0}>
      <table className={`w-full border-collapse text-[12px] tabular-nums ${minWidth}`}>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col" className={`border-b border-[var(--tg-line)] px-2 py-3 align-bottom text-[12px] font-normal text-[var(--tg-fg-dim)] ${i === 0 ? "text-left" : "text-right"}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells], i) => (
            <tr key={name} className={i === 0 ? "bg-[var(--tg-surface-strong)] font-semibold text-[var(--tg-fg)]" : "text-[var(--tg-fg-dim)]"}>
              <th scope="row" className={`border-b border-[var(--tg-line-soft)] px-2 py-3 text-left font-medium ${i === 0 ? "" : "text-[var(--tg-fg)]"}`}>
                {name}
              </th>
              {cells.map((c, j) => (
                <td key={j} className="border-b border-[var(--tg-line-soft)] px-2 py-3 text-right">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Single arrow pointing at the Telegraph card, in the same quiet style as the connector below it:
// horizontal on desktop, vertical when the cards stack
function ArrowToTelegraph({ side }: { side: "left" | "right" }) {
  const flip = side === "right" ? "rotate-180" : ""
  return (
    <div aria-hidden className="flex items-center justify-center">
      <div className="hidden w-8 md:block lg:w-10">
        <ArrowRightLine className={flip} />
      </div>
      <div className="md:hidden">
        <ArrowDownLine className={`h-6! ${flip}`} />
      </div>
    </div>
  )
}

type Bar = { name: string; count: string; pct: string; width: string; highlight?: boolean }

function ComparisonPanel({
  title,
  note,
  bars: rows,
  standard,
  commercial,
  footnote,
}: {
  title: string
  note: string
  bars: Bar[]
  standard: [string, string]
  commercial: [string, string]
  footnote?: string
}) {
  return (
    <div className="min-w-0">
      <h3 className={label}>{title}</h3>
      <p className={`${small} mt-2`}>{note}</p>
      <div aria-label={`${title}: percentage and count of fulfilled requests by system`} className="mt-4 flex flex-col gap-3" role="group">
        {rows.map((b) => (
          <div key={b.name} className={b.highlight ? "rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-surface-strong)] px-3 py-3" : "px-3"}>
            <div className={`flex items-baseline justify-between gap-2 text-[13px] ${b.highlight ? "font-semibold text-[var(--tg-fg)]" : "text-[var(--tg-fg-dim)]"}`}>
              <span>{b.name}</span>
              <span className="whitespace-nowrap tabular-nums">
                <span className="mr-2 text-[12px] font-normal text-[var(--tg-fg-dim)]">{b.count}</span>
                <strong className={`${b.highlight ? "text-[20px]" : "text-[15px] font-medium text-[var(--tg-fg)]"}`}>{b.pct}</strong>
              </span>
            </div>
            <div aria-hidden="true" className="mt-2 h-[6px] rounded-full bg-[var(--tg-line)]">
              <div className={`h-full rounded-full ${b.highlight ? "bg-[var(--tg-fg)]" : "bg-[var(--tg-fg-faint)]"}`} style={{ width: b.width }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--tg-line-soft)] pt-4">
        <div>
          <strong className="block text-[28px] font-normal leading-[1.1]">{standard[0]}</strong>
          <p className={`${small} mt-1`}>{standard[1]}</p>
        </div>
        <div>
          <strong className="block text-[28px] font-normal leading-[1.1]">{commercial[0]}</strong>
          <p className={`${small} mt-1`}>{commercial[1]}</p>
        </div>
      </div>
      {footnote ? <p className={`${small} mt-3`}>{footnote}</p> : null}
    </div>
  )
}

const iconClass = "h-7 w-7 fill-none stroke-[var(--tg-fg)] stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round]"

export default function SpecialistAdvantageSynopsisPage() {
  return (
    <ThemeScope>
      {/* Page-local greys with stronger contrast than the site defaults (secondary text ~12:1, labels ~8:1 in both themes) */}
      <main
        id="main"
        className="text-[var(--tg-fg)] [--tg-fg-dim:#d4d4d4] [--tg-fg-faint:#a8a8a8] [[data-tg-theme=light]_&]:[--tg-fg-dim:#2b2b30] [[data-tg-theme=light]_&]:[--tg-fg-faint:#52525a]"
      >
        <OpenOnHash />
        <SectionHash />
        {/* On desktop the summary fills the first screen below the 72px sticky navbar; type, spacing and padding scale with the viewport height so it fits without scrolling */}
        <section
          id="summary"
          className="border-b border-[var(--tg-line)] px-4 pb-14 pt-28 md:flex md:min-h-[calc(100svh-72px)] md:flex-col md:justify-center md:px-8 md:py-[clamp(20px,5vh,56px)]"
        >
          <div className="mx-auto w-full max-w-[1180px]">
            <Eyebrow>Telegraph research · December 2026</Eyebrow>
            <h1 className="m-0 mt-5 text-[clamp(32px,5vw,60px)] font-normal leading-[1.08] tracking-[-0.01em] md:mt-[clamp(10px,2vh,20px)] md:text-[clamp(28px,min(5vw,7.5vh),60px)]">
              The marketplace for the world’s intelligence.
            </h1>
            <p className="m-0 mt-4 max-w-[900px] text-[clamp(15px,1.6vw,18px)] leading-[1.6] text-[var(--tg-fg-dim)] md:mt-[clamp(8px,1.6vh,16px)] md:text-[clamp(14px,min(1.6vw,2.4vh),18px)]">
              Scaling a Large Intelligence System (LIS) through an open marketplace.
            </p>
            <div className="mt-8 flex max-w-[860px] flex-col gap-5 text-[15px] leading-[1.8] text-[var(--tg-fg-dim)] md:mt-[clamp(14px,3vh,32px)] md:max-w-[min(940px,100%)] md:gap-[clamp(8px,1.8vh,20px)] md:text-[clamp(13px,min(1.15vw,1.95vh),17px)] md:leading-[1.7] lg:grid lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-x-[clamp(32px,4vw,64px)] lg:text-[clamp(12px,min(1.1vw,1.75vh),17px)] lg:leading-[1.65]">
              <div className="flex flex-col gap-5 md:gap-[clamp(8px,1.8vh,20px)]">
              <p className="m-0">
                Telegraph is an <B>open intelligence marketplace</B> where people and businesses can produce, sell and purchase specialist intelligence. Providers are ranked on independently measured performance, compete on quality and reach customers worldwide. Consumers request the
                intelligence they need through <B>one integration</B>, pay only for what they use and gain access to new and better capabilities without integrating individual providers.
              </p>
              <p className="m-0">
                By selecting and combining the best-performing available specialists, Telegraph has built a <B>Large Intelligence System (LIS) that can grow in breadth, quality and complexity</B>. In our latest benchmark, LIS fulfilled <B>82.9% of requests</B>, compared with <B>27.4%</B> for Claude Sonnet 5.5 running independently of
                external tools, outperforming all four standalone language models.
              </p>
              </div>
              <div className="flex flex-col gap-5 md:gap-[clamp(8px,1.8vh,20px)]">
              <p className="m-0">
                <B>LIS scales beyond any single model or engineering team.</B> Providers develop and operate their own technology, evaluators improve how quality is measured, and Telegraph improves its deliberately lean core. All three can advance independently and
                simultaneously, allowing faster expansion with lower internal development requirements. Even advances in frontier AI can advance LIS, alongside progress across entire industries, without repeating the research, training and
                computing investment behind them.
              </p>
              <p className="m-0">
                As the marketplace grows, LIS becomes more capable. A more capable LIS can create <B>greater consumer value and paid demand</B>, encouraging further participation and development. People, businesses and countries can participate using their own technology and expertise, opening a path towards greater AI sovereignty. Future research will explore how LIS can further improve by learning from its past results and evaluations.
              </p>
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-3 md:mt-[clamp(12px,2.5vh,32px)] lg:flex-row lg:items-center">
              <a
                className="inline-flex h-11 shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-sm border border-[var(--tg-fg)] bg-[var(--tg-fg)] px-5 text-[14px] font-semibold text-[var(--tg-bg)] no-underline transition-opacity hover:opacity-85 md:h-[clamp(34px,4.6vh,44px)]"
                href="#benchmarks"
              >
                View benchmark results <span aria-hidden>↓</span>
              </a>
              <span aria-hidden className="hidden h-6 w-px bg-[var(--tg-line-strong)] lg:block" />
              <ResourceButtons className="md:h-[clamp(34px,4.6vh,44px)]" />
            </div>
          </div>
        </section>

        <Section id="explained" className="py-8! md:py-10!">
          <div className="flex flex-col gap-3">
        <Expandable id="market" n="01" title="An open market for intelligence">
          <div className="mt-8 grid gap-8 md:grid-cols-[1.18fr_.82fr] md:gap-12">
            <div className="flex flex-col gap-4">
              <p className={lead}>
                Through one integration, consumers can access new and better intelligence without integrating individual providers and pay only for what they use. Providers compete on independently measured performance and can reach and earn from customers who have never integrated with them
                directly.
              </p>
              <p className={body}>Telegraph is open to individuals, businesses and institutions. Providers can contribute using their own AI models, software, data, APIs and computing services.</p>
              <p className={body}>Participation is also open to people who can develop ways to measure the quality of that intelligence. These independent participants, called evaluators, develop tests to establish how well providers perform different tasks.</p>
              <p className={body}>Providers earn money when their intelligence is purchased. Better performance can bring more customers, giving providers a reason to improve and introduce new capabilities.</p>
            </div>
            <Box className="self-start" >
              <div aria-label="Providers sell intelligence to consumers; independent evaluators measure quality and determine rankings" role="group">
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center">
                  <div className="rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface-strong)] px-2 py-3">
                    <b className="block text-[14px] font-medium text-[var(--tg-fg)]">Providers</b>
                    <span className="mt-1 block text-[12px] leading-[1.5] text-[var(--tg-fg-dim)]">Supply and sell intelligence</span>
                  </div>
                  <div aria-hidden="true" className="text-[18px] text-[var(--tg-fg-dim)]">
                    ⇄
                  </div>
                  <div className="rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface-strong)] px-2 py-3">
                    <b className="block text-[14px] font-medium text-[var(--tg-fg)]">Consumers</b>
                    <span className="mt-1 block text-[12px] leading-[1.5] text-[var(--tg-fg-dim)]">Purchase and use intelligence</span>
                  </div>
                </div>
                <div className="mt-3 rounded-sm border border-[var(--tg-line-strong)] bg-[var(--tg-surface-hi)] px-3 py-4 text-center">
                  <b className="block text-[14px] font-medium text-[var(--tg-fg)]">Independent evaluation and ranking</b>
                  <p className="m-0 mt-1 text-[12px] leading-[1.6] text-[var(--tg-fg-dim)]">Measure performance. Help customers find the best-performing intelligence.</p>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-b border-[var(--tg-line-soft)] pb-4 text-center text-[12px] text-[var(--tg-fg)]">
                  <span>Better performance</span>
                  <span aria-hidden="true">→</span>
                  <span>More paid demand</span>
                  <span aria-hidden="true">→</span>
                  <span>Incentive to improve</span>
                </div>
                <p className="m-0 mt-4 text-[13px] leading-[1.7] text-[var(--tg-fg-dim)]">As the marketplace grows, both the intelligence available and the ability to identify the best intelligence can improve independently.</p>
              </div>
            </Box>
          </div>
        </Expandable>

        <Expandable id="how-intelligence-quality-is-measured" n="02" title="How intelligence quality is measured">
          <div className="mt-8 flex max-w-[900px] flex-col gap-4">
            <p className={lead}>
              Providers compete to deliver better intelligence, while independent evaluators compete to develop better ways of measuring its quality. Both can improve independently and simultaneously, across entire industries.
            </p>
            <p className={body}>
              Different tasks require different ways of measuring performance. Assessing financial intelligence, detecting manipulated videos and evaluating scientific research each requires its own expertise, evidence and methods.
            </p>
            <p className={body}>
              On Telegraph, independent contributors can develop evaluation methods and provide the material used to test them.
            </p>
            <p className={body}>
              The protocol is designed to independently verify competing evaluation methods using previously unseen test material. A qualified method becomes authoritative for its task, with independent Validators using it to assess providers and finalise their rankings. Better
              evaluation methods can replace existing ones.
            </p>
            <p className={body}>
              As the marketplace expands into new industries, specialists in those fields can develop the methods needed to measure intelligence within them. Telegraph does not need to develop every method of evaluation itself.
            </p>
            <p className={body}>
              Consumers benefit from better intelligence, providers gain opportunities to earn through paid demand, and LIS becomes more capable.
            </p>
          </div>
        </Expandable>

        <Expandable id="lis" n="03" title="Introducing the Large Intelligence System (LIS)">
          <div className="mt-8 grid gap-8 md:grid-cols-[1.18fr_.82fr] md:gap-12">
            <div className="flex flex-col gap-4">
              <p className={lead}>
                Through a single request, consumers can obtain intelligence from multiple specialists without having to discover, select or manage the underlying capabilities themselves. Telegraph identifies what is needed, brings the findings together and checks whether the consumer&apos;s
                objective has been addressed.
              </p>
              <p className="m-0 text-[16px] leading-[1.7] text-[var(--tg-fg)]">No single provider needs to be the best at everything.</p>
              <p className={body}>A business investigating a potential supplier, for example, might need company records, financial information, fraud detection and trade intelligence. Different specialists may perform best in each of these areas.</p>
              <p className={body}>
                Telegraph selects specialists based on their measured performance, gathers their findings in parallel where possible, seeks additional intelligence where necessary and identifies any remaining gaps.
              </p>
            </div>
            <Box className="self-start border-l-2 border-l-[var(--tg-fg)]">
              <span className={`${label} block`}>Large Intelligence System</span>
              <p className={`${lead} mt-4`}>
                By bringing the strengths of different specialists together through an open marketplace, Telegraph has built a Large Intelligence System (LIS) that can grow in breadth, quality and complexity, addressing increasingly sophisticated consumer objectives as the marketplace
                expands.
              </p>
            </Box>
          </div>
          <h3 className={`${label} mt-10`}>LIS can grow in three ways</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <Box>
              <svg aria-hidden="true" className={iconClass} viewBox="0 0 32 32">
                <path d="M12 5H5v7m15-7h7v7M5 20v7h7m15-7v7h-7" />
                <path d="m5 5 8 8m14-8-8 8M5 27l8-8m14 8-8-8" />
              </svg>
              <h3 className="m-0 mt-4 text-[16px] font-medium text-[var(--tg-fg)]">Breadth</h3>
              <p className={`${body} mt-2`}>Independent providers introduce intelligence from entirely new fields.</p>
            </Box>
            <Box>
              <svg aria-hidden="true" className={iconClass} viewBox="0 0 32 32">
                <path d="m4 23 8-8 6 5L28 8m-8 0h8v8" />
              </svg>
              <h3 className="m-0 mt-4 text-[16px] font-medium text-[var(--tg-fg)]">Quality</h3>
              <p className={`${body} mt-2`}>Providers compete to deliver better intelligence, while evaluators improve how its quality is measured.</p>
            </Box>
            <Box>
              <svg aria-hidden="true" className={iconClass} viewBox="0 0 32 32">
                <rect x="4" y="4" width="9" height="9" rx="1" />
                <rect x="19" y="4" width="9" height="9" rx="1" />
                <rect x="11" y="20" width="10" height="8" rx="1" />
                <path d="M8.5 13v4h15v-4M16 17v3" />
              </svg>
              <h3 className="m-0 mt-4 text-[16px] font-medium text-[var(--tg-fg)]">Complexity</h3>
              <p className={`${body} mt-2`}>Combining specialist capabilities allows LIS to address increasingly complex problems.</p>
            </Box>
          </div>
          <p className={`${body} mt-6 text-[var(--tg-fg)]`}>Every new capability adds to what LIS can do and what becomes possible when it is combined with the intelligence already available.</p>
          <p className={`${lead} mt-4`}>As the marketplace grows, LIS can become more capable, creating greater consumer value and paid demand. This encourages further participation and technological development, laying the foundations for an economically sustainable cycle of continuously improving intelligence.</p>
        </Expandable>

        <Expandable id="comparison" n="04" title="Two ways to build intelligence: LLM and LIS">
          <div className="mt-8 max-w-[900px]">
            <p className={lead}>
              Developing new capabilities within frontier language models can require substantial research, training and computing investment. LIS can benefit from independently developed capabilities without repeating the research, investment or training behind them.
            </p>
          </div>
          <div aria-label="Comparison of developing frontier language models and LIS" className="mt-8 overflow-hidden rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)]" role="table">
            <div className="hidden grid-cols-[180px_1fr_1fr] border-b border-[var(--tg-line)] md:grid" role="row">
              <div className="p-4" role="columnheader">
                <span className="sr-only">Dimension</span>
              </div>
              <div className="border-l border-[var(--tg-line)] p-4" role="columnheader">
                <strong className="block text-[24px] font-medium leading-[1.1] text-[var(--tg-fg)]">LLM</strong>
                <span className="mt-1 block text-[13px] text-[var(--tg-fg-dim)]">Large Language Model</span>
              </div>
              <div className="border-l border-[var(--tg-line)] bg-[var(--tg-surface-strong)] p-4" role="columnheader">
                <strong className="block text-[24px] font-medium leading-[1.1] text-[var(--tg-fg)]">LIS</strong>
                <span className="mt-1 block text-[13px] text-[var(--tg-fg-dim)]">Large Intelligence System</span>
              </div>
            </div>
            {comparison.map(([dim, llm, lis]) => (
              <div key={dim} className="grid border-b border-[var(--tg-line-soft)] last:border-b-0 md:grid-cols-[180px_1fr_1fr]" role="row">
                <div className="px-4 pb-1 pt-4 text-[12px] font-medium text-[var(--tg-fg-dim)] md:py-4" role="rowheader">
                  {dim}
                </div>
                <div className="px-4 py-2 text-[13px] leading-[1.7] text-[var(--tg-fg-dim)] md:border-l md:border-[var(--tg-line)] md:py-4" role="cell">
                  <span className="mb-1 block text-[12px] uppercase tracking-[0.18em] text-[var(--tg-fg-faint)] md:hidden">LLM</span>
                  {llm}
                </div>
                <div className="bg-[var(--tg-surface-strong)] px-4 py-3 text-[13px] leading-[1.7] text-[var(--tg-fg)] md:border-l md:border-[var(--tg-line)] md:py-4" role="cell">
                  <span className="mb-1 block text-[12px] uppercase tracking-[0.18em] text-[var(--tg-fg-faint)] md:hidden">LIS</span>
                  {lis}
                </div>
              </div>
            ))}
          </div>
          <p className={`${small} mt-3`}>Comparison of the development of frontier language models themselves with LIS.</p>
        </Expandable>

        <Expandable id="small-team" n="05" title="How a small team built a large system">
          <div className="mt-8 max-w-[900px]">
            <p className={lead}>
              Telegraph was designed to scale intelligence efficiently through independent participation. Providers develop better intelligence, evaluators improve how quality is measured, and Telegraph improves how intelligence is delivered. All three can advance independently and
              simultaneously.
            </p>
          </div>
          <div className="mt-6 grid gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-3">
            <Box>
              <span className={`${label} block`}>Independent development</span>
              <h3 className="m-0 mt-3 text-[16px] font-medium text-[var(--tg-fg)]">Providers</h3>
              <p className={`${body} mt-2`}>Develop better intelligence and introduce new capabilities using their own technology, investment and infrastructure.</p>
            </Box>
            <ArrowToTelegraph side="left" />
            <Box className="border-[var(--tg-line-strong)] bg-[var(--tg-surface-hi)]">
              <span className={`${label} block`}>Lean core</span>
              <h3 className="m-0 mt-3 text-[16px] font-medium text-[var(--tg-fg)]">Telegraph</h3>
              <p className={`${body} mt-2`}>Improves how it finds, combines, checks and delivers that intelligence.</p>
            </Box>
            <ArrowToTelegraph side="right" />
            <Box>
              <span className={`${label} block`}>Independent development</span>
              <h3 className="m-0 mt-3 text-[16px] font-medium text-[var(--tg-fg)]">Evaluators</h3>
              <p className={`${body} mt-2`}>Develop better ways to measure intelligence quality and identify the strongest providers for each task.</p>
            </Box>
          </div>
          <div className="hidden md:block">
            <ArrowDownLine className="mt-3" />
          </div>
          <Box className="mt-4 text-center md:mt-0">
            <strong className="block text-[16px] font-medium text-[var(--tg-fg)]">All three can improve at the same time.</strong>
          </Box>
          <div className="mt-8 flex max-w-[900px] flex-col gap-4">
            <p className={body}>LIS can deliver better intelligence even when the AI model coordinating the work remains unchanged.</p>
            <p className={body}>Telegraph does not need to fund the research, develop the technology or operate the infrastructure behind every capability it acquires. Independent participants can also develop the methods used to evaluate those capabilities.</p>
            <p className={body}>As more people participate, the development contributing to LIS can extend far beyond the resources of Telegraph&apos;s own engineering team. This creates the potential for much faster expansion and lower internal development costs.</p>
            <p className={body}>The efficiency of this architecture remains an advantage regardless of the size of Telegraph&apos;s team, investment or available computing resources.</p>
          </div>
        </Expandable>

        <Expandable id="progress" n="06" title="Progress across entire industries">
          <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_.8fr] md:gap-12">
            <div className="flex flex-col gap-4">
              <p className={lead}>
                Advances in frontier AI, specialist intelligence and independent evaluation across entire industries can all contribute to LIS. Telegraph can benefit from their collective progress without having to make every technological breakthrough itself.
              </p>
              <p className={body}>When a frontier AI laboratory develops a better model, that model can also make LIS more capable once it is connected to the marketplace and evaluated.</p>
              <p className={body}>
                The same applies to advances in financial intelligence, cybersecurity, scientific research, enterprise software and other industries. The ability of LIS to deliver better intelligence does not depend on the advancement of any single model.
              </p>
            </div>
            <div className="flex flex-col gap-4 md:border-l md:border-[var(--tg-line)] md:pl-8">
              <p className={lead}>
                People, businesses and countries can produce, sell and purchase intelligence using their own technology, infrastructure and expertise, opening a path towards greater AI sovereignty and participation in a global intelligence economy.
              </p>
              <p className={body}>Our future research will explore how LIS can learn from its past results and evaluations to become better at using the intelligence available to it.</p>
            </div>
          </div>
        </Expandable>
          </div>
        </Section>

        <Section id="benchmarks" className={`${tight} scroll-mt-20`}>
          <SectionHeading wide eyebrow="The research · 3–9 December 2026">Putting LIS to the test</SectionHeading>
          <dl className="m-0 mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["299", "Unique requests"],
              ["5,382", "Responses assessed"],
              ["4", "Benchmark runs"],
            ].map(([n, t]) => (
              <Box key={t} className="p-5">
                <dd className="m-0 text-[34px] leading-[1.1] tabular-nums md:text-[44px]">{n}</dd>
                <dt className="mt-2 text-[12px] text-[var(--tg-fg-dim)]">{t}</dt>
              </Box>
            ))}
          </dl>
          <p className={`${body} mt-6 max-w-[960px]`}>
            We tested the intelligence delivered by Telegraph’s LIS across 253 standard requests and 46 complex commercial workflows. The commercial requests came from real applications built on Telegraph: could LIS deliver the intelligence those applications needed in a single request,
            without running the applications? The tests covered fields with relevant specialist intelligence available.
          </p>

          <p className={`${small} mt-6 max-w-[960px]`}>
            Both comparisons measure Telegraph&apos;s LIS, which kept its marketplace access throughout, against established language models. In the standalone comparison the models ran without external tools. In the custom tool-enabled comparison Claude and Kimi had custom search and
            retrieval tools, and Gemini used native search and URL context.
          </p>

          <p className={`${lead} mt-6 max-w-[960px]`}>
            Telegraph led the standard intelligence tests in all four runs, achieving 82.9% overall fulfilment against 27.4% for standalone Claude Sonnet 5.5, and 81.6% against 80.6% for Claude in the custom tool-enabled comparison. Claude led the commercial workflows in
            the custom tool-enabled comparison.
          </p>

          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12">
            <ComparisonPanel
              title="Standalone comparison"
              note="Test 3 · Requests fulfilled · 9 December"
              bars={bars}
              standard={["88.9%", "Standard · 225/253"]}
              commercial={["50%", "Commercial · 23/46"]}
            />
            <ComparisonPanel
              title="Custom tool-enabled comparison"
              note="Test 2 · Requests fulfilled · 5 December"
              bars={toolBars}
              standard={["89.7%", "Standard · 227/253"]}
              commercial={["37.0%", "Commercial · 17/46"]}
              footnote="Standard requests: Telegraph 227/253 (89.7%), Claude Sonnet 5.5 212/253 (83.8%). Claude Sonnet 5.5 led the commercial workflows in this comparison: 63.0% · 29/46. GPT 6.1 Terra was not tested."
            />
          </div>

          <div className="mt-12 min-w-0">
              <h3 className={label}>Commercial results across two successive executions</h3>
              <p className={`${small} mt-2`}>8–9 December · Standalone comparison · Same coordinating model and commercial criteria</p>
              <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-[var(--tg-line)] bg-[var(--tg-line)] md:grid-cols-4">
                {[
                  ["+64.3%", "Workflows fulfilled", "14 → 23 of 46", true],
                  ["−25.1%", "Recorded payer charges", "3.39 → 2.54 test USDC", true],
                  ["−54.4%", "Charges per fulfilled workflow", "0.242 → 0.110 test USDC", true],
                  ["+17%", "Median time per request", "105.9 → 123.9 seconds", false],
                ].map(([v, t, s, strong]) => (
                  <div key={t as string} className="bg-[var(--tg-surface)] p-4">
                    <strong className={`block text-[24px] font-normal leading-[1.1] ${strong ? "text-[var(--tg-fg)]" : "text-[var(--tg-fg-dim)]"}`}>{v}</strong>
                    <b className="mt-2 block text-[12px] font-medium leading-[1.5] text-[var(--tg-fg)]">{t}</b>
                    <span className="mt-1 block text-[12px] leading-[1.5] text-[var(--tg-fg-dim)]">{s}</span>
                  </div>
                ))}
              </div>
              <p className={`${small} mt-3`}>Recorded test payments exclude Telegraph’s own AI and infrastructure costs. The dates show when the tests ran, not how long development took. These results show the observed improvement between two executions</p>
          </div>

          <p className={`${small} mt-8 max-w-[960px]`}>
            Fulfilment measures whether the requested intelligence was delivered in a usable form. Separate benchmark assessments record factual evidence and stricter verified success; these are not an overall factual accuracy rate or a guarantee of factual correctness by LIS. The full
            research and technical appendix provide the complete findings and limitations.
          </p>

          <details className="group mt-8 rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] transition-colors hover:border-[var(--tg-fg-faint)] open:border-[var(--tg-fg-faint)]">
            <summary className="flex cursor-pointer select-none list-none items-center gap-4 px-5 py-4 transition-colors hover:bg-[var(--tg-surface-strong)] group-open:bg-[var(--tg-surface-strong)] md:gap-5 md:px-6 md:py-5 [&::-webkit-details-marker]:hidden">
              <span className="flex-1 text-[15px] leading-[1.35] text-[var(--tg-fg)] md:text-[16px]">All four benchmark runs and research details</span>
              <span
                aria-hidden
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--tg-line)] bg-[var(--tg-bg)] text-[18px] leading-none text-[var(--tg-fg-dim)] transition-transform group-open:rotate-45 group-open:border-[var(--tg-fg-faint)] group-hover:text-[var(--tg-fg)]"
              >
                +
              </span>
            </summary>
            <div className="flex flex-col gap-4 border-t border-[var(--tg-line)] px-5 pb-6 pt-5 md:px-6">
              <DataTable
                label="Four benchmark runs comparison"
                minWidth="min-w-[525px]"
                head={[
                  "System",
                  <>
                    Test 1
                    <Br />
                    Standalone
                  </>,
                  <>
                    Test 2
                    <Br />
                    Custom tool-enabled
                  </>,
                  <>
                    Test 2 rerun
                    <Br />
                    Standalone
                  </>,
                  <>
                    Test 3
                    <Br />
                    Standalone
                  </>,
                ]}
                rows={runs}
              />
              <p className={small}>
                Combined fulfilment uses the respective standard and commercial assessment criteria for all 299 assigned requests. — means not tested. The selected workload spans five standard intelligence domains and ten commercial domains with relevant specialist supply. Test 2,
                the custom tool-enabled comparison, provided Claude and Kimi custom search and retrieval tools; Gemini used native search and URL context. Both latest Telegraph runs used Claude Sonnet 5.5 to coordinate the work. Total comparative operating and development costs were not measured.
              </p>

              <h3 className={`${label} mt-4`}>Standard and commercial results across all runs</h3>
              <p className={small}>Each cell shows standard / commercial requests fulfilled, out of 253 and 46 respectively.</p>
              <DataTable label="Standard and commercial fulfilment by run" minWidth="min-w-[620px]" head={["System", "Test 1", "Test 2", "Test 2 rerun", "Test 3"]} rows={split} />

              <h3 className={`${label} mt-4`}>Latest standalone comparison: quality, charges and time</h3>
              <DataTable
                label="Latest standalone comparison, detailed results"
                minWidth="min-w-[620px]"
                head={[
                  "System",
                  <>
                    Standard
                    <Br />
                    fulfilled
                  </>,
                  <>
                    Commercial
                    <Br />
                    fulfilled
                  </>,
                  <>
                    Commercial
                    <Br />
                    median time
                  </>,
                  <>
                    Commercial
                    <Br />
                    charges*
                  </>,
                  <>
                    Verified successes
                    <Br />
                    standard / commercial
                  </>,
                ]}
                rows={latest}
              />
              <p className={small}>*Telegraph: test-USDC payer charges only. Comparators: estimated USD gateway token charges plus applicable tool fees. These are different cost components.</p>

              <h3 className={`${label} mt-4`}>Latest standalone results: factual assessment</h3>
              <p className={small}>All 726 individual requirements per system, including those not delivered. Counts reflect the recorded benchmark assessments, not an overall factual accuracy rate.</p>
              <DataTable
                label="Requirement-level factual assessment, latest standalone run"
                minWidth="min-w-[620px]"
                head={[
                  "System",
                  "Total",
                  "Verified",
                  "Unverified",
                  "Incorrect",
                  <>
                    Unresolved
                    <Br />
                    contradiction
                  </>,
                  "N/A",
                ]}
                rows={factual}
              />
              <p className={small}>
                Verified = independently verified; unverified = not contradicted but not independently verified; incorrect = demonstrably incorrect; unresolved contradiction = contradicted without resolution; N/A = not applicable, including undelivered requirements and non-factual
                requirements.
              </p>
              <p className={small}>
                Telegraph recorded 156/299 strict verified successes (52.2%), including two commercial workflows; GPT recorded five verified commercial successes. Of Telegraph’s 248 fulfilled requests, 92 did not meet strict verified success. Each had at least one unverified requirement;
                none had a recorded incorrect or unresolved contradictory requirement.
              </p>
              <p className={small}>
                These counts measure the recorded factual assessment of individual requirements, not the proportion of factual claims that are correct. An unverified finding is neither established correct nor established incorrect. N/A is not a common set of subjective tasks: it
                includes intelligence that was not delivered. A comparative accuracy rate for objectively verifiable requirements would require a system-independent classification and sufficient contemporaneous references. The full report and technical appendix contain the comparative
                results and standard/commercial splits across all four runs.
              </p>

              <p className={small}>
                Claude Opus 5.5 assessed the recorded answers using rubric v1.0. All 5,382 outcomes, including eight non-200 executions, are retained. Among the 108 standard cases whose assessment requirements did not change between the last two runs, 87 were fulfilled in Test 2 rerun
                and 86 in Test 3. Some contemporaneous reference bodies and 12 actual Test 2 Telegraph request files are missing. Standard reference labels remain proposed: 43 cases are flagged for review and 108 lack contemporaneous reference captures per run. Verified success
                requires full fulfilment, verification of all applicable facts and at least one verified fact. The scripts reproduce the recorded statistics; independent factual reassessment is a separate task.
              </p>
            </div>
          </details>

          <div className="mt-10 flex flex-col gap-6 border-t border-[var(--tg-line)] pt-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-[640px]">
              <h3 className="m-0 text-[18px] font-normal text-[var(--tg-fg)]">Read the full research</h3>
              <p className={`${small} mt-2 text-[13px] text-[var(--tg-fg-dim)]`}>Explore the full report, original prompts, delivered responses, individual assessments, available references and reproduction scripts.</p>
            </div>
            <p className="m-0 flex flex-wrap items-center gap-3 text-[13px]">
              <a
                className="inline-flex h-11 items-center rounded-sm border border-[var(--tg-fg)] bg-[var(--tg-fg)] px-5 font-semibold text-[var(--tg-bg)] no-underline transition-opacity hover:opacity-85"
                href={FULL_RESEARCH}
              >
                Full research ↗
              </a>
              <a
                className="inline-flex h-11 items-center rounded-sm border border-[var(--tg-fg)] px-5 font-semibold text-[var(--tg-fg)] no-underline transition-colors hover:bg-[var(--tg-surface-strong)]"
                href={EVIDENCE_REPO}
                target="_blank"
                rel="noopener noreferrer"
              >
                Public evidence ↗
              </a>
            </p>
          </div>
        </Section>
      </main>
    </ThemeScope>
  )
}
