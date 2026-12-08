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

describe("platform changes log: monthly digest", () => {
  const log = getPlatformGuides().find((g) => g.slug === "platform-changes-confirmed-vs-reported")!;
  const digest = log.sections.find((s) => s.heading === "What changed in December 2026?");
  const digestText = (digest?.paragraphs ?? []).join(" ");

  it("is a section of the existing log page, server-rendered, with no new indexable URL", () => {
    expect(digest).toBeDefined();
    expect(digest?.fold).toBeUndefined();
    expect(PLATFORM_GUIDE_SLUGS).toHaveLength(4);
    expect(digestText).toMatch(/Monthly digest, updated 2026-12-07/);
  });

  it("covers every December 2026 log row, using only log links", () => {
    const rows = log.sections.filter((s) => s !== digest).flatMap((s) => s.table?.rows ?? []);
    const december = rows.filter((r) => r[0].startsWith("2026-12"));
    expect(december.length).toBeGreaterThan(0);
    for (const row of december) {
      const url = row[4].match(/\]\((https:[^)]+)\)/)?.[1];
      expect(url, row[0]).toBeTruthy();
      expect(digestText, url).toContain(url!);
      expect(sources, url).toContain(url!);
    }
    const logText = JSON.stringify(rows);
    for (const url of digestText.match(/https:\/\/[^\s)]+/g) ?? []) expect(logText, url).toContain(url);
  });

  it("keeps the reported item labelled reported and invents no percentage", () => {
    expect(digestText).toMatch(/reported and not confirmed/i);
    expect(digestText).not.toMatch(/\d+(?:[.,]\d+)?\s?%/);
  });
});
