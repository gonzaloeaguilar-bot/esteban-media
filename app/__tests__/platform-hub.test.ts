import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import { F } from "@/lib/creator-lane-pages";
import { buildGuideStructuredData } from "@/lib/guides";
import { PLATFORM_GUIDE_SLUGS, buildPlatformGuideMetadata, getPlatformGuides } from "@/lib/platform-hub";

const words = (text: string) =>
  text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim().split(/\s+/).filter(Boolean).length;

const sources = readFileSync(new URL("../../docs/platform-hub-sources-2026-12-07.md", import.meta.url), "utf8");

describe("platform hub guides (English)", () => {
  const guides = getPlatformGuides();

  it("ships four English URLs in the sitemap (Spanish twins are tested in platform-hub-es.test.ts)", () => {
    const urls = sitemap().map((e) => e.url);
    for (const slug of PLATFORM_GUIDE_SLUGS) {
      expect(urls).toContain(`https://estebanmorenomedia.com/guides/${slug}`);
    }
    expect(guides).toHaveLength(4);
  });

  for (const guide of guides) {
    describe(guide.slug, () => {
      it("has question headings, citable section sizes and none over 250 words", () => {
        const sizes = guide.sections.map((s) => words([...s.paragraphs, ...(s.bullets ?? [])].join(" ")));
        expect(sizes.filter((n) => n >= 100 && n <= 180).length, sizes.join(",")).toBeGreaterThanOrEqual(2);
        expect(Math.max(...sizes), sizes.join(",")).toBeLessThanOrEqual(250);
        for (const s of guide.sections) expect(s.heading).toMatch(/\?$/);
      });

      it("invents no dollar figure, percentage or study and never says solo", () => {
        const text = JSON.stringify(guide);
        const body = guide.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? []), ...(s.table?.rows.flat() ?? [])]).join(" ");
        expect(body.match(/\d+(?:[.,]\d+)?\s?%/g) ?? []).toEqual([]);
        // The only dollar figure allowed is the published starting price from lib/pricing.ts.
        expect(body.replaceAll(F.from, "")).not.toMatch(/\$\d/);
        expect(text).not.toMatch(/\b(solo|one-person|freelancer|emoji)\b/i);
        expect(body).not.toMatch(/\b(studies show|research shows)\b/i);
      });

      it("cites only official URLs that are recorded in the sources file", () => {
        const text = JSON.stringify(guide);
        const urls = new Set(text.match(/https:\/\/[^\s"')\\]+/g) ?? []);
        expect(urls.size).toBeGreaterThan(0);
        for (const url of urls) {
          expect(sources, url).toContain(url.replace(/[.,;]+$/, ""));
        }
      });

      it("builds canonical metadata and FAQ schema matching visible FAQs", () => {
        const metadata = buildPlatformGuideMetadata(guide.slug as (typeof PLATFORM_GUIDE_SLUGS)[number]);
        expect(metadata.alternates?.canonical).toBe(`/guides/${guide.slug}`);
        expect(metadata.alternates?.languages).toMatchObject({
          "en-US": `/guides/${guide.slug}`,
          "es-US": expect.stringMatching(/^\/es\/guias\//),
          "x-default": `/guides/${guide.slug}`,
        });
        const graph = buildGuideStructuredData(guide)["@graph"] as { "@type": string; mainEntity?: { name: string }[] }[];
        const faq = graph.find((n) => n["@type"] === "FAQPage");
        expect(faq?.mainEntity?.map((q) => q.name)).toEqual(guide.faqs?.map((q) => q.question));
        expect(guide.proof.description).toMatch(/not as evidence|nothing published confirms/i);
      });
    });
  }
});
