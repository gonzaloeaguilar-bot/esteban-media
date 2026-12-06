import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import { SOCIAL_RETAINERS, usd } from "@/lib/pricing";
import { SPANISH_RETAINER_PAGES } from "@/lib/retainer-copy";
import { languageAlternates, spanishNichePages } from "@/lib/spanish-site";

/**
 * Social media management owner pair (2026-12-06, owner-ordered).
 * The monthly price must lead the page and come from lib/pricing.ts only.
 */
const EN = "/services/social-media-management-fort-lauderdale-miami";
const ES = "/es/manejo-de-redes-sociales-fort-lauderdale-miami";
const youFilm = usd(SOCIAL_RETAINERS.youFilm.usd);
const weFilm = usd(SOCIAL_RETAINERS.weFilm.usd);

describe("social media management pair", () => {
  it("is in the sitemap once each, as an hreflang pair", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls.filter((u) => u.endsWith(EN))).toHaveLength(1);
    expect(urls.filter((u) => u.endsWith(ES))).toHaveLength(1);
    expect(languageAlternates[EN]).toMatchObject({ "en-US": EN, "es-US": ES });
    expect(languageAlternates[ES]).toMatchObject({ "en-US": EN, "es-US": ES });
  });

  it("leads the Spanish page with both published monthly prices", () => {
    const page = spanishNichePages.find((p) => `/es/${p.slug}` === ES);
    expect(page).toBeDefined();
    expect(page!.h1).toContain(youFilm);
    expect(page!.answerFirst).toContain(youFilm);
    expect(page!.answerFirst).toContain(weFilm);
    expect(page!.answerFirst!.startsWith("Esteban Moreno Media maneja las redes sociales")).toBe(true);
    expect(SPANISH_RETAINER_PAGES[page!.slug]).toBe("social");
  });

  it("leads the English page with both published monthly prices", async () => {
    const { readFileSync } = await import("node:fs");
    const src = readFileSync(`app/(english)${EN}/page.tsx`, "utf8");
    expect(src).toMatch(/answerFirst: `Esteban Moreno Media manages social media for small businesses in Fort Lauderdale and Miami from \$\{YOU_FILM\} a month if you film, or from \$\{WE_FILM\} a month if we film/);
    expect(src).toContain("usd(SOCIAL_RETAINERS.youFilm.usd)");
    expect(src).toContain("usd(SOCIAL_RETAINERS.weFilm.usd)");
  });
});
