import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { CompetitorComparison } from "@/components/competitor-comparison";
import { COMPARISON_GROUPS, percentLess } from "@/lib/competitor-comparison";

// 2026-12-13: comparison tables quote only verified competitor prices (own page or own
// listing, with source URL) and print a saving only when Esteban's price is lower.
describe("competitor comparison tables", () => {
  const rows = COMPARISON_GROUPS.flatMap((g) => g.rows);

  it("every competitor row cites an https source and names the competitor", () => {
    for (const r of rows) {
      expect(r.competitor.sourceUrl.startsWith("https://"), r.service.en).toBe(true);
      expect(r.competitor.name.length).toBeGreaterThan(2);
    }
  });

  it("computes savings only when Esteban is cheaper", () => {
    expect(percentLess(650, 900)).toBe(27);
    expect(percentLess(900, 650)).toBeNull();
    expect(percentLess(500, 500)).toBeNull();
  });

  it("renders each table in English and Spanish without a saving claim where none is true", () => {
    for (const locale of ["en", "es"] as const) {
      const html = renderToStaticMarkup(React.createElement(CompetitorComparison, { locale, source: "test" }));
      expect(html).toContain("<table");
      for (const r of rows) {
        expect(html).toContain(r.competitor.sourceUrl);
        const pct = percentLess(r.esteban.amount, r.competitor.amount);
        if (pct !== null) expect(html).toContain(locale === "es" ? `${pct}% menos` : `${pct}% less`);
      }
      expect(html).not.toMatch(/faster|más rápido/i);
    }
  });
});
