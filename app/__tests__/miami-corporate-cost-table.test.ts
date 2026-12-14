import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { GuideDetailPage } from "@/components/guide-pages";
import { getGuideBySlug } from "@/lib/guides";
import { FILMING_RATES, PRICING_BANDS, SHORT_FORM, usd } from "@/lib/pricing";

describe("Miami corporate video cost breakdown table", () => {
  it("renders the server-side cost breakdown table on the English corporate cost guide", () => {
    const guide = getGuideBySlug("en", "corporate-video-production-cost-miami");
    expect(guide).toBeDefined();
    const html = renderToStaticMarkup(
      React.createElement(GuideDetailPage, { guide: guide! }),
    );
    expect(html).toContain("Miami corporate video production cost breakdown");
    expect(html).toContain(`From ${usd(SHORT_FORM.perVideoFrom)} / video`);
    expect(html).toContain(
      `${usd(PRICING_BANDS.corporate.baseMin)}–${usd(PRICING_BANDS.corporate.baseMax)}`,
    );
    expect(html).toContain(usd(FILMING_RATES.halfDay));
    expect(html).toContain(usd(FILMING_RATES.fullDay));
    expect(html).toContain("How to compare this table with a full-crew Miami production agency");
  });

  it("renders the Spanish cost breakdown table on the Spanish corporate cost guide", () => {
    const guide = getGuideBySlug(
      "es",
      "cuanto-cuesta-la-produccion-de-video-corporativo-miami",
    );
    expect(guide).toBeDefined();
    const html = renderToStaticMarkup(
      React.createElement(GuideDetailPage, { guide: guide! }),
    );
    expect(html).toContain(
      "Desglose de costos de producción de video corporativo en Miami",
    );
    expect(html).toContain(`Desde ${usd(SHORT_FORM.perVideoFrom)} / video`);
  });

  it("does not render the Miami corporate cost table on unrelated guides", () => {
    const other = getGuideBySlug(
      "en",
      "record-video-with-iphone-for-professional-editing",
    );
    expect(other).toBeDefined();
    const html = renderToStaticMarkup(
      React.createElement(GuideDetailPage, { guide: other! }),
    );
    expect(html).not.toContain("miami-corporate-cost-breakdown");
  });
});
