import { describe, expect, it } from "vitest";

import { assistantRows, assistantsAnswer, assistantTermsLines } from "@/lib/assistants-copy";
import {
  AI_ASSISTANTS,
  AI_ASSISTANT_PLANS,
  CHATBOT_PRICE,
  LANDING_PAGE_PRICE,
  assistantsQuote,
} from "@/lib/pricing";

describe("business assistants price table", () => {
  it("never prices an assistant under a landing page or overlaps the chatbot line", () => {
    for (const a of Object.values(AI_ASSISTANTS)) {
      expect(a.usd).toBeGreaterThanOrEqual(LANDING_PAGE_PRICE.from);
    }
    const ids = Object.keys(AI_ASSISTANTS);
    // The website and the reply bot are sold through LANDING_PAGE_PRICE and CHATBOT_PRICE only.
    expect(ids).not.toContain("website");
    expect(ids).not.toContain("social-inbox");
    expect(CHATBOT_PRICE.from).toBe(2500); // 2026-12-16 price audit: $2,000 -> $2,500
  });

  it("applies the 3-or-more discount to one-time prices only", () => {
    expect(assistantsQuote(["seo-geo", "social-media"])).toEqual({ list: 3600, discountPercent: 0, total: 3600 });
    expect(assistantsQuote(["seo-geo", "social-media", "sales-crm"])).toEqual({ list: 6000, discountPercent: 10, total: 5400 });
    expect(AI_ASSISTANT_PLANS.stackingMinCount).toBe(3);
  });

  it("shows every priced assistant with its price in EN and ES", () => {
    for (const locale of ["en", "es"] as const) {
      const rows = assistantRows(locale);
      expect(rows).toHaveLength(Object.keys(AI_ASSISTANTS).length);
      for (const r of rows) {
        expect(r.price).toContain(`$${AI_ASSISTANTS[r.id].usd.toLocaleString("en-US")}`);
        expect(r.name.length).toBeGreaterThan(3);
        expect(r.what.length).toBeGreaterThan(20);
      }
      expect(assistantsAnswer(locale)).toContain("$1,500");
      const terms = assistantTermsLines(locale).join(" ");
      for (const n of ["$297", "$450", "$900", "$250"]) expect(terms).toContain(n);
    }
  });
});

import { AI_COACHING } from "@/lib/pricing";
import { aiCoachingAnswer, aiCoachingLines, aiCoachingTerms } from "@/lib/assistants-copy";

describe("AI coaching", () => {
  it("is derived from the live session rate and never a separate number", () => {
    expect(AI_COACHING.perHour).toBe(AI_ASSISTANT_PLANS.sessionPerHour);
    expect(AI_COACHING.starterUsd).toBe(150);
    expect(AI_COACHING.groupQuoted).toBe(true);
  });

  it("shows the starter and hourly prices in EN and ES and prices no group", () => {
    for (const locale of ["en", "es"] as const) {
      expect(aiCoachingAnswer(locale)).toContain("$150");
      expect(aiCoachingAnswer(locale)).toContain("$250");
      expect(aiCoachingLines(locale)).toHaveLength(3);
      expect(aiCoachingTerms(locale).join(" ")).not.toMatch(/\$\d/);
    }
  });
});
