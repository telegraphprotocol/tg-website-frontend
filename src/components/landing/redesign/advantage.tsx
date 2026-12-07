import { CtaButton } from "../cta-button";
import { Reveal } from "../fx/reveal";
import { AdvantageVisual } from "./advantage-visual";
import { Section, SectionHeading } from "./shared";

export function Advantage() {
  return (
    <Section id="advantage">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] md:gap-16">
        <div>
          <SectionHeading lede="Get the right intelligence for each task. A specialist model, dataset or dedicated tool can often deliver more accurate answers at a lower cost than a general-purpose AI model. When an answer comes directly from a reliable source, there is less room for hallucinations.">
            Better intelligence. Lower cost. Fewer hallucinations.
          </SectionHeading>
          <Reveal delay={250} className="mt-8">
            <CtaButton
              href="https://anjoman.ai/"
              target="_blank"
              variant="themed"
              className="hover:!animate-none"
            >
              Start now
            </CtaButton>
          </Reveal>
        </div>

        <Reveal delay={150} className="w-full max-w-[560px] md:justify-self-end">
          <div className="w-full rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-4 md:p-[22px]">
            <AdvantageVisual />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
