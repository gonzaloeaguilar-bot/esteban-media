import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { FILMING_RATES, usd } from "@/lib/pricing";
import { priceSentence } from "@/lib/packages";
import { getSpanishNichePage } from "@/lib/spanish-site";

/**
 * Batch 2026-12-27: GSC Dec 17-23, Spanish Fort Lauderdale editor queries at
 * position 23-25 with zero clicks:
 *   "editor de videos cortos fort lauderdale" 24 imp, pos 23.0
 *   "editor de reels fort lauderdale"         18 imp, pos 23.3
 *   "editor de video fort lauderdale"         12 imp, pos 24.8
 * Owner page for all three: /es/editor-de-reels-fort-lauderdale.
 * Prices come only from lib/pricing.ts (FILMING_RATES, PACKAGE_PRICES).
 */
describe("Esteban ES Fort Lauderdale editor batch 2026-12-27", () => {
  const page = getSpanishNichePage("editor-de-reels-fort-lauderdale");

  it("keeps the owner page aligned to the verbatim query forms", () => {
    expect(page).toBeDefined();
    expect(page?.metadataTitle).toContain("Editor de Reels en Fort Lauderdale");
    expect(page?.h1).toContain("videos cortos en Fort Lauderdale");
    expect(page?.lead).toContain("editor de videos cortos");
    expect(page?.lead).toContain("editor de video en Fort Lauderdale");
  });

  it("answers on the first screen with canonical filming and growth prices", () => {
    expect(page?.lead).toContain(usd(FILMING_RATES.halfDay));
    expect(page?.lead).toContain(usd(FILMING_RATES.fullDay));
    expect(page?.lead).toContain(priceSentence("es", "crecimiento"));
    expect(page?.answerFirst).toContain(priceSentence("es", "crecimiento"));
  });

  it("answers the verbatim harvested ES phrasing in the FAQ", () => {
    const questions = page?.faqs.map((f) => f.question).join(" ") ?? "";
    expect(questions).toContain("editor de reels freelancer");
    expect(questions).toContain("Cuánto cuesta un video para mi negocio");
    expect(questions).toContain("mejor editor de reels");
    const monthly = page?.faqs.find((f) => f.question.includes("Cuánto cuesta un video para mi negocio"));
    expect(monthly?.answer).toContain(priceSentence("es", "crecimiento"));
    expect(monthly?.answer).toContain(usd(FILMING_RATES.halfDay));
    expect(monthly?.answer).not.toMatch(/garantiza|promete ventas|más ventas/i);
  });

  it("answers the harvested reels phrases in a body section", () => {
    const section = page?.sections?.find((s) => s.heading.includes("editor de reels para instagram"));
    expect(section).toBeDefined();
    expect(section?.paragraphs.join(" ")).toContain("editor de video reels");
  });

  it("links the owner from the Spanish home with verbatim anchor text", () => {
    const home = readFileSync(join(process.cwd(), "app/(spanish)/es/page.tsx"), "utf8");
    expect(home).toContain("Editor de videos cortos Fort Lauderdale");
    expect(home).toContain("Editor de video Fort Lauderdale");
  });
});
