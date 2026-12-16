import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import {
  CREATOR_LANE_EN_ONLY,
  CREATOR_LANE_EN_PATHS,
  CREATOR_LANE_ES_PATHS,
  CREATOR_LANE_PAIRS,
  F,
  creatorEnPages,
  creatorEsPages,
} from "@/lib/creator-lane-pages";
import { languageAlternates, spanishNichePages } from "@/lib/spanish-site";

/**
 * Creator-lane pages (2026-12-07). Answer first, prices only from
 * lib/pricing.ts, citable sections of 100-180 words, depth folded in the
 * served HTML, no forbidden wording.
 */
const words = (t: string) => t.trim().split(/\s+/).length;
const allText = JSON.stringify([creatorEnPages, creatorEsPages]);

describe("creator lane pages", () => {
  it("are in the sitemap once each, paired EN and ES", () => {
    const urls = sitemap().map((e) => e.url);
    for (const p of [...CREATOR_LANE_EN_PATHS, ...CREATOR_LANE_ES_PATHS]) {
      expect(urls.filter((u) => u.endsWith(p)), p).toHaveLength(1);
    }
    for (const [en, es] of Object.entries(CREATOR_LANE_PAIRS)) {
      expect(languageAlternates[en]).toMatchObject({ "en-US": en, "es-US": es });
      expect(languageAlternates[es]).toMatchObject({ "en-US": en, "es-US": es });
    }
    expect(CREATOR_LANE_EN_ONLY).toEqual(["/services/small-edits-for-creators"]);
  });

  it("registers every Spanish page as a niche page", () => {
    for (const p of creatorEsPages) {
      expect(spanishNichePages.find((n) => n.slug === p.slug), p.slug).toBeDefined();
    }
  });

  it("opens with the answer and the price (EN)", () => {
    for (const p of creatorEnPages) {
      expect(p.answerQuestion.endsWith("?"), p.path).toBe(true);
      expect(p.answerFirst, p.path).toContain(F.from.startsWith("$") ? "$" : "");
      expect(words(p.answerFirst), p.path).toBeLessThanOrEqual(130);
    }
  });

  it("keeps every citable section between 100 and 180 words, one question each", () => {
    for (const p of creatorEnPages) {
      for (const s of p.depth) {
        expect(s.question.endsWith("?"), s.question).toBe(true);
        expect(words(s.body), `${p.path} :: ${s.question}`).toBeGreaterThanOrEqual(100);
        expect(words(s.body), `${p.path} :: ${s.question}`).toBeLessThanOrEqual(180);
      }
    }
    for (const p of creatorEsPages) {
      for (const s of p.sections) {
        expect(s.heading.startsWith("¿") && s.heading.endsWith("?"), s.heading).toBe(true);
        const n = words(s.paragraphs.join(" "));
        expect(n, `${p.slug} :: ${s.heading}`).toBeGreaterThanOrEqual(100);
        expect(n, `${p.slug} :: ${s.heading}`).toBeLessThanOrEqual(180);
      }
    }
  });

  it("never hard-codes a price: every dollar figure comes from lib/pricing.ts", () => {
    const src = readFileSync("lib/creator-lane-pages.ts", "utf8");
    expect(src.match(/\$\d/g) ?? [], "literal $<digit> in source").toEqual([]);
    expect(F.from).toBe("$100"); // 2026-12-16: Arranque back to $100 at the owner's request
    expect(F.sub).toBe("$50");
    expect(F.half).toBe("$650");
    expect(F.full).toBe("$1,100");
  });

  it("avoids wording the owner forbade and claims nobody can back", () => {
    const en = JSON.stringify(creatorEnPages);
    const es = JSON.stringify(creatorEsPages);
    expect(en).not.toMatch(/\bsolo\b|one-person|one person|freelancer/i);
    expect(es).not.toMatch(/un solo (hombre|editor)|una sola persona|freelance/i);
    expect(allText).not.toMatch(/drone|dron\b/i);
    expect(allText).not.toMatch(/guarantee|garantiz|#1\b|best in/i);
  });

  it("serves the folded depth as native details (ServiceDeepDive) on every page", () => {
    for (const p of creatorEnPages) expect(p.dive.sections.length, p.path).toBeGreaterThanOrEqual(2);
    for (const p of creatorEsPages) expect(p.dive.sections.length, p.slug).toBeGreaterThanOrEqual(2);
    const comp = readFileSync("components/creator-lane-page.tsx", "utf8");
    expect(comp).toContain("ServiceDeepDive");
    expect(comp).toContain("PageUpdated");
  });
});
