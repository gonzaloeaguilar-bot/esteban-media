import {
  CELEBRATION_FILM_BUNDLES,
  COMPETITIVE_OFFERS,
  FILMING_RATES,
  SHORT_FORM,
  TRAVEL_FEE_SCHEDULE,
  shortFormWeeklyText,
  usd,
} from "@/lib/pricing";
import type { RelatedService, ServiceFaq } from "@/components/service-depth";

/**
 * City pages for places with no page and no published local price (gaps #49
 * and #50, vault client-esteban-media/wiki/esteban-50-gaps-2026-12-13). Written
 * 2026-12-13.
 *
 * Demand evidence, one line per URL (also in config/indexable-inventory-freeze.json):
 * - Hialeah (ES + EN twin): sitemap-urls.txt held 0 URLs containing "hialeah";
 *   in the 2026-12-08 AI baseline the Spanish prompt es-quince-hialeah named
 *   Dtalles Photography and not this site; no Hialeah videographer page with
 *   published quinceañera prices turned up in the 2026-12-13 gap research.
 * - Coral Springs (EN): 0 sitemap URLs; WebSearch 2026-12-13 "Coral Springs FL
 *   videographer business video" returned aggregators (Thumbtack, Zola,
 *   GigSalad, Eventective) and templated English-only pages from one Miami
 *   production company with no prices. Broward County, inside the no-fee
 *   travel tier. GSC 90d: 0 impressions (no page to rank).
 * - Kendall (EN): 0 sitemap URLs; WebSearch 2026-12-13 "Kendall FL videographer
 *   small business video prices" returned Zola wedding listings and one
 *   lead-generation hourly sheet, no local studio price page. Named in
 *   TRAVEL_FEE_SCHEDULE as the edge of the no-fee tier. GSC 90d: 0 impressions.
 * Not picked: Miramar (already named on the Pembroke Pines page), Aventura
 * (already has /services/real-estate-video-aventura-miami; GSC 90d shows 1
 * impression, for local SEO), Brickell (WebSearch shows five or more pages from
 * one Miami production company alone, the most crowded of the five).
 *
 * Truth rules: every price is read from lib/pricing.ts through usd(). No
 * client, review, venue booking or result is claimed for these cities; the
 * only proof named is the published portfolio, labelled for what it is.
 */

export type CityPageSection = { id: string; question: string; answer: string };
export type CityPriceRow = readonly [string, string, string];

export type CityVideoPage = {
  path: string;
  locale: "en" | "es";
  /** The hreflang twin, when the page has one. */
  twinPath?: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  crumbParent: { label: string; href: string };
  crumb: string;
  areaServed: string[];
  serviceType: string;
  ctaLabel: string;
  whatsappText: string;
  priceTable: { caption: string; head: readonly [string, string, string]; rows: readonly CityPriceRow[] };
  sections: readonly CityPageSection[];
  faqs: readonly ServiceFaq[];
  related: readonly RelatedService[];
  relatedHeading: string;
};

const NO_FEE = TRAVEL_FEE_SCHEDULE.tiers[0];
const LIGHT = usd(CELEBRATION_FILM_BUNDLES.light);
const SIX = usd(COMPETITIVE_OFFERS.celebrationSixHour);
const EIGHT = usd(COMPETITIVE_OFFERS.celebrationEightHour);
const HALF = usd(FILMING_RATES.halfDay);
const FULL = usd(FILMING_RATES.fullDay);
const EXTRA = usd(FILMING_RATES.extraHour);
const EDIT = usd(SHORT_FORM.perVideoFrom);
const HOLD = usd(COMPETITIVE_OFFERS.dateHoldDeposit);
const RAW_HOURS = CELEBRATION_FILM_BUNDLES.lightRawFilesHours;

if (NO_FEE.fee !== 0) {
  // The copy below says these cities carry no travel fee; fail the build if the
  // schedule ever changes underneath it.
  throw new Error("city-video-pages: the first travel tier is no longer free; rewrite the travel copy");
}

export const HIALEAH_ES_PATH = "/es/video-para-quinceaneras-y-negocios-hialeah";
export const HIALEAH_EN_PATH = "/services/quinceanera-and-small-business-video-hialeah";
export const CORAL_SPRINGS_PATH = "/services/video-production-coral-springs";
export const KENDALL_PATH = "/services/video-production-kendall";

const celebrationRowsEs: CityPriceRow[] = [
  ["Paquete ligero de quinceañera", `desde ${LIGHT}`, `Hasta ${CELEBRATION_FILM_BUNDLES.lightHours} horas, ${CELEBRATION_FILM_BUNDLES.lightReels} Reels editados y todo el material en bruto en ${RAW_HOURS} horas`],
  ["Celebración de 6 horas", `desde ${SIX}`, `Hasta 6 horas, ${COMPETITIVE_OFFERS.celebrationSixHourReels} Reels editados y el material en bruto en ${RAW_HOURS} horas`],
  ["Celebración de 8 horas", `desde ${EIGHT}`, `Hasta 8 horas, ${COMPETITIVE_OFFERS.celebrationEightHourReels} Reels editados y el material en bruto en ${RAW_HOURS} horas`],
  ["Película de medio día", `desde ${usd(CELEBRATION_FILM_BUNDLES.halfDay)}`, "Cobertura de medio día y una película resumen editada"],
  ["Video para tu negocio", `desde ${EDIT} por video`, "Edición de un Reel, TikTok o Short con tu material"],
  ["Grabación en tu negocio", `${HALF} medio día`, `Hasta ${FILMING_RATES.halfDayHours} horas; ${FULL} el día completo de hasta ${FILMING_RATES.fullDayHours} horas`],
];

const celebrationRowsEn: CityPriceRow[] = [
  ["Light quinceañera package", `from ${LIGHT}`, `Up to ${CELEBRATION_FILM_BUNDLES.lightHours} hours, ${CELEBRATION_FILM_BUNDLES.lightReels} edited Reels and all raw footage within ${RAW_HOURS} hours`],
  ["6-hour celebration", `from ${SIX}`, `Up to 6 hours, ${COMPETITIVE_OFFERS.celebrationSixHourReels} edited Reels and raw footage within ${RAW_HOURS} hours`],
  ["8-hour celebration", `from ${EIGHT}`, `Up to 8 hours, ${COMPETITIVE_OFFERS.celebrationEightHourReels} edited Reels and raw footage within ${RAW_HOURS} hours`],
  ["Half-day film", `from ${usd(CELEBRATION_FILM_BUNDLES.halfDay)}`, "Half-day coverage and an edited highlight film"],
  ["Small-business video", `from ${EDIT} per video`, "One edited Reel, TikTok or Short from your footage"],
  ["Filming at your business", `${HALF} half day`, `Up to ${FILMING_RATES.halfDayHours} hours; ${FULL} for a full day of up to ${FILMING_RATES.fullDayHours} hours`],
];

const businessRowsEn: CityPriceRow[] = [
  ["Short-form edit", `from ${EDIT} per video`, "One Reel, TikTok or Short cut from footage you send"],
  ["Weekly short-form plan", shortFormWeeklyText("en").split(",")[0], shortFormWeeklyText("en")],
  ["Half-day filming", HALF, `Up to ${FILMING_RATES.halfDayHours} hours on location; editing priced separately`],
  ["Full-day filming", FULL, `Up to ${FILMING_RATES.fullDayHours} hours on location; ${EXTRA} per extra hour`],
  ["Private celebration", `from ${LIGHT}`, `Up to ${CELEBRATION_FILM_BUNDLES.lightHours} hours, ${CELEBRATION_FILM_BUNDLES.lightReels} edited Reels and raw footage within ${RAW_HOURS} hours`],
];

export const CITY_VIDEO_PAGES: Record<string, CityVideoPage> = {
  [HIALEAH_ES_PATH]: {
    path: HIALEAH_ES_PATH,
    locale: "es",
    twinPath: HIALEAH_EN_PATH,
    title: "Video de Quinceañera en Hialeah",
    description: `Video de quinceañera en Hialeah desde ${LIGHT} (hasta ${CELEBRATION_FILM_BUNDLES.lightHours} horas y ${CELEBRATION_FILM_BUNDLES.lightReels} Reels) y video para negocios desde ${EDIT} por video, en español. Sin cargo de traslado.`,
    eyebrow: "Hialeah · Miami-Dade · en español",
    h1: "Video de quinceañera y video para negocios en Hialeah, con precios publicados.",
    lead: `En Hialeah, el video de una quinceañera parte desde ${LIGHT} por hasta ${CELEBRATION_FILM_BUNDLES.lightHours} horas de grabación con ${CELEBRATION_FILM_BUNDLES.lightReels} Reels editados, y el video para un negocio parte desde ${EDIT} por video. Esteban trabaja en español nativo, desde Fort Lauderdale, y Hialeah no paga traslado.`,
    crumbParent: { label: "Servicios", href: "/es/servicios" },
    crumb: "Hialeah",
    areaServed: ["Hialeah", "Hialeah Gardens", "Miami Lakes", "Miami-Dade County"],
    serviceType: "Video de quinceañeras y video para pequeños negocios",
    ctaLabel: "Preguntar por mi fecha en WhatsApp",
    whatsappText: "Hola Esteban, quiero video en Hialeah (quinceañera o negocio). Mi fecha es:",
    priceTable: { caption: "Precios en Hialeah, los mismos de todo el sur de Florida", head: ["Servicio", "Precio", "Qué incluye"], rows: celebrationRowsEs },
    sections: [
      {
        id: "precio-quinceanera",
        question: "¿Cuánto cuesta el video de una quinceañera en Hialeah?",
        answer: `El video de una quinceañera en Hialeah parte desde ${LIGHT}: hasta ${CELEBRATION_FILM_BUNDLES.lightHours} horas de grabación, ${CELEBRATION_FILM_BUNDLES.lightReels} Reels verticales editados con música y subtítulos, y todo el material en bruto entregado en ${RAW_HOURS} horas. Si la fiesta dura más, la celebración de 6 horas parte desde ${SIX} con ${COMPETITIVE_OFFERS.celebrationSixHourReels} Reels y la de 8 horas desde ${EIGHT} con ${COMPETITIVE_OFFERS.celebrationEightHourReels} Reels. Para una película resumen terminada, el medio día parte desde ${usd(CELEBRATION_FILM_BUNDLES.halfDay)} y el día completo desde ${usd(CELEBRATION_FILM_BUNDLES.fullDay)}. Para apartar una fecha de menos de ${usd(COMPETITIVE_OFFERS.dateHoldBelow)} basta un depósito de ${HOLD}. Son los mismos precios que en Fort Lauderdale o Miami: no hay tarifa especial por ciudad ni recargo por ser fin de semana en la lista publicada. La cotización escrita confirma horario, lugar y entregables antes de reservar, y nada se cobra sin que la familia lo haya visto por escrito.`,
      },
      {
        id: "momentos",
        question: "¿Qué momentos de la quinceañera se graban?",
        answer: "Se graban los momentos que la familia marca como imprescindibles, empezando por la lista que tú envías. En una quinceañera suelen ser la preparación, la entrada, el vals, el cambio de zapatos, el brindis, la sorpresa de los padrinos y el baile con la corte, pero cada familia decide su orden. Antes de la fecha se acuerda un horario sencillo con la hora de cada momento, quién debe salir en cámara y qué se publica en redes y qué se guarda solo para la familia. Si la celebración pasa por la iglesia, la casa y el salón el mismo día, el horario dice cuánto tiempo hay en cada lugar para que nada importante quede fuera. Esteban habla con la familia en español, sin traductor, y el plan queda escrito para que la quinceañera y sus padres sepan exactamente qué van a recibir y cuándo.",
      },
      {
        id: "negocios",
        question: "¿Cuánto cuesta el video para un negocio en Hialeah?",
        answer: `La edición de un Reel, TikTok o Short para un negocio de Hialeah parte desde ${EDIT} por video con el material que ya grabaste en el celular; el plan semanal cuesta ${shortFormWeeklyText("es")}. Si prefieres que Esteban grabe en tu local, la grabación cuesta ${HALF} por medio día de hasta ${FILMING_RATES.halfDayHours} horas y ${FULL} por día completo de hasta ${FILMING_RATES.fullDayHours} horas, con la edición aparte. Encaja con lo que tiene la ciudad: panaderías, cafeterías, tiendas, talleres, peluquerías y consultorios en avenidas comerciales como Palm Avenue o West 49th Street, donde la mayoría de los clientes habla español. Los videos salen en español, con subtítulos en inglés si los pides. Lo que se graba y cuántos videos salen de una jornada se acuerda por escrito antes de empezar.`,
      },
      {
        id: "traslado",
        question: "¿Esteban cobra traslado para ir a Hialeah?",
        answer: `No. Hialeah está en Miami-Dade, dentro de la zona sin cargo de traslado que va por todo el condado de Broward y Miami-Dade hasta Kendall, a menos de ${NO_FEE.maxMiles} millas de Fort Lauderdale. Eso cubre el salón de fiestas, la casa de la familia, la iglesia o un parque de la ciudad, como Amelia Earhart Park o los jardines de Hialeah Park, siempre que el lugar permita grabar. Los permisos y reglas de cada lugar los confirma la familia o el negocio, y Esteban los revisa antes de la fecha para que no haya sorpresas. Hialeah Gardens y Miami Lakes, al lado, quedan en la misma zona. Si la celebración sigue en otro sitio lejos del sur de Florida, el traslado se suma y queda escrito en la cotización antes de reservar, nunca después.`,
      },
      {
        id: "trabajo-publicado",
        question: "¿Qué trabajo publicado puedes ver antes de reservar?",
        answer: "Puedes ver trabajo real publicado, con lo que cada pieza es y lo que no es. [Diana & Jack](/es/portafolio/diana-jack) es una película de boda en la que Esteban grabó y editó el día completo; no es una quinceañera ni se grabó en Hialeah, pero muestra cómo cuenta una celebración familiar de principio a fin. Para negocios, [Bar Door Monkey Miami](/es/portafolio/bar-door-monkey) es un video promocional de un restaurante grabado y editado por Esteban. Este sitio no publica reseñas ni clientes de Hialeah que no existan. Si quieres ver cómo queda un Reel de celebración antes de decidir, pide una muestra por WhatsApp y compara el ritmo, la música y los subtítulos con lo que tienes en mente. Para todos los tipos de evento con precios, mira [video para eventos en Florida](/es/eventos).",
      },
    ],
    faqs: [
      { question: "¿Cuánto cuesta el video de una quinceañera en Hialeah?", answer: `Desde ${LIGHT} por hasta ${CELEBRATION_FILM_BUNDLES.lightHours} horas con ${CELEBRATION_FILM_BUNDLES.lightReels} Reels editados y el material en bruto en ${RAW_HOURS} horas; 6 horas desde ${SIX} y 8 horas desde ${EIGHT}.` },
      { question: "¿Hay cargo de traslado a Hialeah?", answer: "No. Hialeah está dentro de la zona sin cargo de traslado, que cubre Broward y Miami-Dade hasta Kendall." },
      { question: "¿Esteban habla español?", answer: "Sí. Esteban es colombiano, habla español nativo e inglés fluido, y entrega videos en español con subtítulos en inglés si los pides." },
      { question: "¿Cuánto cuesta un video para mi negocio en Hialeah?", answer: `La edición parte desde ${EDIT} por video con tu material; la grabación en tu local cuesta ${HALF} por medio día y ${FULL} por día completo.` },
    ],
    relatedHeading: "Otras páginas que te pueden servir.",
    related: [
      { title: "Video para quinceañeras en Miami", detail: "La guía completa de la quinceañera: horario, momentos y precios.", href: "/es/video-para-quinceaneras-miami" },
      { title: "Video para eventos en Florida", detail: "Celebraciones, eventos corporativos y yates, con precios.", href: "/es/eventos" },
      { title: "Reels para negocios en Miami", detail: "Videos cortos para negocios locales, desde tu material.", href: "/es/reels-para-negocios-miami" },
    ],
  },
  [HIALEAH_EN_PATH]: {
    path: HIALEAH_EN_PATH,
    locale: "en",
    twinPath: HIALEAH_ES_PATH,
    title: "Quinceañera & Business Video Hialeah",
    description: `Quinceañera video in Hialeah from ${LIGHT} (up to ${CELEBRATION_FILM_BUNDLES.lightHours} hours, ${CELEBRATION_FILM_BUNDLES.lightReels} edited Reels) and small-business video from ${EDIT} per video, in Spanish or English. No travel fee.`,
    eyebrow: "Hialeah · Miami-Dade · Spanish first",
    h1: "Quinceañera and small-business video in Hialeah, with published prices.",
    lead: `In Hialeah, quinceañera video starts at ${LIGHT} for up to ${CELEBRATION_FILM_BUNDLES.lightHours} hours of filming with ${CELEBRATION_FILM_BUNDLES.lightReels} edited Reels, and small-business video starts at ${EDIT} per video. Esteban works in native Spanish and fluent English from Fort Lauderdale, and Hialeah carries no travel fee.`,
    crumbParent: { label: "Services", href: "/services" },
    crumb: "Hialeah Video",
    areaServed: ["Hialeah", "Hialeah Gardens", "Miami Lakes", "Miami-Dade County"],
    serviceType: "Quinceañera and small business video",
    ctaLabel: "Ask about my date on WhatsApp",
    whatsappText: "Hi Esteban, I want video in Hialeah (quinceañera or business). My date is:",
    priceTable: { caption: "Hialeah prices, the same as the rest of South Florida", head: ["Service", "Price", "What it includes"], rows: celebrationRowsEn },
    sections: [
      {
        id: "quinceanera-price",
        question: "How much does quinceañera video cost in Hialeah?",
        answer: `Quinceañera video in Hialeah starts at ${LIGHT}: up to ${CELEBRATION_FILM_BUNDLES.lightHours} hours of filming, ${CELEBRATION_FILM_BUNDLES.lightReels} edited vertical Reels with music and captions, and all raw footage within ${RAW_HOURS} hours. For a longer party, the 6-hour celebration starts at ${SIX} with ${COMPETITIVE_OFFERS.celebrationSixHourReels} Reels and the 8-hour celebration at ${EIGHT} with ${COMPETITIVE_OFFERS.celebrationEightHourReels} Reels. A finished highlight film starts at ${usd(CELEBRATION_FILM_BUNDLES.halfDay)} for a half day and ${usd(CELEBRATION_FILM_BUNDLES.fullDay)} for a full day. A date under ${usd(COMPETITIVE_OFFERS.dateHoldBelow)} is held with a ${HOLD} deposit. These are the same prices as Fort Lauderdale or Miami; there is no city premium in the published list. The written quote confirms the schedule, the venue and the deliverables before you book, so the family sees every number in writing first.`,
      },
      {
        id: "small-business-price",
        question: "How much does small-business video cost in Hialeah?",
        answer: `Editing a Reel, TikTok or Short for a Hialeah business starts at ${EDIT} per video from footage you already shot on your phone; the weekly plan is ${shortFormWeeklyText("en")}. If you want Esteban to film at your shop, filming is ${HALF} for a half day of up to ${FILMING_RATES.halfDayHours} hours and ${FULL} for a full day of up to ${FILMING_RATES.fullDayHours} hours, with editing priced separately. That fits the city's bakeries, cafeterías, shops, salons, auto shops and clinics on commercial streets such as Palm Avenue and West 49th Street, where most customers speak Spanish. Videos are cut in Spanish, with English captions on request. What gets filmed and how many videos come out of one day is agreed in writing before the shoot.`,
      },
      {
        id: "travel",
        question: "Is there a travel fee to Hialeah?",
        answer: `No. Hialeah is in Miami-Dade, inside the no-fee travel zone that runs across Broward County and Miami-Dade through Kendall, within ${NO_FEE.maxMiles} miles of Fort Lauderdale. That covers the party hall, the family home, the church or a city park such as Amelia Earhart Park, as long as the place allows filming. The family or business confirms each venue's rules, and Esteban reviews them before the date. Hialeah Gardens and Miami Lakes, next door, sit in the same zone. If the celebration continues somewhere outside South Florida, travel is added to the written quote before booking, never after. The Spanish version of this page is [video de quinceañera y negocios en Hialeah](/es/video-para-quinceaneras-y-negocios-hialeah).`,
      },
      {
        id: "published-work",
        question: "What published work can you watch before booking?",
        answer: "You can watch real published work, labelled for what each piece is and is not. [Diana & Jack](/portfolio/diana-jack) is a wedding film Esteban filmed and edited across a full day; it is not a quinceañera and was not shot in Hialeah, but it shows how he tells a family celebration from start to finish. For businesses, [Bar Door Monkey Miami](/portfolio/bar-door-monkey) is a restaurant promo he filmed and edited, and [Healthy Smile Miami](/case-studies/healthy-smile) is a clinic promo where he ran camera, sound and edit. This site does not publish Hialeah clients or reviews that do not exist. Ask for a sample Reel on WhatsApp and compare the pacing, music and captions with what you have in mind. For every event type with prices, see [private party and celebration video](/services/private-party-videographer-south-florida).",
      },
    ],
    faqs: [
      { question: "How much is quinceañera video in Hialeah?", answer: `From ${LIGHT} for up to ${CELEBRATION_FILM_BUNDLES.lightHours} hours with ${CELEBRATION_FILM_BUNDLES.lightReels} edited Reels and raw footage within ${RAW_HOURS} hours; 6 hours from ${SIX} and 8 hours from ${EIGHT}.` },
      { question: "Is there a travel fee to Hialeah?", answer: "No. Hialeah is inside the no-fee travel zone, which covers Broward and Miami-Dade through Kendall." },
      { question: "Does Esteban speak Spanish?", answer: "Yes. Esteban is Colombian, speaks native Spanish and fluent English, and delivers videos in Spanish with English captions on request." },
      { question: "How much is a video for my Hialeah business?", answer: `Editing starts at ${EDIT} per video from your footage; filming at your shop is ${HALF} for a half day and ${FULL} for a full day.` },
    ],
    relatedHeading: "Related pages.",
    related: [
      { title: "Quinceañera video in Miami", detail: "The full quinceañera guide: schedule, moments and prices.", href: "/services/quinceanera-video-miami" },
      { title: "Private party videographer", detail: "Birthdays, showers, graduations and family celebrations across South Florida.", href: "/services/private-party-videographer-south-florida" },
      { title: "Reels editor in Miami", detail: "Short-form editing for local businesses, from your footage.", href: "/services/reels-editor-miami" },
    ],
  },
  [CORAL_SPRINGS_PATH]: {
    path: CORAL_SPRINGS_PATH,
    locale: "en",
    title: "Video Production in Coral Springs, FL",
    description: `Video production in Coral Springs, FL: filming ${HALF} a half day or ${FULL} a full day, editing from ${EDIT} per video. No travel fee. English or Spanish.`,
    eyebrow: "Coral Springs · Broward County",
    h1: "Video production and editing in Coral Springs, with prices on the page.",
    lead: `Video production in Coral Springs costs ${HALF} for a half day of filming (up to ${FILMING_RATES.halfDayHours} hours) and ${FULL} for a full day (up to ${FILMING_RATES.fullDayHours} hours), with editing from ${EDIT} per video. Esteban works from Fort Lauderdale, in English or Spanish, and Coral Springs carries no travel fee.`,
    crumbParent: { label: "Services", href: "/services" },
    crumb: "Coral Springs Video",
    areaServed: ["Coral Springs", "Parkland", "Tamarac", "Margate", "Broward County"],
    serviceType: "Video production and editing",
    ctaLabel: "Ask about a Coral Springs shoot",
    whatsappText: "Hi Esteban, I need video in Coral Springs. Here is what I have in mind:",
    priceTable: { caption: "Coral Springs prices, the same as the rest of South Florida", head: ["Service", "Price", "What it includes"], rows: businessRowsEn },
    sections: [
      {
        id: "cost",
        question: "How much does video production cost in Coral Springs?",
        answer: `Video production in Coral Springs costs ${HALF} for a half day of filming of up to ${FILMING_RATES.halfDayHours} hours and ${FULL} for a full day of up to ${FILMING_RATES.fullDayHours} hours, plus ${EXTRA} for each extra hour. Editing is priced on its own: a short-form Reel, TikTok or Short starts at ${EDIT} per video, and the weekly plan is ${shortFormWeeklyText("en")}. A half day usually covers one location and a handful of setups, such as a founder talking to camera, the team at work and close-ups of the product or the room. A full day fits two locations or an event that runs into the evening. These are the same prices published for Fort Lauderdale and Miami, and every project gets a written quote with the deliverables before the date is booked, so the number you plan around is the number you pay.`,
      },
      {
        id: "who",
        question: "Which Coral Springs businesses is this built for?",
        answer: "It is built for the small and mid-sized businesses that make up most of Coral Springs: medical, dental and therapy practices, tutoring and enrichment centers, gyms and youth sports programs, restaurants, salons and the service companies along University Drive, Sample Road and Downtown Coral Springs. Most of them need the same three things: a short video that explains what they do, a steady run of Reels for Instagram and Facebook, and a few clips that answer the questions customers ask before they call. Esteban can film those in one planned session and edit them into a month of posts, or edit footage your team already shot on a phone. Neighbors in Parkland, Tamarac and Margate are covered on the same terms. Families in the city can book the same celebration packages offered across South Florida.",
      },
      {
        id: "travel",
        question: "Is there a travel fee to Coral Springs?",
        answer: `No. Coral Springs is in Broward County, inside the no-fee travel zone that covers all of Broward and Miami-Dade through Kendall, within ${NO_FEE.maxMiles} miles of Fort Lauderdale. Coral Springs sits on the western edge of the county by the Sawgrass Expressway, so a morning shoot at an office on University Drive and an afternoon at a second location in Parkland or Margate fit in one day without extra charges. Filming at a shared space, a school or a city facility depends on that venue allowing it, and you confirm the rules before the date. If part of the project is outside South Florida, the extra travel is written into the quote before you book. The full travel schedule is on the [pricing page](/pricing).`,
      },
      {
        id: "proof",
        question: "What published work can you review first?",
        answer: "You can review published work that shows the craft, labelled for exactly what it is. [Healthy Smile Miami](/case-studies/healthy-smile) is a dental clinic promo where Esteban handled camera, direct sound and edit inside a working practice, the closest match for a Coral Springs medical or dental office. [Bar Door Monkey Miami](/portfolio/bar-door-monkey) is a restaurant promo he filmed and edited for social. Neither was shot in Coral Springs, and this site does not publish Coral Springs clients or reviews that do not exist. If you want to see how your own footage would look edited, send one phone clip and ask for a sample cut before committing to a plan; it is the fastest way to judge the pacing, captions and sound. For short-form editing on its own, see the [Reels editor in Fort Lauderdale](/services/reels-editor-fort-lauderdale).",
      },
    ],
    faqs: [
      { question: "How much is a half-day video shoot in Coral Springs?", answer: `${HALF} for up to ${FILMING_RATES.halfDayHours} hours of filming; editing is separate, from ${EDIT} per video.` },
      { question: "Is there a travel fee to Coral Springs?", answer: "No. Coral Springs is in Broward County, inside the no-fee travel zone." },
      { question: "Can you edit videos we already filmed on a phone?", answer: `Yes. Send the original files; a short-form edit starts at ${EDIT} per video.` },
      { question: "Do you work in Spanish?", answer: "Yes. Esteban speaks native Spanish and fluent English and can deliver captions in either language." },
    ],
    relatedHeading: "Related services nearby.",
    related: [
      { title: "Reels editor in Fort Lauderdale", detail: "Short-form editing for Broward businesses, from your footage.", href: "/services/reels-editor-fort-lauderdale" },
      { title: "Small business video in Pembroke Pines", detail: "Promo videos and social content for west Broward shops.", href: "/services/small-business-video-pembroke-pines" },
      { title: "Monthly video content", detail: "A planned month of videos for a small business in South Florida.", href: "/services/monthly-video-content-small-business-south-florida" },
    ],
  },
  [KENDALL_PATH]: {
    path: KENDALL_PATH,
    locale: "en",
    title: "Video Production in Kendall, Miami",
    description: `Video production in Kendall, Miami: filming ${HALF} a half day or ${FULL} a full day, editing from ${EDIT} per video. No travel fee. Spanish or English.`,
    eyebrow: "Kendall · Miami-Dade",
    h1: "Video production and editing in Kendall, in Spanish or English.",
    lead: `Video production in Kendall costs ${HALF} for a half day of filming (up to ${FILMING_RATES.halfDayHours} hours) and ${FULL} for a full day (up to ${FILMING_RATES.fullDayHours} hours), with editing from ${EDIT} per video. Kendall is the southern edge of the no-fee travel zone, and Esteban works in native Spanish and fluent English.`,
    crumbParent: { label: "Services", href: "/services" },
    crumb: "Kendall Video",
    areaServed: ["Kendall", "The Hammocks", "Kendall West", "Pinecrest", "Miami-Dade County"],
    serviceType: "Video production and editing",
    ctaLabel: "Ask about a Kendall shoot",
    whatsappText: "Hi Esteban, I need video in Kendall. Here is what I have in mind:",
    priceTable: { caption: "Kendall prices, the same as the rest of South Florida", head: ["Service", "Price", "What it includes"], rows: businessRowsEn },
    sections: [
      {
        id: "cost",
        question: "How much does video production cost in Kendall?",
        answer: `Video production in Kendall costs ${HALF} for a half day of filming of up to ${FILMING_RATES.halfDayHours} hours and ${FULL} for a full day of up to ${FILMING_RATES.fullDayHours} hours, plus ${EXTRA} for each extra hour. Editing is priced separately: a Reel, TikTok or Short starts at ${EDIT} per video, and the weekly plan is ${shortFormWeeklyText("en")}. A half day usually covers one location, such as a practice, a restaurant or a storefront, with talking-to-camera pieces and the details customers notice. A full day fits two locations or a launch that runs late. Families planning a birthday, a baby shower or a quinceañera can book the celebration packages, which start at ${LIGHT}. Every project gets a written quote with the deliverables before the date is booked.`,
      },
      {
        id: "bilingual",
        question: "Can the videos be in Spanish and English?",
        answer: "Yes. Kendall is one of the most bilingual parts of Miami-Dade, so many businesses there need the same message for customers who prefer Spanish and those who prefer English. Esteban is Colombian, speaks native Spanish and fluent English, and can direct the person on camera in either language. The usual approach is to film once and deliver two versions: one in Spanish with English captions and one in English with Spanish captions, or a single cut with both caption tracks for platforms that support them. That suits the medical and dental practices, insurance and tax offices, restaurants, gyms and family businesses along Kendall Drive, around Dadeland and in the shopping centers to the west. The Spanish wording is written by a native speaker, not machine-translated from the English script, so it sounds like your customers talk.",
      },
      {
        id: "travel",
        question: "Is there a travel fee to Kendall?",
        answer: `No. Kendall is named in the published travel schedule as the southern edge of the no-fee zone, which covers Broward County and Miami-Dade through Kendall, within ${NO_FEE.maxMiles} miles of Fort Lauderdale. That includes the Dadeland area, Kendall Drive, The Hammocks and Kendall West. South of that line the schedule adds a fee: Homestead carries ${usd(TRAVEL_FEE_SCHEDULE.tiers[2].fee)} and the far Keys more, always written into the quote before booking. Filming inside a mall, a hospital campus or a shared plaza depends on that property allowing it, so confirm the rules first and Esteban plans the shot list around them. The full schedule is on the [pricing page](/pricing).`,
      },
      {
        id: "proof",
        question: "What published work can you review first?",
        answer: "You can review published work that shows the craft, labelled for exactly what it is. [Healthy Smile Miami](/case-studies/healthy-smile) is a dental clinic promo where Esteban handled camera, direct sound and edit inside a working practice in Miami. [Bar Door Monkey Miami](/portfolio/bar-door-monkey) is a restaurant promo he filmed and edited for social, and [Diana & Jack](/portfolio/diana-jack) is a full-day wedding film for families weighing a celebration. None of them was shot in Kendall, and this site does not publish Kendall clients or reviews that do not exist. To judge the editing on your own material, send one phone clip and ask for a sample cut before you commit. For short-form editing on its own, see the [Reels editor in Miami](/services/reels-editor-miami).",
      },
    ],
    faqs: [
      { question: "How much is a half-day video shoot in Kendall?", answer: `${HALF} for up to ${FILMING_RATES.halfDayHours} hours of filming; editing is separate, from ${EDIT} per video.` },
      { question: "Is there a travel fee to Kendall?", answer: "No. Kendall is the southern edge of the no-fee travel zone in the published schedule." },
      { question: "Can I get the same video in Spanish and English?", answer: "Yes. Film once and receive a Spanish and an English version, or one cut with both caption tracks." },
      { question: "Do you film quinceañeras in Kendall?", answer: `Yes. Celebration packages start at ${LIGHT} for up to ${CELEBRATION_FILM_BUNDLES.lightHours} hours with ${CELEBRATION_FILM_BUNDLES.lightReels} edited Reels.` },
    ],
    relatedHeading: "Related services nearby.",
    related: [
      { title: "Reels editor in Miami", detail: "Short-form editing for Miami-Dade businesses, from your footage.", href: "/services/reels-editor-miami" },
      { title: "Quinceañera video in Miami", detail: "Quinceañera filming with the schedule, moments and prices.", href: "/services/quinceanera-video-miami" },
      { title: "Small business video production in Miami", detail: "Promo videos and social content for Miami small businesses.", href: "/services/small-business-video-production-miami" },
    ],
  },
};

export const CITY_VIDEO_PATHS = Object.keys(CITY_VIDEO_PAGES);

export function getCityVideoPage(path: string): CityVideoPage {
  const page = CITY_VIDEO_PAGES[path];
  if (!page) throw new Error(`city-video-pages: unknown path ${path}`);
  return page;
}
