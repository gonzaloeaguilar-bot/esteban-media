import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { AI_WORK_ITEMS } from "@/lib/ai-work";

const root = process.cwd();
const pageSource = readFileSync(
  join(root, "app/(english)/portfolio/ai-work/page.tsx"),
  "utf8",
);
const libSource = readFileSync(join(root, "lib/ai-work.ts"), "utf8");

// The nine examples Esteban approved on 2026-12-23, with their approved
// public titles. The restoration brand is never named anywhere.
const APPROVED_TITLES = [
  "DuPont International Realty, AI Commercial",
  "DuPont International Realty, AI Listing Video",
  "Esteban Moreno Media, Brand Reel",
  "Gutter Cleaning, AI Explainer Reel",
  "Miracle Leaf, AI Product Image",
  "Miracle Leaf, AI Lifestyle Image",
  "Miracle Leaf, AI Brand Image",
  "Hidden Mold, AI Restoration Reel",
  "Automotive Tips, AI Explainer",
];

describe("/portfolio/ai-work", () => {
  it("carries exactly the nine approved examples, in order", () => {
    expect(AI_WORK_ITEMS).toHaveLength(9);
    expect(AI_WORK_ITEMS.map((item) => item.title)).toEqual(APPROVED_TITLES);
  });

  it("never names the restoration brand", () => {
    expect(libSource.toLowerCase()).not.toContain("puroclean");
    expect(pageSource.toLowerCase()).not.toContain("puroclean");
    for (const item of AI_WORK_ITEMS) {
      expect(item.title.toLowerCase()).not.toContain("puroclean");
      expect(item.description.toLowerCase()).not.toContain("puroclean");
    }
  });

  it("self-hosts every media file it references", () => {
    for (const item of AI_WORK_ITEMS) {
      expect(existsSync(join(root, "public", item.src))).toBe(true);
      if (item.kind === "video") {
        expect(existsSync(join(root, "public", item.poster))).toBe(true);
      }
    }
  });

  it("claims no invented results, reviews, or prices", () => {
    const visible = `${libSource} ${pageSource}`.toLowerCase();
    for (const banned of ["testimonial", "5-star", "five-star", "% more", "sold out"]) {
      expect(visible).not.toContain(banned);
    }
  });
});
