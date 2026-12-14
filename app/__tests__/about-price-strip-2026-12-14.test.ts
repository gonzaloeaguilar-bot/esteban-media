import { describe, expect, it } from "vitest";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import AboutPage from "../(english)/about/page";
import SpanishAboutPage from "../(spanish)/es/sobre-esteban/page";
import { FILMING_RATES, PACKAGE_PRICES, SHORT_FORM, usd } from "@/lib/pricing";
import { site } from "@/lib/site";

// 2026-12-14: /about is the second most clicked page in GSC (7 of 49 clicks, 90 days) and the
// landing page of 7 of 68 GA4 contact clicks, yet showed no price and no WhatsApp.
const growth = PACKAGE_PRICES.crecimiento.kind === "from" ? usd(PACKAGE_PRICES.crecimiento.amount) : "";
const FIGURES = [usd(SHORT_FORM.perVideoFrom), usd(SHORT_FORM.weekly[0].pricePerWeek), growth, usd(FILMING_RATES.halfDay)];

describe("About pages show published prices and a WhatsApp button", () => {
  for (const [locale, Page, all] of [["en", AboutPage, "/pricing"], ["es", SpanishAboutPage, "/es/precios"]] as const) {
    it(locale, () => {
      const html = renderToStaticMarkup(React.createElement(Page));
      expect(html).toContain('data-section="about-prices"');
      for (const f of FIGURES) expect(html).toContain(f);
      expect(html).toContain(`https://wa.me/${site.phone.e164.replace(/\D/g, "")}?text=`);
      expect(html).toContain('data-cta="about_prices_whatsapp"');
      expect(html).toContain(`href="${all}"`);
    });
  }
});
