import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import { isConsolidatedPath } from "@/lib/consolidation";
import { buildLlmsTxt } from "@/lib/llms-txt";
import { CARE_AND_PRODUCTION_PLANS, DICTATED_PRICES_2026_12_03, EXPRESS_RULES, REVISION_ROUNDS, WEDDING_PACKAGES, YOUTUBE_LENGTH_LADDER, AI_ASSISTANTS, AI_ASSISTANT_PLANS, AI_COACHING, AI_COMMERCIAL, CHATBOT_PRICE, FILMING_RATES, LANDING_PAGE_PRICE, PACKAGE_PRICES, RETAINER_ADD_ONS, SOCIAL_RETAINERS, YACHT_PRODUCTION, TURNKEY_PRODUCTION_BUNDLES, ON_SITE_ADD_ONS, usd } from "@/lib/pricing";

// /llms.txt is served by app/llms.txt/route.ts: the hand-written facts in
// lib/llms-base.txt plus a page index generated from the sitemap sources.
const llms = buildLlmsTxt();
const SITE = "https://estebanmorenomedia.com";

function siteUrls(text: string): string[] {
  return [...text.matchAll(/https:\/\/estebanmorenomedia\.com[^\s)·,]*/g)].map((match) =>
    match[0].replace(/[.;:]+$/, ""),
  );
}

describe("llms.txt stays in step with the sitemap (audit 2026-10-10, fix 4)", () => {
  const sitemapUrls = new Set(sitemap().map((entry) => entry.url));
  const discovery = new Set([
    `${SITE}/sitemap.xml`,
    `${SITE}/video-sitemap.xml`,
    `${SITE}/ai/facts.json`,
    `${SITE}/llms-full.txt`,
    `${SITE}/llms-pages.txt`,
  ]);

  it("only links URLs the sitemap advertises", () => {
    for (const url of siteUrls(llms)) {
      if (discovery.has(url)) continue;
      expect(sitemapUrls.has(url), url).toBe(true);
    }
  });

  it("lists every sitemap URL, including every case study, guide and the real-estate rate card", () => {
    const listed = new Set(siteUrls(llms));
    for (const url of sitemapUrls) expect(listed.has(url), url).toBe(true);
    expect(listed.has(`${SITE}/pricing/real-estate`)).toBe(true);
    expect(listed.has(`${SITE}/es/precios/inmobiliaria`)).toBe(true);
    expect(listed.has(`${SITE}/es/editor-de-video-miami`)).toBe(true);
  });

  it("never lists a consolidated (noindexed or merged) page", () => {
    for (const url of siteUrls(llms)) {
      const path = new URL(url).pathname.replace(/\/$/, "") || "/";
      expect(isConsolidatedPath(path), url).toBe(false);
    }
    expect(llms).not.toContain("/services/ecommerce-product-video-editor-miami");
    expect(llms).not.toContain("/services/social-media-video-batching-miami");
    expect(llms).not.toContain("/services/video-production-davie-fl");
  });

  it("matches the owner-confirmed South Florida service boundary without inventing an office", () => {
    expect(llms).not.toContain("no sub-city coverage is currently published");
    expect(llms).toContain("Palm Beach through the Florida Keys");
    expect(llms).toContain("any transportation cost for a location far from the Fort Lauderdale base");
    expect(llms).toContain("do not mean a local office or studio");
  });
});

describe("/llms.txt for AI crawlers", () => {
  it("keeps the canonical identity and confirmed service scope", () => {
    expect(llms).toContain("# Esteban Moreno Media");
    expect(llms).toContain("Canonical site: https://estebanmorenomedia.com/");
    expect(llms).toContain("- Video editing for supplied footage.");
    expect(llms).toContain(
      "- AI-assisted content and AI-assisted product or real estate visual content.",
    );
    expect(llms).toContain("- Social media planning.");
    expect(llms).toContain("- Selectively scoped on-location video production.");
  });

  it("advertises both sitemaps and the bilingual service hubs for discovery", () => {
    expect(llms).toContain("https://estebanmorenomedia.com/sitemap.xml");
    expect(llms).toContain("https://estebanmorenomedia.com/video-sitemap.xml");
    expect(llms).toContain("https://estebanmorenomedia.com/services");
    expect(llms).toContain("https://estebanmorenomedia.com/es/servicios");
  });

  it("ships an answer-first Common Questions block sourced from approved facts", () => {
    expect(llms).toContain("## Common Questions");
    expect(llms).toContain("What does Esteban Moreno Media do?");
    expect(llms).toContain("What languages are available?");
    expect(llms).toContain(
      "Are prices published? Yes, as starting points for four packages",
    );
  });

  it("does not fabricate packages, prices, turnaround, or guaranteed results", () => {
    // Drone is a partner-flown service since the owner's 2026-11-30 decision:
    // the pilot partner flies, Esteban never does, and no drone price is quoted.
    expect(llms).toContain("drone footage is flown by an FAA Part 107 licensed pilot partner");
    expect(llms).toContain("Esteban does not fly the drone");
    expect(llms).toContain("Core questions these guides answer in both languages");
    expect(llms).toContain("guaranteed views/rankings.");
    // Prices ARE published since 2026-09-27 (Esteban's own packages). The
    // rule is now that every figure here is one of PACKAGE_PRICES, so this
    // file cannot quote a price the site does not show.
    const allowed = new Set(
      [
        ...Object.values(PACKAGE_PRICES).flatMap((p) => (p.kind === "from" ? [usd(p.amount)] : [])),
        // Owner facts 2026-10-14, single sources in lib/pricing.ts.
        usd(LANDING_PAGE_PRICE.from),
        usd(LANDING_PAGE_PRICE.typicalUpper),
        usd(CHATBOT_PRICE.from),
        // Filming rates, owner decision 2026-11-26.
        usd(FILMING_RATES.halfDay),
        usd(FILMING_RATES.fullDay),
        usd(FILMING_RATES.extraHour),
        // AI-generated commercial, owner quote 2026-11-26.
        usd(AI_COMMERCIAL.from),
        // Monthly plans, add-ons, assistants and coaching: all from lib/pricing.ts.
        usd(SOCIAL_RETAINERS.youFilm.usd),
        usd(SOCIAL_RETAINERS.weFilm.usd),
        usd(WEDDING_PACKAGES.halfDayFrom),
        usd(WEDDING_PACKAGES.fullDayFrom),
        usd(CARE_AND_PRODUCTION_PLANS.aiChatbotCare.amount),
        usd(DICTATED_PRICES_2026_12_03.portraitFrom),
        usd(DICTATED_PRICES_2026_12_03.aiPhotoEnhancement.perPhotoFrom),
        usd(DICTATED_PRICES_2026_12_03.aiPhotoEnhancement.perPhotoFrom * DICTATED_PRICES_2026_12_03.aiPhotoEnhancement.minimumPhotos),
        usd(DICTATED_PRICES_2026_12_03.conversionWebsiteFrom),
        usd(DICTATED_PRICES_2026_12_03.localSeoFromPerMonth),
        usd(REVISION_ROUNDS.shortVideo),
        usd(REVISION_ROUNDS.filmOrProject),
        ...YOUTUBE_LENGTH_LADDER.map((r) => usd(r.usd)),
        ...Object.values(RETAINER_ADD_ONS).filter((a) => a.usd > 0).map((a) => usd(a.usd)),
        ...Object.values(AI_ASSISTANTS).map((a) => usd(a.usd)),
        usd(AI_ASSISTANT_PLANS.crmPerMonth),
        usd(AI_ASSISTANT_PLANS.carePerMonth),
        usd(AI_ASSISTANT_PLANS.careSupportPerMonth),
        usd(AI_ASSISTANT_PLANS.sessionPerHour),
        usd(AI_COACHING.starterUsd),
        usd(YACHT_PRODUCTION.fullDaySolo),
        usd(TURNKEY_PRODUCTION_BUNDLES.multiCamFullDay),
        usd(ON_SITE_ADD_ONS.rapidSsdDelivery),
      ],
    );
    for (const m of llms.match(/\$\d[\d,]*/g) ?? []) expect(allowed.has(m), m).toBe(true);
    expect(allowed.size).toBeGreaterThan(0);
    expect(llms.toLowerCase()).not.toContain("guaranteed results");
  });

  it("carries the correct current contact details", () => {
    expect(llms).toContain("Email: info@estebanmorenomedia.com");
    expect(llms).toContain("Phone: (305) 497-4478");
    expect(llms).toContain("Last updated: 2026-10-28");
  });

  it("lists high-intent quote prompts for the priority service pages", () => {
    expect(llms).toContain("High-intent service pages with direct quote prompts");
    expect(llms).toContain("How much does a video editor cost in Miami or Fort Lauderdale?");
    expect(llms).toContain("/services/short-form-video-editor-miami");
    expect(llms).toContain("/services/ai-product-photography-miami");
  });

  it("lists the winner white-label, short-form, creator and food-and-places pages in both languages", () => {
    expect(llms).toContain(
      "/services/white-label-video-editing-for-agencies",
    );
    expect(llms).toContain(
      "/es/edicion-de-video-marca-blanca-para-agencias",
    );
    expect(llms).toContain("/es/editor-de-video-corto-para-redes-miami");
    expect(llms).toContain("/services/content-creator-video-editing-miami");
    expect(llms).toContain(
      "/services/food-and-places-creator-video-editing-miami",
    );
  });
});

describe("llms.txt monthly plans and AI services", () => {
  it("lists the plans, add-ons, assistants and coaching with prices read from lib/pricing.ts", () => {
    const llms = buildLlmsTxt();
    expect(llms).toContain("## Monthly Plans, Add-ons, AI Assistants and AI Coaching");
    expect(llms).not.toContain("{{");
    expect(llms).toContain(`${usd(SOCIAL_RETAINERS.youFilm.usd)} a month`);
    expect(llms).toContain(`${usd(AI_COACHING.starterUsd)}`);
    expect(llms).toContain("https://estebanmorenomedia.com/services/ai-coaching");
    expect(llms).toContain("https://estebanmorenomedia.com/es/coaching-de-ia");
  });
});
