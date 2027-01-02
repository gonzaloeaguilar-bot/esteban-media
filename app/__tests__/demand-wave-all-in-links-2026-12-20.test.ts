import { describe, expect, it } from "vitest";

import { priorityLinksFor } from "@/lib/priority-links";

describe("demand-wave 2026-12-20: All-In / Todo Incluido contextual links", () => {
  const enSources = [
    "/guides/best-caption-styles-for-instagram-reels",
    "/guides/fastest-way-to-send-large-video-files-to-editor",
    "/guides/video-editor-vs-videographer",
  ];

  const esSources = [
    "/es/guias/mejores-estilos-de-subtitulos-para-reels",
    "/es/guias/editor-de-video-vs-videografo",
    "/es/calculadora-de-ritmo-de-video",
  ];

  it("links /pricing/all-in from high-impression English guides", () => {
    for (const source of enSources) {
      const hrefs = priorityLinksFor(source).map((l) => l.href);
      expect(hrefs, source).toContain("/pricing/all-in");
    }
  });

  it("links /es/precios/todo-incluido from high-impression Spanish guides with EN/ES parity", () => {
    for (const source of esSources) {
      const hrefs = priorityLinksFor(source).map((l) => l.href);
      expect(hrefs, source).toContain("/es/precios/todo-incluido");
    }
    expect(esSources).toHaveLength(enSources.length);
  });
});
