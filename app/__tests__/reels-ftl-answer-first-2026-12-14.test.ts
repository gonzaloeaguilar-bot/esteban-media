import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { getSpanishNichePage } from "@/lib/spanish-site";
import { SHORT_FORM, turnaroundFor, usd } from "@/lib/pricing";

/**
 * GSC 90d (to 2026-12-11): "editor de reels fort lauderdale" 108 impressions at
 * 17.3 and "reel editor fort lauderdale" 56 at 16.6, the top non-brand queries.
 * Both pages now open with the price and answer turnaround in the FAQ, from
 * lib/pricing.ts only.
 */
describe("Fort Lauderdale Reels pages: answer-first price and turnaround", () => {
  it("opens the Spanish page with the editor, the price and Spanish-first service", () => {
    const page = getSpanishNichePage("editor-de-reels-fort-lauderdale");
    expect(page?.lead.startsWith("Esteban Moreno Media es un editor de Reels en Fort Lauderdale")).toBe(true);
    expect(page?.lead).toContain(usd(SHORT_FORM.perVideoFrom));
    expect(page?.lead).toContain("español primero");
    const faq = page?.faqs.find((f) => f.question.startsWith("¿Cuánto tarda"));
    expect(faq?.answer).toContain(`${turnaroundFor("arranque").minimumDays} días`);
  });

  it("names the published Homeowners edit as proof on the Spanish page", () => {
    const page = getSpanishNichePage("editor-de-reels-fort-lauderdale");
    expect(page?.projectFit).toContain("/es/portafolio/homeowners");
  });

  it("opens the English page with the price and answers turnaround", () => {
    const source = readFileSync("app/(english)/services/reels-editor-fort-lauderdale/page.tsx", "utf8");
    expect(source).toContain("lead: `Reels editing in Fort Lauderdale from ${usd(SHORT_FORM.perVideoFrom)} per video");
    expect(source).toContain('question: "How long does a Reel edit take in Fort Lauderdale?"');
  });
});
