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
import { HomeAiWork } from "@/components/home-ai-work";
import { HomeMonthlyPlan } from "@/components/home-monthly-plan";
import { PricingDoors } from "@/components/pricing-doors";
import { HomeCaseStudies } from "@/components/home-case-studies";
import { PortfolioTeaser } from "@/components/portfolio-teaser";
import { FILMING_RATES, SHORT_FORM, usd } from "@/lib/pricing";
import { englishRootMetadata } from "@/lib/site-metadata";

// Prices come only from lib/pricing.ts: editing per video
// (SHORT_FORM.perVideoFrom) and filming for a half day
// (FILMING_RATES.halfDay). Spanish stays in the snippet for Spanish searchers.
// 2026-12-13 (gap #1, vault esteban-50-gaps-2026-12-13): the price stays first,
// then the two reasons to click that the site already publishes: raw footage is
// included with half-day and full-day filming (components/filming-add-ons.tsx)
// and every price is published (/pricing). "Bilingual" is the owner-confirmed
// language fact (AGENTS.md).
const HOME_DESCRIPTION = `Bilingual video production and editing in Fort Lauderdale: editing from ${usd(SHORT_FORM.perVideoFrom)} a video, filming from ${usd(FILMING_RATES.halfDay)} with raw footage included. Edición de video en español.`;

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
  // 2026-12-03 CTR rewrite. GSC live 2026-11-03..12-01: this page ranks pos 1-2
  // for "video production services" (12 impr), "fort lauderdale video
  // production" (11), "edicion de video en fort lauderdale" (5), "product video
  // production" and "videographer services" with 0 clicks. The prior title said
  // "Video Editor" only, so a production searcher saw the wrong service. Now it
  // names both services and the city, and the description carries two published
  // prices plus the Spanish hint. Recheck the same queries 2026-12-18.
  // 2026-12-13 (gap #1): GSC 90 days, still 0 clicks at pos 1-3 on "editor de
  // video fort lauderdale" (68 impr, pos 2.8), "video production services" (40,
  // pos 1.2) and "fort lauderdale video production" (39, pos 1.0). The title now
  // leads with the exact "fort lauderdale video production" word order and is 3
  // characters shorter (65), so the brand survives the ~60-character cut less
  // often truncated; the description carries the price and the reasons to click.
  title: {
    absolute:
      "Fort Lauderdale Video Production & Editing | Esteban Moreno Media",
  },
  description: HOME_DESCRIPTION,
  // Next REPLACES a nested openGraph/twitter object instead of merging it with
  // the root layout's, so spreading the root defaults is what keeps og:image,
  // og:url, og:type, og:site_name, og:locale and the large twitter card on "/".
  // Without the spread the homepage (where all social traffic lands) shared
  // with no image and a "summary" card (SEO/GEO audit 2026-10-10, finding 1).
  openGraph: {
    ...englishRootMetadata.openGraph,
    title: "Fort Lauderdale Video Production & Editing | Esteban Moreno Media",
    description: HOME_DESCRIPTION,
  },
  twitter: {
    ...englishRootMetadata.twitter,
    title: "Fort Lauderdale Video Production & Editing | Esteban Moreno Media",
    description: HOME_DESCRIPTION,
  },
};

export default function Home() {
  return (
    <main className="em-home bg-em-paper text-em-ink">
      <SignalIntro locale="en" />
      <HeroVideo />
      <PortfolioTeaser locale="en" />
      {/* The monthly content plan as the one flagship offer, right after the
          finished work and before the chooser (owner ask 2026-12-14). */}
      <PricingDoors locale="en" />
      <HomeMonthlyPlan locale="en" />
      {/* Chooser right after the finished work (art direction 2026-12-13):
          "Choose a package" in the hero used to land seven screens down. */}
      <HomeProjectPath locale="en" />
      <HomeCaseStudies locale="en" />
      <PersonalCraftExperience locale="en" />
      {/* Proof and contact now sit TOGETHER right at the decision, not one
          compact mention above the chooser plus a full repeat three screens
          later. Owner, 2026-10-12: "be convinced" is half the ask — the
          reviews are the convincing, so they belong where the choice is
          made, once. */}
      <ClientReviews locale="en" compact />
      {/* One contact moment, not two near-duplicates (owner, 2026-10-13,
          looking at the live page: "these 2 sections are basically the
          same"). ContactCta now carries HomeContactStrip's calm, guided
          shape (promise line, numbered 1-2-3, three direct taps) as the
          visible ask, with the longer form as voluntary depth under a
          native <details>. ClosingCredits below stays as the quiet closing
          tap. */}
      <ContactCta locale="en" />
      {/* Art direction pass 3 (2026-12-14, defect N5): the contact block is
          the page's last ask. The camera bench (unboxing, gear row, working
          method) used to run ~2 screens after it; it now opens from the fold
          below, still in the served HTML. */}
      <KeepReading id="more" className="em-fold" title="Package add-ons, answers and background" destinations="AI-made work, the camera kit, optional services, common questions and more about Esteban.">
        {/* AI-made work moved into the fold (2026-12-14) to make room for the
            monthly content plan inside the page-height gate; still in the served HTML. */}
        <HomeAiWork locale="en" />
        <CameraKitMethod locale="en" />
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
