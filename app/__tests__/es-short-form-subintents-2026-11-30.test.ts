import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import SpanishShortFormPage from "../(spanish)/es/editor-de-video-corto-para-redes-miami/page";
import { buildSpanishNicheMetadata } from "@/components/spanish-niche-page";
import { getSpanishNichePage } from "@/lib/spanish-site";
import { ARRANQUE_WEEKLY_TERMS, EXPANSION_SERVICES, PRICING_BANDS, SHORT_FORM, usd } from "@/lib/pricing";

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

  const newText = SUBINTENTS.map(([heading]) =>
    page?.sections?.find((s) => s.heading === heading)?.paragraphs.join(" ") ?? "",
  ).join(" ");

  it("uses only prices that exist in lib/pricing.ts", () => {
    expect(newText).toContain(`${usd(PRICING_BANDS.youtube.baseMin)} a ${usd(PRICING_BANDS.youtube.baseMax)}`);
    expect(newText).toContain(usd(EXPANSION_SERVICES.ugcAdPack5));
    const allowed = new Set([
      usd(PRICING_BANDS.youtube.baseMin),
      usd(PRICING_BANDS.youtube.baseMax),
      usd(EXPANSION_SERVICES.ugcAdPack5),
      usd(SHORT_FORM.perVideoFrom),
    ]);
    const amounts = newText.match(/\$\d(?:[\d,]*\d)?/g) ?? [];
    expect(amounts.length).toBeGreaterThan(0);
    for (const amount of amounts) expect(allowed.has(amount)).toBe(true);
    expect(newText).toContain(
      `${ARRANQUE_WEEKLY_TERMS.deliveryHoursMin}–${ARRANQUE_WEEKLY_TERMS.deliveryHoursMax} horas`,
    );
  });

  it("states the studio positioning and never describes Esteban as freelance, solo or one person", () => {
    expect(newText).toContain("pequeño estudio enfocado en IA");
    expect(newText).toContain("más de 8 años");
    expect(newText).not.toMatch(/\b10 años|más de 10/);
    const all = JSON.stringify(page);
    expect(all).not.toMatch(
      /una sola persona|un solo editor|profesional independiente|Esteban (es|trabaja como) (un )?(editor )?freelance|Esteban trabaja solo|one-person|solo editor/i,
    );
    // The only "freelance" mention is the comparison with a freelancer.
    for (const m of newText.matchAll(/[^.]*freelance[^.]*\./gi)) {
      expect(m[0]).toMatch(/Un editor freelance suele|¿Es lo mismo|editor de video freelance vs agencia/);
    }
  });

  it("publishes no street address and names no second camera operator", () => {
    expect(newText).not.toMatch(/\d{2,5}\s+(N|S|E|W|NE|NW|SE|SW)?\.?\s*\w+\s+(St|Street|Ave|Avenue|Blvd|Boulevard|Rd|Road|Dr|Drive|Ct|Court|Way|Ln|Lane|Calle|Avenida)\b/i);
    expect(newText).not.toMatch(/\bFL\s+3\d{4}\b|\b33\d{3}\b/);
    // The second camera is described by role only: nothing capitalised follows it.
    expect(newText).toContain("un camarógrafo de segunda cámara habitual y una red de colaboradores");
    expect(newText).not.toMatch(/segunda cámara[^.]*\b(llamad[oa]|se llama)\b/i);
    expect(newText).not.toMatch(/Gonzalo/);
  });

  it("does not compete with the Fort Lauderdale owner page", () => {
    // Owner of "editor de videos cortos fort lauderdale" stays /es/editor-de-reels-fort-lauderdale
    // (one-owner-page-per-query.test.ts): no new heading or metadata names the city,
    // and the only Fort Lauderdale mentions are the base and the link to the owner.
    for (const [heading] of SUBINTENTS) expect(heading).not.toContain("Fort Lauderdale");
    expect(page?.description).not.toContain("Fort Lauderdale");
    expect(page?.metadataTitle).not.toContain("Fort Lauderdale");
    expect(newText).toContain("[editor de videos cortos en Fort Lauderdale](/es/editor-de-reels-fort-lauderdale)");
    const owner = getSpanishNichePage("editor-de-reels-fort-lauderdale");
    expect(owner?.h1).toContain("videos cortos en Fort Lauderdale");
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
