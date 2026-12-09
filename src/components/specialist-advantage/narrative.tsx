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

function Disclosure({ n, title, children, defaultOpen }: { n: string; title: string; children: ReactNode; defaultOpen?: boolean }) {
  return (
    <details
      open={defaultOpen}
      className="group rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] transition-colors hover:border-[var(--tg-fg-faint)] open:border-[var(--tg-fg-faint)]"
    >
      <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 md:px-6 [&::-webkit-details-marker]:hidden">
        <span className="text-[11px] tracking-[0.2em] text-[var(--tg-fg-faint)]">{n}</span>
        <span className="flex-1 text-[15px] text-[var(--tg-fg)] md:text-[16px]">{title}</span>
        <span
          aria-hidden
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--tg-line)] text-[16px] leading-none text-[var(--tg-fg-dim)] transition-transform group-open:rotate-45 group-hover:text-[var(--tg-fg)]"
        >
          +
        </span>
      </summary>
      <div className="flex max-w-[860px] flex-col gap-3 border-t border-[var(--tg-line-soft)] px-5 pb-6 pt-5 text-[13px] leading-[1.85] text-[var(--tg-fg-dim)] md:px-6 md:pl-[3.75rem]">
        {children}
      </div>
    </details>
  )
}

export function Overview() {
  return (
    <Section id="overview">
      <SectionHeading eyebrow="How Telegraph works">How Telegraph scales intelligence</SectionHeading>
      <p className="m-0 mt-8 max-w-[860px] text-[15px] leading-[1.75] text-[var(--tg-fg)]">
        Independent providers supply the intelligence: models, APIs, datasets, SaaS capabilities and computational services. Evaluators measure how well each one performs on specific tasks, providers are ranked on those results, and you pay for the intelligence you use.
      </p>
      <div className="mt-10 flex flex-col gap-3">
        <Disclosure n="01" title="From a request to an outcome" defaultOpen>
          <p className="m-0">
            <span className="text-[var(--tg-fg)]">From a request to an outcome.</span> Through <strong className="font-semibold text-[var(--tg-fg)]">one integration</strong>, a consumer specifies an objective. Telegraph identifies the intelligence required, acquires it from <strong className="font-semibold text-[var(--tg-fg)]">ranked providers</strong>, combines the findings and <strong className="font-semibold text-[var(--tg-fg)]">checks whether the result fulfils the request</strong>. Providers can sell the same intelligence across applications, and consumers can benefit from better-performing providers without changing their integrations.
          </p>
        </Disclosure>
        <Disclosure n="02" title="Large Intelligence System (LIS)">
          <p className="m-0">
            <strong className="font-semibold text-[var(--tg-fg)]">Paid demand</strong> gives providers a reason to improve their performance and expand the range of intelligence available. As the marketplace grows, Telegraph can combine more specialist capabilities to address increasingly complex objectives. Its intelligence supply, evaluation and ranking, and orchestration can <strong className="font-semibold text-[var(--tg-fg)]">improve independently</strong>.
          </p>
          <p className="m-0">
            We call this architecture a <strong className="font-semibold text-[var(--tg-fg)]">Large Intelligence System (LIS)</strong>. Through its marketplace, Telegraph can continuously expand the intelligence available to it and combine specialist capabilities to fulfil increasingly complex objectives.
          </p>
          <p className="m-0">
            As demand grows, providers have an <strong className="font-semibold text-[var(--tg-fg)]">economic incentive</strong> to introduce better intelligence. Consumers benefit from these improvements through the <strong className="font-semibold text-[var(--tg-fg)]">same integration</strong>.
          </p>
        </Disclosure>
        <Disclosure n="03" title="LLM and LIS: how Telegraph improves">
          <p className="m-0">
            Large language models develop capabilities through <strong className="font-semibold text-[var(--tg-fg)]">research and training</strong>. Telegraph expands its intelligence capabilities through <strong className="font-semibold text-[var(--tg-fg)]">its marketplace</strong>, where independent providers contribute specialist intelligence and <strong className="font-semibold text-[var(--tg-fg)]">compete on measured performance</strong>. Telegraph can combine these capabilities to fulfil consumer objectives.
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
        </Disclosure>
        <Disclosure n="04" title="Operational footprint, speed and cost of improvement">
          <p className="m-0">
            Telegraph was intentionally designed to <strong className="font-semibold text-[var(--tg-fg)]">minimise its computational and operational footprint</strong>. Intelligence providers develop and operate their own capabilities, allowing Telegraph to expand its intelligence coverage without developing those capabilities internally.
          </p>
          <p className="m-0">
            Existing models, SaaS products, APIs, datasets and specialist services can all contribute intelligence to the marketplace. Improvements across these industries can directly benefit Telegraph.
          </p>
          <p className="m-0">
            This reduces the internal development required to expand intelligence coverage. Combined with independently improving orchestration, specialist supply, evaluation and ranking, the architecture allows Telegraph to pursue <strong className="font-semibold text-[var(--tg-fg)]">faster, more capital-efficient development cycles</strong>.
          </p>
        </Disclosure>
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
            Telegraph’s marketplace allows specialist intelligence developed for one application to become <strong className="font-semibold text-[var(--tg-fg)]">available across other applications and industries</strong>. Providers can <strong className="font-semibold text-[var(--tg-fg)]">monetise existing capabilities</strong>, while consumers can access an expanding range of intelligence through <strong className="font-semibold text-[var(--tg-fg)]">one integration</strong>.
          </p>
        </Sub>
        <Sub>
          <p className="m-0">
            The intelligence providers operate their own capabilities. Telegraph’s development resources can therefore <strong className="font-semibold text-[var(--tg-fg)]">concentrate on evaluation, ranking, orchestration and intelligence delivery</strong>.
          </p>
        </Sub>
      </div>

      <div className="mt-10 border-t border-[var(--tg-line-soft)] pt-10">
        <h3 className="m-0 mb-4 text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">Commercial workflows · 8 to 9 December</h3>
        <dl className="m-0 grid gap-4 md:grid-cols-3">
          {[
            ["14 → 23 of 46", "Workflows fulfilled"],
            ["−25.1%", "Recorded payer charges"],
            ["105.9 → 123.9 s", "Median latency (increased)"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-5">
              <dd className="m-0 text-[26px] leading-[1.2] text-[var(--tg-fg)]">{value}</dd>
              <dt className="mt-2 text-[12px] text-[var(--tg-fg-dim)]">{label}</dt>
            </div>
          ))}
        </dl>
        <p className="m-0 mt-4 max-w-[860px] text-[12px] leading-[1.7] text-[var(--tg-fg-faint)]">
          Between the same runs, using the same recorded orchestration model and unchanged commercial assessment requirements.
        </p>
        <p className="m-0 mt-5 max-w-[860px] text-[13px] leading-[1.85] text-[var(--tg-fg-dim)]">
          These results illustrate the improvements that can be achieved across <strong className="font-semibold text-[var(--tg-fg)]">successive development iterations</strong>. Further opportunities remain across intelligence supply, evaluation, ranking and orchestration.
        </p>
      </div>

      <div className="mt-10 rounded-sm border border-[var(--tg-line)] border-l-2 border-l-[var(--tg-fg)] bg-[var(--tg-surface)] p-5 md:p-6">
        <h3 className="m-0 mb-3 text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">Continued research</h3>
        <p className="m-0 max-w-[860px] text-[13px] leading-[1.85] text-[var(--tg-fg-dim)]">
          A further research direction is to use evaluation and execution evidence to <strong className="font-semibold text-[var(--tg-fg)]">continuously improve</strong> how Telegraph identifies intelligence requirements, acquires specialist intelligence and combines it to fulfil consumer objectives.
        </p>
      </div>
    </Section>
  )
}

export function Meaning() {
  return (
    <Section id="meaning">
      <SectionHeading eyebrow="Conclusion">What the results mean</SectionHeading>
      <p className="m-0 mt-10 max-w-[780px] text-[16px] leading-[1.75] text-[var(--tg-fg)]">
        Telegraph was built on the premise that intelligence can scale through <strong className="font-semibold">open participation, independent evaluation, competition and composition</strong>.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-5 md:p-6">
          <h3 className="m-0 text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">Standard intelligence</h3>
          <p className="m-0 mt-3 text-[32px] leading-[1.15] text-[var(--tg-fg)]">248 of 299</p>
          <p className="m-0 mt-1 text-[12px] text-[var(--tg-fg-dim)]">vs 82 for the next highest-performing model</p>
          <p className="m-0 mt-4 text-[13px] leading-[1.85] text-[var(--tg-fg-dim)]">
            Across all four benchmark executions, Telegraph achieved the <strong className="font-semibold text-[var(--tg-fg)]">highest standard intelligence fulfilment</strong> among the tested systems. In the latest standalone comparison, it fulfilled 248 of 299 requests, compared with 82 for the next highest-performing model.
          </p>
        </div>
        <div className="rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-5 md:p-6">
          <h3 className="m-0 text-[11px] font-normal uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">Commercial workflows</h3>
          <p className="m-0 mt-3 text-[32px] leading-[1.15] text-[var(--tg-fg)]">14 → 23 of 46</p>
          <p className="m-0 mt-1 text-[12px] text-[var(--tg-fg-dim)]">between the two latest executions</p>
          <p className="m-0 mt-4 text-[13px] leading-[1.85] text-[var(--tg-fg-dim)]">
            The commercial results show <strong className="font-semibold text-[var(--tg-fg)]">further room for improvement</strong>. Between the two latest executions, Telegraph increased commercial workflow fulfilment from 14 to 23 of 46, using the same recorded orchestration model and unchanged commercial assessment requirements.
          </p>
        </div>
      </div>

      <p className="m-0 mt-8 max-w-[780px] text-[13px] leading-[1.85] text-[var(--tg-fg-dim)]">
        Through its marketplace, Telegraph can <strong className="font-semibold text-[var(--tg-fg)]">expand the intelligence available to consumers</strong> as independent providers introduce and improve their capabilities. Evaluation, ranking and orchestration can improve alongside that intelligence supply.
      </p>

      <div className="mt-8 rounded-sm border border-[var(--tg-line)] border-l-2 border-l-[var(--tg-fg)] bg-[var(--tg-surface)] p-5 md:p-6">
        <p className="m-0 max-w-[780px] text-[15px] leading-[1.75] text-[var(--tg-fg)]">
          The Specialist Advantage demonstrates the performance of this approach today and establishes the direction for Telegraph’s continued development as a <strong className="font-semibold">Large Intelligence System</strong>.
        </p>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        {/* Same destination as the site navbar's "Start now" */}
        <a
          href="https://anjoman.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center rounded-sm border border-[var(--tg-fg)] bg-[var(--tg-fg)] px-5 text-[13px] font-semibold text-[var(--tg-bg)] no-underline transition-opacity hover:opacity-85"
        >
          Start now
        </a>
        <a className="inline-flex min-h-[44px] items-center text-[13px] text-[var(--tg-fg)] underline underline-offset-2" href="/specialist-advantage/files/The_Specialist_Advantage.pdf">
          Read the full report (PDF)
        </a>
      </div>
    </Section>
  )
}
