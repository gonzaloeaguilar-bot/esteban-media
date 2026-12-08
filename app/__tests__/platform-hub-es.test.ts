import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import { F } from "@/lib/creator-lane-pages";
import { buildGuideStructuredData } from "@/lib/guides";
import { PLATFORM_GUIDE_ES_SLUGS, PLATFORM_GUIDE_SLUGS, buildPlatformGuideMetadata, getPlatformGuides } from "@/lib/platform-hub";
import { buildPlatformGuideMetadataEs, getPlatformGuidesEs } from "@/lib/platform-hub-es";
import { languageAlternates } from "@/lib/spanish-site";

const words = (text: string) =>
  text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim().split(/\s+/).filter(Boolean).length;

const sources = readFileSync(new URL("../../docs/platform-hub-sources-2026-12-07.md", import.meta.url), "utf8");
const urlsOf = (value: unknown) =>
  new Set((JSON.stringify(value).match(/https:\/\/[^\s"')\\\]]+/g) ?? []).map((u) => u.replace(/[.,;]+$/, "")));

describe("platform hub guides (Spanish twins)", () => {
  const es = getPlatformGuidesEs();
  const en = getPlatformGuides();

  it("ships four Spanish URLs in the sitemap with reciprocal hreflang to the English pages", () => {
    const entries = sitemap();
    for (const slug of PLATFORM_GUIDE_SLUGS) {
      const enUrl = `https://estebanmorenomedia.com/guides/${slug}`;
      const esUrl = `https://estebanmorenomedia.com/es/guias/${PLATFORM_GUIDE_ES_SLUGS[slug]}`;
      for (const url of [enUrl, esUrl]) {
        const entry = entries.find((e) => e.url === url);
        expect(entry, url).toBeDefined();
        expect(entry?.alternates?.languages).toEqual({ "en-US": enUrl, "es-US": esUrl, "x-default": enUrl });
      }
      expect(languageAlternates[`/guides/${slug}`]).toEqual(languageAlternates[`/es/guias/${PLATFORM_GUIDE_ES_SLUGS[slug]}`]);
    }
    expect(es).toHaveLength(4);
  });

  it("pairs every Spanish guide with its English twin in both directions", () => {
    PLATFORM_GUIDE_SLUGS.forEach((slug, i) => {
      expect(en[i].companionPath).toBe(`/es/guias/${PLATFORM_GUIDE_ES_SLUGS[slug]}`);
      expect(es[i].companionPath).toBe(`/guides/${slug}`);
      const enMeta = buildPlatformGuideMetadata(slug);
      const esMeta = buildPlatformGuideMetadataEs(slug);
      expect(enMeta.alternates?.languages).toEqual(esMeta.alternates?.languages);
      expect(esMeta.alternates?.canonical).toBe(`/es/guias/${PLATFORM_GUIDE_ES_SLUGS[slug]}`);
    });
  });

  PLATFORM_GUIDE_SLUGS.forEach((slug, i) => {
    const guide = es[i];
    const twin = en[i];
    describe(guide.slug, () => {
      it("mirrors the English structure exactly: sections, tables, rows, bullets, FAQs and status labels", () => {
        expect(guide.sections).toHaveLength(twin.sections.length);
        expect(guide.faqs).toHaveLength(twin.faqs?.length ?? 0);
        guide.sections.forEach((section, n) => {
          const t = twin.sections[n];
          expect(section.table?.rows.length, section.heading).toBe(t.table?.rows.length);
          expect(section.bullets?.length, section.heading).toBe(t.bullets?.length);
          expect(Boolean(section.fold), section.heading).toBe(Boolean(t.fold));
          const labels = { Confirmed: "Confirmado", Reported: "Reportado" } as const;
          section.table?.rows.forEach((row, r) => {
            const enRow = t.table!.rows[r];
            expect(row[0].slice(0, 7)).toBe(enRow[0].slice(0, 7));
            // The status cell is not always column 3 (the AI-label table puts it in column 2).
            const col = Math.max(0, enRow.findIndex((cell) => /^(Confirmed|Reported)/.test(cell)));
            const status = enRow[col].startsWith("Confirmed") ? labels.Confirmed : labels.Reported;
            expect(row[col].startsWith(status), `${section.heading} row ${r}`).toBe(true);
            expect(urlsOf(row)).toEqual(urlsOf(enRow));
          });
        });
      });

      it("cites exactly the official URLs the English twin cites, all recorded in the sources file", () => {
        // The English log section links /guides/b2b..., which is internal; only absolute URLs compare.
        const esUrls = urlsOf(guide);
        const enUrls = urlsOf(twin);
        expect([...esUrls].sort()).toEqual([...enUrls].sort());
        for (const url of esUrls) expect(sources, url).toContain(url);
      });

      it("has question headings, citable section sizes, none over 250 words", () => {
        const sizes = guide.sections.map((s) => words([...s.paragraphs, ...(s.bullets ?? [])].join(" ")));
        expect(sizes.filter((n) => n >= 100 && n <= 180).length, sizes.join(",")).toBeGreaterThanOrEqual(2);
        expect(Math.max(...sizes), sizes.join(",")).toBeLessThanOrEqual(250);
        for (const s of guide.sections) expect(s.heading).toMatch(/^¿.*\?$/);
      });

      it("adds no number, price or study not on the English page and never says solo creator", () => {
        const body = guide.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? []), ...(s.table?.rows.flat() ?? [])]).join(" ");
        expect(body.match(/\d+(?:[.,]\d+)?\s?%/g) ?? []).toEqual([]);
        expect(body.replaceAll(F.from, "")).not.toMatch(/\$\d/);
        const text = JSON.stringify(guide);
        expect(text).not.toMatch(/\b(un solo|una sola|freelancer|autónomo|one-person|emoji)\b/i);
        expect(body).not.toMatch(/\b(estudios muestran|las investigaciones demuestran)\b/i);
        // every digit group in Spanish prose exists in the English twin
        const digits = (t: string) => new Set(t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").match(/\d+/g) ?? []);
        const enBody = twin.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? []), ...(s.table?.rows.flat() ?? []), ...(s.fold?.paragraphs ?? [])]).join(" ");
        const enDigits = digits(enBody + " " + F.from);
        for (const d of digits(body)) expect(enDigits.has(d), `number ${d}`).toBe(true);
      });

      it("builds Spanish FAQ schema matching visible FAQs, a short title and a safe-proof sentence", () => {
        const graph = buildGuideStructuredData(guide)["@graph"] as { "@type": string; inLanguage?: string; mainEntity?: { name: string }[] }[];
        const faq = graph.find((n) => n["@type"] === "FAQPage");
        expect(faq?.mainEntity?.map((q) => q.name)).toEqual(guide.faqs?.map((q) => q.question));
        expect(graph.find((n) => n["@type"] === "Article")?.inLanguage).toBe("es-US");
        expect(`${guide.metadataTitle} | Esteban Moreno Media`.length).toBeLessThanOrEqual(60);
        expect(guide.proof.description).toMatch(/nada de lo publicado confirma|no como evidencia/i);
        expect(slug).toBeTruthy();
      });
    });
  });
});
