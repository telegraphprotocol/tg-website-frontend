import type { ReactNode } from "react"
import { Section, SectionHeading } from "@/components/landing/redesign/shared"

// All wording below is taken from The_Specialist_Advantage report (editorially corrected edition).

function Sub({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div>
      {title ? <h3 className="m-0 mb-3 text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">{title}</h3> : null}
      <div className="flex flex-col gap-3 text-[13px] leading-[1.85] text-[var(--tg-fg-dim)]">{children}</div>
    </div>
  )
}

export function Overview() {
  return (
    <Section id="overview">
      <SectionHeading eyebrow="The findings">Telegraph led standard intelligence fulfilment in all four executions</SectionHeading>
      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
        <Sub>
          <p className="m-0 text-[15px] leading-[1.75] text-[var(--tg-fg)]">
            In Test 2, with web tools available to the other systems, Telegraph fulfilled 227 of 253 standard requests and Claude Sonnet 5.5 fulfilled 212. Claude led commercial workflows, 29 to 17. In the latest standalone comparison, Telegraph fulfilled 248 of 299 requests, compared with 82 for Claude, the next highest-scoring model.
          </p>
          <p className="m-0">
            Between the two latest runs, commercial fulfilment rose from 14 to 23 of 46 workflows. Recorded test-USDC charges to the payer fell from 3.39 to 2.54, while median commercial latency increased from 105.9 to 123.9 seconds.
          </p>
          <p className="m-0 border-l border-[var(--tg-line-strong)] pl-4 text-[12px] leading-[1.75] text-[var(--tg-fg-faint)]">
            These are API-level comparisons on selected requests. The other models had no external tools in Tests 1, 3 and the rerun; they had web tools in Test 2. Fulfilment and factual verification are assessed separately.
          </p>
        </Sub>
        <Sub title="How Telegraph scales intelligence">
          <p className="m-0">
            Independent providers supply models, APIs, datasets, SaaS capabilities and computational services. Evaluators measure the quality of intelligence for specific tasks. Providers are ranked on performance, and consumers pay for the intelligence they use.
          </p>
          <p className="m-0">
            <span className="text-[var(--tg-fg)]">From a request to an outcome.</span> Through one integration, a consumer specifies an objective. Telegraph identifies the intelligence required, acquires it from ranked providers, combines the findings and checks whether the result fulfils the request. Providers can sell the same intelligence across applications, and consumers can benefit from better-performing providers without changing their integrations.
          </p>
        </Sub>
      </div>

      <div className="mt-10 grid gap-10 border-t border-[var(--tg-line-soft)] pt-10 md:grid-cols-2 md:gap-14">
        <Sub title="Intelligence at scale">
          <p className="m-0">
            Paid demand gives providers a reason to improve their performance and expand the range of intelligence available. As the marketplace grows, Telegraph can combine more specialist capabilities to address increasingly complex objectives. Its intelligence supply, evaluation and ranking, and orchestration can improve independently.
          </p>
          <p className="m-0">
            We call this architecture a Large Intelligence System (LIS). Its scale refers to the breadth and quality of intelligence available to the system and the complexity of objectives it can fulfil.
          </p>
          <p className="m-0">
            Through its marketplace, Telegraph can expand both the supply of intelligence and the demand for it. Improvements in delivery can make the marketplace more useful, attracting further participation and competition.
          </p>
        </Sub>
        <Sub title="LLM and LIS: how Telegraph improves">
          <p className="m-0">
            Large language models (LLMs) acquire capabilities through research and training. Systems built around those models can also gain capabilities through external tools and improved orchestration. Telegraph acquires specialist intelligence through its marketplace and develops the mechanisms for evaluating, ranking and combining it.
          </p>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {[
              ["Intelligence delivery.", "Improve the way Telegraph identifies requirements, acquires intelligence from ranked providers, reconciles findings and delivers the result."],
              ["Specialist supply.", "Providers improve their capabilities on their own infrastructure. New participants introduce intelligence that was previously unavailable."],
              ["Evaluation and ranking.", "Improve the measurement of intelligence quality and identify the best-performing providers for each task."],
            ].map(([lead, rest]) => (
              <li key={lead} className="flex gap-3">
                <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-[var(--tg-fg-faint)]" />
                <span>
                  <span className="text-[var(--tg-fg)]">{lead}</span> {rest}
                </span>
              </li>
            ))}
          </ul>
          <p className="m-0">
            <span className="text-[var(--tg-fg)]">Operational footprint and development cost.</span> Telegraph was intentionally designed to minimise its internal computational and operational footprint. Existing SaaS products, APIs and specialist services can contribute capabilities without Telegraph having to develop that intelligence itself. Advances in model research can also benefit the marketplace. This design offers the potential for shorter, less capital-intensive development cycles. External intelligence, inference, evaluation and network operation still incur costs. The benchmark measures delivery performance, not the relative cost of operating or developing frontier AI systems.
          </p>
        </Sub>
      </div>
    </Section>
  )
}

export function Economics() {
  return (
    <Section id="economics">
      <SectionHeading eyebrow="Economics">The economics of scaling intelligence</SectionHeading>
      <p className="m-0 mt-6 max-w-[860px] text-[13px] leading-[1.85] text-[var(--tg-fg-dim)]">
        The economics of Telegraph involve three distinct measures: the cost of operating the marketplace, the cost of developing and improving it, and the cost of delivering individual consumer requests.
      </p>
      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
        <Sub title="What the experiments show">
          <p className="m-0">
            The benchmark executions took place on 3–4, 5, 8 and 9 December 2026. They document changes in delivered intelligence and execution measurements across successive revisions of Telegraph, including the commercial improvement with unchanged grading requirements.
          </p>
        </Sub>
        <Sub title="Expanding capabilities">
          <p className="m-0">
            Independent providers develop and operate their own specialist capabilities. Telegraph can expand intelligence coverage through provider participation and better evaluation, while its engineering work focuses on the acquisition and delivery of that intelligence.
          </p>
          <p className="m-0">
            The total recurring operating costs and engineering expenditure for Telegraph and the comparator systems were not measured. The architectural potential for capital-efficient development is distinct from the cost of individual requests.
          </p>
        </Sub>
      </div>
      <div className="mt-10 border-t border-[var(--tg-line-soft)] pt-10 md:max-w-[50%]">
        <Sub title="Research direction">
          <p className="m-0">
            A further research objective is to use evaluation and execution evidence to improve requirement identification, intelligence acquisition, composition and recovery. Autonomous self-improvement has not been demonstrated by these experiments.
          </p>
        </Sub>
      </div>
    </Section>
  )
}

export function Meaning() {
  return (
    <Section id="meaning">
      <SectionHeading eyebrow="Interpretation">What the results mean</SectionHeading>
      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
        <Sub>
          <p className="m-0">
            The results offer initial evidence that an open intelligence marketplace can deliver competitive intelligence through evaluation, ranking and composition. Telegraph led standard fulfilment in each test, and the latest commercial run shows measurable improvement on the selected workflows.
          </p>
        </Sub>
        <Sub title="For intelligence consumers and providers">
          <p className="m-0">
            A developer can obtain specialist intelligence across capabilities through a single integration. A provider can make existing capabilities available to different industries and applications. Growth in the marketplace can increase the range of intelligence Telegraph can compose.
          </p>
        </Sub>
        <Sub title="For commercial users">
          <p className="m-0">
            The tested workflows show how specialist intelligence can inform cybersecurity, procurement, transaction assessment, trade and purchased-work evaluation. The commercial examples also show why complete, verifiable evidence matters when an answer is used for a decision.
          </p>
        </Sub>
        <Sub title="For the next stage of development">
          <p className="m-0">
            The results identify priorities in complete commercial delivery, independently checkable facts, event resolution and execution efficiency. Telegraph can pursue improvements through its delivery pipeline, specialist supply, and evaluation and ranking.
          </p>
        </Sub>
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--tg-line-soft)] pt-8">
        {/* Same destination as the site navbar's "Start now" */}
        <a
          href="https://anjoman.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center rounded-sm border border-[var(--tg-fg)] bg-[var(--tg-fg)] px-5 text-[13px] font-semibold text-[var(--tg-bg)] no-underline transition-opacity hover:opacity-85"
        >
          Start now
        </a>
        <a className="text-[13px] text-[var(--tg-fg)] underline underline-offset-2" href="/specialist-advantage/files/The_Specialist_Advantage.pdf">
          Read the full report (PDF)
        </a>
      </div>
    </Section>
  )
}
