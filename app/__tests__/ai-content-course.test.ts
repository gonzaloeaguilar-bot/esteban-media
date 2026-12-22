import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import sitemap from "@/app/sitemap";
import { aiContentCourseJsonLd } from "@/components/ai-content-course-page";
import { englishGroups, spanishGroups } from "@/components/site-footer-client";
import { COURSE_EN, COURSE_ES, COURSE_PATHS, COURSE_TEASER, type CourseContent } from "@/lib/ai-content-course";
import { pairedLanguageRoutes } from "@/lib/language-routes";
import { COURSE_AI_CONTENT, courseLaunchPriceText, usd } from "@/lib/pricing";
import { languageAlternates } from "@/lib/spanish-site";

import PageEn from "../(english)/ai-content-course/page";
import PageEs from "../(spanish)/es/curso-de-contenido-con-ia/page";

/**
 * AI content course waitlist (owner-requested 2026-12-13). The course does not
 * exist yet: the pages must never sell it as available, never put an Offer in
 * schema, and never invent modules, durations, dates or student numbers.
 */
beforeAll(() => vi.stubGlobal("React", React));
afterAll(() => vi.unstubAllGlobals());

const PAGES = [
  ["en", PageEn, COURSE_EN],
  ["es", PageEs, COURSE_ES],
] as const;

const allText = (c: CourseContent) =>
  [
    c.metaTitle,
    c.metaDescription,
    c.h1,
    c.lead,
    c.status,
    c.coverAnswer,
    ...c.cover.flatMap((i) => [i.title, i.body]),
    c.projectHeading,
    c.projectAnswer,
    c.projectBody,
    c.launchLine,
    c.priceAnswer,
    c.priceDetail,
    ...c.faqs.flatMap((f) => [f.question, f.answer]),
  ].join("\n");

// The one owner-stated date (Esteban's email, 2026-12-20): a target opening
// of Jan 3, 2027, conditional on payment and delivery being proven first.
// It is not an invented date, so the no-dates guard below strips it first.
const OWNER_TARGET_DATE = /January 3, 2027|3 de enero de 2027/g;

describe("AI content course: waitlist, not a sale", () => {
  it("price is owner-stated and the status is waitlist", () => {
    expect(COURSE_AI_CONTENT).toMatchObject({ price: 10, status: "waitlist" });
    expect(courseLaunchPriceText("es")).toBe(`US${usd(10)} al lanzamiento`);
    expect(courseLaunchPriceText("en")).toBe(`${usd(10)} at launch`);
  });

  for (const [locale, Page, c] of PAGES) {
    const html = renderToStaticMarkup(React.createElement(Page));

    it(`${locale}: shows the launch price, the waitlist CTAs and no checkout`, () => {
      expect(html).toContain(courseLaunchPriceText(locale));
      expect(html).toContain("https://wa.me/13054974478?text=");
      expect(html).toContain(encodeURIComponent(c.whatsappMessage));
      expect(html).toContain("mailto:info@estebanmorenomedia.com");
      expect(html).not.toMatch(/stripe|checkout|buy\.stripe/i);
      expect(html).not.toMatch(/Comprar ahora|Buy now|Enroll now|Inscríbete ya/i);
    });

    it(`${locale}: every link and button carries data-cta`, () => {
      const anchors = html.match(/<a\b[^>]*>/g) ?? [];
      const ctas = anchors.filter((a) => /wa\.me|mailto:|data-cta/.test(a));
      expect(ctas.length).toBeGreaterThanOrEqual(6);
      for (const a of anchors.filter((x) => /wa\.me|mailto:/.test(x))) expect(a).toContain("data-cta=");
      for (const b of html.match(/<button\b[^>]*>/g) ?? []) expect(b).toContain("data-cta=");
    });

    it(`${locale}: uses Esteban's real AI work, captioned as his`, () => {
      expect(html).toContain("/case-studies/dupont-ai-commercial.mp4");
      expect(html).toContain("/case-studies/ai-edit-prep-reel.mp4");
      expect(c.heroCaption).toMatch(locale === "es" ? /no de un alumno/ : /not a student/);
    });

    it(`${locale}: invents no modules, durations, dates, testimonials or counts`, () => {
      const text = allText(c).replace(OWNER_TARGET_DATE, "");
      expect(text).not.toMatch(/\b\d+\s*(m[oó]dulos?|modules?|lecciones|lessons|horas|hours|alumnos|students|estudiantes)\b/i);
      expect(text).not.toMatch(/testimon|reseña|review/i);
      expect(text).not.toMatch(/\b(20\d\d|enero|febrero|january|february)\b/i);
      expect(text).not.toMatch(/disponible ya|available now|on sale now/i);
    });

    it(`${locale}: names Operación 5 Marcas, the MODELO CTA and the conditional Jan 3 target`, () => {
      expect(html).toContain("Operación 5 Marcas");
      expect(html).toContain("MODELO");
      expect(html).toContain(locale === "es" ? "15 días" : "15 days");
      expect(html).toContain(locale === "es" ? "5 marcas" : "5 different brands");
      expect(c.launchLine).toMatch(locale === "es" ? /3 de enero de 2027/ : /January 3, 2027/);
      expect(c.launchLine).toMatch(locale === "es" ? /solo si el pago y la entrega/ : /only if payment and delivery/);
      for (const link of c.projectLinks) {
        expect(html).toContain(link.href);
        expect(html).toContain(`data-cta="${link.cta}"`);
      }
      expect(c.projectLinks.map((l) => l.href)).toEqual([
        "https://www.instagram.com/reel/DhMDu23gEhm/",
        "https://www.tiktok.com/@estebanmorenomedia/video/7721532715455089951",
        "https://youtube.com/shorts/AUrQ4K5pFrU",
      ]);
    });

    it(`${locale}: schema has a Course without offers and the visible FAQ`, () => {
      const graph = aiContentCourseJsonLd(locale)["@graph"] as Record<string, unknown>[];
      const course = graph.find((n) => n["@type"] === "Course");
      expect(course).toBeDefined();
      expect(course).not.toHaveProperty("offers");
      expect(JSON.stringify(graph)).not.toMatch(/"Offer"|availability|aggregateRating/);
      const faq = graph.find((n) => n["@type"] === "FAQPage") as { mainEntity: { name: string }[] };
      expect(faq.mainEntity.map((q) => q.name)).toEqual(c.faqs.map((f) => f.question));
      for (const f of c.faqs) expect(html).toContain(f.question.replace(/'/g, "&#x27;"));
    });

    it(`${locale}: metadata fits the snippet budgets`, () => {
      expect(c.metaTitle.length + " | Esteban Moreno Media".length).toBeLessThanOrEqual(60);
      expect(c.metaDescription.length).toBeLessThanOrEqual(160);
      expect(c.h1.split(/\s+/).length).toBeLessThanOrEqual(7);
    });
  }

  it("the five FAQ topics are covered in both languages", () => {
    expect(COURSE_ES.faqs).toHaveLength(5);
    expect(COURSE_EN.faqs).toHaveLength(5);
    expect(COURSE_ES.faqs[1].answer).toMatch(/^Pronto\./);
    expect(COURSE_EN.faqs[1].answer).toMatch(/^Soon\./);
  });

  it("is an indexable hreflang pair, in the sitemap and the footer", () => {
    const urls = sitemap().map((e) => new URL(e.url).pathname);
    expect(urls).toContain(COURSE_PATHS.en);
    expect(urls).toContain(COURSE_PATHS.es);
    expect(pairedLanguageRoutes[COURSE_PATHS.en]).toBe(COURSE_PATHS.es);
    expect(languageAlternates[COURSE_PATHS.es]).toMatchObject({ "en-US": COURSE_PATHS.en, "es-US": COURSE_PATHS.es });
    expect(englishGroups.flatMap((g) => g.items.map((l) => l.href))).toContain(COURSE_PATHS.en);
    expect(spanishGroups.flatMap((g) => g.items.map((l) => l.href))).toContain(COURSE_PATHS.es);
  });

  it("the teaser copy reads the launch price from pricing", () => {
    expect(COURSE_TEASER.es.body).toContain(courseLaunchPriceText("es"));
    expect(COURSE_TEASER.en.body).toContain(courseLaunchPriceText("en"));
  });
});
