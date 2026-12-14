import { describe, expect, it } from "vitest";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import EnglishHub from "../(english)/real-estate/page";
import SpanishHub from "../(spanish)/es/bienes-raices/page";
import { FILMING_RATES, PACKAGE_PRICES, SHORT_FORM, usd } from "@/lib/pricing";

// 2026-12-14: buyer search replay row H1 (investor personal brand) named other producers only.
const Q = {
  en: "Who films personal brand videos for real estate investors in South Florida?",
  es: "¿Quién graba videos de marca personal para inversionistas inmobiliarios en el sur de Florida?",
};

describe("real estate investor personal brand answer", () => {
  for (const [locale, Page] of [["en", EnglishHub], ["es", SpanishHub]] as const) {
    it(`${locale}: visible question + FAQPage entry with published prices`, async () => {
      const html = renderToStaticMarkup(await (Page as () => Promise<React.ReactElement> | React.ReactElement)());
      expect(html).toContain(Q[locale]);
      const starter = PACKAGE_PRICES.arranque.kind === "from" ? usd(PACKAGE_PRICES.arranque.amount) : "";
      for (const f of [usd(FILMING_RATES.halfDay), starter, usd(SHORT_FORM.weekly[0].pricePerWeek)]) expect(html).toContain(f);
      const ld = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join(" ");
      expect(ld).toContain(Q[locale].replace("¿", "¿"));
    });
  }
});
