import { describe, expect, it } from "vitest";

import { getGuideBySlug, buildGuideMetadata } from "@/lib/guides";
import { FILMING_RATES, SHORT_FORM, usd } from "@/lib/pricing";

// 2026-12-14: pages ranking on page 1 with 0 clicks (GSC 90d to 2026-12-11) that the
// 2026-12-13 snippet wave (#1007) did not touch. Each snippet answers the query itself.
const TARGETS = [
  ["en", "fastest-way-to-send-large-video-files-to-editor", "Fastest Way to Send Large Video Files"],
  ["es", "como-enviar-archivos-pesados-de-video-para-edicion", "Cómo enviar videos pesados a un editor"],
  ["en", "video-production-rfp-template-miami", "Free Video Production RFP Template, Miami"],
  ["es", "plantilla-brief-rfp-produccion-video-miami", "Plantilla gratis de RFP de video, Miami"],
  ["en", "video-editor-vs-videographer", "Video Editor vs Videographer: Who to Hire"],
  ["es", "editor-de-video-vs-videografo", "Editor de video o videógrafo: a quién contratar"],
  ["en", "how-many-reels-should-a-restaurant-post-per-week", "How Many Reels a Week for a Restaurant?"],
  ["es", "cuantos-reels-debe-publicar-un-restaurante-por-semana", "¿Cuántos reels por semana para un restaurante?"],
] as const;

describe("page-1 zero-click snippet rewrites (2026-12-14)", () => {
  for (const [locale, slug, title] of TARGETS) {
    it(`${locale} ${slug}`, () => {
      const guide = getGuideBySlug(locale, slug);
      expect(guide, slug).toBeTruthy();
      expect(guide!.metadataTitle).toBe(title);
      expect(title.length).toBeLessThanOrEqual(60);
      const description = String(buildGuideMetadata(guide!).description);
      expect(description.length).toBeLessThanOrEqual(160);
      expect(description.length).toBeGreaterThan(110);
    });
  }

  it("quotes the editor and videographer prices from lib/pricing.ts", () => {
    for (const [locale, slug] of [["en", "video-editor-vs-videographer"], ["es", "editor-de-video-vs-videografo"]] as const) {
      const d = String(buildGuideMetadata(getGuideBySlug(locale, slug)!).description);
      expect(d).toContain(usd(SHORT_FORM.perVideoFrom));
      expect(d).toContain(usd(FILMING_RATES.halfDay));
    }
  });
});
