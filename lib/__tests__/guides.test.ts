import { describe, expect, it } from "vitest";

import {
  buildGuideMetadata,
  buildGuideStructuredData,
  buildGuidesIndexMetadata,
  buildGuidesIndexStructuredData,
  getGuideAlternates,
  getGuidePath,
  getGuides,
  getGuideSupportLinks,
  guidePolicyNotes,
  guidesIndexCopy,
} from "../guides";
import { site } from "../site";
import { shouldDropBrandSuffix } from "../site-metadata";
import { PACKAGE_PRICES, PRICING_BANDS, REAL_ESTATE_PLANS, REAL_ESTATE_PLAN_TERMS, SHORT_FORM, usd } from "../pricing";
import { REAL_ESTATE_MEDIA } from "../services-config";

const countWords = (text: string) => text
  .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
  .trim()
  .split(/\s+/)
  .filter(Boolean).length;

describe("bilingual practical guides", () => {
  it.each(["en", "es"] as const)("keeps %s niche cost answers concise, linked, and tied to published figures", (locale) => {
    const ids = ["restaurant-video-cost-guide", "real-estate-video-cost-guide"];
    const guides = getGuides(locale).filter(({ id }) => ids.includes(id));
    expect(guides).toHaveLength(ids.length);

    for (const guide of guides) {
      expect(guide.sections.length).toBeGreaterThanOrEqual(4);
      expect(guide.sections.length).toBeLessThanOrEqual(5);
      for (const section of guide.sections) {
        expect(section.heading).toMatch(/\?$/);
        const words = countWords([...section.paragraphs, ...(section.bullets ?? [])].join(" "));
        expect(words, `${guide.slug}: ${section.heading}`).toBeGreaterThanOrEqual(100);
        expect(words, `${guide.slug}: ${section.heading}`).toBeLessThanOrEqual(180);
      }
      expect(guide.faqs!.length).toBeGreaterThanOrEqual(4);
      expect(guide.faqs!.length).toBeLessThanOrEqual(5);
      for (const faq of guide.faqs!) expect(countWords(faq.answer)).toBeLessThan(60);
      const text = JSON.stringify(guide);
      expect(text).toContain(locale === "es" ? "](/es/calculadora)" : "](/calculator)");
      expect(text).toContain(locale === "es" ? "](/es/contacto)" : "](/contact)");
    }

    const restaurant = JSON.stringify(guides.find(({ id }) => id === "restaurant-video-cost-guide"));
    expect(restaurant).toContain(locale === "es" ? "](/es/edicion-de-video-promocional-para-restaurantes-miami)" : "](/services/restaurant-promo-video-editing-miami)");
    for (const id of ["arranque", "crecimiento", "presencia-local"] as const) {
      const price = PACKAGE_PRICES[id];
      expect(price.kind).toBe("from");
      if (price.kind === "from") expect(restaurant).toContain(usd(price.amount));
    }
    // Short-form is priced like Starter (2026-10-08): the calculator line quotes the weekly rate.
    for (const text of [restaurant]) {
      for (const o of SHORT_FORM.weekly) expect(text).toContain(usd(o.pricePerWeek));
      expect(text).toContain(usd(PRICING_BANDS["on-location"].baseMin));
      expect(text).toContain(usd(PRICING_BANDS["on-location"].baseMax));
    }

    const realEstate = guides.find(({ id }) => id === "real-estate-video-cost-guide")!;
    const text = JSON.stringify(realEstate);
    expect(text).toContain(usd(REAL_ESTATE_MEDIA.photography[0].amount!));
    expect(text).not.toMatch(/drone|dron|aerial|aére/i);
    expect(text).toContain(locale === "es" ? "](/es/precios/inmobiliaria)" : "](/pricing/real-estate)");
    // sections[0] is the DM-28 answer-first videography price (2026-10-14).
    expect(realEstate.sections[1].bullets).toEqual(REAL_ESTATE_MEDIA.photography.map((tier) =>
      `${tier.label[locale]}: ${tier.amount === null ? (locale === "es" ? "llama para conversar" : "call to discuss") : usd(tier.amount)}.`,
    ));
    for (const item of [...REAL_ESTATE_MEDIA.addOns.filter(({ id }) => id === "premium-listing-video" || id === "zillow-3d-tour"), ...REAL_ESTATE_MEDIA.fees]) {
      expect(text).toContain(usd(item.amount));
      if ("note" in item && item.note) expect(text.toLowerCase()).toContain(item.note[locale].toLowerCase());
    }
    for (const plan of REAL_ESTATE_PLANS) expect(text).toContain(usd(plan.price));
    expect(text).toContain(`${REAL_ESTATE_PLAN_TERMS.minimumMonths} ${locale === "es" ? "meses" : "months"}`);
    expect(text).toContain(REAL_ESTATE_MEDIA.terms[locale]);
  });

  it.each(["en", "es"] as const)("keeps existing %s cost-guide sections within the reading ceiling", (locale) => {
    for (const guide of getGuides(locale).filter(({ id }) => ["corporate-video-cost-guide", "fort-lauderdale-video-cost-guide"].includes(id))) {
      for (const section of guide.sections) {
        expect(section.heading).toMatch(/\?$/);
        expect(countWords([...section.paragraphs, ...(section.bullets ?? [])].join(" "))).toBeLessThanOrEqual(180);
      }
    }
  });

  it("returns exactly 60 guides for English", () => {
    const guides = getGuides("en");
    expect(guides).toHaveLength(60);
    expect(guides.every((guide) => guide.locale === "en")).toBe(true);
  });

  it("returns exactly 60 guides for Spanish", () => {
    const guides = getGuides("es");
    expect(guides).toHaveLength(60);
    expect(guides.every((guide) => guide.locale === "es")).toBe(true);
  });

  it("publishes complete reciprocal guide pairs", () => {
    const englishGuides = getGuides("en");
    const spanishGuides = getGuides("es");

    expect(englishGuides).toHaveLength(60);
    expect(spanishGuides).toHaveLength(60);
    expect(englishGuides.map(({ id }) => id)).toEqual(
      spanishGuides.map(({ id }) => id),
    );
    expect(new Set(englishGuides.map(({ slug }) => slug))).toHaveLength(60);
    expect(new Set(spanishGuides.map(({ slug }) => slug))).toHaveLength(60);

    for (const guide of [...englishGuides, ...spanishGuides]) {
      expect(guide.answer.length).toBeGreaterThan(60);
      expect(guide.sections.length).toBeGreaterThanOrEqual(1);
      expect(guide.proof.href).toMatch(/^\/(?:es\/portafolio|portfolio|about|es\/sobre-esteban|resources|es\/recursos)\/?/);
      expect(guide.proof.description).toMatch(
        guide.locale === "es"
          ? /no como prueba|no están publicados|no publica|nada publicado confirma/i
          : /not as evidence|not published|does not publish|nothing published confirms/i,
      );
    }
  }, 15000);

  it("builds unique canonical metadata with reciprocal hreflang", () => {
    const allGuides = [...getGuides("en"), ...getGuides("es")];
    const canonicalPaths = allGuides.map(getGuidePath);
    const metadataTitles = allGuides.map(({ metadataTitle }) => metadataTitle);
    const descriptions = allGuides.map(({ description }) => description);

    expect(new Set(canonicalPaths).size).toBe(120);
    expect(new Set(metadataTitles).size).toBe(120);
    expect(new Set(descriptions).size).toBe(120);

    for (const guide of allGuides) {
      const metadata = buildGuideMetadata(guide);
      const alternates = getGuideAlternates(guide);

      // The caption guide's title carries the observed query phrase whole (63
      // characters, 2026-12-07); the page title then renders alone, without the
      // brand suffix (shouldDropBrandSuffix), so it is held to 64, not 60 + brand.
      const rendered = shouldDropBrandSuffix(guide.metadataTitle)
        ? guide.metadataTitle
        : `${guide.metadataTitle} | ${site.name}`;
      expect(rendered.length).toBeLessThanOrEqual(
        guide.id === "caption-styles-reels-guide" && guide.locale === "en" ? 64 : 60,
      );
      expect(metadata.alternates).toEqual({
        canonical: getGuidePath(guide),
        languages: alternates,
      });
      expect(alternates["en-US"]).toMatch(/^\/guides\//);
      expect(alternates["es-US"]).toMatch(/^\/es\/guias\//);
      expect(alternates["x-default"]).toBe(alternates["en-US"]);
    }

    for (const copy of Object.values(guidesIndexCopy)) {
      expect(`${copy.metadataTitle} | ${site.name}`.length).toBeLessThanOrEqual(
        60,
      );
    }

    expect(buildGuidesIndexMetadata("en").alternates).toEqual({
      canonical: "/guides",
      languages: {
        "en-US": "/guides",
        "es-US": "/es/guias",
        "x-default": "/guides",
      },
    });
    expect(buildGuidesIndexMetadata("es").alternates).toEqual({
      canonical: "/es/guias",
      languages: {
        "en-US": "/guides",
        "es-US": "/es/guias",
        "x-default": "/guides",
      },
    });
  });

  it("targets Miami video production cost intent with truthful metadata", () => {
    const guide = getGuides("en").find(
      ({ id }) => id === "corporate-video-cost-guide",
    );

    expect(guide).toMatchObject({
      slug: "corporate-video-production-cost-miami",
      metadataTitle: "Miami Corporate Video Cost Guide",
      description:
        "Learn what a Miami corporate video quote needs to cover, from filming and editing to deliverables and review terms, before you compare budgets.",
    });
    expect(buildGuideMetadata(guide!).title).toBe(
      "Miami Corporate Video Cost Guide",
    );
  });

  it("answers the observed caption-readability query in the served title and snippet", () => {
    const guide = getGuides("en").find(
      ({ id }) => id === "caption-styles-reels-guide",
    );

    expect(guide).toMatchObject({
      slug: "best-caption-styles-for-instagram-reels",
      metadataTitle: "How Do You Style Captions for Better Readability on Reels?",
      metaDescription:
        "Style Instagram Reel captions for better readability: heavy sans-serif, two short lines, in the safe area. Free safe-zone template and a restaurant example.",
    });
    expect(buildGuideMetadata(guide!).description).toBe(guide!.metaDescription);
    expect(guide!.answer).toContain("style captions for better readability on Instagram Reels");
    expect(guide!.answer).toContain("full sentences");
    const body = guide!.sections.flatMap(({ paragraphs }) => paragraphs).join(" ");
    expect(body).toContain("(/instagram-tiktok-youtube-shorts-safe-zone-template)");
  });

  it("hands event buyers from the Miami cost guide to the existing corporate-event service", () => {
    const guide = getGuides("en").find(({ id }) => id === "corporate-video-cost-guide")!;
    const body = guide.sections.flatMap(({ paragraphs }) => paragraphs).join(" ");

    expect(body).toContain("[corporate event videography in Miami](/services/corporate-event-videographer-miami)");
    expect(body).toContain("does not promise a fixed event package");
  });

  it("labels every article as general guidance without implying a private policy", () => {
    const corpus = JSON.stringify({
      guides: [...getGuides("en"), ...getGuides("es")],
      indexes: guidesIndexCopy,
      supportLinks: {
        en: getGuideSupportLinks("en"),
        es: getGuideSupportLinks("es"),
      },
    });
    const unsupportedClaims = [
      /Esteban (?:reviews|reviewed).*files/i,
      /Esteban(?:'s|’s) (?:workflow|process|delivery)/i,
      /published (?:workflow|process)/i,
      /flujo (?:de trabajo )?publicado/i,
      /review link/i,
      /enlace de revisión/i,
      /timestamped notes/i,
      /notas con marcas de tiempo/i,
      /files? before (?:the )?scope/i,
      /archivos? antes de (?:definir )?el alcance/i,
      /delivers? final exports/i,
      /entrega (?:los )?exportes finales/i,
      /captions, pacing, color/i,
      /subtítulos, el ritmo, el color/i,
      /send the goal, date, location/i,
      /envía la meta, fecha, locación/i,
    ];

    for (const claim of unsupportedClaims) {
      expect(corpus).not.toMatch(claim);
    }

    expect(guidePolicyNotes.en).toContain(
      "not Esteban Moreno Media policy",
    );
    expect(guidePolicyNotes.es).toContain(
      "no una política de Esteban Moreno Media",
    );
  });

  it("adds visible-page-aligned breadcrumb data and FAQ schema only where visible", () => {
    for (const guide of [...getGuides("en"), ...getGuides("es")]) {
      const structuredData = buildGuideStructuredData(guide);
      const graph = structuredData["@graph"];
      const breadcrumbs = graph.find(
        (node) => node["@type"] === "BreadcrumbList",
      );

      if (!breadcrumbs || !("itemListElement" in breadcrumbs)) {
        throw new Error(`Missing breadcrumbs for ${getGuidePath(guide)}`);
      }

      expect(graph[0]).toMatchObject({
        "@type": "WebPage",
        url: `https://estebanmorenomedia.com${getGuidePath(guide)}`,
        name: guide.title,
      });
      expect(breadcrumbs?.itemListElement).toHaveLength(3);
      expect(breadcrumbs?.itemListElement.at(-1)).toMatchObject({
        name: guide.title,
        item: `https://estebanmorenomedia.com${getGuidePath(guide)}`,
      });
      expect(JSON.stringify(structuredData).includes("FAQPage")).toBe(
        Boolean(guide.faqs?.length),
      );
      expect(graph.some((node) => node["@type"] === "Article")).toBe(true);
    }

    for (const locale of ["en", "es"] as const) {
      const breadcrumbs = buildGuidesIndexStructuredData(locale)["@graph"].find(
        (node) => node["@type"] === "BreadcrumbList",
      );

      if (!breadcrumbs || !("itemListElement" in breadcrumbs)) {
        throw new Error(`Missing ${locale} guide index breadcrumbs`);
      }

      expect(breadcrumbs.itemListElement).toHaveLength(2);
    }
  });

  it("links each locale to editing services, portfolio proof, and contact", () => {
    for (const locale of ["en", "es"] as const) {
      const hrefs = getGuideSupportLinks(locale).map(({ href }) => href);

      expect(hrefs).toHaveLength(9);
      expect(hrefs.some((href) => href.includes("thumbnail") || href.includes("miniatura"))).toBe(true);
      expect(hrefs.some((href) => href.includes("servic"))).toBe(true);
      expect(hrefs.some((href) => href.includes("precios") || href.includes("pricing"))).toBe(true);
      expect(
        hrefs.some(
          (href) => href.includes("portfolio") || href.includes("portafolio"),
        ),
      ).toBe(true);
      expect(
        hrefs.some(
          (href) => href.includes("contact") || href.includes("contacto"),
        ),
      ).toBe(true);
    }
  });

  it("rebuilds product photography cost guide with real scope, visible FAQ, Article schema, portfolio proof, and conversion paths", () => {
    const esGuide = getGuides("es").find(
      (g) => g.slug === "cuanto-cuesta-la-fotografia-de-producto",
    );
    expect(esGuide).toBeDefined();
    if (!esGuide) return;

    // Real scope & variables
    const prose = JSON.stringify(esGuide.sections);
    expect(prose).toMatch(/SKUs|productos/i);
    expect(prose).toMatch(/ángulos/i);
    expect(prose).toMatch(/catálogo|estilo de vida|lifestyle/i);
    expect(prose).toMatch(/retoque/i);
    expect(prose).toMatch(/licencias|uso/i);

    // Visible FAQs & Schema alignment
    expect(esGuide.faqs?.length).toBeGreaterThanOrEqual(3);
    const structuredData = buildGuideStructuredData(esGuide);
    const faqNode = structuredData["@graph"].find(
      (node) => node["@type"] === "FAQPage",
    );
    expect(faqNode).toBeDefined();

    // Portfolio proof accurately credited
    expect(esGuide.proof.href).toBe("/es/portafolio/my-dler");
    expect(esGuide.proof.description).toMatch(/nada publicado confirma/i);

    // Conversion path links
    expect(prose).toContain("/es/calculadora");
    expect(prose).toContain("/es/contacto");

    // Owner-authorized starting price (2026-08-28, docs/pricing-basis.md):
    // "Desde $280 por sesión" is a floor, never a closed quote.
    expect(esGuide.answer).toContain("parten desde $500 por sesión");
    expect(esGuide.answer).toContain("no existe una tarifa única cerrada");
    // Market figures stay framed as market context, and the direct reference
    // is explicitly attributed to Esteban Moreno Media as a starting price.
    expect(prose).toMatch(/mercado/i);
    expect(prose).toContain("parten desde $500 por sesión");
    expect(prose).toContain("Es un precio inicial, nunca una cifra cerrada");
    expect(prose).toMatch(/Esteban Moreno Media/);
  });

  it("deepens the caption-styles guide pair with FAQPage schema for GSC-backed demand", () => {
    const enGuide = getGuides("en").find(
      (g) => g.slug === "best-caption-styles-for-instagram-reels",
    );
    const esGuide = getGuides("es").find(
      (g) => g.slug === "mejores-estilos-de-subtitulos-para-reels",
    );

    expect(enGuide).toBeDefined();
    expect(esGuide).toBeDefined();
    if (!enGuide || !esGuide) return;

    expect(enGuide.sections).toHaveLength(4);
    // Round 6 (2026-10-14): the Spanish guide gained "¿Cómo hacer subtítulos
    // para Reels?" and two FAQs (automatic subtitles, fonts) from autocomplete.
    expect(esGuide.sections).toHaveLength(4);
    // Caption styles guide: both EN and ES have 5 FAQs, restoring parity and covering autocomplete/FAQ intent
    expect(enGuide.faqs).toHaveLength(5);
    expect(esGuide.faqs).toHaveLength(5);

    const enProse = JSON.stringify(enGuide.sections);
    const esProse = JSON.stringify(esGuide.sections);
    expect(enProse).toContain("How do you choose a caption style for the viewing context?");
    expect(enProse).toContain("How do you balance word highlighting with readability?");
    expect(enProse).toContain("/services/restaurant-promo-video-editing-miami");
    expect(esProse).toContain("¿Cómo se elige el estilo según cómo se verá el video?");
    expect(esProse).toContain("¿Cómo se resalta sin perder legibilidad?");
    expect(esProse).toContain("/es/reels-para-negocios-miami");

    for (const guide of [enGuide, esGuide]) {
      const structuredData = buildGuideStructuredData(guide);
      const faqNode = structuredData["@graph"].find(
        (
          node,
        ): node is {
          "@type": string;
          "@id": string;
          mainEntity: {
            "@type": string;
            name: string;
            acceptedAnswer: { "@type": string; text: string };
          }[];
        } => node["@type"] === "FAQPage" && "mainEntity" in node,
      );
      expect(faqNode).toBeDefined();
      expect(faqNode?.["@id"]).toBe(
        `https://estebanmorenomedia.com${getGuidePath(guide)}#faq`,
      );
      expect(faqNode?.mainEntity).toEqual(
        guide.faqs?.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      );
    }
  });

  it("deepens the editor-vs-videographer guide pair with quote-decision guidance", () => {
    const enGuide = getGuides("en").find(
      (g) => g.slug === "video-editor-vs-videographer",
    );
    const esGuide = getGuides("es").find(
      (g) => g.slug === "editor-de-video-vs-videografo",
    );

    expect(enGuide).toBeDefined();
    expect(esGuide).toBeDefined();
    if (!enGuide || !esGuide) return;

    // +1 each: the definition-first "What is a videographer?" section (round 2, 2026-10-14).
    // +1 each: "freelance videographer or production company?" (DM-25, 2026-10-14).
    // +1 each: an event decision section anchored to the published Diana & Jack scope.
    expect(enGuide.sections).toHaveLength(13);
    expect(esGuide.sections).toHaveLength(11);
    expect(enGuide.sections[0].heading).toBe("What is a videographer?");
    expect(esGuide.sections[0].heading).toBe("¿Qué es un videógrafo y para qué sirve?");
    expect(enGuide.faqs).toHaveLength(7);
    expect(esGuide.faqs).toHaveLength(6);

    const enProse = JSON.stringify(enGuide.sections);
    const esProse = JSON.stringify(esGuide.sections);

    expect(enProse).toContain(
      "What decision brief should you write before requesting a quote?",
    );
    expect(enProse).toContain("Editing-first: existing footage");
    expect(enProse).toContain("Filming-first: location");
    expect(enProse).toContain(
      "How does the state of your raw footage change the role you should hire?",
    );
    expect(enProse).toContain("Good editor handoff: clear speech");
    expect(enGuide.faqs?.map((faq) => faq.question)).toContain(
      "How do I know if my existing footage is enough for editing?",
    );
    expect(enProse).toContain("/services/short-form-video-editor-miami");
    expect(enProse).toContain("/services/corporate-event-videographer-miami");
    expect(enProse).toContain("For an event, do you need a videographer, an editor, or both?");
    expect(enProse).toContain("It is a wedding, not a Miami corporate-event case study");
    expect(enProse).toContain("/portfolio/diana-jack");

    expect(esProse).toContain(
      "¿Qué brief sencillo conviene escribir antes de pedir una cotización?",
    );
    expect(esProse).toContain("Primero edición: material existente");
    expect(esProse).toContain("Primero grabación: locación");
    expect(esProse).toContain("/es/editor-de-video-corto-para-redes-miami");
    expect(esProse).toContain("/es/editor-de-reels-fort-lauderdale");
    expect(esProse).toContain("/es/produccion-de-video-fort-lauderdale");
    expect(esProse).toContain("Para un evento, ¿necesitas videógrafo, editor o ambos?");
    expect(esProse).toContain("Es una boda, no un caso de evento corporativo en Miami");
    expect(esProse).toContain("/es/portafolio/diana-jack");

    for (const guide of [enGuide, esGuide]) {
      const structuredData = buildGuideStructuredData(guide);
      const faqNode = structuredData["@graph"].find(
        (
          node,
        ): node is {
          "@type": string;
          "@id": string;
          mainEntity: {
            "@type": string;
            name: string;
            acceptedAnswer: { "@type": string; text: string };
          }[];
        } => node["@type"] === "FAQPage" && "mainEntity" in node,
      );
      expect(faqNode).toBeDefined();
      expect(faqNode?.["@id"]).toBe(
        `https://estebanmorenomedia.com${getGuidePath(guide)}#faq`,
      );
      expect(faqNode?.mainEntity).toEqual(
        guide.faqs?.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      );
    }
  });

  it("deepens the AI video editing vs human editor guide pair with FAQPage schema and contextual links", () => {
    const enGuide = getGuides("en").find(
      (g) => g.slug === "ai-video-editing-vs-human-editor",
    );
    const esGuide = getGuides("es").find(
      (g) => g.slug === "edicion-de-video-con-ia-vs-editor-profesional",
    );

    expect(enGuide).toBeDefined();
    expect(esGuide).toBeDefined();
    if (!enGuide || !esGuide) return;

    // 2026-12-06 (owner order): rewritten to answer "Should I use AI to make my
    // own videos or hire someone?" answer-first, with published prices only.
    // 2026-12-15: + "Where do AI editing tools still get it wrong?" (sourced failure modes).
    expect(enGuide.sections).toHaveLength(7);
    expect(esGuide.sections).toHaveLength(7);
    expect(enGuide.faqs).toHaveLength(5);
    expect(esGuide.faqs).toHaveLength(5);

    const enProse = JSON.stringify(enGuide.sections);
    const esProse = JSON.stringify(esGuide.sections);

    expect(enGuide.answer.startsWith("Use AI tools yourself when")).toBe(true);
    expect(esGuide.answer.startsWith("Usa herramientas de IA tú mismo cuando")).toBe(true);
    expect(enProse).toContain("When is doing it yourself enough?");
    expect(enProse).toContain("When is it worth hiring someone?");
    expect(enProse).toContain("/case-studies/ai-edit-prep-reel");
    expect(enProse).toContain("/guides/local-editor-vs-fiverr-vs-agency-miami");
    expect(enProse).toContain("/guides/video-editor-vs-videographer");
    expect(enProse).toContain("/services/reels-editor-fort-lauderdale");
    expect(enProse).toContain("/services/social-media-management-fort-lauderdale-miami");
    expect(enProse).toContain("/real-estate");

    expect(esProse).toContain("¿Cuándo basta con hacerlo tú mismo?");
    expect(esProse).toContain("¿Cuándo conviene contratar a alguien?");
    expect(esProse).toContain("/es/guias/editor-de-video-vs-videografo");
    expect(esProse).toContain("/es/guias/editor-local-vs-fiverr-vs-agencia-miami");
    expect(esProse).toContain("/es/casos-de-estudio/ai-edit-prep-reel");
    expect(esProse).toContain("/es/guias/editor-local-vs-fiverr-vs-agencia-miami");
    expect(esProse).toContain("/es/editor-de-reels-fort-lauderdale");
    expect(esProse).toContain("/es/manejo-de-redes-sociales-fort-lauderdale-miami");
    expect(esProse).toContain("/es/bienes-raices");

    for (const guide of [enGuide, esGuide]) {
      const structuredData = buildGuideStructuredData(guide);
      const faqNode = structuredData["@graph"].find(
        (
          node,
        ): node is {
          "@type": string;
          "@id": string;
          mainEntity: {
            "@type": string;
            name: string;
            acceptedAnswer: { "@type": string; text: string };
          }[];
        } => node["@type"] === "FAQPage" && "mainEntity" in node,
      );
      expect(faqNode).toBeDefined();
      expect(faqNode?.["@id"]).toBe(
        `https://estebanmorenomedia.com${getGuidePath(guide)}#faq`,
      );
      expect(faqNode?.mainEntity).toEqual(
        guide.faqs?.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      );
    }
  });

  it("deepens the remote vs local video editing guide pair with FAQPage schema and contextual links", () => {
    const enGuide = getGuides("en").find(
      (g) => g.slug === "remote-vs-local-video-editing",
    );
    const esGuide = getGuides("es").find(
      (g) => g.slug === "edicion-remota-vs-estudio-local",
    );

    expect(enGuide).toBeDefined();
    expect(esGuide).toBeDefined();
    if (!enGuide || !esGuide) return;

    expect(enGuide.sections).toHaveLength(4);
    expect(esGuide.sections).toHaveLength(4);
    expect(enGuide.faqs).toHaveLength(4);
    expect(esGuide.faqs).toHaveLength(4);

    const enProse = JSON.stringify(enGuide.sections);
    const esProse = JSON.stringify(esGuide.sections);

    expect(enProse).toContain(
      "Why can remote editing remove studio overhead?",
    );
    expect(enProse).toContain(
      "How do project-based post-production and studio day rates compare?",
    );
    expect(enProse).toContain(
      "Which collaboration tools and review workflows suit remote teams?",
    );
    expect(enProse).toContain(
      "When is a local studio required, and when does remote editing fit?",
    );
    expect(enProse).toContain("/services/short-form-video-editor-miami");
    expect(enProse).toContain("/guides/fastest-way-to-send-large-video-files-to-editor");
    expect(enProse).toContain("/portfolio/homeowners");
    expect(enProse).toContain("/case-studies/homeowners");
    expect(enProse).toContain("/services");
    expect(enProse).toContain("/guides/write-a-useful-video-brief");
    expect(enProse).toContain("/guides/video-editor-vs-videographer");
    expect(enProse).toContain("/assessment");
    expect(enProse).toContain("/contact");

    expect(esProse).toContain(
      "¿Por qué la edición remota puede reducir costos fijos?",
    );
    expect(esProse).toContain(
      "¿Cómo se comparan los paquetes de edición y las tarifas por jornada de estudio?",
    );
    expect(esProse).toContain(
      "¿Qué herramientas y flujos de revisión sirven a equipos remotos?",
    );
    expect(esProse).toContain(
      "¿Cuándo se necesita un estudio local y cuándo conviene la edición remota?",
    );
    expect(esProse).toContain("/es/editor-de-video-corto-para-redes-miami");
    expect(esProse).toContain("/es/guias/como-enviar-archivos-pesados-de-video-para-edicion");
    expect(esProse).toContain("/es/portafolio/homeowners");
    expect(esProse).toContain("/es/casos-de-estudio/homeowners");
    expect(esProse).toContain("/es/servicios");
    expect(esProse).toContain("/es/guias/como-escribir-un-brief-util-de-video");
    expect(esProse).toContain("/es/guias/editor-de-video-vs-videografo");
    expect(esProse).toContain("/es/evaluacion");
    expect(esProse).toContain("/es/contacto");

    for (const guide of [enGuide, esGuide]) {
      const structuredData = buildGuideStructuredData(guide);
      const faqNode = structuredData["@graph"].find(
        (
          node,
        ): node is {
          "@type": string;
          "@id": string;
          mainEntity: {
            "@type": string;
            name: string;
            acceptedAnswer: { "@type": string; text: string };
          }[];
        } => node["@type"] === "FAQPage" && "mainEntity" in node,
      );
      expect(faqNode).toBeDefined();
      expect(faqNode?.["@id"]).toBe(
        `https://estebanmorenomedia.com${getGuidePath(guide)}#faq`,
      );
      expect(faqNode?.mainEntity).toEqual(
        guide.faqs?.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      );
    }
  });
});
