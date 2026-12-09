import type { ReactNode } from "react"
import { Section, SectionHeading } from "@/components/landing/redesign/shared"

// All wording below follows the consolidated editorial corrections to The_Specialist_Advantage.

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
      <SectionHeading eyebrow="How Telegraph works">How Telegraph scales intelligence</SectionHeading>
      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
        <Sub title="The marketplace">
          <p className="m-0 text-[15px] leading-[1.75] text-[var(--tg-fg)]">
            Independent providers supply models, APIs, datasets, SaaS capabilities and computational services. Evaluators measure the quality of intelligence for specific tasks. Providers are ranked on performance, and consumers pay for the intelligence they use.
          </p>
          <p className="m-0">
            <span className="text-[var(--tg-fg)]">From a request to an outcome.</span> Through one integration, a consumer specifies an objective. Telegraph identifies the intelligence required, acquires it from ranked providers, combines the findings and checks whether the result fulfils the request. Providers can sell the same intelligence across applications, and consumers can benefit from better-performing providers without changing their integrations.
          </p>
        </Sub>
        <Sub title="Intelligence at scale">
          <p className="m-0">
            Paid demand gives providers a reason to improve their performance and expand the range of intelligence available. As the marketplace grows, Telegraph can combine more specialist capabilities to address increasingly complex objectives. Its intelligence supply, evaluation and ranking, and orchestration can improve independently.
          </p>
          <p className="m-0">
            We call this architecture a Large Intelligence System (LIS). Through its marketplace, Telegraph can continuously expand the intelligence available to it and combine specialist capabilities to fulfil increasingly complex objectives.
          </p>
          <p className="m-0">
            As demand grows, providers have an economic incentive to introduce better intelligence. Consumers benefit from these improvements through the same integration.
          </p>
        </Sub>
      </div>

      <div className="mt-10 grid gap-10 border-t border-[var(--tg-line-soft)] pt-10 md:grid-cols-2 md:gap-14">
        <Sub title="LLM and LIS: how Telegraph improves">
          <p className="m-0">
            Large language models develop capabilities through research and training. Telegraph expands its intelligence capabilities through its marketplace, where independent providers contribute specialist intelligence and compete on measured performance. Telegraph can combine these capabilities to fulfil consumer objectives.
          </p>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {[
              ["Intelligence delivery:", "Improvements to Telegraph’s code and orchestration allow it to acquire, interpret and combine specialist intelligence more effectively."],
              ["Intelligence supply:", "Existing providers improve their capabilities, while new providers introduce additional forms of specialist intelligence."],
              ["Evaluation and ranking:", "Better evaluation improves how intelligence quality is measured and how the best-performing providers are identified for each task."],
            ].map(([lead, rest]) => (
              <li key={lead} className="flex gap-3">
                <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-[var(--tg-fg-faint)]" />
                <span>
                  <span className="text-[var(--tg-fg)]">{lead}</span> {rest}
                </span>
              </li>
            ))}
          </ul>
          <p className="m-0 text-[var(--tg-fg)]">All three can improve independently and simultaneously.</p>
        </Sub>
        <Sub title="Operational footprint, speed and cost of improvement">
          <p className="m-0">
            Telegraph was intentionally designed to minimise its computational and operational footprint. Intelligence providers develop and operate their own capabilities, allowing Telegraph to expand its intelligence coverage without developing those capabilities internally.
          </p>
          <p className="m-0">
            Existing models, SaaS products, APIs, datasets and specialist services can all contribute intelligence to the marketplace. Improvements across these industries can directly benefit Telegraph.
          </p>
          <p className="m-0">
            This reduces the internal development required to expand intelligence coverage. Combined with independently improving orchestration, specialist supply, evaluation and ranking, the architecture allows Telegraph to pursue faster, more capital-efficient development cycles.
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
      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
        <Sub>
          <p className="m-0">
            Telegraph’s marketplace allows specialist intelligence developed for one application to become available across other applications and industries. Providers can monetise existing capabilities, while consumers can access an expanding range of intelligence through one integration.
          </p>
          <p className="m-0">
            The intelligence providers operate their own capabilities. Telegraph’s development resources can therefore concentrate on evaluation, ranking, orchestration and intelligence delivery.
          </p>
        </Sub>
        <Sub>
          <p className="m-0">
            Between 8 and 9 December, commercial fulfilment increased from 14 to 23 of 46 workflows, using the same recorded orchestration model and unchanged commercial assessment requirements. Recorded payer charges fell by 25.1%. Median commercial latency increased from 105.9 to 123.9 seconds over the same runs.
          </p>
          <p className="m-0">
            These results illustrate the improvements that can be achieved across successive development iterations. Further opportunities remain across intelligence supply, evaluation, ranking and orchestration.
          </p>
        </Sub>
      </div>
      <div className="mt-10 border-t border-[var(--tg-line-soft)] pt-10 md:max-w-[50%]">
        <Sub title="Continued research">
          <p className="m-0">
            A further research direction is to use evaluation and execution evidence to continuously improve how Telegraph identifies intelligence requirements, acquires specialist intelligence and combines it to fulfil consumer objectives.
          </p>
        </Sub>
      </div>
    </Section>
  )
}

export function Meaning() {
  return (
    <Section id="meaning">
      <SectionHeading eyebrow="Conclusion">What the results mean</SectionHeading>
      <div className="mt-10 flex max-w-[780px] flex-col gap-4 text-[13px] leading-[1.85] text-[var(--tg-fg-dim)]">
        <p className="m-0 text-[15px] leading-[1.75] text-[var(--tg-fg)]">
          Telegraph was built on the premise that intelligence can scale through open participation, independent evaluation, competition and composition.
        </p>
        <p className="m-0">
          Across all four benchmark executions, Telegraph achieved the highest standard intelligence fulfilment among the tested systems. In the latest standalone comparison, it fulfilled 248 of 299 requests, compared with 82 for the next highest-performing model.
        </p>
        <p className="m-0">
          The commercial results show further room for improvement. Between the two latest executions, Telegraph increased commercial workflow fulfilment from 14 to 23 of 46, using the same recorded orchestration model and unchanged commercial assessment requirements.
        </p>
        <p className="m-0">
          Through its marketplace, Telegraph can expand the intelligence available to consumers as independent providers introduce and improve their capabilities. Evaluation, ranking and orchestration can improve alongside that intelligence supply.
        </p>
        <p className="m-0 text-[var(--tg-fg)]">
          The Specialist Advantage demonstrates the performance of this approach today and establishes the direction for Telegraph’s continued development as a Large Intelligence System.
        </p>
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
