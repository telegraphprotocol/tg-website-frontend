import Image from "next/image";
import { CtaButton } from "../cta-button";
import { Reveal } from "../fx/reveal";
import { Section, SectionHeading } from "./shared";

export function TryAnjoman() {
  return (
    <Section id="anjoman">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] md:gap-16">
        <div className="md:order-2">
          <SectionHeading lede="Use Telegraph directly through Anjoman. Ask a question in your own words, see the results and find out which providers answered.">
            Try it now. No integration needed.
          </SectionHeading>
          <Reveal delay={250} className="mt-8">
            <CtaButton
              href="https://anjoman.ai/"
              target="_blank"
              variant="themed"
              className="hover:!animate-none"
            >
              Open Anjoman
            </CtaButton>
          </Reveal>
        </div>

        {/* Screenshots are 1440×900; the one matching the site's theme is shown */}
        <Reveal delay={150} className="md:order-1">
          <div className="relative aspect-[1440/900] w-full overflow-hidden rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)]">
            <Image
              src="/images/landing/anjoman-light.png"
              alt="Anjoman home page"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover [[data-tg-theme=dark]_&]:hidden"
            />
            <Image
              src="/images/landing/anjoman-dark.png"
              alt="Anjoman home page"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="hidden object-cover [[data-tg-theme=dark]_&]:block"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
