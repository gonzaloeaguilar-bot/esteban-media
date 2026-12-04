import { describe, expect, it } from "vitest";

import { getGuideBySlug } from "@/lib/guides";
import { spanishNichePages } from "@/lib/spanish-site";

const words = (s: string) => s.trim().split(/\s+/).length;

// GSC 2026-11-03..12-01: both queries ranked 6-8 and got 0 clicks.
describe("near-win queries are answered on their owner page", () => {
  it("caption guide answers 'how to style captions for better readability on Instagram Reels'", () => {
    const g = getGuideBySlug("en", "best-caption-styles-for-instagram-reels")!;
    const first = g.sections[0];
    expect(first.heading.toLowerCase()).toBe(
      "how do you style captions for better readability on instagram reels?",
    );
    const body = first.paragraphs.join(" ");
    expect(words(body)).toBeGreaterThanOrEqual(100);
    expect(words(body)).toBeLessThanOrEqual(180);
    expect(body).toContain("half-price oysters"); // the worked sample
    expect(g.metaDescription).toMatch(/better readability/);
    expect(g.metaDescription!.length).toBeLessThanOrEqual(160);
  });

  it("/es/editor-de-reels-miami owns 'editor de reels miami'", () => {
    const p = spanishNichePages.find((x) => x.slug === "editor-de-reels-miami")!;
    expect(p.metadataTitle.toLowerCase()).toContain("editor de reels miami");
    expect(p.h1.toLowerCase()).toContain("editor de reels miami");
    expect(p.lead.toLowerCase()).toContain("editor de reels en miami");
    const block = p.sections![0];
    expect(block.heading).toMatch(/editor de Reels en Miami/);
    expect(words(block.paragraphs.join(" "))).toBeGreaterThanOrEqual(100);
    expect(words(block.paragraphs.join(" "))).toBeLessThanOrEqual(180);
    expect(`${p.metadataTitle} | Esteban Moreno Media`.length).toBeLessThanOrEqual(60);
  });
});
