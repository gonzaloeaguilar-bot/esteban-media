import * as React from "react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import sitemap from "@/app/sitemap";
import { sameNightJsonLd, splitLead } from "@/components/same-night-event-page";
import { englishGroups, spanishGroups } from "@/components/site-footer-client";
import { pairedLanguageRoutes } from "@/lib/language-routes";
import { buildLlmsTxt } from "@/lib/llms-txt";
import {
  INSTANT_EVENT_CONTENT,
  instantEventPriceText,
  instantEventTierPriceText,
  usd,
  type InstantEventTierId,
} from "@/lib/pricing";
import {
  SAME_NIGHT_DRONE_PHRASE,
  SAME_NIGHT_EN,
  SAME_NIGHT_ES,
  SAME_NIGHT_PATHS,
  type SameNightContent,
} from "@/lib/same-night-event-content";
import { site } from "@/lib/site";
import { languageAlternates } from "@/lib/spanish-site";

import PageEn from "../(english)/services/same-night-event-content/page";
import PageEs from "../(spanish)/es/contenido-instantaneo-para-eventos/page";

/**
 * Same-night event content / Contenido instantáneo para eventos (2026-12-13).
 * Owner-requested offer whose prices are NOT confirmed yet. The core guard:
 * while INSTANT_EVENT_CONTENT.pricesConfirmed is false, no placeholder figure
 * may render on either page, in its JSON-LD or in llms.txt.
 */
beforeAll(() => vi.stubGlobal("React", React));
afterAll(() => vi.unstubAllGlobals());

const read = (path: string) => readFileSync(join(process.cwd(), path), "utf8");
const words = (text: string) => text.split(/\s+/).filter(Boolean).length;
const TIER_IDS = Object.keys(INSTANT_EVENT_CONTENT.tiers) as InstantEventTierId[];
const PLACEHOLDERS = TIER_IDS.map((id) => usd(INSTANT_EVENT_CONTENT.tiers[id].price));

const allText = (c: SameNightContent) =>
  [
    c.metaTitle,
    c.metaDescription,
    c.h1,
    c.answer,
    ...c.sections.flatMap((s) => [s.question, ...s.paragraphs]),
    ...c.steps.flatMap((s) => [s.title, s.detail]),
    ...c.markets.flatMap((m) => [m.name, m.who, ...m.tonight, m.example]),
    ...c.included.flatMap((i) => [i.title, i.body]),
    ...c.notIncluded.flatMap((i) => [i.title, i.body]),
    ...c.faqs.flatMap((f) => [f.question, f.answer]),
    c.timeline.heading,
    c.timeline.note,
  ].join("\n");

const PAGES = [
  ["en", PageEn, SAME_NIGHT_EN],
  ["es", PageEs, SAME_NIGHT_ES],
] as const;

describe("same-night event content: unconfirmed prices never render", () => {
  it("the constant is flagged unconfirmed and every placeholder line carries the TODO", () => {
    expect(INSTANT_EVENT_CONTENT.pricesConfirmed).toBe(false);
    const src = read("lib/pricing.ts");
    const block = src.slice(src.indexOf("export const INSTANT_EVENT_CONTENT"), src.indexOf("export type InstantEventTierId"));
    const priceLines = block.split("\n").filter((line) => /price:\s*\d/.test(line));
    expect(priceLines).toHaveLength(3);
    for (const line of priceLines) expect(line).toContain("// TODO-PRECIO-POR-CONFIRMAR");
  });

  it("the helpers return the price-on-request line", () => {
    expect(instantEventPriceText("es")).toBe("Precio por confirmar · cotiza por WhatsApp");
    expect(instantEventPriceText("en")).toBe("Price on request · quote on WhatsApp");
    for (const id of TIER_IDS) {
      expect(instantEventTierPriceText(id, "es")).toBe(instantEventPriceText("es"));
      expect(instantEventTierPriceText(id, "en")).toBe(instantEventPriceText("en"));
    }
  });

  for (const [locale, Page] of PAGES) {
    it(`${locale}: no placeholder figure in the rendered page or its JSON-LD`, () => {
      const html = renderToStaticMarkup(React.createElement(Page));
      for (const figure of PLACEHOLDERS) expect(html, figure).not.toContain(figure);
      expect(html).toContain(instantEventPriceText(locale));
      const schema = JSON.stringify(sameNightJsonLd(locale));
      for (const figure of PLACEHOLDERS) expect(schema).not.toContain(figure);
      expect(schema).not.toMatch(/"offers"|"price"|aggregateRating|"review"/i);
    });
  }

  it("llms.txt never carries a placeholder figure", () => {
    const llms = buildLlmsTxt();
    for (const figure of PLACEHOLDERS) expect(llms).not.toContain(figure);
  });

  it("the content file never hand-types a dollar figure", () => {
    expect(read("lib/same-night-event-content.ts")).not.toMatch(/\$\d/);
    expect(read("components/same-night-event-page.tsx")).not.toMatch(/\$\d/);
  });
});

describe("same-night event content: page rules", () => {
  for (const [locale, Page, c] of PAGES) {
    const text = allText(c);

    it(`${locale}: title and description stay within budget`, () => {
      expect(c.metaTitle.length).toBeLessThanOrEqual(60);
      expect(c.metaDescription.length).toBeLessThanOrEqual(160);
    });

    it(`${locale}: question sections are answer-first and 100-180 words`, () => {
      expect(c.sections).toHaveLength(3);
      for (const section of c.sections) {
        expect(section.question.endsWith("?")).toBe(true);
        const n = words(section.paragraphs.join(" "));
        expect(n, section.id).toBeGreaterThanOrEqual(100);
        expect(n, section.id).toBeLessThanOrEqual(180);
      }
    });

    it(`${locale}: seven markets with stable anchors, who, tonight and an example framed as one`, () => {
      expect(c.markets).toHaveLength(7);
      expect(new Set(c.markets.map((m) => m.anchor)).size).toBe(7);
      const html = renderToStaticMarkup(React.createElement(Page));
      for (const market of c.markets) {
        expect(market.anchor).toMatch(/^[a-z0-9-]+$/);
        expect(html).toContain(`id="${market.anchor}"`);
        // 2026-12-13 review: three short bullets per card, the example stays folded.
        expect(market.tonight).toHaveLength(3);
        for (const bullet of market.tonight) expect(bullet.length, bullet).toBeLessThanOrEqual(48);
        expect(market.example.startsWith(locale === "es" ? "Por ejemplo:" : "For example:")).toBe(true);
      }
    });

    it(`${locale}: long sections show the answer and fold the rest in served <details>`, () => {
      // 2026-12-13 review (page length): folded text must stay in the HTML, so the
      // GEO word budget above still counts every word of each section.
      const html = renderToStaticMarkup(React.createElement(Page));
      for (const section of c.sections) {
        const { lead, rest } = splitLead(section.paragraphs);
        expect(lead.length).toBeGreaterThanOrEqual(60);
        expect(html).toContain(lead.replace(/'/g, "&#x27;"));
        expect(rest.length).toBeGreaterThan(0);
        for (const paragraph of rest) expect(html).toContain(paragraph.replace(/'/g, "&#x27;"));
      }
      expect(html.match(/<details/g)?.length ?? 0).toBeGreaterThanOrEqual(c.sections.length + c.markets.length);
    });

    it(`${locale}: says it does not replace a photographer and keeps the drone wording`, () => {
      expect(c.sections[1].paragraphs[0].startsWith("No.")).toBe(true);
      expect(text).toContain(SAME_NIGHT_DRONE_PHRASE[locale]);
      expect(text).not.toMatch(/Esteban (flies|pilots|is licensed|owns)|Esteban (vuela|pilotea|tiene licencia)/i);
      expect(text).not.toMatch(/one-person|freelancer|unipersonal|Gonzalo|guarantee|garantiza|reviews|reseñas/i);
      if (locale === "en") expect(text).not.toMatch(/\bsolo\b/i);
    });

    it(`${locale}: every CTA is measurable and contact data comes from lib/site.ts`, () => {
      const html = renderToStaticMarkup(React.createElement(Page));
      for (const cta of [
        "same_night_hero_whatsapp",
        "same_night_contact_whatsapp",
        "same_night_contact_phone",
        "same_night_contact_email",
        ...TIER_IDS.map((id) => `same_night_tier_${id}`),
      ])
        expect(html).toContain(`data-cta="${cta}"`);
      expect(html).toContain(site.phone.href);
      expect(html).toContain(`mailto:${site.email}`);
      const src = read("components/same-night-event-page.tsx");
      expect(src).not.toContain(site.phone.display);
      expect(src).not.toContain(site.email);
    });

    it(`${locale}: schema has a Service per market plus FAQPage`, () => {
      const graph = sameNightJsonLd(locale)["@graph"] as { "@type": string }[];
      expect(graph.filter((n) => n["@type"] === "Service")).toHaveLength(8);
      expect(graph.some((n) => n["@type"] === "FAQPage")).toBe(true);
    });

    it(`${locale}: is in the sitemap with an hreflang pair`, () => {
      const path = SAME_NIGHT_PATHS[locale];
      expect(sitemap().some((entry) => entry.url.endsWith(path))).toBe(true);
      expect(languageAlternates[path]).toEqual({
        "en-US": SAME_NIGHT_PATHS.en,
        "es-US": SAME_NIGHT_PATHS.es,
        "x-default": SAME_NIGHT_PATHS.en,
      });
    });
  }

  it("pairs the routes and links them from the footer and both service hubs", () => {
    expect(pairedLanguageRoutes[SAME_NIGHT_PATHS.en]).toBe(SAME_NIGHT_PATHS.es);
    expect(englishGroups[0].items.some((i) => i.href === SAME_NIGHT_PATHS.en)).toBe(true);
    expect(spanishGroups[0].items.some((i) => i.href === SAME_NIGHT_PATHS.es)).toBe(true);
    expect(read("app/(english)/services/page.tsx")).toContain(SAME_NIGHT_PATHS.en);
    expect(read("app/(spanish)/es/servicios/page.tsx")).toContain(SAME_NIGHT_PATHS.es);
  });
});
