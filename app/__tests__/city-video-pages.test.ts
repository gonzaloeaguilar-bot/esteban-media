import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import { HomeClosingLinks } from "@/components/home-closing-links";
import { CITY_VIDEO_PAGES, CITY_VIDEO_PATHS, HIALEAH_EN_PATH, HIALEAH_ES_PATH } from "@/lib/city-video-pages";
import { CELEBRATION_FILM_BUNDLES, FILMING_RATES, SHORT_FORM, usd } from "@/lib/pricing";
import { EVENTS_HUB_COPY } from "@/lib/event-content";
import { languageAlternates } from "@/lib/spanish-site";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Gaps #49, #50, #11 and #16 (vault esteban-50-gaps-2026-12-13), shipped 2026-12-13.
const words = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").split(/\s+/).filter(Boolean).length;

describe("city video pages (Hialeah, Coral Springs, Kendall)", () => {
  it("are four sitemapped URLs", () => {
    const urls = new Set(sitemap().map((entry) => entry.url.replace("https://estebanmorenomedia.com", "")));
    expect(CITY_VIDEO_PATHS).toHaveLength(4);
    for (const path of CITY_VIDEO_PATHS) expect(urls.has(path), path).toBe(true);
  });

  it("pairs the Hialeah pages with reciprocal hreflang", () => {
    expect(languageAlternates[HIALEAH_ES_PATH]?.["en-US"]).toBe(HIALEAH_EN_PATH);
    expect(languageAlternates[HIALEAH_EN_PATH]?.["es-US"]).toBe(HIALEAH_ES_PATH);
  });

  it.each(CITY_VIDEO_PATHS)("%s answers first with published prices inside the word budgets", (path) => {
    const page = CITY_VIDEO_PAGES[path];
    expect(page.description.length).toBeLessThanOrEqual(160);
    expect(page.title.length + " | Esteban Moreno Media".length).toBeLessThanOrEqual(60);
    expect(page.lead).toContain(usd(SHORT_FORM.perVideoFrom));
    for (const section of page.sections) {
      const n = words(section.answer);
      expect(n, `${path}#${section.id} has ${n} words`).toBeGreaterThanOrEqual(100);
      expect(n, `${path}#${section.id} has ${n} words`).toBeLessThanOrEqual(180);
      expect(section.question.trim().endsWith("?")).toBe(true);
    }
  });

  it("states the celebration and filming prices from lib/pricing.ts", () => {
    const hialeah = CITY_VIDEO_PAGES[HIALEAH_ES_PATH];
    expect(hialeah.lead).toContain(usd(CELEBRATION_FILM_BUNDLES.light));
    for (const path of CITY_VIDEO_PATHS) {
      const text = JSON.stringify(CITY_VIDEO_PAGES[path]);
      expect(text).toContain(usd(FILMING_RATES.halfDay));
    }
  });

  it("types no dollar figure in the data file", () => {
    const source = readFileSync("lib/city-video-pages.ts", "utf8");
    expect(source).not.toMatch(/\$\d/);
  });

  it("never claims solo work or that Esteban flies a drone", () => {
    const text = JSON.stringify(CITY_VIDEO_PAGES).toLowerCase();
    // "solo" is ordinary Spanish ("only"), so it is checked on the English pages alone.
    const english = JSON.stringify(Object.values(CITY_VIDEO_PAGES).filter((page) => page.locale === "en")).toLowerCase();
    for (const banned of ["one-person", "freelancer", "drone"]) expect(text).not.toContain(banned);
    expect(english).not.toMatch(/\bsolo\b/);
  });
});

describe("Spanish events hub owns 'video para eventos en Florida' (gap #11)", () => {
  it("carries the phrase in title and H1 and links the three event pages", () => {
    const es = EVENTS_HUB_COPY.es;
    expect(es.metaTitle).toBe("Video para Eventos en Florida");
    expect(es.h1.toLowerCase()).toContain("video para eventos en florida");
    const hrefs = es.eventTypes.links.map((link) => link.href);
    expect(hrefs).toEqual(
      expect.arrayContaining([
        "/es/videografo-para-fiestas-privadas-sur-de-florida",
        "/es/videografo-para-eventos-corporativos-fort-lauderdale",
        "/es/videografo-para-eventos-en-yates-miami",
      ]),
    );
  });

  it("the three pages link back with the phrase", () => {
    const deep = readFileSync("lib/hospitality-deep-dive-content.ts", "utf8");
    expect(deep.match(/\[video para eventos en Florida\]\(\/es\/eventos\)/g)?.length).toBe(2);
    const party = readFileSync("app/(spanish)/es/videografo-para-fiestas-privadas-sur-de-florida/page.tsx", "utf8");
    expect(party).toContain('href="/es/eventos">Video para eventos en Florida</Link>');
    const spanish = readFileSync("lib/spanish-site.ts", "utf8");
    expect(spanish).not.toContain('metadataTitle: "Video para Eventos en Florida"');
  });
});

describe("home links to the money pages (gap #16)", () => {
  it("links each money page with a descriptive anchor", () => {
    const html = renderToStaticMarkup(React.createElement(HomeClosingLinks, { locale: "en" }));
    for (const href of [
      "/services/reels-editor-fort-lauderdale",
      "/services/reels-editor-miami",
      "/services/corporate-event-videographer-fort-lauderdale",
      "/services/private-party-videographer-south-florida",
      "/real-estate",
      "/services/drone-videography-fort-lauderdale",
      "/pricing",
      HIALEAH_EN_PATH,
    ]) {
      expect(html).toContain(`href="${href}"`);
    }
  });
});
