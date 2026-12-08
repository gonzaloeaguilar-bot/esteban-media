import { readFileSync } from "node:fs";
import path from "node:path";

import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import { PtFreelanceGuidePage } from "@/components/pt-freelance-guide-page";
import { getGuideAlternates, getGuides } from "@/lib/guides";
import {
  PT_FREELANCE_GUIDE_EN_PATH,
  PT_FREELANCE_GUIDE_ES_PATH,
  PT_FREELANCE_GUIDE_PATH,
  ptFreelanceGuide,
} from "@/lib/pt-freelance-guide";
import { SHORT_FORM, usd } from "@/lib/pricing";
import { pageLastModified } from "@/lib/page-lastmod";
import { metadata } from "@/app/(portuguese)/pt/guias/editor-de-video-freelance-vs-agencia-de-pos-producao/page";

/**
 * Wave 4 (2026-12-07): Portuguese twin for 'editora vídeo freelance'
 * (16 impressions, position 47.6, read 2026-12-07).
 */
const root = path.resolve(__dirname, "..", "..");
const words = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;
const html = () => renderToStaticMarkup(React.createElement(PtFreelanceGuidePage));
const plain = (h: string) => h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

describe("pt-BR freelance-vs-agency guide", () => {
  it("mirrors the Spanish guide: four question-headed sections of 100-180 words (paragraphs counted with any link text)", () => {
    const es = getGuides("es").find((g) => g.id === "freelance-vs-post-agency-guide")!;
    expect(ptFreelanceGuide.sections).toHaveLength(es.sections.length);
    for (const section of ptFreelanceGuide.sections) {
      expect(section.heading).toMatch(/\?$/);
      const n = words(section.paragraphs.join(" ").replace(/\]\([^)]*\)/g, ""));
      expect(n, section.heading).toBeGreaterThanOrEqual(100);
      expect(n, section.heading).toBeLessThanOrEqual(180);
    }
  });

  it("answers first, shows the updated date, and keeps depth in a native details element in the served HTML", () => {
    const h = html();
    expect(h).toContain("data-answer-first");
    expect(h).toMatch(/data-page-updated="\d{4}-\d{2}-\d{2}"/);
    expect(h).toContain("Atualizado em");
    expect(h).toMatch(/<details[^>]*>\s*<summary/);
    // Depth is in the server HTML, not behind JavaScript.
    expect(plain(h)).toContain("Como comparar uma cotação por hora");
    expect(plain(h)).toContain("Pergunte ao editor que cobra por hora");
    expect(pageLastModified(PT_FREELANCE_GUIDE_PATH)).toBeTruthy();
  });

  it("uses only site prices and claims no Portuguese-language service", () => {
    const text = plain(html());
    expect(text).toContain(`a partir de ${usd(SHORT_FORM.perVideoFrom)} por vídeo`);
    expect(text).toContain("US$ 100 e US$ 149");
    expect(text).toMatch(/espanhol e em inglês/);
    expect(text).not.toMatch(/fala portugu|atendemos em portugu|atendimento em portugu|em portugu[eê]s e/i);
  });

  it("declares identical hreflang on the English, Spanish and Portuguese pages and in the sitemap", () => {
    const want = {
      "en-US": PT_FREELANCE_GUIDE_EN_PATH,
      "es-US": PT_FREELANCE_GUIDE_ES_PATH,
      "pt-BR": PT_FREELANCE_GUIDE_PATH,
      "x-default": PT_FREELANCE_GUIDE_EN_PATH,
    };
    expect(metadata.alternates?.languages).toEqual(want);
    expect(metadata.alternates?.canonical).toBe(PT_FREELANCE_GUIDE_PATH);
    for (const locale of ["en", "es"] as const) {
      const guide = getGuides(locale).find((g) => g.id === "freelance-vs-post-agency-guide")!;
      expect(getGuideAlternates(guide)).toEqual(want);
    }
    const entry = sitemap().find((e) => e.url.endsWith(PT_FREELANCE_GUIDE_PATH))!;
    expect(entry).toBeDefined();
    expect(entry.alternates?.languages).toEqual(
      Object.fromEntries(Object.entries(want).map(([k, v]) => [k, `https://estebanmorenomedia.com${v}`])),
    );
    expect(metadata.openGraph).toMatchObject({ locale: "pt_BR" });
  });

  it("is linked from the Spanish and English twins", () => {
    for (const locale of ["en", "es"] as const) {
      const guide = getGuides(locale).find((g) => g.id === "freelance-vs-post-agency-guide")!;
      const body = guide.sections.flatMap((s) => s.paragraphs).join(" ");
      expect(body).toContain(`](${PT_FREELANCE_GUIDE_PATH})`);
    }
  });

  it("serves lang pt-BR from its own root layout", () => {
    const layout = readFileSync(path.join(root, "app/(portuguese)/layout.tsx"), "utf8");
    expect(layout).toContain('<html lang="pt-BR"');
  });

  it("is registered in the freeze ledger with the GSC evidence and a follow-up date, and watched", () => {
    const freeze = JSON.parse(readFileSync(path.join(root, "config/indexable-inventory-freeze.json"), "utf8"));
    const added = freeze.approvedAdditions.find((a: { url: string[] }) => a.url.includes(PT_FREELANCE_GUIDE_PATH));
    expect(added).toBeDefined();
    expect(added.demandEvidence).toContain("16 impressions");
    expect(added.demandEvidence).toContain("47.6");
    expect(added.demandEvidence).toContain("2026-12-07");
    expect(added.followUpDate).toBe("2027-01-07");
    const watch = readFileSync(path.join(root, "scripts/search-console-index-watch.mjs"), "utf8");
    expect(watch).toContain(`https://estebanmorenomedia.com${PT_FREELANCE_GUIDE_PATH}`);
  });
});
