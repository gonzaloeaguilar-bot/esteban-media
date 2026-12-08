import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { LOSING_QUERY_ANSWERS } from "@/lib/losing-query-answers";
import { getGuideBySlug } from "@/lib/guides";
import { COMMERCIAL_VIDEO_TIERS, TURNKEY_PRODUCTION_BUNDLES, YACHT_PRODUCTION, usd } from "@/lib/pricing";
import BrandPage from "../(english)/services/brand-video-production-miami/page";
import YachtPage, { metadata as yachtMetadata } from "../(english)/services/yacht-party-videographer-miami/page";

/**
 * Losing queries (GSC 2026-11-03..12-01): 'brand video production miami' pos 54.5,
 * 'miami yacht videography' pos 36.5, 'client testimonial video script' pos 64.5.
 * Each owner page must answer the exact query first, with a published price or a
 * copy-ready template. Recheck 2026-12-18.
 */
const words = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;
const text = (el: React.ReactElement) =>
  renderToStaticMarkup(el).replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").replace(/&#x27;/g, "'").replace(/\s+/g, " ");

describe("losing-query answer blocks", () => {
  for (const [id, copy] of Object.entries(LOSING_QUERY_ANSWERS)) {
    it(`${id}: 100-180 words, question-shaped, names the business`, () => {
      expect(words(copy.answer)).toBeGreaterThanOrEqual(100);
      expect(words(copy.answer)).toBeLessThanOrEqual(180);
      expect(copy.question).toMatch(/\?$/);
      expect(copy.answer).toContain("Esteban Moreno Media");
      expect(copy.answer).not.toMatch(/\b(solo|one-person|freelancer)\b/i);
    });
  }

  it("brand page renders the brand price tiers from lib/pricing.ts above the fold sections", () => {
    const html = text(React.createElement(BrandPage));
    expect(html).toContain("Who produces brand videos in Miami, and what do they cost?");
    expect(html).toContain(usd(COMMERCIAL_VIDEO_TIERS.brandNarrative.from));
    expect(html).toContain(usd(COMMERCIAL_VIDEO_TIERS.basic.from));
    // the old corporate-band cost block must not contradict the film tiers
    expect(html).not.toContain("$725");
  });

  it("yacht party page renders yacht prices and answers the party intent, linking the charter page for generic yacht video", () => {
    const html = text(React.createElement(YachtPage));
    expect(html).toContain(usd(YACHT_PRODUCTION.halfDaySolo));
    expect(html).toContain(usd(TURNKEY_PRODUCTION_BUNDLES.yachtFullDay));
    expect(html).toContain("Part 107");
    // 2026-12-07: the party page owns the party intent; generic "yacht videography"
    // belongs to the charter page, so the party title must not target it.
    expect(JSON.stringify(yachtMetadata.title)).toContain("Yacht Party Videographer");
    expect(JSON.stringify(yachtMetadata.title)).not.toMatch(/Yacht Videography/i);
    expect(html).toContain("yacht charter video production");
    expect(String(yachtMetadata.description)).toContain(usd(YACHT_PRODUCTION.halfDaySolo));
    expect(html).not.toMatch(/single-operator/i);
  });

  it("testimonial guide carries a copy-ready opening, 12 questions and a permission line with no invented testimonial", () => {
    const g = getGuideBySlug("en", "customer-testimonial-video-script-template");
    expect(g).toBeDefined();
    const headings = g!.sections.map((s) => s.heading);
    expect(headings).toContain("What can I read to the customer before the camera rolls?");
    const q = g!.sections.find((s) => s.heading.startsWith("Which testimonial interview questions"));
    expect(q?.bullets).toHaveLength(12);
    const consent = g!.sections.find((s) => s.heading.includes("permission line"));
    expect(consent?.paragraphs.join(" ")).toContain("not legal advice");
    expect(words(g!.answer)).toBeGreaterThanOrEqual(100);
    expect(words(g!.answer)).toBeLessThanOrEqual(180);
  });
});
