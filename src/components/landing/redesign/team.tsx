import { Reveal } from "../fx/reveal";
import { Box, Section, SectionHeading } from "./shared";

const management = [
  {
    name: "Mark Basa",
    role: "CEO & Co-founder",
    points: ["Bitcoin loyalty app through two Microsoft incubators (2011)", "Solo-founded AI node agency"],
  },
  {
    name: "Ahmed Ali",
    role: "CTO & Co-founder",
    points: [
      "Architected the Telegraph protocol",
      "6 years building blockchains from scratch",
      "Forked the Optimism stack for Epic Chain",
      "Certified Blockchain Architect",
    ],
  },
  {
    name: "Francisco Pinto",
    role: "Product",
    points: [
      "GM at Request Network - $2B+ processed, grew annual volume 3.1x to $350M",
      "50+ integrations closed; MSc mechanical engineering",
    ],
  },
  {
    name: "Evan Slattery",
    role: "Growth",
    points: ["ex-Coinbase; MSc, BEng aerospace"],
  },
];

const engineering = [
  { name: "Haider Ali", role: "Senior Distributed Systems Engineer" },
  { name: "Umar Khatana", role: "Blockchain & Backend API Developer" },
  { name: "Talha Sajid", role: "Full Stack Web3 Engineer" },
  { name: "Usman Siddiqui", role: "AI/ML Engineer" },
  { name: "Talha Zulfiqar", role: "Integrations Engineer" },
];

const label = "m-0 text-[12px] font-normal uppercase tracking-[0.2em] text-[var(--tg-fg-dim)]";

export function Team() {
  return (
    <Section id="team">
      <SectionHeading>Team</SectionHeading>

      <h3 className={`${label} mt-12`}>Management</h3>
      <Reveal className="mt-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {management.map((p) => (
            <Box key={p.name} className="flex flex-col p-5">
              <h4 className="m-0 text-[18px] font-normal leading-[1.3] text-[var(--tg-fg)]">{p.name}</h4>
              <p className="m-0 mt-1 text-[13px] leading-[1.5] text-[var(--tg-fg-dim)]">{p.role}</p>
              <ul className="m-0 mt-4 flex list-none flex-col gap-2.5 border-t border-[var(--tg-line-soft)] p-0 pt-4">
                {p.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[13px] leading-[1.7] text-[var(--tg-fg-dim)]">
                    <span aria-hidden className="mt-[0.85em] h-px w-3 shrink-0 bg-[var(--tg-fg-faint)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Box>
          ))}
        </div>
      </Reveal>

      <p className="m-0 mt-12 text-[14px] leading-[1.7] text-[var(--tg-fg-dim)]">Telegraph&apos;s engineering team includes:</p>
      <Reveal className="mt-5">
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-5">
          {engineering.map((p) => (
            <li key={p.name} className="rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-4">
              <p className="m-0 text-[15px] leading-[1.3] text-[var(--tg-fg)]">{p.name}</p>
              <p className="m-0 mt-1.5 text-[12px] leading-[1.6] text-[var(--tg-fg-dim)]">{p.role}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
