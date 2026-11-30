import type { Metadata } from "next";

import { AboutTeaser } from "@/components/about-teaser";
import { ClientReviews } from "@/components/client-reviews";
import { CameraKitMethod } from "@/components/camera-kit-method";
import { ContactCta } from "@/components/contact-cta";
import { HomeClosingLinks } from "@/components/home-closing-links";
import { HeroVideo } from "@/components/hero-video";
import { HomeProjectPath } from "@/components/home-project-path";
import { PersonalCraftExperience } from "@/components/personal-craft-experience";
import { SignalIntro } from "@/components/signal-intro";
import { ClosingCredits, PackagesSection } from "@/components/packages-section";
import { KeepReading } from "@/components/keep-reading";
import { PortfolioTeaser } from "@/components/portfolio-teaser";
import { englishRootMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = {
  // Keep the observed homepage intent in one bounded contract: video editing,
  // website designer support, and scoped video production are all confirmed offerings.
  //
  // CTR TEST, started 2026-10-06. This is a test, not a fix — causation is not
  // established and the ceiling is small.
  //
  // Baseline, live Search Console 2026-07-06..2026-10-04, homepage:
  //   "video production services"        40 impr, avg position 1.0, 0 clicks
  //   "fort lauderdale video production" 19 impr, avg position 1.0, 0 clicks
  //   "video production service"         16 impr, avg position 1.0, 0 clicks
  // 75 impressions at position 1 and zero clicks, over 90 days.
  //
  // The old title led with a brand name the searcher does not know, and the old
  // description made no offer ("View our portfolio, services, and contact us").
  // The new pair leads with the service and the city the queries actually use,
  // keeps the brand, and states the one real differentiator — Spanish-first.
  //
  // Read the same three queries in GSC after 2026-11-06. If clicks are still
  // zero, the snippet was not the constraint and this should be reverted rather
  // than iterated: 0.8 impressions a day cannot carry more work than this.
  // 2026-11-30: GSC 11-02..11-28 "editor de video fort lauderdale" shows this
  // English page at pos 2.7 (36 impr, 0 clicks). Spanish searchers see an English
  // snippet; say "en español" in it. Measure the same query 14/28 days after merge.
  title: {
    absolute:
      "Video Editor in Fort Lauderdale · Editor de video en español | Esteban Moreno Media",
  },
  description:
    "Video editor in Fort Lauderdale for Reels, events and real estate. Bilingual: editor de video en español e inglés.",
  // Next REPLACES a nested openGraph/twitter object instead of merging it with
  // the root layout's, so spreading the root defaults is what keeps og:image,
  // og:url, og:type, og:site_name, og:locale and the large twitter card on "/".
  // Without the spread the homepage (where all social traffic lands) shared
  // with no image and a "summary" card (SEO/GEO audit 2026-10-10, finding 1).
  openGraph: {
    ...englishRootMetadata.openGraph,
    title: "Video Editor in Fort Lauderdale · Editor de video en español | Esteban Moreno Media",
    description:
      "Video editor in Fort Lauderdale for Reels, events and real estate. Bilingual: editor de video en español e inglés.",
  },
  twitter: {
    ...englishRootMetadata.twitter,
    title: "Video Editor in Fort Lauderdale · Editor de video en español | Esteban Moreno Media",
    description:
      "Video editor in Fort Lauderdale for Reels, events and real estate. Bilingual: editor de video en español e inglés.",
  },
};

export default function Home() {
  return (
    <main className="em-home bg-[#f7f5f1] text-[#101214]">
      <SignalIntro locale="en" />
      <HeroVideo />
      <PortfolioTeaser locale="en" />
      <HomeProjectPath locale="en" />
      <PersonalCraftExperience locale="en" />
      {/* Proof and contact now sit TOGETHER right at the decision, not one
          compact mention above the chooser plus a full repeat three screens
          later. Owner, 2026-10-12: "be convinced" is half the ask — the
          reviews are the convincing, so they belong where the choice is
          made, once. */}
      <ClientReviews locale="en" compact />
      <CameraKitMethod locale="en" />
      {/* One contact moment, not two near-duplicates (owner, 2026-10-13,
          looking at the live page: "these 2 sections are basically the
          same"). ContactCta now carries HomeContactStrip's calm, guided
          shape (promise line, numbered 1-2-3, three direct taps) as the
          visible ask, with the longer form as voluntary depth under a
          native <details>. ClosingCredits below stays as the quiet closing
          tap. */}
      <ContactCta locale="en" />
      <KeepReading id="more" className="em-fold" title="Package add-ons, answers and background" destinations="Optional services, common questions and more about Esteban.">
        {/* showGuide=false: the four packages and their prices already sit
            at the chooser's PriceSheet. This keeps the à la carte add-ons,
            the 3-step quote process and the FAQ — none of which duplicate
            the chooser. */}
        <PackagesSection locale="en" showRealEstatePlans={false} quiet showGuide={false} showALaCarte={false} showProcess={false} />
        <AboutTeaser />
      </KeepReading>
      <ClosingCredits locale="en" linksOnly>
        <HomeClosingLinks locale="en" />
      </ClosingCredits>
    </main>
  );
}
