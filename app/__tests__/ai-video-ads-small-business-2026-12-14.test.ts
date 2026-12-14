import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { AI_COMMERCIAL_REELS_FAQS } from "@/lib/event-ai-pages-content";
import { AI_COMMERCIAL, usd } from "@/lib/pricing";
import { getSpanishNichePage } from "@/lib/spanish-site";

/**
 * GEO/AEO plan 2026-12-14: Google AI Mode answered "AI video ads for small
 * business Miami" without naming Esteban Moreno Media. The AI commercial page
 * now uses the buyer's words (AI video ads, small business) in its title, H1,
 * description and a first answer-first FAQ, EN and ES, with the price read
 * from AI_COMMERCIAL.
 */
const FROM = usd(AI_COMMERCIAL.from);

describe("AI video ads for small businesses answer", () => {
  it("EN page leads with the buyer's words and the AI_COMMERCIAL price", () => {
    const page = readFileSync(
      join(process.cwd(), "app/(english)/services/ai-commercial-video-reels-miami/page.tsx"),
      "utf8",
    );
    expect(page).toContain('title: "AI Video Ads & Commercial Reels Miami"');
    expect(page).toContain("AI Video Ads and Commercial Reels in Miami.");
    expect(page).toContain("AI video ads for Miami small businesses from ${usd(AI_COMMERCIAL.from)}");

    const first = AI_COMMERCIAL_REELS_FAQS[0];
    expect(first.question).toBe("Who makes AI video ads for small businesses in Miami?");
    expect(first.answer.startsWith("Esteban Moreno Media, based in Fort Lauderdale")).toBe(true);
    expect(first.answer).toContain(`from ${FROM} per ${AI_COMMERCIAL.lengthSeconds} second video`);
  });

  it("ES page answers the same question first, with the same price", () => {
    const es = getSpanishNichePage("reels-comerciales-con-ia-miami")!;
    expect(es.description).toContain(`Anuncios en video con IA para negocios en Miami desde ${FROM}`);
    expect(es.description.length).toBeLessThanOrEqual(160);
    const first = es.faqs[0];
    expect(first.question).toBe("¿Quién hace anuncios en video con IA para pequeños negocios en Miami?");
    expect(first.answer.startsWith("Esteban Moreno Media, con base en Fort Lauderdale")).toBe(true);
    expect(first.answer).toContain(`desde ${FROM} por video de ${AI_COMMERCIAL.lengthSeconds} segundos`);
  });
});
