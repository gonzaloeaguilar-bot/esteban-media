import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import SpanishShortFormPage from "../(spanish)/es/editor-de-video-corto-para-redes-miami/page";
import { buildSpanishNicheMetadata } from "@/components/spanish-niche-page";
import { SHORT_FORM, usd } from "@/lib/pricing";

describe("Spanish short-form Miami CTR answer (2026-12-05)", () => {
  it("matches the ranking query with a specific, bounded search result", () => {
    const metadata = buildSpanishNicheMetadata("editor-de-video-corto-para-redes-miami");

    expect(metadata.title).toBe(
      `Editor de Videos Cortos Miami | ${usd(SHORT_FORM.perVideoFrom)}`,
    );
    expect(metadata.description).toBe(
      `Editor de videos cortos en Miami: envías tus clips y recibes Reels, TikToks y Shorts con subtítulos legibles, en español. Edición remota desde ${usd(SHORT_FORM.perVideoFrom)} por video.`,
    );
    expect(metadata.description?.length).toBeLessThanOrEqual(160);
    expect(metadata.alternates?.canonical).toBe(
      "/es/editor-de-video-corto-para-redes-miami",
    );
  });

  it("server-renders the same decision before the visitor has to scroll", () => {
    const html = renderToStaticMarkup(React.createElement(SpanishShortFormPage));

    expect(html).toContain(
      "Editor de videos cortos en Miami para Reels, TikToks y YouTube Shorts.",
    );
    expect(html).toContain("La edición remota en español empieza desde");
    expect(html).toContain(`${usd(SHORT_FORM.perVideoFrom)} por video; la grabación nueva se cotiza por separado cuando hace falta.`);
  });
});
