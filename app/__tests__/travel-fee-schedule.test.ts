import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";

import { TravelFeeNote, TravelFeeTable } from "@/components/travel-fee";
import { REAL_ESTATE_MEDIA_PRICES, TRAVEL_FEE_SCHEDULE as T } from "@/lib/pricing";

describe("travel fee schedule", () => {
  it("tiers rise with distance and the near tier equals the real-estate out-of-area fee", () => {
    const maxes = T.tiers.map((t) => t.maxMiles as number | null).filter((m) => m !== null) as number[];
    expect([...maxes].sort((a, b) => a - b)).toEqual(maxes);
    const fees = T.tiers.map((t) => t.fee);
    expect([...fees].sort((a, b) => a - b)).toEqual(fees);
    expect(T.tiers[1].fee).toBe(REAL_ESTATE_MEDIA_PRICES.outOfAreaFee);
    expect(T.tiers[0].fee).toBe(0);
  });
  for (const locale of ["en", "es"] as const) {
    it(`${locale}: table shows every tier fee, says distances are estimated, and never says stacked`, () => {
      const html = renderToStaticMarkup(createElement(TravelFeeTable, { locale }));
      for (const t of T.tiers) if (t.fee) expect(html).toContain(`$${t.fee}`);
      expect(html).toContain("Key West");
      expect(html).toMatch(locale === "en" ? /estimated drive miles/ : /millas de manejo estimadas/);
      expect(html).not.toMatch(/stack|acumul|in addition to the \$75|además de los \$75/i);
      const note = renderToStaticMarkup(createElement(TravelFeeNote, { locale }));
      expect(note).toContain("$150 to $200");
    });
  }
});
