import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import { searchEntries } from "@/lib/site-search";
import { search, terms } from "@/vendor/rail-kit/find";

// The site search must be a real universal search (Gonzalo, 2026-12-24):
// every sitemap page findable in its own locale, client names from case
// studies searchable, and partial typing ("Dupon") still landing on the
// right page through the rail kit's own matcher — the same code the
// finder UI runs, not a re-implementation of it.

function find(locale: "en" | "es", query: string) {
  return search(searchEntries(locale), terms(query));
}

function sitemapPaths(locale: "en" | "es"): string[] {
  const es = locale === "es";
  return sitemap()
    .map((entry) => new URL(entry.url).pathname.replace(/\/$/, "") || "/")
    .filter((path) =>
      es
        ? path === "/es" || path.startsWith("/es/")
        : !(path === "/es" || path.startsWith("/es/")),
    );
}

describe("site search coverage", () => {
  it("covers every sitemap page in both locales", () => {
    for (const locale of ["en", "es"] as const) {
      const hrefs = new Set(
        searchEntries(locale).map((entry) => entry.href.split("#")[0]),
      );
      const missing = sitemapPaths(locale).filter((path) => !hrefs.has(path));
      expect(missing).toEqual([]);
    }
  });

  it("is far larger than the old ~20 curated rows", () => {
    expect(searchEntries("en").length).toBeGreaterThan(200);
    expect(searchEntries("es").length).toBeGreaterThan(200);
  });

  it("has unique ids and no duplicate hrefs per locale", () => {
    for (const locale of ["en", "es"] as const) {
      const entries = searchEntries(locale);
      expect(new Set(entries.map((entry) => entry.id)).size).toBe(entries.length);
      expect(new Set(entries.map((entry) => entry.href)).size).toBe(entries.length);
    }
  });
});

describe("site search matching (rail kit matcher)", () => {
  it("finds the DuPont case study by exact client name", () => {
    const hits = find("en", "DuPont");
    expect(hits.map((entry) => entry.href)).toContain(
      "/case-studies/dupont-realty-international",
    );
  });

  it("finds DuPont on partial typing: Dupon and Dupo", () => {
    for (const query of ["Dupon", "Dupo", "dupont"]) {
      const hits = find("en", query);
      expect(hits.map((entry) => entry.href)).toContain(
        "/case-studies/dupont-realty-international",
      );
    }
  });

  it("finds the Spanish DuPont case study too", () => {
    const hits = find("es", "DuPont");
    expect(hits.map((entry) => entry.href)).toContain(
      "/es/casos-de-estudio/dupont-realty-international",
    );
  });

  it("answers 'real estate' and 'estate' with the real-estate pages", () => {
    const hits = find("en", "real estate");
    expect(hits.map((entry) => entry.href)).toContain("/real-estate");
    expect(hits.map((entry) => entry.href)).toContain("/pricing/real-estate");
    expect(find("en", "estate").length).toBeGreaterThan(0);
    expect(find("en", "Real").length).toBeGreaterThan(0);
  });

  it("answers the Spanish equivalent: 'bienes raices' and 'inmobiliaria'", () => {
    expect(find("es", "bienes raices").map((entry) => entry.href)).toContain(
      "/es/bienes-raices",
    );
    expect(find("es", "inmobiliaria").map((entry) => entry.href)).toContain(
      "/es/precios/inmobiliaria",
    );
  });

  it("keeps the queries that already worked working", () => {
    expect(find("en", "video").length).toBeGreaterThan(0);
    expect(find("en", "edit").length).toBeGreaterThan(0);
    expect(find("en", "pack").length).toBeGreaterThan(0);
    expect(find("en", "video").map((entry) => entry.href)).toContain("/portfolio");
  });
});
