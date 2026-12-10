import { RedesignHero } from "@/components/landing/redesign/hero";
import type { Metadata } from "next";
import { Advantage } from "@/components/landing/redesign/advantage";
import { Ranking } from "@/components/landing/redesign/ranking";
import { Demo } from "@/components/landing/redesign/demo";
import { Features } from "@/components/landing/redesign/features";
import { Applications } from "@/components/landing/redesign/applications";
import { TryAnjoman } from "@/components/landing/redesign/try-anjoman";
import { GetStarted } from "@/components/landing/redesign/get-started";
import { Team } from "@/components/landing/redesign/team";
import { ThemeScope } from "@/components/landing/redesign/theme-scope";
import { StructuredData } from "@/components/structured-data";

// video.twimg.com rejects requests that carry another site's referrer (403), which
// stops the embedded X video from playing.
export const metadata: Metadata = {
  referrer: "no-referrer",
};

// Rendered per request so the hero stats in the HTML are never frozen at build time
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <StructuredData />
      <ThemeScope>
        <RedesignHero />
        <Advantage />
        <Ranking />
        <Demo />
        <Features />
        <Applications />
        <TryAnjoman />
        <GetStarted />
        <Team />
      </ThemeScope>
    </>
  );
}
