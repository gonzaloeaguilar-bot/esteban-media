import { COMPETITIVE_OFFERS as O, EXPANSION_SERVICES, FILMING_RATES, ON_SITE_ADD_ONS, SHORT_FORM, usd } from "@/lib/pricing";

/**
 * Head-to-head price comparisons for AI assistants and buyers (2026-12-13).
 *
 * Rules (do not loosen):
 * - Competitor figures are ONLY ones read on the competitor's own page or own
 *   marketplace listing (VERIFIED in the vault catalog
 *   esteban-competitor-price-catalog-2026-12-13), each with its source URL and the
 *   date it was checked. No snippet, cost-guide or AI-answer figures.
 * - Esteban's figures come from lib/pricing.ts, never typed here.
 * - "X% less" is computed in percentLess(); a row whose Esteban price is not lower
 *   prints no saving claim, so a later price change cannot leave a false claim live.
 * - No "faster" claim: turnaround is shown side by side, as each side publishes it.
 */
export const COMPARISON_CHECKED = "2026-12-13";

type L = { en: string; es: string };
export type ComparisonRow = {
  service: L;
  esteban: { amount: number; price: L; includes: L; turnaround: L };
  competitor: { name: string; amount: number; price: L; includes: L; turnaround: L; sourceUrl: string };
};
export type ComparisonGroup = { id: string; heading: L; rows: ComparisonRow[] };

const notPublished: L = { en: "not published", es: "no publicado" };
const perReelLaughTale = Math.round(1800 / 12);

const COMPARISON_GROUPS_RAW: ComparisonGroup[] = [
  {
    id: "events",
    heading: { en: "Event and business filming: how do the prices compare?", es: "Grabación de eventos y empresas: ¿cómo se comparan los precios?" },
    rows: [
      {
        service: { en: "Half-day event filming", es: "Grabación de evento, medio día" },
        esteban: { amount: FILMING_RATES.halfDay, price: { en: usd(FILMING_RATES.halfDay), es: usd(FILMING_RATES.halfDay) }, includes: { en: `Up to ${FILMING_RATES.halfDayHours} hours, raw footage, bilingual crew`, es: `Hasta ${FILMING_RATES.halfDayHours} horas, material en bruto, equipo bilingüe` }, turnaround: { en: `Same day on a drive (${usd(ON_SITE_ADD_ONS.rapidSsdDelivery)}, free with your own drive)`, es: `El mismo día en un disco (${usd(ON_SITE_ADD_ONS.rapidSsdDelivery)}, gratis con tu disco)` } },
        competitor: { name: "Fame (Miami crew)", amount: 900, price: { en: "$900", es: "$900" }, includes: { en: "Half-day event, senior videographer", es: "Medio día de evento, videógrafo senior" }, turnaround: { en: "Raw footage the same day", es: "Material en bruto el mismo día" }, sourceUrl: "https://www.fame.so/crew-location/miami" },
      },
      {
        service: { en: "Half-day brand or interview shoot", es: "Grabación de marca o entrevista, medio día" },
        esteban: { amount: FILMING_RATES.halfDay, price: { en: usd(FILMING_RATES.halfDay), es: usd(FILMING_RATES.halfDay) }, includes: { en: `Up to ${FILMING_RATES.halfDayHours} hours of filming, raw footage`, es: `Hasta ${FILMING_RATES.halfDayHours} horas de grabación, material en bruto` }, turnaround: { en: "Raw footage the same day on a drive", es: "Material en bruto el mismo día en un disco" } },
        competitor: { name: "Beverly Boy Productions", amount: 1500, price: { en: "$1,500 to $2,200", es: "$1,500 a $2,200" }, includes: { en: "Half-day Miami interview or brand shoot (starting range)", es: "Medio día de entrevista o marca en Miami (rango inicial)" }, turnaround: notPublished, sourceUrl: "https://beverlyboy.com/miami-videographer-services/" },
      },
      {
        service: { en: "Same-day highlight Reel", es: "Reel de momentos destacados el mismo día" },
        esteban: { amount: O.sameDayHighlightReel, price: { en: `+${usd(O.sameDayHighlightReel)}`, es: `+${usd(O.sameDayHighlightReel)}` }, includes: { en: "Edited at the event", es: "Editado en el evento" }, turnaround: { en: "Same day", es: "El mismo día" } },
        competitor: { name: "Fame (Miami crew)", amount: 500, price: { en: "+$500", es: "+$500" }, includes: { en: "Highlight reel add-on", es: "Reel de momentos destacados (extra)" }, turnaround: { en: "Same or next day", es: "El mismo día o el siguiente" }, sourceUrl: "https://www.fame.so/crew-location/miami" },
      },
      {
        service: { en: "Second camera", es: "Segunda cámara" },
        esteban: { amount: ON_SITE_ADD_ONS.secondCamera, price: { en: `+${usd(ON_SITE_ADD_ONS.secondCamera)}`, es: `+${usd(ON_SITE_ADD_ONS.secondCamera)}` }, includes: { en: "Second angle on the same shoot", es: "Segundo ángulo en la misma grabación" }, turnaround: { en: "With the shoot", es: "Con la grabación" } },
        competitor: { name: "Fame (Miami crew)", amount: 250, price: { en: "+$250", es: "+$250" }, includes: { en: "Second camera add-on", es: "Segunda cámara (extra)" }, turnaround: { en: "With the shoot", es: "Con la grabación" }, sourceUrl: "https://www.fame.so/crew-location/miami" },
      },
      {
        service: { en: "Drone aerials", es: "Tomas con dron" },
        esteban: { amount: EXPANSION_SERVICES.droneSessionFrom, price: { en: `+${usd(EXPANSION_SERVICES.droneSessionFrom)}`, es: `+${usd(EXPANSION_SERVICES.droneSessionFrom)}` }, includes: { en: "Flown by an FAA Part 107 licensed pilot partner", es: "Volado por un piloto aliado con licencia FAA Part 107" }, turnaround: { en: "With the shoot", es: "Con la grabación" } },
        competitor: { name: "Fame (Miami crew)", amount: 400, price: { en: "+$400", es: "+$400" }, includes: { en: "Drone add-on", es: "Dron (extra)" }, turnaround: { en: "With the shoot", es: "Con la grabación" }, sourceUrl: "https://www.fame.so/crew-location/miami" },
      },
    ],
  },
  {
    id: "celebrations",
    heading: { en: "Small weddings: how do the prices compare?", es: "Bodas pequeñas: ¿cómo se comparan los precios?" },
    rows: [
      {
        service: { en: "Small wedding, up to 2 hours", es: "Boda pequeña, hasta 2 horas" },
        esteban: { amount: O.smallWedding, price: { en: usd(O.smallWedding), es: usd(O.smallWedding) }, includes: { en: "3 to 4 minute film plus one vertical Reel, Spanish or English", es: "Película de 3 a 4 minutos y un Reel vertical, en español o inglés" }, turnaround: notPublished },
        competitor: { name: "Miami Wedding Studio", amount: 650, price: { en: "$650", es: "$650" }, includes: { en: "Small wedding film, up to 2 hours", es: "Película de boda pequeña, hasta 2 horas" }, turnaround: notPublished, sourceUrl: "https://www.zola.com/wedding-vendors/wedding-videographers/miami-wedding-studio--2" },
      },
    ],
  },
  {
    id: "editing",
    heading: { en: "Short-form editing: how do the prices compare?", es: "Edición de video corto: ¿cómo se comparan los precios?" },
    rows: [
      {
        service: { en: "Short-form editing, per video", es: "Edición de video corto, por video" },
        esteban: { amount: SHORT_FORM.perVideoFrom, price: { en: `from ${usd(SHORT_FORM.perVideoFrom)}`, es: `desde ${usd(SHORT_FORM.perVideoFrom)}` }, includes: { en: "One edited Reel, TikTok or Short from your clips, no monthly contract", es: "Un Reel, TikTok o Short editado con tus clips, sin contrato mensual" }, turnaround: notPublished },
        competitor: { name: "LaughTale Media (Miami)", amount: perReelLaughTale, price: { en: `about ${usd(perReelLaughTale)} ($1,800 a month for 12)`, es: `unos ${usd(perReelLaughTale)} ($1,800 al mes por 12)` }, includes: { en: "Monthly retainer, 3 videos a week", es: "Plan mensual, 3 videos por semana" }, turnaround: { en: "3 a week", es: "3 por semana" }, sourceUrl: "https://contra.com/s/2NMoNEAR-short-from-video-editing" },
      },
    ],
  },
  {
    id: "product-boats",
    heading: { en: "Product photos and boat listings: how do the prices compare?", es: "Fotos de producto y venta de embarcaciones: ¿cómo se comparan los precios?" },
    rows: [
      {
        service: { en: "Product photo", es: "Foto de producto" },
        esteban: { amount: O.productPhotoEach, price: { en: `${usd(O.productPhotoEach)} per photo`, es: `${usd(O.productPhotoEach)} por foto` }, includes: { en: `Edited, ${O.productPhotoMinimum}-photo minimum`, es: `Editada, mínimo ${O.productPhotoMinimum} fotos` }, turnaround: notPublished },
        competitor: { name: "Soona (Miami studio)", amount: 39, price: { en: "$39 per photo plus editing", es: "$39 por foto más edición" }, includes: { en: "Studio photo; $149 studio pass for non-members", es: "Foto en estudio; pase de estudio de $149 sin membresía" }, turnaround: { en: "Edits in 24 hours on its Standard plan", es: "Edición en 24 horas en su plan Standard" }, sourceUrl: "https://soona.co/photo-studios/miami" },
      },
      {
        service: { en: "Product video clip", es: "Clip de video de producto" },
        esteban: { amount: O.productVideoClip, price: { en: `${usd(O.productVideoClip)} per clip`, es: `${usd(O.productVideoClip)} por clip` }, includes: { en: "Short clip for an online store or ad", es: "Clip corto para tienda en línea o anuncio" }, turnaround: notPublished },
        competitor: { name: "Soona (Miami studio)", amount: 93, price: { en: "$93 per clip", es: "$93 por clip" }, includes: { en: "Studio video clip", es: "Clip de video en estudio" }, turnaround: { en: "Edits in 24 hours on its Standard plan", es: "Edición en 24 horas en su plan Standard" }, sourceUrl: "https://soona.co/photo-studios/miami" },
      },
      {
        service: { en: "Boat listing photo and video", es: "Fotos y video para venta de barco" },
        esteban: { amount: O.boatListingPerFoot, price: { en: `${usd(O.boatListingPerFoot)} per foot (${usd(O.boatListingMinimum)} minimum)`, es: `${usd(O.boatListingPerFoot)} por pie (mínimo ${usd(O.boatListingMinimum)})` }, includes: { en: "Photos and video for the listing", es: "Fotos y video para el anuncio" }, turnaround: notPublished },
        competitor: { name: "YachtWay Studio", amount: 21, price: { en: "$21 per foot (members), $31 non-members", es: "$21 por pie (miembros), $31 sin membresía" }, includes: { en: "Yacht listing photo and video", es: "Fotos y video para anuncio de yate" }, turnaround: { en: "48 to 72 hours", es: "48 a 72 horas" }, sourceUrl: "https://yachtway.com/studio/florida-yacht-photoshoots-photography/" },
      },
    ],
  },
];

/** Percent saving rounded down, or null when Esteban's price is not lower (then no claim is shown). */
/** Only rows where Esteban is actually cheaper (2026-12-16): a comparison
 * table that advertises losing rows makes the whole catalog read expensive. */
export const COMPARISON_GROUPS: ComparisonGroup[] = COMPARISON_GROUPS_RAW.map((g) => ({
  ...g,
  rows: g.rows.filter((r) => r.esteban.amount < r.competitor.amount),
})).filter((g) => g.rows.length > 0);

export function percentLess(esteban: number, competitor: number): number | null {
  if (!(esteban < competitor) || competitor <= 0) return null;
  return Math.floor(((competitor - esteban) / competitor) * 100);
}

/**
 * The comparison rows as one plain table (2026-12-13, gap #17), for pages that
 * render a GuideSection table instead of the <CompetitorComparison> block. Same
 * rows, same computed saving; nothing is retyped.
 */
export function comparisonTable(locale: "en" | "es", groups: readonly string[]) {
  const es = locale === "es";
  const rows = COMPARISON_GROUPS.filter((g) => groups.includes(g.id)).flatMap((g) => g.rows);
  return {
    caption: es
      ? `Precios en el sur de la Florida, revisados el ${COMPARISON_CHECKED}`
      : `South Florida prices, checked ${COMPARISON_CHECKED}`,
    headers: es
      ? ["Servicio", "Esteban Moreno Media", "Otro estudio (precio publicado)", "Diferencia"]
      : ["Service", "Esteban Moreno Media", "Other studio (published price)", "Difference"],
    rows: rows.map((r) => {
      const pct = percentLess(r.esteban.amount, r.competitor.amount);
      return [
        r.service[locale],
        `${r.esteban.price[locale]}: ${r.esteban.includes[locale]}`,
        `${r.competitor.name}: ${r.competitor.price[locale]} (${r.competitor.includes[locale]})`,
        pct === null ? "—" : es ? `${pct}% menos` : `${pct}% less`,
      ];
    }),
    sources: [...new Set(rows.map((r) => r.competitor.sourceUrl))],
  };
}
