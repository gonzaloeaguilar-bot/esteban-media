import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import ReelsEditorFtlPage from "../(english)/services/reels-editor-fort-lauderdale/page";
import VideoProductionFtlPage from "../(english)/services/video-production-fort-lauderdale/page";
import ShortFormMiamiPage from "../(english)/services/short-form-video-editor-miami/page";

import { caseStudyPairs } from "@/lib/case-studies";
import { googleReviewSnapshot } from "@/lib/client-reviews";
import { PORTFOLIO_ITEMS } from "@/lib/portfolio";

describe("proof blocks on three money pages", () => {
  const pages = [
    {
      path: "/services/reels-editor-fort-lauderdale",
      render: () => renderToStaticMarkup(React.createElement(ReelsEditorFtlPage)),
    },
    {
      path: "/services/video-production-fort-lauderdale",
      render: () => renderToStaticMarkup(React.createElement(VideoProductionFtlPage)),
    },
    {
      path: "/services/short-form-video-editor-miami",
      render: () => renderToStaticMarkup(React.createElement(ShortFormMiamiPage)),
    },
  ];

  it.each(pages)("$path server-renders the review band in HTML", ({ render }) => {
    const html = render();
    expect(html).toContain("em-revband");
    expect(html).toContain("public reviews on Google");
    // The count comes from the live snapshot (pnpm reviews:sync), so it is
    // read from there; a literal here broke on every sync.
    expect(html).toContain(`${googleReviewSnapshot.reviewCount} public reviews on Google`);
    expect(html).toContain("Real client feedback, verified on Google.");
  });

  it.each(pages)("$path renders venue proof line with only verified locations/venues", ({ render }) => {
    const html = render();
    expect(html).toContain("Where Esteban has filmed or edited for:");
    // No unworked venue in the proof line (see the Port Everglades note below).
    expect(html).not.toMatch(/Port Everglades in Fort Lauderdale \(/);

    // Collect all valid venue names and locations from portfolio and case-studies
    const validNames = new Set<string>();

    for (const item of PORTFOLIO_ITEMS) {
      if (item.title) validNames.add(item.title);
      if (item.location) validNames.add(item.location);
    }

    for (const study of caseStudyPairs) {
      if (study.en.client) validNames.add(study.en.client);
      if (study.en.location) validNames.add(study.en.location);
    }

    // Specific verified places used across the pages:
    // - Fort Lauderdale Auto Sales / Fort Lauderdale Auto Sales
    // Port Everglades was removed on 2026-11-26: it only "existed" because the
    // old Banacol copy mentioned it in a generic South Florida paragraph.
    // Esteban never filmed there, so the venue line claimed work that was not
    // done. The substring check below could not tell a venue from a mention.
    // - Healthy Smile Miami
    // - Bar Door Monkey / Bar Door Monkey Miami
    // - Caro Sells Miami
    const expectedVenues = [
      "Fort Lauderdale Auto Sales",
      "Healthy Smile Miami",
      "Bar Door Monkey",
      "Caro Sells Miami",
    ];

    // Verify each expected venue appears in either PORTFOLIO_ITEMS or case-studies
    for (const venue of expectedVenues) {
      const existsInSource =
        PORTFOLIO_ITEMS.some((p) => p.title.includes(venue) || (p.location && p.location.includes(venue))) ||
        caseStudyPairs.some(
          (cs) =>
            cs.en.client.includes(venue) ||
            (cs.en.location && cs.en.location.includes(venue)) ||
            cs.en.summary.includes(venue) ||
            (cs.en.answer && cs.en.answer.text.includes(venue)) ||
            cs.en.title.includes(venue) ||
            (cs.en.sections && cs.en.sections.some((s) => s.paragraphs.some((p) => p.includes(venue)))),
        );
      expect(existsInSource, `Venue ${venue} must exist in lib/portfolio.ts or lib/case-studies.ts`).toBe(true);
    }
  });

  it("strictly omits aggregateRating and review schema markup", () => {
    for (const { render: renderPage } of pages) {
      const html = renderPage();
      expect(html).not.toContain("aggregateRating");
      expect(html).not.toMatch(/"@type"\s*:\s*"Review"/);
    }
  });
});
