import type React from "react";
import Link from "next/link";

import { contentDateFor, isoDay, updatedLabel } from "@/lib/content-dates";
import { absoluteUrl } from "@/lib/site";

type Locale = "en" | "es";

/**
 * Visible hub and money-page links and the "Updated" date, at the foot of the home page.
 *
 * Links only, no explainer text: the explainers live on the hubs (guides,
 * pricing, the Miami short-form editor page), which is where an answer engine
 * should land. They used to be reachable from the home only through the footer
 * or a collapsed panel (SEO/GEO audit 2026-10-14, item 8).
 *
 * The date is the newest git commit that touched what this page renders from,
 * the same source as the sitemap lastmod (lib/content-dates.ts). When it cannot
 * be dated (no git history) the line and the JSON-LD dateModified are both
 * omitted rather than invented.
 */
const HUBS: Record<Locale, { href: string; label: string }[]> = {
  en: [
    { href: "/guides", label: "Video guides" },
    { href: "/pricing", label: "Pricing" },
    { href: "/services/video-production-company-fort-lauderdale", label: "Video production company in Fort Lauderdale" },
    { href: "/services/reels-editor-fort-lauderdale", label: "Reels editor in Fort Lauderdale" },
    { href: "/services/short-form-video-editor-miami", label: "Short-form video editor in Miami" },
    // Gap #16 (2026-12-13): 57 of 145 AI citations landed on the home page, so
    // the money pages it did not link to get a descriptive link here.
    { href: "/services/reels-editor-miami", label: "Reels editor in Miami" },
    { href: "/services/corporate-event-videographer-fort-lauderdale", label: "Event videographer in Fort Lauderdale" },
    { href: "/services/private-party-videographer-south-florida", label: "Private party and celebration video" },
    { href: "/real-estate", label: "Real estate video and photos" },
    { href: "/services/drone-videography-fort-lauderdale", label: "Drone videography in Fort Lauderdale" },
    { href: "/services/quinceanera-and-small-business-video-hialeah", label: "Quinceañera and small-business video in Hialeah" },
    // GEO/AEO plan (2026-12-14): Perplexity names Esteban first for social media
    // management and AI-written answers cite the home page most, but Google AI Mode
    // did not name him for these. The home linked neither page.
    { href: "/services/social-media-management-fort-lauderdale-miami", label: "Social media management in Fort Lauderdale and Miami" },
    { href: "/services/ai-commercial-video-reels-miami", label: "AI video ads in Miami" },
  ],
  // Art direction pass 3 (2026-12-14): these were raw lowercase search
  // phrases ("editor de reels Fort Lauderdale"); now sentence-case labels.
  // Same hrefs, so the internal-link graph is unchanged.
  es: [
    { href: "/es/guias", label: "Guías de video" },
    { href: "/es/precios", label: "Precios" },
    { href: "/es/editor-de-video-corto-para-redes-miami", label: "Editor de video corto en Miami" },
    { href: "/es/editor-de-reels-fort-lauderdale", label: "Editor de Reels en Fort Lauderdale" },
    { href: "/es/produccion-de-video-fort-lauderdale", label: "Editor de video en Fort Lauderdale" },
    { href: "/es/editor-de-reels-miami", label: "Editor de Reels en Miami" },
    { href: "/es/eventos", label: "Video para eventos en Florida" },
    { href: "/es/video-para-quinceaneras-y-negocios-hialeah", label: "Video de quinceañera en Hialeah" },
    // Plan GEO y AEO (2026-12-14): Google IA no nombró a Esteban para redes sociales en
    // español con precio ni para videos de bienes raíces en Miami en español.
    { href: "/es/manejo-de-redes-sociales-fort-lauderdale-miami", label: "Manejo de redes sociales en Fort Lauderdale y Miami" },
    { href: "/es/bienes-raices", label: "Videos para agentes de bienes raíces en español" },
    { href: "/es/reels-comerciales-con-ia-miami", label: "Anuncios en video con IA en Miami" },
  ],
};

const FOLD_LABEL: Record<Locale, string> = {
  en: "Guides, pricing and services by city",
  es: "Guías, precios y servicios por ciudad",
};

/**
 * Art direction pass 3 (2026-12-14): the hub links sat open as a column of ten
 * underlined links after the closing contact block (about 1/3 of a phone
 * screen). They now sit under one native <details> row: still in the served
 * HTML for crawlers and answer engines, one tap away for people.
 */
export function HomeClosingLinks({ locale, children }: { locale: Locale; children?: React.ReactNode }) {
  const path = locale === "es" ? "/es" : "/";
  const modified = contentDateFor(path);
  const webPage = modified
    ? {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${absoluteUrl(path)}#webpage`,
        url: absoluteUrl(path),
        inLanguage: locale === "es" ? "es-US" : "en-US",
        dateModified: isoDay(modified),
      }
    : null;

  return (
    <>
      <details className="em-close__fold">
        <summary>
          <span>{FOLD_LABEL[locale]}</span>
          <span className="em-close__fold-mark" aria-hidden="true">+</span>
        </summary>
        {children}
        <nav className="em-close__hubs" aria-label={locale === "es" ? "Guías y precios" : "Guides and pricing"}>
          {HUBS[locale].map((hub) => (
            <Link key={hub.href} href={hub.href}>
              {hub.label}
            </Link>
          ))}
        </nav>
      </details>
      {modified ? (
        <>
          <p className="em-close__updated">
            <time dateTime={isoDay(modified)}>{updatedLabel(modified, locale)}</time>
          </p>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
        </>
      ) : null}
    </>
  );
}
