import { describe, expect, it } from "vitest";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { GuideDetailPage } from "@/components/guide-pages";
import { getGuideBySlug, getGuidePath, buildGuideStructuredData } from "@/lib/guides";
import { AI_COMMERCIAL, AI_SERVICES, SHORT_FORM, usd } from "@/lib/pricing";
import { AI_COMMERCIAL_REELS_DEEP_DIVE, AI_COMMERCIAL_REELS_ES_SECTIONS } from "@/lib/event-ai-pages-content";

// 2026-12-14: buyer search replay row L3 (LUMI) asked what 3 AI product videos cost and got
// an answer naming no provider. The pair answers it with published prices only.
const PAIR = [
  ["en", "how-much-does-an-ai-product-video-cost", "/guides/how-much-does-an-ai-product-video-cost", "How much do 3 AI product videos cost for a launch?"],
  ["es", "cuanto-cuesta-un-video-de-producto-con-ia", "/es/guias/cuanto-cuesta-un-video-de-producto-con-ia", "¿Cuánto cuestan 3 videos de producto con IA para un lanzamiento?"],
] as const;

const PUBLISHED = new Set([
  usd(AI_COMMERCIAL.from),
  usd(SHORT_FORM.perVideoFrom),
  usd(AI_SERVICES.voiceoverPerVideo),
  usd(AI_SERVICES.bRollPerVideo),
  usd(AI_SERVICES.animationFrom),
]);

describe("AI product video cost guide pair", () => {
  for (const [locale, slug, path, threeHeading] of PAIR) {
    it(`${locale}: answer-first price, the 3-video question, published figures only`, () => {
      const guide = getGuideBySlug(locale, slug)!;
      expect(getGuidePath(guide)).toBe(path);
      expect(guide.answer).toContain(usd(AI_COMMERCIAL.from));
      expect(guide.answer.indexOf(usd(AI_COMMERCIAL.from))).toBeLessThan(120);
      expect(guide.sections.map((s) => s.heading)).toContain(threeHeading);
      const html = renderToStaticMarkup(React.createElement(GuideDetailPage, { guide }));
      for (const m of html.match(/\$[\d,]+/g) ?? []) expect(PUBLISHED.has(m), `${locale} ${m}`).toBe(true);
      expect(JSON.stringify(buildGuideStructuredData(guide))).toContain("FAQPage");
    });
  }

  it("is linked from the AI commercial pages in both languages", () => {
    expect(JSON.stringify(AI_COMMERCIAL_REELS_DEEP_DIVE)).toContain(PAIR[0][2]);
    expect(JSON.stringify(AI_COMMERCIAL_REELS_ES_SECTIONS)).toContain(PAIR[1][2]);
  });
});
