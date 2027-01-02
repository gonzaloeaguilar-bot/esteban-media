import { describe, expect, it } from "vitest";

import sitemap from "../sitemap";
import {
  MERGE_DECISIONS,
  REOPENED_BY_OWNER,
  NOINDEX_DECISIONS,
  PROMOTED_TO_KEEP,
  consolidatedPathCount,
  isConsolidatedPath,
  isMergedPath,
  isNoindexPath,
  mergeRedirects,
  DEFERRED_MERGES,
} from "@/lib/consolidation";
import { buildPageMetadata } from "@/lib/site-metadata";

function sitemapPaths() {
  return sitemap().map((entry) => new URL(entry.url).pathname.replace(/\/$/, "") || "/");
}

// The 2026-08-12 cohort decisions were written to the vault and never shipped:
// on 2026-08-19 all 21 MERGE URLs were still live and still sitemapped. These
// tests are what makes the decision set executable rather than advisory.
describe("cohort consolidation is executed, not just documented", () => {
  it("defers the guide merges rather than executing them unsafely", () => {
    // All 19 2026-08-12 MERGE decisions are guides, and that clustering ran
    // per-language with different winners per concept. Propagating them would
    // have merged two surviving winners away and created redirect chains.
    // The 2026-11-26 prune merges 50 service/niche pages and no guide (52 by #843, 2 reversed by #842).
    expect(MERGE_DECISIONS).toHaveLength(80); // +24 prune follow-up 2026-11-26, +4 offer merges 2026-11-29, +2 Coral Gables real estate pair 2026-12-12
    expect(mergeRedirects()).toHaveLength(80);
    for (const decision of MERGE_DECISIONS) {
      expect(decision.from).not.toMatch(/^\/(guides|es\/guias)\//);
    }
    for (const deferred of DEFERRED_MERGES) {
      expect(isMergedPath(deferred.from)).toBe(false);
    }
  });

  it("removes every noindexed URL from the sitemap", () => {
    const paths = new Set(sitemapPaths());

    for (const decision of NOINDEX_DECISIONS) {
      expect(paths.has(decision.path)).toBe(false);
    }
  });

  it("leaves every deferred merge URL live and advertised", () => {
    const paths = new Set(sitemapPaths());

    for (const decision of DEFERRED_MERGES) {
      expect(paths.has(decision.from)).toBe(true);
      expect(isMergedPath(decision.from)).toBe(false);
    }
  });

  it("marks noindexed pages noindex in their metadata", () => {
    for (const decision of NOINDEX_DECISIONS.slice(0, 8)) {
      const metadata = buildPageMetadata({
        title: "t",
        description: "d",
        path: decision.path,
        locale: decision.path.startsWith("/es") ? "es" : "en",
      });

      expect(metadata.robots).toEqual({ index: false, follow: true });
    }
  });

  it("leaves surviving pages indexable", () => {
    const metadata = buildPageMetadata({
      title: "t",
      description: "d",
      path: "/portfolio",
      locale: "en",
    });

    expect(metadata.robots).toBeUndefined();
    expect(isConsolidatedPath("/portfolio")).toBe(false);
  });
});

describe("owner re-admissions stay consistent with the noindex list", () => {
  it("re-admits the Boca Raton page: out of the noindex list, indexable, sitemapped", () => {
    // Owner decision 2026-10-14: Boca Raton joined the Google Business Profile
    // service area, and the page was rebuilt before the noindex came off.
    expect(REOPENED_BY_OWNER).toContain("/services/video-production-boca-raton");
    const paths = new Set(sitemapPaths());
    for (const path of REOPENED_BY_OWNER) {
      expect(isNoindexPath(path)).toBe(false);
      expect(isConsolidatedPath(path)).toBe(false);
      expect(paths.has(path)).toBe(true);
      const metadata = buildPageMetadata({ title: "t", description: "d", path, locale: "en" });
      expect(metadata.robots).toBeUndefined();
    }
  });

  it("re-admits the YouTube editing Miami pair: out of the noindex list, indexable, sitemapped", () => {
    // Owner decision 2026-11-24: Search Console shows 'editor de youtube miami' 17 phone imp (@14.1)
    // and 'youtube editor miami' 7 phone imp (@11.9). Cohort rule 1 promotes URLs back when they earn impressions.
    expect(REOPENED_BY_OWNER).toContain("/services/youtube-video-editing-service-miami");
    expect(REOPENED_BY_OWNER).toContain("/es/servicio-de-edicion-de-video-para-youtube-miami");
    const paths = new Set(sitemapPaths());
    for (const path of [
      "/services/youtube-video-editing-service-miami",
      "/es/servicio-de-edicion-de-video-para-youtube-miami",
    ]) {
      expect(isNoindexPath(path)).toBe(false);
      expect(isConsolidatedPath(path)).toBe(false);
      expect(paths.has(path)).toBe(true);
      const metadata = buildPageMetadata({
        title: "t",
        description: "d",
        path,
        locale: path.startsWith("/es") ? "es" : "en",
      });
      expect(metadata.robots).toBeUndefined();
    }
  });
});

describe("stale decisions were re-validated before execution", () => {
  it("promoted URLs that started earning impressions back to KEEP", () => {
    // Both were MERGE on 2026-08-12 and were earning by 2026-08-19. The
    // cohort's own rule 1 - demand is demand - outranks the stale verdict.
    expect(PROMOTED_TO_KEEP).toContain(
      "/guides/best-caption-styles-for-instagram-reels",
    );
    expect(PROMOTED_TO_KEEP).toContain(
      "/guides/customer-testimonial-video-script-template",
    );
  });

  it("does not consolidate any promoted URL", () => {
    for (const path of PROMOTED_TO_KEEP) {
      expect(isConsolidatedPath(path)).toBe(false);
      expect(isNoindexPath(path)).toBe(false);
    }
  });

  it("keeps promoted URLs in the sitemap", () => {
    const paths = new Set(sitemapPaths());

    for (const path of PROMOTED_TO_KEEP) {
      expect(paths.has(path)).toBe(true);
    }
  });
});

describe("consolidation arithmetic matches the published baseline", () => {
  it("removes exactly 105 URLs (25 noindexed + 80 merged) from the prior 269-URL inventory", () => {
    // 26 on 2026-08-19; 25 on 2026-10-14 (Boca Raton reopenedByOwner);
    // 23 on 2026-11-24 (YouTube video editing Miami pair reopenedByOwner under cohort rule 1).
    // 73 on 2026-11-26: 23 noindexed + 50 merged by the zero-signal prune (52 by #843, 2 reversed by #842).
    // 97 after the prune follow-up (+24 merged, one survivor per zero-signal cluster).
    // 103 on 2026-12-12: +2 merged, the Coral Gables real estate pair (0 impressions
    // 2026-09-12..12-10) folded into the real estate Reels page of each language.
    // 105 on 2026-12-13: +2 noindexed, the daily publish prompt pair (gap #12: brand-only
    // impressions on the English page, none on the Spanish twin).
    expect(consolidatedPathCount()).toBe(25 + 80);
    // +3 = /desk-recommendations (2026-09-16) plus the /pricing and
    // /es/precios pair (2026-09-27); +8 = the package pages (2026-09-29);
    // +2 = the real-estate rate-card pair (2026-09-29, demand-backed).
    // +4 = the remote editor page and three buyer-prep resources (2026-10-01).
    // +10 = the five bilingual niche pairs of 2026-10-06 (medical practice,
    // content creator, white label, salon/barbershop, detailing/tint/wrap).
    // +2 = food and places creator pair (2026-10-07).
    // +4 = the 2026-10-07 restaurant and real-estate cost-answer guide pairs.
    // +1 = the 2026-10-07 /es/editor-de-video-miami page.
    // +26 = the 2026-10-10 owner-ordered additions (growth systems, daily
    // tools, case-study hubs, /lens, /fort-lauderdale).
    // +6 = the annual-events hub pair plus the Fort Lauderdale boat show and Art Basel Miami Beach pairs (2026-10-10, owner-approved).
    // +10 = the five remaining annual-event pairs: Miami International Boat Show, South Beach Wine & Food Festival, eMerge Americas, Miami Music Week and Miami Spice (2026-10-10, owner-approved).
    // +16 = niche wave 8 (2026-10-11, owner-approved bilingual pairs).
    // +1 = real product photography path (2026-10-11 US buyer query).
    // +1 = Spanish companion for the same real product photography offer.
    // All owner-ordered, none of them consolidation changes.
    // +1 = Boca Raton re-admitted (2026-10-14, owner decision) and +1 = its
    // new Spanish twin /es/editor-de-reels-boca-raton.
    // +2 = Miami restaurant Instagram study pair (2026-10-14, original data).
    // +2 = wedding videographer pair (2026-10-14, owner fact: films weddings).
    // +3 = demand-map wave (2026-10-14): /services/videographer-miami (EN twin of
    // /es/videografo-en-miami) and the how-to-start-as-an-influencer guide pair.
    // +4 = corporate and networking event pairs (2026-10-18): FTL corporate + Miami networking.
    // +8 = wave 2 niche expansions (2026-10-18): wedding, vlog, conference, executive interview.
    // +8 = wave 3 niche expansions (2026-10-18): yacht, content day, colombia, subtitling.
    // +8 = wave 4 niche expansions (2026-10-18): trade show, gala, superyacht, rehearsal dinner.
    // +8 = wave 5 niche expansions (2026-10-18): mastermind, surprise proposal, speaker sizzle, bar mitzvah.
    // +8 = wave 6 niche expansions (2026-10-18): commercial real estate, luxury penthouse, fine dining, mixology.
    // +8 = wave 7 niche expansions (2026-10-18): construction progress, fashion lookbook, boat listing, luxury watch.
    // +20 = wave 5 high-value demand-backed niches (2026-10-18): med spa, contractor florida, quinceanera, podcast multicam, personal injury, private school, exotic car, car dealership, boat show exhibitor, art basel.
    // +20 = wave 6 high-value demand-backed niches (2026-10-19): private aviation, equestrian polo, yacht refit boatyard, country club golf, luxury pool builder, regenerative medicine, b2b case study, interior design millwork, estate planning attorney, boutique hotel resort.
    // +40 = waves 7 and 8 high-value demand-backed niches (2026-10-19): multicam panel, corporate town hall, executive retreat keys, brand activation, pre-construction sales gallery, commercial office leasing, cosmetic dentistry veneers, concierge doctor, bar bat mitzvah, destination wedding palm beach, online course production, vsl direct response, monthly repurposing retainer, b2b saas explainer, executive linkedin series, youtube long-form editing, product unboxing demo, airbnb luxe vacation rental, waterfront restaurant, marina facility.
    // +2 = The Great Reviewer iPhone 18 Pro Max content-reel case-study pair.
    // +10 = owner-requested bilingual portfolio proof routes (2026-10-23; follow-up 2026-11-22).
    // +10 = source-bounded case-study pairs for the public media proof routes.
    // +14 = the refreshed Gains From Geebs case plus the Caro, DuPont, and Great
    // Reviewer website portfolio and case-study routes (2026-10-24).
    // +1 = demand-backed Miami corporate-video destination (2026-10-27).
    // +4 = bilingual personal-creative-advisor and quote-preparation guides (2026-10-28).
    // +2 = Reels editing price index guide (2026-11-04).
    // +2 = Fort Lauderdale video editors comparison guide (2026-11-04).
    // +2 = Central Florida supplied-footage editing guide pair (2026-11-08).
    // +3 = yacht charter, AI chatbot, and bilingual web/video hubs (2026-11-11).
    // +6 = FITCE, Boca Raton events, and Pompano Beach events annual pairs (2026-11-19).
    // +4 = talking-head and Christian YouTube bilingual pairs (2026-11-19).
    // +4 = attendee interviews and AI commercial Reels (2026-11-18).
    // +2 = Real Estate Hub v2 bilingual pair (/real-estate, /es/bienes-raices) (2026-11-21).
    // +2 = YouTube video editing Miami pair re-admitted (2026-11-24, owner decision under cohort rule 1).
    // +1 - 2 = commercial-intent package (2026-11-26): /es/cuanto-cobra-un-videografo-en-miami added;
    // the quinceañera videographer pair 301ed to the quinceañera video owners.
    // -50 = zero-signal prune (2026-11-26; 52 by #843, 2 reversed by #842), config/cohort-consolidation.json#merges.
    // -24 = prune follow-up (2026-11-26), one survivor per zero-signal cluster.
    expect(sitemap()).toHaveLength(269 - 23 + 1 + 3 + 8 + 2 + 4 + 4 + 3 + 10 + 2 + 4 + 1 + 26 + 6 + 10 + 16 + 1 + 1 + 4 + 4 + 2 + 4 + 2 + 1 + 2 + 3 + 4 + 4 + 8 + 8 + 8 + 2 + 8 + 8 + 8 + 24 + 20 + 20 + 40 + 2 + 10 + 10 + 14 + 1 + 2 + 4 + 2 + 2 + 2 + 3 + 6 + 4 + 4 + 2 + 1 + 1 + 1 - 2 - 50 + 4 + 2 - 24 - 4 + 2 + 2 + 2 + 2 + 1 + 11 + 8 + 6 + 16 + 8 + 1 + 4 + 4 + 1 - 2 - 2 + 4 + 2 + 2 + 2 + 4 + 2 + 4 + 4 + 4 + 4 + 4 + 2 + 7 + 2); // +2 2027-01-01 production pages folded into main: /services/ugc-video-editor-miami and /services/hvac-video-production-florida; // + 7 registered 2026-12-24 (they shipped in the Dec 17-20 GEO waves but were never added to the baselines): +1 2026-12-17 Wave 2 hub /services/video-production-company-fort-lauderdale (#1074); +2 2026-12-17 AI-cited 404 restores /services/youtube-shorts-video-editor-south-florida and /es/servicios-de-video-en-espanol (#1073); +2 2026-12-18 Wave 3 batch 1 root pages /video-editor-fort-lauderdale and /ai-video-services (#1075); +1 2026-12-18 Wave 3 batch 3 root page /social-media-video-miami (#1076); +1 2026-12-20 Wave 4 root page /bilingual-subtitling-for-short-videos (#1080); // +2 2026-12-15: Latino streamer guide pair (clip channel for Spanish-speaking streamers); +4 2026-12-15: Latino creator guide pairs (Spanish-language video podcast editing, Spanish or English for Latino creators); +4 2026-12-15: niche creator guide pairs (filming tattoos without glare, editing travel footage); +4 2026-12-15: niche creator guide pairs (comedy sketch editing, mom and family creators); +4 2026-12-15: niche creator guide pairs (beauty skin tone on camera, barber Reels that get bookings); +4 2026-12-15: niche creator guide pairs (stream clips, recruiting highlight video);  +2 2026-12-15: buyer checklist guide pair (questions to ask a videographer); +4 2026-12-15: pain-point guide pairs (blurry Reels, business-account music); +2 2026-12-14: AI product video cost guide pair (buyer replay row L3); +4 city pages (Hialeah pair, Coral Springs, Kendall) 2026-12-13; -2 2026-12-13 daily publish prompt pair noindexed (gap #12); -2 Coral Gables real estate pair merged 2026-12-12; +4 ES platform-reach twins 2026-12-07; +4 EN platform-reach guides 2026-12-07; +1 ES LatAm US-entry page 2026-12-07; +8 small-business lane pages 2026-12-07; +11 creator-lane pages (6 EN + 5 ES) 2026-12-07; +2 social media management pair 2026-12-06; +2 monthly video partner pair 2026-12-03; -4 2026-11-29 offer merges; +2 drone videography pair 2026-11-30; +2 AI coaching pair 2026-12-02 ; +2 2026-12-13: same-night event content pair (new owner-requested offer). ; +2 2026-12-13: AI content course waitlist pair (owner-requested, Esteban voice note).
  });

  it("never lists a redirect source in the sitemap", () => {
    const paths = new Set(sitemapPaths());

    for (const redirect of mergeRedirects()) {
      expect(paths.has(redirect.source)).toBe(false);
    }
  });
});
