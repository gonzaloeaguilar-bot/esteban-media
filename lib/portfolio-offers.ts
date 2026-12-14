/**
 * "What would this cost me?" next to each portfolio piece (2026-12-14).
 *
 * GA4 90d: /portfolio is the second page where visitors tap contact (20 of 68
 * contact_click), after the home page. Each item gets the starting price of the
 * service that matches the work shown, and a WhatsApp link that names the piece.
 * Every figure reads from lib/pricing.ts; work with no published price (the
 * animation and narrative pieces) says it is quoted per project instead of
 * inventing a number.
 */
import {
  CHATBOT_PRICE,
  DICTATED_PRICES_2026_12_03,
  FILMING_RATES,
  LANDING_PAGE_PRICE,
  PACKAGE_PRICES,
  PRICING_BANDS,
  RESTAURANT_PROMO,
  SHORT_FORM,
  WEDDING_PACKAGES,
  YOUTUBE_LENGTH_LADDER,
  usd,
} from "@/lib/pricing";
import type { PortfolioItem } from "@/lib/portfolio";
import { whatsappHref } from "@/lib/packages";
import { site } from "@/lib/site";

export type PortfolioOfferLocale = "en" | "es";

export type PortfolioOfferKind =
  | "short-form"
  | "youtube"
  | "content-plan"
  | "website"
  | "chatbot"
  | "restaurant-promo"
  | "filmed-promo"
  | "corporate"
  | "wedding"
  | "quote";

/** One entry per portfolio id; app/__tests__/portfolio-offers.test.ts keeps it complete. */
export const PORTFOLIO_OFFER_KIND: Record<string, PortfolioOfferKind> = {
  "great-reviewer-iphone-18": "youtube",
  "gains-from-geebs-shorts": "short-form",
  "ml-colombia": "content-plan",
  exatlon: "short-form",
  "flas-concierge": "chatbot",
  "gains-from-geebs": "website",
  "caro-sells-miami": "website",
  "dupont-realty-international": "website",
  "great-reviewer-website": "website",
  titanforge: "chatbot",
  "front-line-auto": "chatbot",
  "ai-lead-automation": "chatbot",
  banacol: "corporate",
  "healthy-smile": "filmed-promo",
  "bar-door-monkey": "restaurant-promo",
  "juanchis-burguer": "restaurant-promo",
  portosole: "restaurant-promo",
  "diana-jack": "wedding",
  homeowners: "short-form",
  "my-dler": "quote",
  "la-huelga": "quote",
  "punto-de-giro": "quote",
};

function durationMinutes(item: PortfolioItem): number | null {
  if (item.media.kind !== "youtube" || !item.media.duration) return null;
  const match = item.media.duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return null;
  return Number(match[1] ?? 0) * 60 + Number(match[2] ?? 0) + Number(match[3] ?? 0) / 60;
}

/** The ladder rung for this video's length; the first rung when the length is unknown or short. */
function youtubeRung(item: PortfolioItem) {
  const minutes = durationMinutes(item);
  if (minutes === null) return { rung: YOUTUBE_LENGTH_LADDER[0], matched: false };
  const rung = YOUTUBE_LENGTH_LADDER.find((r) => minutes >= r.minMinutes && minutes < r.maxMinutes);
  return rung ? { rung, matched: true } : { rung: YOUTUBE_LENGTH_LADDER[0], matched: false };
}

/** The short price line shown under the piece, or null when the work is quoted per project. */
export function portfolioOfferPrice(item: PortfolioItem, locale: PortfolioOfferLocale): string {
  const kind = PORTFOLIO_OFFER_KIND[item.id] ?? "quote";
  const es = locale === "es";
  const crecimiento = PACKAGE_PRICES.crecimiento;
  switch (kind) {
    case "short-form":
      return es
        ? `Un video corto como este: desde ${usd(SHORT_FORM.perVideoFrom)} por video`
        : `A short video like this: from ${usd(SHORT_FORM.perVideoFrom)} per video`;
    case "youtube": {
      const { rung, matched } = youtubeRung(item);
      if (matched) {
        return es
          ? `Una edición de YouTube de ${rung.minMinutes} a ${rung.maxMinutes} minutos como esta: ${usd(rung.usd)}`
          : `A ${rung.minMinutes} to ${rung.maxMinutes} minute YouTube edit like this: ${usd(rung.usd)}`;
      }
      return es
        ? `Una edición de YouTube: desde ${usd(rung.usd)}`
        : `A YouTube edit: from ${usd(rung.usd)}`;
    }
    case "content-plan":
      return crecimiento.kind === "from"
        ? es
          ? `Un plan de contenido mensual: desde ${usd(crecimiento.amount)} al mes`
          : `A monthly content plan: from ${usd(crecimiento.amount)} a month`
        : es
          ? "Un plan de contenido mensual: se cotiza por proyecto"
          : "A monthly content plan: quoted per project";
    case "website":
      return es
        ? `Un sitio como este: landing page desde ${usd(LANDING_PAGE_PRICE.from)}, sitio de varias páginas desde ${usd(DICTATED_PRICES_2026_12_03.conversionWebsiteFrom)}`
        : `A site like this: landing page from ${usd(LANDING_PAGE_PRICE.from)}, multi-page site from ${usd(DICTATED_PRICES_2026_12_03.conversionWebsiteFrom)}`;
    case "chatbot":
      return es
        ? `Un chatbot con IA como este: desde ${usd(CHATBOT_PRICE.from)} de configuración`
        : `An AI chatbot like this: from ${usd(CHATBOT_PRICE.from)} setup`;
    case "restaurant-promo":
      return es
        ? `Un video promocional para restaurante: desde ${usd(RESTAURANT_PROMO.from)}`
        : `A restaurant promo video: from ${usd(RESTAURANT_PROMO.from)}`;
    case "filmed-promo":
      return es
        ? `Grabación en tu local desde ${usd(FILMING_RATES.halfDay)} (medio día), edición desde ${usd(SHORT_FORM.perVideoFrom)} por video`
        : `Filming at your location from ${usd(FILMING_RATES.halfDay)} (half day), editing from ${usd(SHORT_FORM.perVideoFrom)} per video`;
    case "corporate":
      return es
        ? `Un video corporativo: desde ${usd(PRICING_BANDS.corporate.baseMin)}`
        : `A corporate video: from ${usd(PRICING_BANDS.corporate.baseMin)}`;
    case "wedding":
      return es
        ? `Una película de boda: desde ${usd(WEDDING_PACKAGES.halfDayFrom)} (medio día)`
        : `A wedding film: from ${usd(WEDDING_PACKAGES.halfDayFrom)} (half day)`;
    case "quote":
    default:
      return es ? "Un proyecto así se cotiza por escrito" : "Work like this is quoted in writing";
  }
}

/** The prefilled WhatsApp message names the piece; the site script adds "(vía X)" on load. */
export function portfolioOfferWhatsapp(title: string, locale: PortfolioOfferLocale): string {
  const text =
    locale === "es"
      ? `Hola Esteban, vi "${title}" en tu portafolio y quiero algo parecido.`
      : `Hi Esteban, I saw "${title}" in your portfolio and I want something similar.`;
  return whatsappHref(site.phone.e164, text);
}
