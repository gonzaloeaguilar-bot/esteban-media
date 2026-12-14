import * as React from "react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

beforeAll(() => vi.stubGlobal("React", React));
afterAll(() => vi.unstubAllGlobals());

import { NicheCaseLink, NicheCasePage } from "@/components/niche-case-page";
import { CASE_STUDY_IDS } from "@/lib/case-studies";
import {
  buildNicheCaseMetadata,
  buildNicheCaseStructuredData,
  getNicheCaseBySlug,
  getNicheCasePath,
  isNichePublishable,
  NICHE_CASE_IDS,
  NICHE_CASES,
  nicheAnswer,
  nichePriceLines,
  resolveNicheExamples,
  type NicheLocale,
} from "@/lib/niche-cases";
import { PORTFOLIO_ITEMS } from "@/lib/portfolio";
import { RESTAURANT_PROMO, REAL_ESTATE_PLANS, usd } from "@/lib/pricing";
import sitemap from "../sitemap";

const LOCALES: readonly NicheLocale[] = ["en", "es"];

describe("niche case pages (casos por nicho)", () => {
  it("only uses work already published as a case study or portfolio item", () => {
    for (const id of NICHE_CASE_IDS) {
      for (const example of NICHE_CASES[id].examples) {
        if (example.ref.kind === "case") {
          expect(CASE_STUDY_IDS).toContain(example.ref.id);
        } else {
          expect(PORTFOLIO_ITEMS.map((item) => item.id)).toContain(example.ref.id);
        }
      }
    }
  });

  it("resolves every example in both languages with a link to its published page", () => {
    for (const id of NICHE_CASE_IDS) {
      for (const locale of LOCALES) {
        for (const example of resolveNicheExamples(NICHE_CASES[id], locale)) {
          expect(example.title.length).toBeGreaterThan(0);
          expect(example.made.length).toBeGreaterThan(0);
          expect(example.href.startsWith(locale === "es" ? "/es/" : "/")).toBe(true);
        }
      }
    }
  });

  it("keeps unconfirmed niches noindex, out of the sitemap and unlinked", () => {
    const urls = sitemap().map((entry) => entry.url);
    for (const id of NICHE_CASE_IDS) {
      const def = NICHE_CASES[id];
      if (isNichePublishable(def)) continue;
      for (const locale of LOCALES) {
        expect(buildNicheCaseMetadata(def, locale).robots).toEqual({ index: false, follow: true });
        const path = getNicheCasePath(id, locale);
        expect(urls.some((url) => url.endsWith(path))).toBe(false);
        expect(renderToStaticMarkup(React.createElement(NicheCaseLink, { niche: id, locale }))).toBe("");
      }
    }
  });

  it("is not publishable while any example still has something pending", () => {
    for (const id of NICHE_CASE_IDS) {
      const def = NICHE_CASES[id];
      const pending = def.examples.some(
        (example) => example.result === "pending" || example.pricePaid === "pending" || example.namePermission !== true,
      );
      if (pending) expect(isNichePublishable({ ...def, confirmed: true })).toBe(false);
    }
  });

  it("shows the pending placeholders on an unconfirmed page", () => {
    const html = renderToStaticMarkup(React.createElement(NicheCasePage, { niche: NICHE_CASES.realtors, locale: "es" }));
    expect(html).toContain("Borrador, no publicado");
    expect(html).toContain("Pendiente: Esteban confirma");
  });

  it("reads prices from lib/pricing.ts and says they are not what clients paid", () => {
    const restaurant = nichePriceLines("restaurants", "en").map((line) => line.text).join(" ");
    expect(restaurant).toContain(usd(RESTAURANT_PROMO.from));
    const realEstate = nichePriceLines("realtors", "es").map((line) => line.text).join(" ");
    for (const plan of REAL_ESTATE_PLANS) expect(realEstate).toContain(usd(plan.price));
    expect(nicheAnswer(NICHE_CASES.restaurants, "en").text).toContain("not what each client paid");
    expect(nicheAnswer(NICHE_CASES.restaurants, "es").text).toContain("no lo que pagó cada cliente");
  });

  it("declares reciprocal hreflang and resolves each slug in its own language", () => {
    for (const id of NICHE_CASE_IDS) {
      const def = NICHE_CASES[id];
      for (const locale of LOCALES) {
        expect(getNicheCaseBySlug(locale, def.slug[locale])?.id).toBe(id);
        const languages = buildNicheCaseMetadata(def, locale).alternates?.languages as Record<string, string>;
        expect(languages["en-US"]).toBe(getNicheCasePath(id, "en"));
        expect(languages["es-US"]).toBe(getNicheCasePath(id, "es"));
      }
    }
  });

  it("puts the same questions in FAQPage JSON-LD that the page shows", () => {
    const def = NICHE_CASES.automotive;
    const html = renderToStaticMarkup(React.createElement(NicheCasePage, { niche: def, locale: "en" }));
    const graph = buildNicheCaseStructuredData(def, "en")["@graph"];
    const faq = graph.find((node) => node["@type"] === "FAQPage") as { mainEntity: { name: string }[] };
    for (const question of faq.mainEntity) expect(html).toContain(question.name.replace(/'/g, "&#x27;"));
  });

  it("points every niche at a service page that exists in both languages", () => {
    for (const id of NICHE_CASE_IDS) {
      const { en, es } = NICHE_CASES[id].service;
      const enDir = `app/(english)${en.href}/page.tsx`;
      const esDir = `app/(spanish)${es.href}/page.tsx`;
      expect(readFileSync(join(process.cwd(), enDir), "utf8").length).toBeGreaterThan(0);
      expect(readFileSync(join(process.cwd(), esDir), "utf8").length).toBeGreaterThan(0);
    }
  });
});
