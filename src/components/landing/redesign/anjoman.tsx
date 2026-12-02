import { Reveal } from "../fx/reveal";
import { CtaButton } from "../cta-button";
import { AnjomanPreview } from "./anjoman-preview";
import { Section, SectionHeading } from "./shared";

export function Anjoman() {
  return (
    <Section>
      <SectionHeading
        wide
        lede="Telegraph is the network underneath. Anjoman is the interface on top."
      >
        Anjoman is how humans and machines
        <br />
        query the network.
      </SectionHeading>

      <Reveal delay={200} className="mt-8">
        <CtaButton
          href="https://anjoman.ai"
          target="_blank"
          variant="themed"
          className="hover:!animate-none"
        >
          Try Anjoman
        </CtaButton>
      </Reveal>

      <Reveal delay={250} className="mt-12">
        <AnjomanPreview />
      </Reveal>
    </Section>
  );
}
