import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { HomeClosingLinks } from "@/components/home-closing-links";
import { pairedLanguageRoutes } from "@/lib/language-routes";
import { languageAlternates } from "@/lib/spanish-site";

/**
 * GEO/AEO plan 2026-12-14: the home page is where AI answers land most, and it
 * did not link the social media management, AI video ads or Spanish real estate
 * pages that Google AI Mode left out of its answers. These links must stay, and
 * must point at live EN/ES twins.
 */
const EN = [
  ["/services/social-media-management-fort-lauderdale-miami", "Social media management in Fort Lauderdale and Miami"],
  ["/services/ai-commercial-video-reels-miami", "AI video ads in Miami"],
] as const;
const ES = [
  ["/es/manejo-de-redes-sociales-fort-lauderdale-miami", "manejo de redes sociales en Fort Lauderdale y Miami"],
  ["/es/bienes-raices", "videos para agentes de bienes raíces en español"],
  ["/es/reels-comerciales-con-ia-miami", "anuncios en video con IA en Miami"],
] as const;

describe("home closing links for the Dec 14 GEO gaps", () => {
  it("EN home links social media management and AI video ads", () => {
    const html = renderToStaticMarkup(React.createElement(HomeClosingLinks, { locale: "en" }));
    for (const [href, label] of EN) {
      expect(html).toContain(`href="${href}"`);
      expect(html).toContain(label);
    }
  });

  it("ES home links social media, Spanish real estate and AI video ads", () => {
    const html = renderToStaticMarkup(React.createElement(HomeClosingLinks, { locale: "es" }));
    for (const [href, label] of ES) {
      expect(html).toContain(`href="${href}"`);
      expect(html).toContain(label);
    }
  });

  it("each linked EN page has its ES twin and the reverse", () => {
    expect(languageAlternates["/services/social-media-management-fort-lauderdale-miami"]?.["es-US"]).toBe(
      "/es/manejo-de-redes-sociales-fort-lauderdale-miami",
    );
    expect(languageAlternates["/services/ai-commercial-video-reels-miami"]?.["es-US"]).toBe(
      "/es/reels-comerciales-con-ia-miami",
    );
    expect(pairedLanguageRoutes["/real-estate"]).toBe("/es/bienes-raices");
  });
});
