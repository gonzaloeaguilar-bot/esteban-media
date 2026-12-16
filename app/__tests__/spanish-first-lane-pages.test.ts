import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import {
  SF as S,
  SF_LANE_EN_PATHS,
  SF_LANE_ES_PATHS,
  SF_LANE_PAIRS,
  SOURCES,
  sfEnPages,
  sfEsPages,
} from "@/lib/spanish-first-lane-pages";
import { languageAlternates, spanishNichePages } from "@/lib/spanish-site";

/**
 * Spanish-first lane pages (2026-12-07). Prices only from lib/pricing.ts,
 * citable sections of 100-180 words, depth folded in the served HTML, sources
 * cited on the explainer, no forbidden wording.
 */
const words = (t: string) => t.trim().split(/\s+/).length;
const all = JSON.stringify([sfEnPages, sfEsPages]);

describe("Spanish-first lane pages", () => {
  it("are in the sitemap once each, paired EN and ES, with hreflang", () => {
    const urls = sitemap().map((e) => e.url);
    for (const p of [...SF_LANE_EN_PATHS, ...SF_LANE_ES_PATHS]) {
      expect(urls.filter((u) => u.endsWith(p)), p).toHaveLength(1);
    }
    expect(SF_LANE_EN_PATHS).toHaveLength(3);
    for (const [en, es] of Object.entries(SF_LANE_PAIRS)) {
      expect(languageAlternates[en]).toMatchObject({ "en-US": en, "es-US": es });
      expect(languageAlternates[es]).toMatchObject({ "en-US": en, "es-US": es });
    }
  });

  it("registers every Spanish page as a niche page", () => {
    for (const p of sfEsPages) expect(spanishNichePages.find((n) => n.slug === p.slug), p.slug).toBeDefined();
  });

  it("opens with the answer and a price (EN and ES)", () => {
    for (const p of sfEnPages) {
      expect(p.answerQuestion.endsWith("?"), p.path).toBe(true);
      expect(p.answerFirst, p.path).toContain("$");
      expect(words(p.answerFirst), p.path).toBeLessThanOrEqual(130);
    }
    for (const p of sfEsPages) {
      expect(p.answerFirst, p.slug).toContain("$");
      expect(words(p.answerFirst), p.slug).toBeLessThanOrEqual(130);
    }
  });

  it("keeps every citable section between 100 and 180 words, one question each", () => {
    for (const p of sfEnPages) {
      for (const s of p.depth) {
        expect(s.question.endsWith("?"), s.question).toBe(true);
        const n = words(s.body);
        expect(n, `${p.path} :: ${s.question}`).toBeGreaterThanOrEqual(100);
        expect(n, `${p.path} :: ${s.question}`).toBeLessThanOrEqual(180);
      }
    }
    for (const p of sfEsPages) {
      for (const s of p.sections) {
        expect(s.heading.startsWith("¿") && s.heading.endsWith("?"), s.heading).toBe(true);
        const n = words(s.paragraphs.join(" "));
        expect(n, `${p.slug} :: ${s.heading}`).toBeGreaterThanOrEqual(100);
        expect(n, `${p.slug} :: ${s.heading}`).toBeLessThanOrEqual(180);
      }
    }
  });

  it("never hard-codes a price: every dollar figure comes from lib/pricing.ts", () => {
    const src = readFileSync("lib/spanish-first-lane-pages.ts", "utf8");
    expect(src.match(/\$\d/g) ?? [], "literal $<digit> in source").toEqual([]);
    expect(S.from).toBe("$100"); // 2026-12-16: Arranque back to $100 at the owner's request
    expect(S.growth).toBe("$1,500");
  });

  it("cites its primary sources, with dates, on both explainer pages", () => {
    const en = JSON.stringify(sfEnPages[0]);
    const es = JSON.stringify(sfEsPages[0]);
    for (const url of Object.values(SOURCES)) {
      expect(en, url).toContain(url);
      expect(es, url).toContain(url);
    }
    for (const claim of ["December 12, 2025", "75,000", "0.737", "December 18, 2025", "December 2, 2026"]) {
      expect(en, claim).toContain(claim);
    }
    for (const claim of ["12 de diciembre de 2025", "75,000", "0.737", "18 de diciembre de 2025", "2 de diciembre de 2026"]) {
      expect(es, claim).toContain(claim);
    }
    // the correlation caveat travels with the number
    expect(en).toMatch(/correlation is not causation/);
    expect(es).toMatch(/correlación no es causalidad/);
  });

  it("avoids forbidden wording and unbackable claims", () => {
    const en = JSON.stringify(sfEnPages);
    const es = JSON.stringify(sfEsPages);
    expect(en).not.toMatch(/\bsolo\b(?! with)|one-person|one person|freelancer/i);
    expect(es).not.toMatch(/un solo (hombre|editor)|una sola persona|freelance/i);
    expect(all).not.toMatch(/drone|dron\b/i);
    expect(all).not.toMatch(/guarantee|garantiz|#1\b|best in|born in|nació|nacido|llegó a Estados/i);
    expect(all).not.toMatch(/turnaround|entrega en \d|within \d+ (hours|days)/i);
    // the Colombia claim stays in the form the site and vault use
    expect(en).toContain("Esteban is Colombian");
    expect(es).toContain("colombiano");
  });

  it("serves folded depth and a visible Updated date through the shared component", () => {
    for (const p of sfEnPages) expect(p.dive.sections.length, p.path).toBeGreaterThanOrEqual(2);
    for (const p of sfEsPages) expect(p.dive.sections.length, p.slug).toBeGreaterThanOrEqual(2);
    for (const p of sfEnPages) {
      expect(readFileSync(`app/(english)${p.path}/page.tsx`, "utf8")).toContain("CreatorDiveBlock");
    }
  });

  it("is linked from both services hubs and from the creator start page", () => {
    const en = readFileSync("app/(english)/services/page.tsx", "utf8");
    for (const p of SF_LANE_EN_PATHS) expect(en, p).toContain(p);
    const es = readFileSync("app/(spanish)/es/servicios/page.tsx", "utf8");
    for (const p of SF_LANE_ES_PATHS) expect(es, p).toContain(p);
    const creator = readFileSync("lib/creator-lane-pages.ts", "utf8");
    expect(creator).toContain(SF_LANE_EN_PATHS[1]);
    expect(creator).toContain(SF_LANE_ES_PATHS[1]);
  });
});
