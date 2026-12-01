import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import {
  DRONE_PARTNER_PHRASE,
  DRONE_VIDEOGRAPHY_EN,
  DRONE_VIDEOGRAPHY_ES,
  DRONE_VIDEOGRAPHY_PATHS,
} from "@/lib/drone-videography-content";
import { pairedLanguageRoutes } from "@/lib/language-routes";
import { ON_SITE_ADD_ONS, REAL_ESTATE_DRONE_PHOTO_ADD_ON, SHORT_FORM, usd } from "@/lib/pricing";
import { languageAlternates } from "@/lib/spanish-site";

/**
 * Drone videography in Fort Lauderdale, EN + ES (2026-11-30). Guards the owner
 * wording rule: drone footage is always flown by an FAA Part 107 licensed pilot
 * partner, Esteban never flies, holds the license or owns the drone, the
 * partner is never named, and no drone-shoot price is invented.
 */
const read = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

const allText = (c: typeof DRONE_VIDEOGRAPHY_EN) =>
  [
    c.metaTitle,
    c.metaDescription,
    c.h1,
    c.answer,
    c.proofText,
    ...c.sections.flatMap((s) => [s.question, ...s.paragraphs]),
    ...c.useCases.flatMap((u) => [u.title, u.detail]),
    ...c.deepDive.flatMap((d) => [d.heading, ...d.paragraphs]),
    ...c.faqs.flatMap((f) => [f.question, f.answer]),
    ...c.related.flatMap((r) => [r.title, r.detail]),
  ].join("\n");

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

describe("drone videography Fort Lauderdale pair", () => {
  for (const [locale, c] of [
    ["en", DRONE_VIDEOGRAPHY_EN],
    ["es", DRONE_VIDEOGRAPHY_ES],
  ] as const) {
    const text = allText(c);

    it(`${locale}: answer first names the partner pilot and the per-project quote`, () => {
      expect(c.answer).toContain(DRONE_PARTNER_PHRASE[locale]);
      expect(c.answer).toMatch(locale === "es" ? /cotiza por proyecto/ : /quoted per project/);
    });

    it(`${locale}: title and description carry the target phrase`, () => {
      const phrase = locale === "es" ? "videografía con dron fort lauderdale" : "drone videography fort lauderdale";
      expect(c.metaTitle.toLowerCase()).toContain(phrase);
      expect(c.metaDescription.toLowerCase()).toContain(phrase);
      expect(c.metaTitle.length).toBeLessThanOrEqual(60);
      expect(c.metaDescription.length).toBeLessThanOrEqual(160);
    });

    it(`${locale}: question sections hold 100-180 words`, () => {
      for (const section of c.sections) {
        expect(section.question.endsWith("?")).toBe(true);
        const n = words(section.paragraphs.join(" "));
        expect(n, section.id).toBeGreaterThanOrEqual(100);
        expect(n, section.id).toBeLessThanOrEqual(180);
      }
    });

    it(`${locale}: never says or implies Esteban flies, is licensed, or owns the drone`, () => {
      expect(text).not.toMatch(/Esteban (flies|flew|pilots|is licensed|holds|owns)/i);
      expect(text).not.toMatch(/Esteban (vuela|voló|pilotea|tiene licencia|es dueño)/i);
      expect(text).not.toMatch(/\b(I|we) fly\b|our drone|nuestro dron|yo vuelo/i);
      expect(text).not.toMatch(/one-person|freelancer|Gonzalo|unipersonal|trabajador independiente/i);
      // "solo" is ordinary Spanish ("only"); the positioning ban is the English word.
      if (locale === "en") expect(text).not.toMatch(/\bsolo\b/i);
      expect(text).not.toMatch(/certificate number|número de certificado/i);
    });

    it(`${locale}: the FAQ answers who flies and the FLL airport question`, () => {
      const [flies, fll] = c.faqs;
      expect(flies.answer.startsWith("No.")).toBe(true);
      expect(flies.answer).toContain(DRONE_PARTNER_PHRASE[locale]);
      expect(fll.question).toContain("FLL");
      expect(fll.answer).toContain("LAANC");
    });

    it(`${locale}: prices come only from lib/pricing.ts`, () => {
      for (const m of text.match(/\$\d[\d,]*/g) ?? []) {
        expect([usd(REAL_ESTATE_DRONE_PHOTO_ADD_ON), usd(ON_SITE_ADD_ONS.marineDrone), usd(SHORT_FORM.perVideoFrom)]).toContain(m);
      }
    });

    it(`${locale}: is in the sitemap with an hreflang pair`, () => {
      const path = DRONE_VIDEOGRAPHY_PATHS[locale];
      const urls = sitemap().map((entry) => entry.url);
      expect(urls.some((url) => url.endsWith(path))).toBe(true);
      expect(languageAlternates[path]).toEqual({
        "en-US": DRONE_VIDEOGRAPHY_PATHS.en,
        "es-US": DRONE_VIDEOGRAPHY_PATHS.es,
        "x-default": DRONE_VIDEOGRAPHY_PATHS.en,
      });
    });
  }

  it("never hand-types a price or uses the unbacked drone-session figure", () => {
    const src = read("lib/drone-videography-content.ts");
    expect(src).not.toMatch(/\$\d/);
    expect(src.replace(/^\s*\*.*$/gm, "")).not.toMatch(/droneSessionFrom/);
  });

  it("pairs the routes for the language switcher", () => {
    expect(pairedLanguageRoutes[DRONE_VIDEOGRAPHY_PATHS.en]).toBe(DRONE_VIDEOGRAPHY_PATHS.es);
  });

  it("is linked from the drone editing, services hub, real estate, yacht and event pages", () => {
    const en = DRONE_VIDEOGRAPHY_PATHS.en;
    const es = DRONE_VIDEOGRAPHY_PATHS.es;
    expect(read("app/(english)/services/drone-video-editing-service-miami/page.tsx")).toContain(en);
    expect(read("app/(spanish)/es/edicion-de-video-con-dron-miami/page.tsx")).toContain(es);
    expect(read("app/(english)/services/page.tsx")).toContain(en);
    expect(read("app/(spanish)/es/servicios/page.tsx")).toContain(es);
    expect(read("components/real-estate-hub-page.tsx")).toContain(en);
    expect(read("components/real-estate-hub-page.tsx")).toContain(es);
    expect(read("app/(english)/services/yacht-hospitality-video-fort-lauderdale/page.tsx")).toContain(en);
    expect(read("app/(english)/services/corporate-event-videographer-fort-lauderdale/page.tsx")).toContain(en);
  });

  it("no longer says Esteban captured the Banacol aerials on the drone pages", () => {
    expect(read("app/(english)/services/drone-video-editing-service-miami/page.tsx")).not.toMatch(/Esteban captured/);
    expect(read("lib/near-me-answers.ts")).not.toMatch(/he captured/);
  });
});
