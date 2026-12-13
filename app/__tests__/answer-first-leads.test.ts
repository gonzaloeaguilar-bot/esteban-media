import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import { ANSWER_FIRST_LEADS, type AnswerFirstPath } from "@/lib/answer-first-leads";
import { captionGuidePriceLine } from "@/lib/caption-guide-price";
import { COMPARISON_CHECKED, COMPARISON_GROUPS, comparisonTable, percentLess } from "@/lib/competitor-comparison";
import { getGuideBySlug } from "@/lib/guides";
import { FILMING_RATES, REAL_ESTATE_PLANS, SHORT_FORM, SUBTITLING_PRICES, usd } from "@/lib/pricing";
import { realEstatePerPost } from "@/lib/real-estate-plans";
import { VIDEOGRAPHER_COST_SECTIONS } from "@/lib/videographer-cost-guide";

import PrivateParty from "../(english)/services/private-party-videographer-south-florida/page";
import PrivatePartyEs from "../(spanish)/es/videografo-para-fiestas-privadas-sur-de-florida/page";
import Subtitling from "../(english)/services/bilingual-video-subtitling-service/page";
import SubtitlingEs from "../(spanish)/es/servicio-de-subtitulado-bilingue-de-video/page";
import TalkingHead from "../(english)/services/talking-head-video-editing/page";
import TalkingHeadEs from "../(spanish)/es/edicion-de-video-hablando-a-camara/page";
import RealEstateReels from "../(english)/services/real-estate-reels-video-editor-south-florida/page";
import RealEstateReelsEs from "../(spanish)/es/editor-de-video-real-estate-miami/page";
import Yacht from "../(english)/services/yacht-charter-video-production-fort-lauderdale/page";
import Restaurant from "../(english)/services/restaurant-promo-video-editing-miami/page";
import RestaurantEs from "../(spanish)/es/video-para-restaurantes-miami/page";
import EditorEs from "../(spanish)/es/editor-de-video-miami/page";
import RealEstatePricing from "../(english)/pricing/real-estate/page";
import RealEstatePricingEs from "../(spanish)/es/precios/inmobiliaria/page";

// 2026-12-13 (vault esteban-50-gaps-2026-12-13, gaps #7, #13, #15-#18, #20-#23,
// #25, #26): the page that should own each tracked AI buyer question opens with
// the answer, the price, what it includes and the area.

beforeAll(() => vi.stubGlobal("React", React));
afterAll(() => vi.unstubAllGlobals());

const PAGES: Partial<Record<AnswerFirstPath, React.ComponentType>> = {
  "/services/private-party-videographer-south-florida": PrivateParty,
  "/es/videografo-para-fiestas-privadas-sur-de-florida": PrivatePartyEs,
  "/services/bilingual-video-subtitling-service": Subtitling,
  "/es/servicio-de-subtitulado-bilingue-de-video": SubtitlingEs,
  "/services/talking-head-video-editing": TalkingHead,
  "/es/edicion-de-video-hablando-a-camara": TalkingHeadEs,
  "/services/real-estate-reels-video-editor-south-florida": RealEstateReels,
  "/es/editor-de-video-real-estate-miami": RealEstateReelsEs,
  "/services/yacht-charter-video-production-fort-lauderdale": Yacht,
  "/services/restaurant-promo-video-editing-miami": Restaurant,
  "/es/video-para-restaurantes-miami": RestaurantEs,
  "/es/editor-de-video-miami": EditorEs,
};

const escape = (t: string) => t.replace(/&/g, "&amp;").replace(/'/g, "&#x27;").replace(/"/g, "&quot;");
const text = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

describe("answer-first leads", () => {
  it("names the business and quotes a price from lib/pricing.ts on every page", () => {
    for (const [path, lead] of Object.entries(ANSWER_FIRST_LEADS)) {
      expect(lead, path).toContain("Esteban Moreno Media");
      expect(lead, path).toMatch(/\$\d/);
      expect(lead.split(/\s+/).length, path).toBeLessThanOrEqual(110);
    }
    expect(ANSWER_FIRST_LEADS["/es/editor-de-video-miami"]).toContain(usd(SHORT_FORM.perVideoFrom));
    expect(ANSWER_FIRST_LEADS["/services/bilingual-video-subtitling-service"]).toContain(usd(SUBTITLING_PRICES.perShortVideo));
    expect(ANSWER_FIRST_LEADS["/guides/video-production-cost-fort-lauderdale"]).toContain(usd(FILMING_RATES.halfDay));
    expect(ANSWER_FIRST_LEADS["/guides/video-production-cost-fort-lauderdale"]).toContain(usd(FILMING_RATES.fullDay));
  });

  it("renders each lead as the first paragraph after the H1", () => {
    for (const [path, Page] of Object.entries(PAGES)) {
      const html = renderToStaticMarkup(React.createElement(Page!));
      const afterH1 = html.slice(html.indexOf("</h1>"));
      const firstP = afterH1.match(/<p[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? "";
      expect(text(firstP), path).toContain(text(escape(ANSWER_FIRST_LEADS[path as AnswerFirstPath])).trim().slice(0, 80));
    }
  });

  it("puts the leads in the Fort Lauderdale cost guide answer, EN and ES", () => {
    expect(getGuideBySlug("en", "video-production-cost-fort-lauderdale")?.answer).toBe(ANSWER_FIRST_LEADS["/guides/video-production-cost-fort-lauderdale"]);
    expect(getGuideBySlug("es", "cuanto-cuesta-la-produccion-de-video-en-fort-lauderdale")?.answer).toBe(
      ANSWER_FIRST_LEADS["/es/guias/cuanto-cuesta-la-produccion-de-video-en-fort-lauderdale"],
    );
  });

  it("drops the contradictory unsourced day-rate ranges from the Fort Lauderdale cost guide", () => {
    for (const [locale, slug] of [["en", "video-production-cost-fort-lauderdale"], ["es", "cuanto-cuesta-la-produccion-de-video-en-fort-lauderdale"]] as const) {
      const g = getGuideBySlug(locale, slug)!;
      const all = JSON.stringify(g);
      expect(all).not.toContain("$10,000");
      expect(all).not.toContain("$50 to $150");
      expect(all).not.toContain("$50 a $150");
      const priced = g.sections.find((s) => s.table?.caption.includes(COMPARISON_CHECKED));
      expect(priced, locale).toBeDefined();
    }
  });
});

describe("dated South Florida price check", () => {
  it("reuses the verified comparison rows and computes the saving", () => {
    const t = comparisonTable("en", ["events", "editing"]);
    const rows = COMPARISON_GROUPS.filter((g) => ["events", "editing"].includes(g.id)).flatMap((g) => g.rows);
    expect(t.rows).toHaveLength(rows.length);
    expect(t.caption).toBe(`South Florida prices, checked ${COMPARISON_CHECKED}`);
    rows.forEach((r, i) => {
      const pct = percentLess(r.esteban.amount, r.competitor.amount);
      expect(t.rows[i][3]).toBe(pct === null ? "—" : `${pct}% less`);
    });
    expect(VIDEOGRAPHER_COST_SECTIONS.some((s) => s.table === "price-check")).toBe(true);
  });
});

describe("real estate per-post math (gap #23)", () => {
  it("divides each plan by its posts at 4 weeks a month, EN and ES pages", () => {
    const [essential, plus, premium] = REAL_ESTATE_PLANS;
    expect(realEstatePerPost(essential)).toMatchObject({ min: Math.round(essential.price / 8), max: Math.round(essential.price / 8) });
    expect(realEstatePerPost(plus)).toMatchObject({ min: Math.round(plus.price / 16), max: Math.round(plus.price / 12) });
    expect(realEstatePerPost(premium)).toMatchObject({ min: Math.round(premium.price / 20) });
    for (const Page of [RealEstatePricing, RealEstatePricingEs]) {
      const html = renderToStaticMarkup(React.createElement(Page));
      expect(html).toContain('data-section="re_monthly_per_reel"');
      expect(html).toContain(usd(realEstatePerPost(essential).max));
    }
  });
});

describe("caption guide lead path (gap #7)", () => {
  it("prices captions from SUBTITLING_PRICES and the Reel edit from SHORT_FORM", () => {
    for (const locale of ["en", "es"] as const) {
      const line = captionGuidePriceLine(locale);
      expect(line).toContain(usd(SUBTITLING_PRICES.perShortVideo));
      expect(line).toContain(usd(SHORT_FORM.perVideoFrom));
    }
  });
});
