import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import SpanishShortFormPage from "../(spanish)/es/editor-de-video-corto-para-redes-miami/page";
import { buildSpanishNicheMetadata } from "@/components/spanish-niche-page";
import { getSpanishNichePage } from "@/lib/spanish-site";
import { EXPANSION_SERVICES, PRICING_BANDS, usd } from "@/lib/pricing";

/**
 * GSC 2026-11-02..11-28: Spanish short-video, YouTube and UGC queries in Miami
 * got impressions and 0 clicks, mostly on the ENGLISH short-form page
 * ("editor de youtube miami" 14 @9.7, "editor de videos ugc miami" 2 @35.5).
 * Its Spanish hreflang twin /es/editor-de-video-corto-para-redes-miami is the
 * owner, so the sub-intents live there as sections (no new URL), each linking
 * to the dedicated owner page. The ES YouTube page now names the query.
 */
const SUBINTENTS = [
  ["¿También editas videos largos de YouTube, no solo Shorts?", "/es/servicio-de-edicion-de-video-para-youtube-miami"],
  ["¿Editas anuncios UGC para marcas de Miami?", "/es/editor-de-video-ugc-para-ecommerce"],
  ["¿Necesito estar en Miami para trabajar contigo?", "/es/editor-de-reels-fort-lauderdale"],
  ["¿Es lo mismo contratar a un editor freelance que a un pequeño estudio?", "/es/guias/editor-de-video-freelance-vs-agencia-de-postproduccion"],
] as const;

function words(text: string): number {
  return text
    .replace(/\]\([^)]*\)/g, "]")
    .split(/\s+/)
    .filter(Boolean).length;
}

describe("Spanish short-form hub sub-intents (2026-11-30)", () => {
  const page = getSpanishNichePage("editor-de-video-corto-para-redes-miami");

  it.each(SUBINTENTS)("section %s is 100-180 words and links its owner", (heading, href) => {
    const section = page?.sections?.find((s) => s.heading === heading);
    expect(section).toBeDefined();
    const text = section!.paragraphs.join(" ");
    expect(words(text)).toBeGreaterThanOrEqual(100);
    expect(words(text)).toBeLessThanOrEqual(180);
    expect(text).toContain(`](${href})`);
  });

  it("carries real prices from lib/pricing.ts", () => {
    const all = JSON.stringify(page?.sections);
    expect(all).toContain(`${usd(PRICING_BANDS.youtube.baseMin)} a ${usd(PRICING_BANDS.youtube.baseMax)}`);
    expect(all).toContain(usd(EXPANSION_SERVICES.ugcAdPack5));
  });

  it("states the studio positioning and never calls Esteban a freelancer or one person", () => {
    const all = JSON.stringify(page);
    expect(all).toContain("pequeño estudio enfocado en IA");
    expect(all).toContain("más de 8 años");
    expect(all).not.toMatch(/una sola persona|profesional independiente|soy freelance|editor freelance en Miami/i);
  });

  it("server-renders the new sections in the HTML", () => {
    const html = renderToStaticMarkup(React.createElement(SpanishShortFormPage));
    for (const [heading, href] of SUBINTENTS) {
      expect(html).toContain(heading);
      expect(html).toContain(`href="${href}"`);
    }
  });

  it("gives the Spanish YouTube page the 'editor de YouTube en Miami' title and a real price", () => {
    const metadata = buildSpanishNicheMetadata("servicio-de-edicion-de-video-para-youtube-miami");
    const title = String(
      typeof metadata.title === "object" && metadata.title && "absolute" in metadata.title
        ? (metadata.title as { absolute: string }).absolute
        : metadata.title,
    );
    expect(title).toContain("Editor de YouTube en Miami");
    expect(String(metadata.description)).toContain(`Desde ${usd(PRICING_BANDS.youtube.baseMin)}`);
    expect(String(metadata.description).length).toBeLessThanOrEqual(160);
  });
});
