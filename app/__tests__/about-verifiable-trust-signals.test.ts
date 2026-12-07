import * as React from "react";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

import AboutPage from "../(english)/about/page";
import SpanishAboutPage from "../(spanish)/es/sobre-esteban/page";
import { localBusinessEntityJsonLd, personEntityJsonLd } from "@/lib/entity-schema";
import { googleReviewSnapshot } from "@/lib/client-reviews";
import { site } from "@/lib/site";

beforeAll(() => vi.stubGlobal("React", React));
afterAll(() => vi.unstubAllGlobals());

/**
 * Perplexity (2026-11-30) called the reviews "self-reported" because it could
 * not open the Google profile, read the business as one person, and read
 * "founded 2025" as "new". These assertions keep the answers in the raw HTML.
 */
const pages = [
  { name: "/about", render: () => renderToStaticMarkup(React.createElement(AboutPage)), experience: "8+ years", team: "Who works on your project?", studio: "small, AI-first studio" },
  { name: "/es/sobre-esteban", render: () => renderToStaticMarkup(React.createElement(SpanishAboutPage)), experience: "más de 8 años", team: "¿Quién trabaja en tu proyecto?", studio: "estudio pequeño que trabaja con IA" },
];

describe("About pages carry verifiable trust signals", () => {
  for (const page of pages) {
    it(`${page.name} links the Google profile, shows the team and the experience`, () => {
      const html = page.render();
      // Followable links to the review source, not just a number.
      expect(html).toContain(`href="${site.googleBusinessProfile}"`);
      expect(html).toContain(`href="${site.googleReviewsPage.replace(/&/g, "&amp;")}"`);
      expect(html).toContain(site.googlePlaceId);
      expect(html).toContain(`${googleReviewSnapshot.reviewCount}`);
      // Team section with the drone partner.
      expect(html).toContain(page.team);
      expect(html).toContain(page.studio);
      expect(html).toContain("FAA Part 107");
      // Experience vs studio-name date.
      expect(html).toContain(page.experience);
      expect(html).toContain("2025");
      // Third-party corroboration in the HTML, not only in JSON-LD.
      for (const url of [site.yelp, site.clutch, site.theManifest, site.sortlist, site.bbb, site.manta]) {
        expect(html).toContain(`href="${url}"`);
      }
      // Wording the owner ruled out.
      // Visible text only: the Upwork profile URL itself contains "/freelancers/".
      const lower = html.replace(/<[^>]+>/g, " ").toLowerCase();
      for (const banned of ["one-person", "one person business", "solo videographer", "freelancer", "10 years", "10+ years", "10 años"]) {
        expect(lower).not.toContain(banned);
      }
      expect(html).not.toContain("aggregateRating");
    });
  }

  it("dates the studio name to 2025 and keeps person and business profiles apart", () => {
    expect(localBusinessEntityJsonLd.foundingDate).toBe("2025");
    expect(personEntityJsonLd.description).toContain("8+ years");
    for (const url of [site.sortlist, site.manta, site.bbb, site.eventective, site.chamberOfCommerce, site.productionHelp]) {
      expect(localBusinessEntityJsonLd.sameAs).toContain(url);
      expect(personEntityJsonLd.sameAs).not.toContain(url);
    }
    // Owner, 2026-12-01: the marketplace profiles in Esteban's name also
    // corroborate the business, so they sit on both entities.
    for (const url of [site.upwork, site.contra, site.fiverr]) {
      expect(personEntityJsonLd.sameAs).toContain(url);
      expect(localBusinessEntityJsonLd.sameAs).toContain(url);
    }
  });
});
