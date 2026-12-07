import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

/**
 * 2026-12-06: Google AI Mode told a buyer that Esteban Moreno Media "starts
 * short-form edits at $150 per video", citing the Fort Lauderdale editors
 * comparison guide. The guide had Esteban's own entry price typed as a
 * literal ($150) that the price-single-source test let through as a market
 * figure, while lib/pricing.ts says otherwise. Esteban's own price in the
 * guide must come from SHORT_FORM; the $150-$250 market range stays a
 * third-party figure.
 */
describe("Fort Lauderdale editors comparison guide: own price", () => {
  const src = readFileSync("lib/guides.ts", "utf8");

  it("never types Esteban's own per-video price as a literal", () => {
    expect(src).not.toMatch(/Esteban Moreno Media[^.]{0,80}\$\d+ (per|por) video/);
    expect(src).not.toMatch(/(from|desde) \$\d+ (per|por) video[^.]{0,40}Esteban Moreno Media/);
  });

  it("reads it from SHORT_FORM in both languages", () => {
    const uses = src.match(/\$\{usd\(SHORT_FORM\.perVideoFrom\)\} (per|por) video/g) ?? [];
    expect(uses.length).toBeGreaterThanOrEqual(5);
  });
});
