import { RedesignHero } from "@/components/landing/redesign/hero";
import type { Metadata } from "next";
import { Explainer } from "@/components/landing/redesign/explainer";
import { OneIntegration } from "@/components/landing/redesign/one-integration";
import { RightIntelligence } from "@/components/landing/redesign/right-intelligence";
import { RightSpecialist } from "@/components/landing/redesign/right-specialist";
import { WhyNotGeneralAI } from "@/components/landing/redesign/why-not-general-ai";
import { EvaluationRouting } from "@/components/landing/redesign/evaluation-routing";
import { Applications } from "@/components/landing/redesign/applications";
import { Anjoman } from "@/components/landing/redesign/anjoman";
import { GetStarted } from "@/components/landing/redesign/get-started";
import { Hood } from "@/components/landing/redesign/hood";
import { ThemeScope } from "@/components/landing/redesign/theme-scope";
import { StructuredData } from "@/components/structured-data";

// video.twimg.com rejects requests that carry another site's referrer (403), which
// stops the embedded X video from playing.
export const metadata: Metadata = {
  referrer: "no-referrer",
};

export default function Home() {
  return (
    <>
      <StructuredData />
      <ThemeScope>
        <RedesignHero />
        <Explainer />
        <OneIntegration />
        <RightIntelligence />
        <RightSpecialist />
        <WhyNotGeneralAI />
        <EvaluationRouting />
        <Applications />
        <Anjoman />
        <GetStarted />
        <Hood />
      </ThemeScope>
    </>
  );
}
