import { describe, expect, it } from "vitest";

import { buildSpanishNicheMetadata } from "../../components/spanish-niche-page";
import { buildPageMetadata } from "../../lib/site-metadata";
import { site, socialImage } from "../../lib/site";

describe("complete page metadata", () => {
  it("keeps canonical, Open Graph, and Twitter fields page-specific", () => {
    const metadata = buildPageMetadata({
      title: "Service Areas",
      description: "A focused description.",
      path: "/areas",
      locale: "en",
    });

    expect(metadata).toMatchObject({
      title: "Service Areas",
      description: "A focused description.",
      alternates: {
        canonical: "/areas",
      },
      openGraph: {
        title: `Service Areas | ${site.name}`,
        description: "A focused description.",
        url: "https://estebanmorenomedia.com/areas",
        locale: "en_US",
        images: [socialImage],
      },
      twitter: {
        title: `Service Areas | ${site.name}`,
        description: "A focused description.",
        images: [socialImage.url],
      },
    });
  });

  it("gives Spanish niche pages matching Open Graph and Twitter metadata", () => {
    const metadata = buildSpanishNicheMetadata("videografo-en-miami");

    expect(metadata).toMatchObject({
      title: "Videógrafo en Miami",
      alternates: {
        canonical: "/es/videografo-en-miami",
        languages: {
          "es-US": "/es/videografo-en-miami",
        },
      },
      openGraph: {
        title: `Videógrafo en Miami | ${site.name}`,
        url: "https://estebanmorenomedia.com/es/videografo-en-miami",
      },
      twitter: {
        title: `Videógrafo en Miami | ${site.name}`,
      },
    });
  });

  it("pairs the Pembroke Pines small-business pages with reciprocal hreflang", () => {
    const metadata = buildSpanishNicheMetadata(
      "video-para-pequenos-negocios-pembroke-pines",
    );

    expect(metadata.alternates).toMatchObject({
      canonical: "/es/video-para-pequenos-negocios-pembroke-pines",
      languages: {
        "en-US": "/services/small-business-video-pembroke-pines",
        "es-US": "/es/video-para-pequenos-negocios-pembroke-pines",
        "x-default": "/services/small-business-video-pembroke-pines",
      },
    });
  });

  it("verifies restaurant promo video editing metadata and snippet CTR criteria", async () => {
    const { metadata } = await import(
      "../(english)/services/restaurant-promo-video-editing-miami/page"
    );

    // Over 60 characters with the brand suffix, so it renders unbranded (fix 12).
    expect(metadata.title).toEqual({
      absolute: "Restaurant Videographer & Promo Video Editing Miami | From $375",
    });
    expect(metadata.description).toBe(
      "Miami restaurant videographer and promo edits from $375. Send food or dining-room footage for scoped reels, captions, and social cuts. See published work.",
    );
    expect(metadata.description).toContain("from $375");
    expect(metadata.description?.length).toBeGreaterThanOrEqual(120);
    expect(metadata.description?.length).toBeLessThanOrEqual(160);
    expect(metadata.description?.toLowerCase()).toContain(
      "miami restaurant videographer",
    );
    expect(metadata.alternates?.canonical).toBe(
      "/services/restaurant-promo-video-editing-miami",
    );
    expect(metadata.alternates?.languages).toMatchObject({
      "en-US": "/services/restaurant-promo-video-editing-miami",
      "es-US": "/es/edicion-de-video-promocional-para-restaurantes-miami",
      "x-default": "/services/restaurant-promo-video-editing-miami",
    });
  });

  it("verifies TikTok ad video editor metadata and snippet CTR criteria", async () => {
    const { metadata } = await import(
      "../(english)/services/tiktok-ad-video-editor-miami/page"
    );

    expect(metadata.title).toBe("TikTok Ad Video Editor Miami");
    expect(metadata.description).toBe(
      "TikTok ad video editor in Miami, working from your footage: 3-second hooks, captions, safe-zone framing and paid-social cuts. Spanish-first, English available.",
    );
    expect(metadata.description?.length).toBeGreaterThanOrEqual(120);
    expect(metadata.description?.length).toBeLessThanOrEqual(160);
    expect(metadata.description?.toLowerCase()).toContain(
      "tiktok ad video editor in miami",
    );
    expect(metadata.alternates?.canonical).toBe(
      "/services/tiktok-ad-video-editor-miami",
    );
    // The Spanish twin 301s to /es/editor-de-video-corto-para-redes-miami since
    // the 2026-11-26 prune follow-up, so the hreflang pair dissolves.
    expect(
      (metadata.alternates?.languages as Record<string, string> | undefined)?.["es-US"],
    ).toBeUndefined();
  });

  it("verifies Spanish restaurant video metadata and snippet CTR criteria", () => {
    const metadata = buildSpanishNicheMetadata(
      "video-para-restaurantes-miami",
    );

    expect(metadata.title).toBe("Video para Restaurantes en Miami");
    expect(metadata.description).toBe(
      "Edición de Reels y videos promocionales para restaurantes de Miami y South Florida: platos estrella, ambiente del salón y promociones. Atención en español.",
    );
    expect(metadata.description?.length).toBeGreaterThanOrEqual(70);
    expect(metadata.description?.length).toBeLessThanOrEqual(160);
    expect(metadata.alternates?.canonical).toBe(
      "/es/video-para-restaurantes-miami",
    );
  });

  it("makes the ranking Miami short-video result explicit about service, language, and starting price", () => {
    const metadata = buildSpanishNicheMetadata(
      "editor-de-video-corto-para-redes-miami",
    );

    expect(metadata.title).toBe("Editor de Videos Cortos Miami | $100"); // 2026-12-16: Arranque back to $100 at the owner's request
    // 2026-12-13 (gap #8): the snippet adds "en español" and "con precio publicado".
    expect(metadata.description).toBe(
      "Envía tus clips a un editor de videos cortos en Miami y recibe Reels, TikToks y Shorts subtitulados. En español, desde $100 por video, con precio publicado.",
    );
    expect(metadata.description?.length).toBeGreaterThanOrEqual(120);
    expect(metadata.description?.length).toBeLessThanOrEqual(160);
    expect(metadata.alternates?.canonical).toBe(
      "/es/editor-de-video-corto-para-redes-miami",
    );
  });

  it("verifies desk recommendations page metadata and self-canonical", async () => {
    const { metadata } = await import(
      "../(english)/desk-recommendations/page"
    );

    expect(metadata.title).toBe("Shared desk recommendations");
    expect(metadata.description).toBe(
      "Shared, real-use recommendations from Esteban and Gonzalo for production and desk work.",
    );
    expect(metadata.alternates?.canonical).toBe("/desk-recommendations");
    expect(metadata.openGraph?.url).toBe(
      "https://estebanmorenomedia.com/desk-recommendations",
    );
  });

  it("verifies Miami brand video production metadata and snippet CTR criteria", async () => {
    const { metadata } = await import(
      "../(english)/services/brand-video-production-miami/page"
    );

    expect(metadata.title).toEqual({
      absolute: "Brand Video Production Miami | From $650",
    });
    expect(metadata.description).toBe(
      "Brand story videos, founder interviews, and company films in Miami. Filming on location from $650 half day, editing from $100. Bilingual EN/ES.",
    );
    expect(metadata.description?.toLowerCase()).not.toContain("studio");
    expect(metadata.description?.length).toBeGreaterThanOrEqual(120);
    expect(metadata.description?.length).toBeLessThanOrEqual(160);
    expect(metadata.alternates?.canonical).toBe(
      "/services/brand-video-production-miami",
    );
  });

  it("verifies /services metadata includes city, published starting prices, and bilingual cue for CTR", async () => {
    const { metadata } = await import("../(english)/services/page");

    // 2026-12-13 (gap #9): brand searches land here at pos 24, so the title names
    // the brand, the city and the price; the snippet adds raw footage and published prices.
    expect(metadata.title).toEqual({
      absolute: "Esteban Moreno Media Services: Fort Lauderdale, from $100",
    });
    expect(metadata.description).toBe(
      "Short-form video editing from $100, filming from $650 with raw footage included, and websites in Fort Lauderdale & Miami. Bilingual EN/ES, published prices.",
    );
    expect(metadata.description?.length).toBeGreaterThanOrEqual(120);
    expect(metadata.description?.length).toBeLessThanOrEqual(160);
    expect(metadata.alternates?.canonical).toBe("/services");
  });
});
