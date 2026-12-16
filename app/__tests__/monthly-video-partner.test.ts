import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import { buyerQuestion } from "@/lib/buyer-question-answers";
import { pairedLanguageRoutes } from "@/lib/language-routes";
import {
  MONTHLY_PARTNER_EN,
  MONTHLY_PARTNER_ES,
  MONTHLY_PARTNER_PATHS,
} from "@/lib/monthly-video-partner-content";
import {
  ARRANQUE_WEEKLY_OPTIONS,
  CARE_AND_PRODUCTION_PLANS,
  COMMERCIAL_VIDEO_TIERS,
  RAW_FILMING_RATES,
  REVISION_ROUNDS,
  SHORT_FORM,
  SOCIAL_RETAINERS,
  usd,
} from "@/lib/pricing";
import { PRICE_SOURCES } from "@/lib/pricing-internal";
import { languageAlternates } from "@/lib/spanish-site";

/**
 * Monthly video partner for companies (2026-12-03). Guards: every number comes
 * from lib/pricing.ts, no company-level price or contract term is invented,
 * positioning words stay banned, drone is always partner-flown.
 */
const words = (t: string) => t.split(/\s+/).filter(Boolean).length;

const allText = (c: typeof MONTHLY_PARTNER_EN) =>
  [
    c.metaTitle,
    c.metaDescription,
    c.h1,
    c.lead,
    c.question,
    c.answer,
    c.proofText,
    c.audienceIntro,
    ...c.audience.flatMap((a) => [a.title, a.detail]),
    ...c.monthCards.flatMap((m) => [m.title, m.detail]),
    ...c.plans.flatMap((p) => [p.label, p.price, p.detail]),
    c.plansNote,
    ...c.sections.flatMap((s) => [s.question, ...s.paragraphs]),
    ...c.deepDive.flatMap((d) => [d.heading, ...d.paragraphs]),
    ...c.faqs.flatMap((f) => [f.question, f.answer]),
    ...c.related.flatMap((r) => [r.title, r.detail]),
  ].join("\n");

const [w1, w2, w3] = ARRANQUE_WEEKLY_OPTIONS;
const ALLOWED_PRICES = [
  SOCIAL_RETAINERS.youFilm.usd,
  SOCIAL_RETAINERS.weFilm.usd,
  w1.pricePerWeek,
  w2.pricePerWeek,
  w3.pricePerWeek,
  CARE_AND_PRODUCTION_PLANS.podcastMulticam.amount,
  SHORT_FORM.perVideoFrom,
  COMMERCIAL_VIDEO_TIERS.basic.from,
  RAW_FILMING_RATES.halfDay,
  RAW_FILMING_RATES.fullDay,
  REVISION_ROUNDS.shortVideo,
].map(usd);

describe("monthly video partner pair", () => {
  for (const [locale, c] of [
    ["en", MONTHLY_PARTNER_EN],
    ["es", MONTHLY_PARTNER_ES],
  ] as const) {
    const text = allText(c);

    it(`${locale}: the answer is the buyer-question entry, 100-180 words, question-shaped`, () => {
      const q = buyerQuestion("monthly-video-partner", locale);
      expect(c.answer).toBe(q.answer);
      expect(c.question).toBe(q.question);
      expect(q.question.startsWith("¿") || q.question.endsWith("?")).toBe(true);
      expect(words(q.answer)).toBeGreaterThanOrEqual(100);
      expect(words(q.answer)).toBeLessThanOrEqual(180);
    });

    it(`${locale}: question sections hold 100-180 words`, () => {
      for (const s of c.sections) {
        expect(s.question.endsWith("?")).toBe(true);
        expect(words(s.paragraphs.join(" ")), s.id).toBeGreaterThanOrEqual(100);
        expect(words(s.paragraphs.join(" ")), s.id).toBeLessThanOrEqual(180);
      }
    });

    it(`${locale}: every price is a published figure from lib/pricing.ts`, () => {
      for (const m of text.match(/\$\d+(?:,\d{3})*/g) ?? []) expect(ALLOWED_PRICES, m).toContain(m);
    });

    it(`${locale}: says terms are set in a written quote and invents no company price`, () => {
      expect(text).toMatch(locale === "es" ? /cotización por escrito/ : /written quote/);
      expect(text).toMatch(locale === "es" ? /no hay un contrato estándar/ : /no standard company contract/);
      expect(text).not.toMatch(/guarantee|garantiz|SLA\b|per month for companies/i);
    });

    it(`${locale}: banned positioning, flight and certificate wording stay out`, () => {
      expect(text).not.toMatch(/one-person|freelancer|Gonzalo|unipersonal|trabajador independiente/i);
      if (locale === "en") expect(text).not.toMatch(/\bsolo\b/i);
      expect(text).not.toMatch(/Esteban (flies|flew|pilots|owns)|Esteban (vuela|voló|pilotea)/i);
      expect(text).not.toMatch(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u);
      expect(c.faqs.find((f) => /drone|dron/i.test(f.question))?.answer).toMatch(
        locale === "es" ? /piloto aliado con licencia FAA Part 107/ : /FAA Part 107 licensed pilot partner/,
      );
    });

    it(`${locale}: lists the five audiences with links`, () => {
      expect(c.audience).toHaveLength(5);
      for (const a of c.audience) expect(a.href.startsWith("/")).toBe(true);
    });

    it(`${locale}: is in the sitemap with an hreflang pair`, () => {
      const path = MONTHLY_PARTNER_PATHS[locale];
      expect(sitemap().some((e) => e.url.endsWith(path))).toBe(true);
      expect(languageAlternates[path]).toEqual({
        "en-US": MONTHLY_PARTNER_PATHS.en,
        "es-US": MONTHLY_PARTNER_PATHS.es,
        "x-default": MONTHLY_PARTNER_PATHS.en,
      });
    });
  }

  it("title and description fit a search snippet", () => {
    for (const c of [MONTHLY_PARTNER_EN, MONTHLY_PARTNER_ES]) {
      expect(c.metaTitle.length).toBeLessThanOrEqual(60);
      expect(c.metaDescription.length).toBeLessThanOrEqual(160);
    }
  });

  it("the podcast plan source still says 4 episodes and 2 on-location sessions", () => {
    expect(PRICE_SOURCES.CARE_AND_PRODUCTION_PLANS.podcastMulticam).toContain("4 episodes, 2 on-location multicam sessions");
  });

  it("never hand-types a price in the content source", () => {
    const src = readFileSync(join(process.cwd(), "lib/monthly-video-partner-content.ts"), "utf8");
    expect(src.replace(/^\s*\*.*$/gm, "").replace(/\/\/.*$/gm, "")).not.toMatch(/\$\d/);
  });

  it("pairs the routes for the language switcher", () => {
    expect(pairedLanguageRoutes[MONTHLY_PARTNER_PATHS.en]).toBe(MONTHLY_PARTNER_PATHS.es);
  });

  it("every internal link on the page resolves to a live route file or sitemap path", () => {
    const live = new Set(sitemap().map((e) => new URL(e.url).pathname));
    for (const c of [MONTHLY_PARTNER_EN, MONTHLY_PARTNER_ES]) {
      const hrefs = [c.proofHref, ...c.audience.map((a) => a.href), ...c.related.map((r) => r.href)];
      for (const h of hrefs) expect(live.has(h) || ["/pricing", "/es/precios"].includes(h), h).toBe(true);
    }
  });
});
