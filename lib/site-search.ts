// Everything the site search can reach. Built from the same data the pages are
// built from, never typed by hand, so a page cannot exist without being
// findable (and a finder row cannot point at a page that does not exist).
//
// Coverage (fixed 2026-12-24, after a live check found "DuPont", "real
// estate" and "estate" returned nothing): the curated rows below are only
// the top layer. Under them, every URL the sitemap publishes gets an entry
// in its own locale, and the content libraries the sitemap itself is built
// from (case studies, guides, portfolio watch pages, Spanish niche pages)
// supply the title, summary and keywords for their pages — including client
// names, so a client that appears in a case study is searchable by name.
// The sitemap is the inventory: a page that enters the sitemap enters the
// search, and a consolidated (noindex) page leaves both.
//
// Matching is the rail kit's (vendor/rail-kit/find.ts): case- and
// accent-insensitive substring per term, so "Dupon" and "Dupo" match
// "DuPont" as long as the word is in the index — which is what this file
// guarantees.

import type { RailFinderEntry } from "@/vendor/rail-kit/RailFinder";

import sitemap from "@/app/sitemap";
import { getCaseStudies, getCaseStudyPath } from "@/lib/case-studies";
import { growthSystems } from "@/lib/growth-systems";
import { getGuidePath, getGuides } from "@/lib/guides";
import { packageAnchor, packagesFor, type Locale } from "@/lib/packages";
import {
  getPortfolioWatchCopy,
  getPortfolioWatchItems,
  getPortfolioWatchPath,
} from "@/lib/portfolio-watch";
import { spanishNichePages } from "@/lib/spanish-site";

const CORE: Record<Locale, { id: string; title: string; href: string; keywords?: string[] }[]> = {
  es: [
    { id: "inicio", title: "Inicio", href: "/es" },
    { id: "paquetes", title: "Paquetes y precios", href: "/es/precios", keywords: ["precio", "cuanto cuesta", "tarifa", "cotizar"] },
    { id: "portafolio", title: "Portafolio", href: "/es/portafolio", keywords: ["trabajos", "videos", "ejemplos"] },
    { id: "casos", title: "Casos de estudio", href: "/es/casos-de-estudio" },
    { id: "servicios", title: "Servicios", href: "/es/servicios" },
    { id: "areas", title: "Áreas de servicio", href: "/es/areas", keywords: ["broward", "miami", "fort lauderdale"] },
    { id: "guias", title: "Guías prácticas de video", href: "/es/guias" },
    { id: "calculadora", title: "Calculadora de presupuesto", href: "/es/calculadora", keywords: ["presupuesto", "costo"] },
    { id: "sobre", title: "Sobre Esteban", href: "/es/sobre-esteban" },
    { id: "contacto", title: "Contacto", href: "/es/contacto", keywords: ["whatsapp", "llamar", "email"] },
  ],
  en: [
    { id: "home", title: "Home", href: "/" },
    { id: "packages", title: "Packages & prices", href: "/pricing", keywords: ["price", "cost", "rates", "quote"] },
    { id: "portfolio", title: "Portfolio", href: "/portfolio", keywords: ["work", "videos", "examples"] },
    { id: "cases", title: "Case studies", href: "/case-studies" },
    { id: "services", title: "Services", href: "/services" },
    { id: "areas", title: "Service areas", href: "/areas", keywords: ["broward", "miami", "fort lauderdale"] },
    { id: "guides", title: "Video guides", href: "/guides" },
    { id: "calculator", title: "Budget calculator", href: "/calculator", keywords: ["budget", "cost"] },
    { id: "about", title: "About Esteban", href: "/about" },
    { id: "contact", title: "Contact", href: "/contact", keywords: ["whatsapp", "call", "email"] },
  ],
};

/** Words from a URL path: every segment, split on dashes, so the words a
 * visitor would type for that page ("real estate" for /pricing/real-estate)
 * are in its keywords even where no library supplies a richer title. */
function pathWords(path: string): string[] {
  return path
    .split("/")
    .flatMap((segment) => segment.split("-"))
    .map((word) => word.trim().toLowerCase())
    .filter((word) => word.length > 1);
}

/** A readable title from a path, used only where no content library
 * publishes a title for the page. */
function titleFromPath(path: string): string {
  const segments = path.split("/").filter(Boolean);
  const last = segments[segments.length - 1] ?? "";
  const words = last.split("-").filter(Boolean);
  if (words.length === 0) return path;
  return words
    .map((word) => (word.length <= 2 ? word : word[0].toUpperCase() + word.slice(1)))
    .join(" ");
}

/** Section label for a sitemap-derived row, by path shape and locale. */
function sectionFor(path: string, es: boolean): string {
  if (path.startsWith("/case-studies") || path.startsWith("/es/casos-de-estudio")) {
    return es ? "Casos de estudio" : "Case studies";
  }
  if (path.startsWith("/guides") || path.startsWith("/es/guias")) {
    return es ? "Guías" : "Guides";
  }
  if (path.startsWith("/portfolio") || path.startsWith("/es/portafolio")) {
    return es ? "Portafolio" : "Portfolio";
  }
  if (path.startsWith("/pricing") || path.startsWith("/es/precios")) {
    return es ? "Paquetes" : "Packages";
  }
  if (path.startsWith("/services")) return es ? "Servicios" : "Services";
  if (path.startsWith("/es/")) return "Servicios por nicho y zona";
  return es ? "Sitio" : "Site";
}

/** Every sitemap URL that belongs to this locale. The sitemap already
 * excludes consolidated/noindex paths, so the search excludes them too. */
function sitemapPathsFor(locale: Locale): string[] {
  const es = locale === "es";
  return sitemap()
    .map((entry) => new URL(entry.url).pathname.replace(/\/$/, "") || "/")
    .filter((path) => (es ? path === "/es" || path.startsWith("/es/") : !(path === "/es" || path.startsWith("/es/"))));
}

export function searchEntries(locale: Locale): RailFinderEntry[] {
  const es = locale === "es";
  const home = es ? "/es" : "/";
  const out: RailFinderEntry[] = CORE[locale].map((c) => ({
    ...c,
    section: es ? "Sitio" : "Site",
  }));

  for (const pkg of packagesFor(locale)) {
    out.push({
      id: `pkg-${pkg.id}`,
      title: `${es ? "Paquete" : "Package"} ${pkg.name}`,
      summary: pkg.subtitle,
      href: `${home}#${packageAnchor(pkg.id)}`,
      section: es ? "Paquetes" : "Packages",
      keywords: [pkg.need.title, ...pkg.includes],
    });
  }

  for (const system of growthSystems) {
    out.push({
      id: `sys-${system.slug}`,
      title: es ? system.spanishTitle : system.title,
      href: es ? `/es/${system.spanishSlug}` : `/services/${system.slug}`,
      section: es ? "Sistemas digitales" : "Digital systems",
    });
  }

  if (es) {
    for (const page of spanishNichePages) {
      out.push({
        id: `nicho-${page.slug}`,
        title: page.title,
        summary: page.description,
        href: `/es/${page.slug}`,
        section: "Servicios por nicho y zona",
        keywords: [page.h1, page.lead, page.keyword, page.location],
      });
    }
  }

  // Case studies, both locales: the client name is a keyword and part of
  // the summary, so "DuPont" finds the DuPont International Realty case.
  for (const study of getCaseStudies(locale)) {
    out.push({
      id: `caso-${study.id}`,
      title: study.title,
      summary: study.summary,
      href: getCaseStudyPath(study),
      section: es ? "Casos de estudio" : "Case studies",
      keywords: [
        study.client,
        study.role,
        study.deliverables,
        study.location ?? "",
        study.answer.question,
        study.answer.text,
        ...study.sections.map((section) => section.heading),
      ],
    });
  }

  // Guides, both locales: title, description and the answer-first lead.
  for (const guide of getGuides(locale)) {
    out.push({
      id: `guia-${guide.id}`,
      title: guide.title,
      summary: guide.description,
      href: getGuidePath(guide),
      section: es ? "Guías" : "Guides",
      keywords: [
        guide.eyebrow,
        guide.answer,
        ...guide.sections.map((section) => section.heading),
      ],
    });
  }

  // Portfolio watch pages, both locales.
  for (const item of getPortfolioWatchItems()) {
    const copy = getPortfolioWatchCopy(item, locale);
    out.push({
      id: `obra-${item.id}`,
      title: copy.title,
      summary: copy.summary,
      href: getPortfolioWatchPath(item.id, locale),
      section: es ? "Portafolio" : "Portfolio",
      keywords: [copy.categoryTitle, copy.credits, copy.brandAnswer?.heading ?? ""],
    });
  }

  // Coverage layer: any sitemap page the rich layers above did not already
  // cover still gets a row, titled and keyworded from its own path, so no
  // published page is unfindable.
  const covered = new Set(out.map((entry) => entry.href.split("#")[0]));
  for (const path of sitemapPathsFor(locale)) {
    if (covered.has(path)) continue;
    covered.add(path);
    out.push({
      id: `pagina-${path.replace(/[^a-z0-9]+/gi, "-")}`,
      title: titleFromPath(path),
      href: path,
      section: sectionFor(path, es),
      keywords: pathWords(path),
    });
  }

  return out;
}
