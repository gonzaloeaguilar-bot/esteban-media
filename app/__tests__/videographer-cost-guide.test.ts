import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

import { FILMING_RATES, usd } from "@/lib/pricing";
import { languageAlternates } from "@/lib/spanish-site";
import {
  VIDEOGRAPHER_COST_ES_PATH,
  VIDEOGRAPHER_COST_LEAD,
  VIDEOGRAPHER_COST_PATH,
  VIDEOGRAPHER_COST_SECTIONS,
  VIDEOGRAPHER_COST_SOURCES,
} from "@/lib/videographer-cost-guide";

const words = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;

describe("English videographer price guide", () => {
  it("answers in the first sentence with the canonical filming prices", () => {
    const first = VIDEOGRAPHER_COST_LEAD.split(";")[0];
    expect(first).toContain(usd(FILMING_RATES.halfDay));
    expect(first).toContain(usd(FILMING_RATES.fullDay));
    expect(first).toContain(usd(FILMING_RATES.extraHour));
  });

  for (const s of VIDEOGRAPHER_COST_SECTIONS) {
    it(`${s.id}: 100-180 words, question heading, brand-safe`, () => {
      expect(words(s.answer)).toBeGreaterThanOrEqual(100);
      expect(words(s.answer)).toBeLessThanOrEqual(180);
      expect(s.question).toMatch(/\?$/);
      expect(s.answer).not.toMatch(/one-person|freelancer|single-operator|\bsolo\b|portugu/i);
      if (/drone/i.test(s.answer)) expect(s.answer).toMatch(/FAA Part 107 licensed pilot partner/);
    });
  }

  it("pairs hreflang reciprocally with the Spanish page", () => {
    for (const p of [VIDEOGRAPHER_COST_PATH, VIDEOGRAPHER_COST_ES_PATH]) {
      expect(languageAlternates[p]).toMatchObject({
        "en-US": VIDEOGRAPHER_COST_PATH,
        "es-US": VIDEOGRAPHER_COST_ES_PATH,
        "x-default": VIDEOGRAPHER_COST_PATH,
      });
    }
  });

  it("every competitor figure shown is recorded with its URL in the sources doc", () => {
    const doc = fs.readFileSync(path.join(process.cwd(), "docs/geo-sources-2026-12-09.md"), "utf8");
    for (const s of Object.values(VIDEOGRAPHER_COST_SOURCES)) expect(doc).toContain(s.href);
    for (const figure of ["$750", "$2,000", "$1,500", "$4,000+", "$500", "$800", "$2,500", "$100", "$250"]) {
      expect(doc).toContain(figure);
    }
  });
});
