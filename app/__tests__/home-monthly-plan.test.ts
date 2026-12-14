import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { HomeMonthlyPlan } from "@/components/home-monthly-plan";
import { packagesJsonLd } from "@/lib/packages";
import { RETAINER_TERMS, SOCIAL_RETAINERS, usd } from "@/lib/pricing";

/**
 * The monthly content plan section on both home pages (owner ask 2026-12-14).
 * Prices come only from lib/pricing.ts, every price it prints is also a home
 * JSON-LD Offer, it makes no view, result or guarantee claim, and every link
 * opens a real route.
 */
const visibleText = (html: string) =>
  html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'");

const amounts = (text: string) =>
  [...text.matchAll(/\$\s?(\d[\d,]*)/g)].map((m) => Number(m[1].replace(/,/g, "")));

function offerPrices(node: unknown, out = new Set<number>()): Set<number> {
  if (Array.isArray(node)) node.forEach((n) => offerPrices(n, out));
  else if (node && typeof node === "object") {
    const rec = node as Record<string, unknown>;
    for (const key of ["minPrice", "lowPrice", "price"]) {
      if (typeof rec[key] === "number") out.add(rec[key] as number);
    }
    Object.values(rec).forEach((v) => offerPrices(v, out));
  }
  return out;
}

function routeExists(href: string): boolean {
  const rel = href.replace(/^\//, "");
  return [join("app", "(english)", rel), join("app", "(spanish)", rel), join("app", rel)].some((dir) =>
    existsSync(join(process.cwd(), dir, "page.tsx")),
  );
}

function caseStudyExists(href: string): boolean {
  const id = href.split("/").pop() ?? "";
  return readFileSync(join(process.cwd(), "lib/case-studies.ts"), "utf8").includes(`"${id}"`);
}

for (const locale of ["en", "es"] as const) {
  describe(`home ${locale}: monthly content plan`, () => {
    const html = renderToStaticMarkup(React.createElement(HomeMonthlyPlan, { locale }));
    const text = visibleText(html);

    it("prints the we-film plan price and terms from lib/pricing.ts", () => {
      expect(text).toContain(usd(SOCIAL_RETAINERS.weFilm.usd));
      expect(text).toContain(`${RETAINER_TERMS.depositPercentOfFirstMonth}%`);
      expect(text).toContain(String(RETAINER_TERMS.cancelNoticeDays));
      expect(text).toContain(String(SOCIAL_RETAINERS.weFilm.platforms));
    });

    it("prints only prices that are also home JSON-LD Offers", () => {
      const [catalog] = packagesJsonLd(locale, "https://example.test/", "https://example.test/#b");
      const offers = offerPrices(catalog);
      for (const price of amounts(text)) expect(offers, `$${price} has no home Offer`).toContain(price);
    });

    it("makes no view, follower, result or guarantee claim", () => {
      expect(text).not.toMatch(/guarante|garant|\bviews?\b|vistas|visualizaciones|followers|seguidores|\b\d+\s?(K|M)\b/i);
    });

    it("links only to routes that exist", () => {
      const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
      expect(hrefs.length).toBeGreaterThan(0);
      for (const href of hrefs) {
        const ok = /\/(case-studies|casos-de-estudio)\//.test(href) ? caseStudyExists(href) : routeExists(href);
        expect(ok, `${href} does not resolve`).toBe(true);
      }
    });
  });
}

describe("home pages place the monthly plan after the work and before the chooser", () => {
  it.each(["app/(english)/page.tsx", "app/(spanish)/es/page.tsx"])("%s", (page) => {
    const src = readFileSync(join(process.cwd(), page), "utf8");
    const teaser = src.indexOf("<PortfolioTeaser");
    const plan = src.indexOf("<HomeMonthlyPlan");
    const chooser = src.indexOf("<HomeProjectPath");
    expect(plan).toBeGreaterThan(teaser);
    expect(plan).toBeLessThan(chooser);
  });
});
