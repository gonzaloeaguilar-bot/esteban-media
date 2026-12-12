import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import Page from "@/app/(english)/services/reels-editor-fort-lauderdale/page";

// 2026-12-12: "editor de reels fort lauderdale" (Spanish) lands on this English page
// at pos 9.3 while the Spanish twin sits at pos 63. The hero offers the Spanish page.
describe("Fort Lauderdale Reels page offers its Spanish twin in the hero", () => {
  it("renders a tracked, hreflang-marked link to /es/editor-de-reels-fort-lauderdale", () => {
    const html = renderToStaticMarkup(React.createElement(Page));
    expect(html).toContain('href="/es/editor-de-reels-fort-lauderdale"');
    expect(html).toMatch(/hreflang="es-US"/i);
    expect(html).toContain("¿Prefieres en español?");
    expect(html).toContain('data-cta="geo_service_spanish_version_reels-editor-fort-lauderdale"');
  });
});
