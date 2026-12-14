import { describe, expect, it } from "vitest";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { GuideDetailPage } from "@/components/guide-pages";
import { getGuideBySlug, buildGuideStructuredData } from "@/lib/guides";
import { ARRANQUE_WEEKLY_TERMS, PACKAGE_PRICES, REAL_ESTATE_PLANS, SHORT_FORM, usd } from "@/lib/pricing";

// 2026-12-14: buyer search replay row S4 (monthly cost of a bilingual editor) named no provider.
// The answer lives on the existing short-form cost guide pair, no new URL.
const growth = PACKAGE_PRICES.crecimiento.kind === "from" ? usd(PACKAGE_PRICES.crecimiento.amount) : "";
const weekly = SHORT_FORM.weekly[0];
const fourWeeks = usd(weekly.pricePerWeek * ARRANQUE_WEEKLY_TERMS.minimumWeeks);

describe("monthly editor cost answer (EN + ES)", () => {
  for (const [locale, slug, heading] of [
    ["en", "how-much-does-a-short-form-video-editor-cost", "How much does a video editor cost per month?"],
    ["es", "cuanto-cuesta-un-editor-de-videos-cortos", "¿Cuánto cuesta un editor de video por mes?"],
  ] as const) {
    it(`${locale}: question heading, published figures only, FAQ in schema`, () => {
      const guide = getGuideBySlug(locale, slug)!;
      const section = guide.sections.find((s) => s.heading === heading);
      expect(section).toBeTruthy();
      const text = section!.paragraphs.join(" ");
      for (const figure of [usd(weekly.pricePerWeek), fourWeeks, growth, usd(REAL_ESTATE_PLANS[0].price)]) {
        expect(text).toContain(figure);
      }
      // Every dollar figure in the section is a published price or 4 x a published weekly price.
      const allowed = new Set([
        ...SHORT_FORM.weekly.flatMap((o) => [usd(o.pricePerWeek), usd(o.pricePerWeek * ARRANQUE_WEEKLY_TERMS.minimumWeeks)]),
        growth,
        usd(REAL_ESTATE_PLANS[0].price),
      ]);
      for (const m of text.match(/\$[\d,]+/g) ?? []) expect(allowed.has(m), m).toBe(true);
      const html = renderToStaticMarkup(React.createElement(GuideDetailPage, { guide }));
      expect(html).toContain(heading.replace("¿", "¿"));
      const ld = JSON.stringify(buildGuideStructuredData(guide));
      expect(ld).toContain(locale === "en" ? "How much does a video editor cost per month?" : "¿Cuánto cuesta un editor de video por mes?");
    });
  }
});
