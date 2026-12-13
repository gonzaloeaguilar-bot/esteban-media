import {
  ARRANQUE_WEEKLY_OPTIONS,
  ARRANQUE_WEEKLY_TERMS,
  DERIVED_PRICES,
  EXPRESS_RULES,
  CELEBRATION_FILM_BUNDLES,
  FILMING_RATES,
  PACKAGE_PRICES,
  REAL_ESTATE_MEDIA_PRICES,
  RESTAURANT_PROMO,
  TRAVEL_FEE_SCHEDULE,
  REVISION_ROUNDS,
  SHORT_FORM,
  TURNAROUND,
  YACHT_PRODUCTION,
  usd,
} from "@/lib/pricing";

/**
 * Follow-up questions an AI assistant fans a buyer question out into
 * (turnaround, what is included, revisions, ownership, cost of a specific use,
 * format limits, what to send first), added to the six money and decision pages
 * with the most buyer intent. Written 2026-12-08.
 *
 * Why: Ahrefs (15,000 prompts) found only 12% of ChatGPT, Gemini and Copilot
 * citations rank in Google's top 10, because assistants split one question
 * into sub-queries; the page that answers the sub-question is the one cited.
 *
 * Truth rules: every price, day count and percentage is read from lib/pricing.ts.
 * Every outside statement names its source in the sentence and links to it; the
 * fetch record is docs/geo-sources-2026-12-08.md. Where the site has no fact, the
 * answer says the item is quoted per project. Drone work is only ever described as
 * flown by an FAA Part 107 licensed pilot partner.
 */

export type SubQuestionLocale = "en" | "es";

export type SubQuestion = {
  id: string;
  /** Question-shaped H2. */
  question: string;
  /** 100-180 words. The first sentence answers the question. */
  answer: string;
  /** Primary source the answer attributes a statement to. */
  source?: { label: string; href: string };
  /** Optional depth, rendered inside a native, server-rendered details element. */
  more?: string;
};

export type SubQuestionPageId =
  | "short-form-miami"
  | "reels-fort-lauderdale"
  | "reels-cost-calculator"
  | "pricing"
  | "yacht-party"
  | "restaurant-video-miami"
  | "video-production-fort-lauderdale"
  | "private-party-south-florida"
  | "real-estate-listing-south-florida"
  | "creator-editing-miami";

export const SUBQUESTION_UPDATED = "2026-12-09";

export const SOURCES = {
  buffer: { label: "Buffer: how often to post on Instagram (2025-08-13)", href: "https://buffer.com/resources/how-often-to-post-on-instagram/" },
  instagramEligibility: { label: "Instagram: recommendations eligibility tips for creators", href: "https://creators.instagram.com/blog/instagram-recommendations-eligibility-tips-creators" },
  youtubeShorts: { label: "YouTube Help: Shorts", href: "https://support.google.com/youtube/answer/10059070" },
  clutch: { label: "Clutch: video production pricing guide (2026-09-21)", href: "https://clutch.co/agencies/video-production/pricing" },
  part107: { label: "14 CFR 107.12, remote pilot certificate (Cornell LII)", href: "https://www.law.cornell.edu/cfr/text/14/107.12" },
} as const;

const [W1, W2, W3] = ARRANQUE_WEEKLY_OPTIONS;
const T = ARRANQUE_WEEKLY_TERMS;
const DAYS = TURNAROUND.arranque.minimumDays;
const RUSH = Math.round((EXPRESS_RULES.rush24to48hMultiplier - 1) * 100);
const SAME = Math.round((EXPRESS_RULES.sameDayMultiplier - 1) * 100);
const EDIT = usd(SHORT_FORM.perVideoFrom);
const CHANGE = usd(REVISION_ROUNDS.shortVideo);
const PER_VIDEO_WEEKLY = usd(W2.pricePerWeek / W2.videosPerWeek);
const HALF = usd(FILMING_RATES.halfDay);
const FULL = usd(FILMING_RATES.fullDay);
const EXTRA_HOUR = usd(FILMING_RATES.extraHour);

const [TRV0, TRV1, TRV2, TRV3] = TRAVEL_FEE_SCHEDULE.tiers;
const TRAVEL_EN = `Travel from Fort Lauderdale is included for the first ${TRV0.maxMiles} estimated drive miles (${TRV0.cities.join(", ")}), ${usd(TRV1.fee)} for ${TRV1.cities.join(", ")}, ${usd(TRV2.fee)} for ${TRV2.cities.join(", ")}, and ${usd(TRV3.fee)} for ${TRV3.cities.join(" and ")}, confirmed in the written quote before booking.`;
const TRAVEL_ES = `El traslado desde Fort Lauderdale está incluido en las primeras ${TRV0.maxMiles} millas de manejo estimadas (${TRV0.cities.join(", ")}), cuesta ${usd(TRV1.fee)} hasta ${TRV1.cities.join(", ")}, ${usd(TRV2.fee)} hasta ${TRV2.cities.join(", ")} y ${usd(TRV3.fee)} hasta ${TRV3.cities.join(" y ")}, confirmado en la cotización por escrito antes de reservar.`;
const PROMO = usd(RESTAURANT_PROMO.from);
const ON_SITE_PRICE = PACKAGE_PRICES["presencia-local"];
const ON_SITE_MONTH = usd(ON_SITE_PRICE.kind === "from" ? ON_SITE_PRICE.amount : 0);
const LIGHT = usd(CELEBRATION_FILM_BUNDLES.light);
const PARTY_HALF = usd(CELEBRATION_FILM_BUNDLES.halfDay);
const PARTY_FULL = usd(CELEBRATION_FILM_BUNDLES.fullDay);
const PARTY_TWO = usd(CELEBRATION_FILM_BUNDLES.twoPersonFullDay);

type Entry = { en: SubQuestion[]; es: SubQuestion[] };

export const SUBQUESTIONS: Record<SubQuestionPageId, Entry> = {
  "short-form-miami": {
    en: [
      {
        id: "turnaround",
        question: "How long does a short-form video edit take?",
        answer: `A single short-form video takes at least ${DAYS} days from Esteban Moreno Media, and that number is a floor, not a promised delivery date; the date for your project is quoted once the footage has been seen. Weekly plans are faster: each video comes back in ${T.deliveryHoursMin} to ${T.deliveryHoursMax} hours, for up to ${T.maxFootageMinutes} minutes of footage and a finished video of up to ${T.maxVideoSeconds} seconds. If a post cannot wait, rush delivery adds ${RUSH}% to the project total for 24 to 48 hours, or ${SAME}% for same day, and the surcharge is confirmed in writing before work starts. The simplest way to avoid a delay is to send the original files in one folder with the platform and the message named, because a missing clip or an unclear goal costs more time than the cut itself.`,
      },
      {
        id: "included",
        question: "What does a short-form edit include, and who owns the finished video?",
        answer: `One round of changes is included with each short video, and every extra round costs ${CHANGE}. A round means one adjustment to the delivered video, such as cuts, text or music, sent as a single list; a new idea counts as a new video. The weekly plans include ${W1.changesPerVideo} round of changes per video on the one-video plan and ${W2.changesPerVideo} on the two- and three-video plans. On the weekly plan the finished videos are yours, to post wherever you want. For any other project this page cannot promise more than that, so ask for ownership and music rights to be written into your quote before the edit starts.`,
      },
      {
        id: "batch-cost",
        question: "How much does a batch of Reels cost each week?",
        answer: `A weekly batch costs ${usd(W1.pricePerWeek)} for ${W1.videosPerWeek} video, ${usd(W2.pricePerWeek)} for ${W2.videosPerWeek} videos or ${usd(W3.pricePerWeek)} for ${W3.videosPerWeek} videos, paid week by week, which is ${PER_VIDEO_WEEKLY} per video on the larger plans against ${EDIT} for a single video. A pack of ${SHORT_FORM.packOf} videos is simply ${SHORT_FORM.packOf} single videos at ${EDIT} each; no bulk discount is added on top. Weekly plans run at least ${T.minimumWeeks} weeks and can be cancelled before any later week starts. Buffer's analysis of 2.1 million Instagram feed posts found that accounts posting 3 to 5 times a week grew followers at 0.26%, against 0.12% for 1 to 2 posts, so the larger plans fit accounts that want to post often. That data covers all account types and does not predict your result.`,
        source: SOURCES.buffer,
      },
    ],
    es: [
      {
        id: "turnaround",
        question: "¿Cuánto tarda la edición de un video corto?",
        answer: `Un video corto suelto toma al menos ${DAYS} días con Esteban Moreno Media, y esa cifra es un mínimo, no una fecha de entrega prometida; la fecha de tu proyecto se cotiza cuando se ha visto el material. Los planes semanales son más rápidos: cada video vuelve en ${T.deliveryHoursMin} a ${T.deliveryHoursMax} horas, con hasta ${T.maxFootageMinutes} minutos de material y un video final de hasta ${T.maxVideoSeconds} segundos. Si una publicación no puede esperar, la entrega urgente suma ${RUSH}% al total del proyecto en 24 a 48 horas, o ${SAME}% el mismo día, y el recargo se confirma por escrito antes de empezar. La forma más simple de evitar un retraso es enviar los archivos originales en una sola carpeta, con la plataforma y el mensaje indicados, porque un clip que falta o un objetivo poco claro cuestan más tiempo que el corte.`,
      },
      {
        id: "included",
        question: "¿Qué incluye la edición de un video corto y de quién es el video final?",
        answer: `Cada video corto incluye una ronda de cambios, y cada ronda adicional cuesta ${CHANGE}. Una ronda es un ajuste al video entregado, como cortes, texto o música, enviado en una sola lista; una idea nueva cuenta como un video nuevo. Los planes semanales incluyen ${W1.changesPerVideo} ronda de cambios por video en el plan de un video y ${W2.changesPerVideo} en los planes de dos y tres videos. En el plan semanal los videos finales son tuyos y los publicas donde quieras. Para cualquier otro proyecto esta página no puede prometer más que eso, así que pide que la propiedad y los derechos de la música queden por escrito en tu cotización antes de empezar.`,
      },
      {
        id: "batch-cost",
        question: "¿Cuánto cuesta un lote semanal de Reels?",
        answer: `Un lote semanal cuesta ${usd(W1.pricePerWeek)} por ${W1.videosPerWeek} video, ${usd(W2.pricePerWeek)} por ${W2.videosPerWeek} videos o ${usd(W3.pricePerWeek)} por ${W3.videosPerWeek} videos, pagado semana a semana, es decir ${PER_VIDEO_WEEKLY} por video en los planes grandes frente a ${EDIT} por un video suelto. Un paquete de ${SHORT_FORM.packOf} videos son ${SHORT_FORM.packOf} videos sueltos a ${EDIT} cada uno; no se agrega ningún descuento por volumen. Los planes semanales duran al menos ${T.minimumWeeks} semanas y se cancelan antes de cualquier semana posterior. El análisis de Buffer sobre 2.1 millones de publicaciones de Instagram encontró que las cuentas que publican de 3 a 5 veces por semana crecieron en seguidores 0.26%, frente a 0.12% con 1 o 2 publicaciones, así que los planes grandes sirven a quien quiere publicar seguido. Esos datos cubren todo tipo de cuentas y no predicen tu resultado.`,
        source: SOURCES.buffer,
      },
    ],
  },

  "reels-fort-lauderdale": {
    en: [
      {
        id: "format",
        question: "What length and format should a Reel have?",
        answer: `A Reel should be vertical, 9 by 16, and no longer than 3 minutes, and the clips Esteban Moreno Media edits for Fort Lauderdale businesses follow the same rule. Instagram's creator guidance recommends "9 x 16 vertical videos with no borders" and says content must be "3 minutes or less" to be recommended; that page is dated August 2022, so check the live help page for any change. YouTube Help says Shorts are "up to 3 minutes long". Weekly plans cap each finished video at ${T.maxVideoSeconds} seconds. Keep captions and logos inside the platform's safe area so the interface does not cover them.`,
        source: SOURCES.instagramEligibility,
        more: `YouTube's own help page for Shorts is ${SOURCES.youtubeShorts.href}. Both platforms change their rules; the sources document for this page records the day each page was read.`,
      },
      {
        id: "turnaround",
        question: "How fast can a Fort Lauderdale business get a Reel back?",
        answer: `A single Reel takes at least ${DAYS} days, a floor and not a promised date, while a weekly plan returns each video in ${T.deliveryHoursMin} to ${T.deliveryHoursMax} hours. Both start from clips you already filmed, so nobody has to travel and a Broward restaurant, dealership or clinic can send files from the phone. Send the originals in one Drive or Dropbox folder, up to ${T.maxFootageMinutes} minutes per video on the weekly plan, and name the platform and the one action the viewer should take. Rush delivery adds ${RUSH}% for 24 to 48 hours or ${SAME}% for same day, confirmed in writing first. One round of changes is included, and each extra round is ${CHANGE}. If the footage still has to be filmed, filming is scoped separately, starting at ${HALF} for a half day of up to 4 hours.`,
      },
      {
        id: "agency-rate",
        question: "How does a per-video Reels price compare with an agency's hourly rate?",
        answer: `Esteban Moreno Media starts a Reel edit at ${EDIT} per video, while Clutch reports that "Most agencies charge between $100–$149 per hour"; the two are priced in different units and are not a like-for-like saving. Clutch's pricing guide, dated September 2026, also puts typical agency projects under $10,000, which describes whole productions with crews rather than edits of footage you already have. The fair comparison is the same job, so ask any provider for the price of one finished vertical video from your clips, the number of included changes, and the delivery time. Here that is ${EDIT} from, one round of changes included, and at least ${DAYS} days for a single video. Filming, a crew or an ad campaign are different jobs and are quoted separately.`,
        source: SOURCES.clutch,
      },
    ],
    es: [
      {
        id: "format",
        question: "¿Qué duración y formato debe tener un Reel?",
        answer: `Un Reel debe ser vertical, 9 por 16, y durar como máximo 3 minutos, y los clips que Esteban Moreno Media edita para negocios de Fort Lauderdale siguen esa misma regla. La guía de Instagram para creadores recomienda videos verticales de 9 x 16 sin bordes y dice que el contenido debe durar 3 minutos o menos para ser recomendado; esa página es de agosto de 2022, así que revisa la página de ayuda vigente por si cambió. La ayuda de YouTube dice que los Shorts duran hasta 3 minutos. Los planes semanales limitan cada video final a ${T.maxVideoSeconds} segundos. Mantén subtítulos y logos dentro del área segura de la plataforma para que la interfaz no los tape.`,
        source: SOURCES.instagramEligibility,
        more: `La página de ayuda de YouTube para Shorts es ${SOURCES.youtubeShorts.href}. Ambas plataformas cambian sus reglas; el documento de fuentes de esta página registra el día en que se leyó cada una.`,
      },
      {
        id: "turnaround",
        question: "¿Qué tan rápido recibe un negocio de Fort Lauderdale su Reel?",
        answer: `Un Reel suelto toma al menos ${DAYS} días, un mínimo y no una fecha prometida, mientras que un plan semanal devuelve cada video en ${T.deliveryHoursMin} a ${T.deliveryHoursMax} horas. Ambos parten de clips que ya grabaste, así que nadie viaja y un restaurante, concesionario o clínica de Broward puede enviar archivos desde el celular. Envía los originales en una carpeta de Drive o Dropbox, hasta ${T.maxFootageMinutes} minutos por video en el plan semanal, e indica la plataforma y la acción que debe hacer quien ve el video. La entrega urgente suma ${RUSH}% en 24 a 48 horas o ${SAME}% el mismo día, confirmado antes por escrito. Se incluye una ronda de cambios y cada ronda extra cuesta ${CHANGE}. Si el material aún hay que grabarlo, la grabación se cotiza aparte, desde ${HALF} por medio día de hasta 4 horas.`,
      },
      {
        id: "agency-rate",
        question: "¿Cómo se compara un precio por video con la tarifa por hora de una agencia?",
        answer: `Esteban Moreno Media empieza la edición de un Reel en ${EDIT} por video, mientras que Clutch informa que la mayoría de las agencias cobra entre $100 y $149 por hora; son unidades distintas y no un ahorro comparable uno a uno. La guía de precios de Clutch, de septiembre de 2026, también ubica los proyectos típicos de agencia por debajo de $10,000, que describe producciones completas con equipo y no ediciones de material que ya tienes. La comparación justa es el mismo trabajo, así que pide a cualquier proveedor el precio de un video vertical terminado a partir de tus clips, la cantidad de cambios incluidos y el plazo. Aquí es desde ${EDIT}, con una ronda de cambios incluida y al menos ${DAYS} días para un video suelto. La grabación, un equipo o una campaña son otros trabajos y se cotizan aparte.`,
        source: SOURCES.clutch,
      },
    ],
  },

  "reels-cost-calculator": {
    en: [
      {
        id: "how-many",
        question: "How many Reels a week should a business post?",
        answer: `Between 3 and 5 Instagram posts a week is the range with the strongest published growth result, and one or two a week is a sound start if you can keep it up. Buffer analysed 2.1 million Instagram feed posts from more than 102,000 accounts and reports follower growth of 0.26% at 3 to 5 posts a week against 0.12% at 1 to 2. The data covers all account types and Reels, photos and carousels together, so it is not a promise for a particular business. In this calculator, ${W1.videosPerWeek} video a week is ${usd(W1.pricePerWeek)}, ${W2.videosPerWeek} is ${usd(W2.pricePerWeek)} and ${W3.videosPerWeek} is ${usd(W3.pricePerWeek)}. More than ${W3.videosPerWeek} a week is quoted separately, because no price exists for that volume. Pick the number you can film every week, not the number that looks best on paper.`,
        source: SOURCES.buffer,
      },
      {
        id: "left-out",
        question: "What does the Reels cost estimate leave out?",
        answer: `The estimate covers editing clips you already filmed and nothing else, so filming, rush delivery and extra changes are added separately and are priced on the pricing page. Filming only, without editing, is sold by the half day of up to 4 hours or the full day of up to 8 hours, with a rate for each extra hour. Rush delivery adds ${RUSH}% for 24 to 48 hours or ${SAME}% for same day, confirmed in writing before work starts. One round of changes is included in each video, and each further round has its own price. Music is not a hidden cost on weekly plans: the editor cuts to the beat and you choose the song in the app when you post. Every figure is a starting point and the written quote follows your scope. Nothing in the calculator is a guarantee of views, followers or sales.`,
      },
      {
        id: "send-first",
        question: "What should I send after I get my number?",
        answer: `Send the original clips in one Drive or Dropbox folder, together with the platform, the message and the one action you want a viewer to take. On the weekly plan each video accepts up to ${T.maxFootageMinutes} minutes of footage and returns a finished video of up to ${T.maxVideoSeconds} seconds, so a folder with a few labelled clips works better than one long unedited recording. Originals matter more than screen-recorded copies, because compressed downloads lose sharpness and audio. Add any must-use clip, brand colours or logo, and a reference account whose pacing you like. Then send it with the number from the calculator in the same message, and the written quote comes back for that exact scope. A single video is at least ${DAYS} days; weekly plans are ${T.deliveryHoursMin} to ${T.deliveryHoursMax} hours.`,
      },
    ],
    es: [
      {
        id: "how-many",
        question: "¿Cuántos Reels a la semana debe publicar un negocio?",
        answer: `Entre 3 y 5 publicaciones de Instagram por semana es el rango con el mejor resultado de crecimiento publicado, y una o dos por semana es un buen comienzo si las puedes sostener. Buffer analizó 2.1 millones de publicaciones de Instagram de más de 102,000 cuentas y reporta un crecimiento de seguidores de 0.26% con 3 a 5 publicaciones por semana frente a 0.12% con 1 o 2. Los datos cubren todo tipo de cuentas y mezclan Reels, fotos y carruseles, así que no son una promesa para un negocio en particular. En esta calculadora, ${W1.videosPerWeek} video por semana cuesta ${usd(W1.pricePerWeek)}, ${W2.videosPerWeek} cuestan ${usd(W2.pricePerWeek)} y ${W3.videosPerWeek} cuestan ${usd(W3.pricePerWeek)}. Más de ${W3.videosPerWeek} por semana se cotiza aparte, porque no existe un precio para ese volumen. Elige el número que puedas grabar cada semana, no el que se ve mejor en el papel.`,
        source: SOURCES.buffer,
      },
      {
        id: "left-out",
        question: "¿Qué deja fuera la estimación de costo de Reels?",
        answer: `La estimación cubre editar clips que ya grabaste y nada más, así que la grabación, la entrega urgente y los cambios extra se suman aparte y se precian en la página de precios. Solo grabación, sin edición, se vende por medio día de hasta 4 horas o por día completo de hasta 8 horas, con una tarifa por cada hora extra. La entrega urgente suma ${RUSH}% en 24 a 48 horas o ${SAME}% el mismo día, confirmado por escrito antes de empezar. Cada video incluye una ronda de cambios y cada ronda adicional tiene su propio precio. La música no es un costo oculto en los planes semanales: el editor corta al ritmo y tú eliges la canción en la app al publicar. Toda cifra es un punto de partida y la cotización por escrito sigue tu alcance. Nada en la calculadora garantiza vistas, seguidores o ventas.`,
      },
      {
        id: "send-first",
        question: "¿Qué debo enviar después de ver mi número?",
        answer: `Envía los clips originales en una carpeta de Drive o Dropbox, junto con la plataforma, el mensaje y la acción que quieres que haga quien ve el video. En el plan semanal cada video admite hasta ${T.maxFootageMinutes} minutos de material y devuelve un video final de hasta ${T.maxVideoSeconds} segundos, así que una carpeta con unos pocos clips con nombre funciona mejor que una sola grabación larga sin ordenar. Los originales importan más que las copias grabadas de pantalla, porque las descargas comprimidas pierden nitidez y audio. Suma cualquier clip obligatorio, los colores o el logo de la marca y una cuenta de referencia cuyo ritmo te guste. Envíalo con el número de la calculadora en el mismo mensaje y la cotización por escrito llega para ese alcance exacto. Un video suelto toma al menos ${DAYS} días; los planes semanales, ${T.deliveryHoursMin} a ${T.deliveryHoursMax} horas.`,
      },
    ],
  },

  pricing: {
    en: [
      {
        id: "listing-video",
        question: "How much does a real estate listing video cost?",
        answer: `A vertical listing Reel of up to ${DERIVED_PRICES.listingReelMaxSeconds} seconds costs ${usd(DERIVED_PRICES.listingReel)}, and a listing walkthrough with a horizontal cut and a vertical cut costs ${usd(DERIVED_PRICES.listingWalkthrough)}. The Reel includes up to 1 hour at the property and the walkthrough up to 2 hours. A longer, premium listing video is ${usd(REAL_ESTATE_MEDIA_PRICES.premiumListingVideoPerMinute)} per finished minute. A reshoot is ${usd(REAL_ESTATE_MEDIA_PRICES.reshootFee)} and a property outside the usual area adds ${usd(REAL_ESTATE_MEDIA_PRICES.outOfAreaFee)}. If you have already filmed the home, editing it starts from ${EDIT} per video. Drone shots are flown by an FAA Part 107 licensed pilot partner. Every figure is a starting point, and the written quote follows the size of the home and the number of cuts you want.`,
      },
      {
        id: "rush-and-changes",
        question: "What do rush delivery and extra changes cost?",
        answer: `Rush delivery adds ${RUSH}% to the project total for 24 to 48 hours, or ${SAME}% for same day, and a round of changes beyond the one included costs ${CHANGE} per short video or ${usd(REVISION_ROUNDS.filmOrProject)} per film or project. Both rules are confirmed in writing before work starts. Without a rush, a single video takes at least ${DAYS} days, which is a floor and not a promised date, and weekly plans are delivered in ${T.deliveryHoursMin} to ${T.deliveryHoursMax} hours. The cheapest way to avoid extra rounds is to send every change as one list after the first draft, because the included round covers one adjustment to the delivered video: cuts, text or music. A new idea is a new video and is priced as one.`,
      },
      {
        id: "quote-details",
        question: "What should I tell you to get an accurate quote?",
        answer: `Tell us what footage exists, what has to be filmed, where it will run and the date you need it. Those four answers move the price more than anything else on this page. Editing footage you already have starts from ${EDIT} per video. Filming only, without editing, is ${HALF} for a half day of up to 4 hours and ${FULL} for a full day of up to 8 hours, plus ${EXTRA_HOUR} for each extra hour, and an edit is added on top when you want finished clips. Say whether you need Spanish, English or both, and name any drone work, which is flown by an FAA Part 107 licensed pilot partner. The quote comes back in writing for that scope, and every price listed here is a starting point we can talk through.`,
      },
    ],
    es: [
      {
        id: "listing-video",
        question: "¿Cuánto cuesta un video de una propiedad en venta?",
        answer: `Un Reel vertical de una propiedad de hasta ${DERIVED_PRICES.listingReelMaxSeconds} segundos cuesta ${usd(DERIVED_PRICES.listingReel)}, y un recorrido con corte horizontal y corte vertical cuesta ${usd(DERIVED_PRICES.listingWalkthrough)}. El Reel incluye hasta 1 hora en la propiedad y el recorrido hasta 2 horas. Un video de listado más largo y premium cuesta ${usd(REAL_ESTATE_MEDIA_PRICES.premiumListingVideoPerMinute)} por minuto terminado. Una nueva sesión de grabación cuesta ${usd(REAL_ESTATE_MEDIA_PRICES.reshootFee)} y una propiedad fuera del área habitual suma ${usd(REAL_ESTATE_MEDIA_PRICES.outOfAreaFee)}. Si ya grabaste la casa, editarla empieza desde ${EDIT} por video. Las tomas con dron las vuela un piloto aliado con licencia FAA Part 107. Toda cifra es un punto de partida y la cotización por escrito sigue el tamaño de la casa y la cantidad de cortes que quieras.`,
      },
      {
        id: "rush-and-changes",
        question: "¿Cuánto cuestan la entrega urgente y los cambios extra?",
        answer: `La entrega urgente suma ${RUSH}% al total del proyecto en 24 a 48 horas, o ${SAME}% el mismo día, y una ronda de cambios más allá de la incluida cuesta ${CHANGE} por video corto o ${usd(REVISION_ROUNDS.filmOrProject)} por película o proyecto. Ambas reglas se confirman por escrito antes de empezar. Sin urgencia, un video suelto toma al menos ${DAYS} días, un mínimo y no una fecha prometida, y los planes semanales se entregan en ${T.deliveryHoursMin} a ${T.deliveryHoursMax} horas. La forma más barata de evitar rondas extra es enviar todos los cambios en una sola lista después del primer borrador, porque la ronda incluida cubre un ajuste al video entregado: cortes, texto o música. Una idea nueva es un video nuevo y se cotiza como tal.`,
      },
      {
        id: "quote-details",
        question: "¿Qué debo contarte para recibir una cotización exacta?",
        answer: `Cuéntanos qué material existe, qué hay que grabar, dónde se va a publicar y la fecha en que lo necesitas. Esas cuatro respuestas mueven el precio más que cualquier otra cosa de esta página. Editar material que ya tienes empieza desde ${EDIT} por video. Solo grabación, sin edición, cuesta ${HALF} por medio día de hasta 4 horas y ${FULL} por día completo de hasta 8 horas, más ${EXTRA_HOUR} por cada hora extra, y la edición se suma cuando quieres clips terminados. Indica si necesitas español, inglés o ambos, y menciona cualquier trabajo con dron, que lo vuela un piloto aliado con licencia FAA Part 107. La cotización vuelve por escrito para ese alcance, y todo precio listado aquí es un punto de partida que se puede conversar.`,
      },
    ],
  },

  "yacht-party": {
    en: [
      {
        id: "duration",
        question: "How long should a yacht party shoot be?",
        answer: `A yacht party shoot is booked as a half day or a full day, and a half day is the minimum. Filming only, with the footage handed over unedited, is ${usd(YACHT_PRODUCTION.halfDaySolo)} for a half day and ${usd(YACHT_PRODUCTION.fullDaySolo)} for a full day with one operator, and ${usd(YACHT_PRODUCTION.halfDayTwoPerson)} and ${usd(YACHT_PRODUCTION.fullDayTwoPerson)} with two people. Which one fits depends on the cruise hours you send, and the written quote says which one applies. Tell us the departure marina, the hours on the water and the guest count, and say whether you want a horizontal recap, vertical Reels or both. Delivery time is quoted per project once the date and deliverables are known.`,
      },
      {
        id: "drone",
        question: "Can a drone film my yacht party?",
        answer: `Yes, drone shots can be added, and they are flown by an FAA Part 107 licensed pilot partner. A marine drone add-on is ${usd(YACHT_PRODUCTION.marineDroneAddOn)} to a yacht shoot, and the finished full-day party film with marine drone tracking is quoted from the yacht full-day bundle on this page. The licence matters because federal rule 14 CFR 107.12 states that the person flying "has a remote pilot certificate with a small UAS rating". Ask for the drone to be named as its own line in the written quote so the scope is clear and nothing is assumed. If you are marketing a charter boat rather than filming a party, the yacht charter video page is the better fit.`,
        source: SOURCES.part107,
      },
    ],
    es: [
      {
        id: "duration",
        question: "¿Cuánto debe durar la grabación de una fiesta en yate?",
        answer: `La grabación de una fiesta en yate se reserva por medio día o por día completo, y medio día es el mínimo. Solo grabación, con el material entregado sin editar, cuesta ${usd(YACHT_PRODUCTION.halfDaySolo)} por medio día y ${usd(YACHT_PRODUCTION.fullDaySolo)} por día completo con un operador, y ${usd(YACHT_PRODUCTION.halfDayTwoPerson)} y ${usd(YACHT_PRODUCTION.fullDayTwoPerson)} con dos personas. Cuál conviene depende de las horas de navegación que envíes, y la cotización por escrito indica cuál aplica. Indícanos la marina de salida, las horas en el agua y la cantidad de invitados, y si quieres un resumen horizontal, Reels verticales o ambos. El tiempo de entrega se cotiza por proyecto cuando se conocen la fecha y los entregables.`,
      },
      {
        id: "drone",
        question: "¿Se puede grabar mi fiesta en yate con dron?",
        answer: `Sí, se pueden añadir tomas con dron, y las vuela un piloto aliado con licencia FAA Part 107. El complemento de dron marino cuesta ${usd(YACHT_PRODUCTION.marineDroneAddOn)} sobre la grabación del yate, y el video final de día completo con seguimiento de dron marino se cotiza desde el paquete de yate de día completo de esta página. La licencia importa porque la regla federal 14 CFR 107.12 establece que quien vuela debe tener un certificado de piloto remoto con la habilitación de sistemas de aeronaves pequeñas no tripuladas. Pide que el dron quede nombrado como una línea propia en la cotización por escrito para que el alcance sea claro y nada se dé por hecho. Si lo que promocionas es un barco de charter y no una fiesta, la página de video para charters de yates es la opción adecuada.`,
        source: SOURCES.part107,
      },
    ],
  },
  "restaurant-video-miami": {
    en: [
      {
        id: "restaurant-cost",
        question: "How much does a restaurant video cost in Miami?",
        answer: `A restaurant promo video from Esteban Moreno Media starts at ${PROMO} per project, and the written quote sets the final number once the dishes, the room and the deliverables are known. If the restaurant already has footage, editing starts from ${EDIT} per video. If the footage still has to be filmed, filming only is ${HALF} for a half day of up to 4 hours and ${FULL} for a full day of up to 8 hours, plus ${EXTRA_HOUR} for each extra hour, and an edit is added when you want finished clips. ${TRAVEL_EN} Send the restaurant name, the dishes or moments to show, the platform and the date you want it live, and the quote comes back in writing for that scope.`,
      },
    ],
    es: [
      {
        id: "restaurant-cost",
        question: "¿Cuánto cuesta un video para un restaurante en Miami?",
        answer: `Un video promocional de restaurante de Esteban Moreno Media empieza en ${PROMO} por proyecto, y la cotización por escrito fija el número final cuando se conocen los platos, el local y los entregables. Si el restaurante ya tiene material, la edición empieza desde ${EDIT} por video. Si el material aún hay que grabarlo, solo la grabación cuesta ${HALF} por medio día de hasta 4 horas y ${FULL} por día completo de hasta 8 horas, más ${EXTRA_HOUR} por cada hora extra, y la edición se suma cuando quieres clips terminados. ${TRAVEL_ES} Envía el nombre del restaurante, los platos o momentos que quieres mostrar, la plataforma y la fecha de publicación, y la cotización vuelve por escrito para ese alcance.`,
      },
    ],
  },

  "video-production-fort-lauderdale": {
    en: [
      {
        id: "production-cost",
        question: "How much does video production cost in Fort Lauderdale?",
        answer: `Filming in Fort Lauderdale is ${HALF} for a half day of up to 4 hours and ${FULL} for a full day of up to 8 hours, plus ${EXTRA_HOUR} for each extra hour, and editing starts from ${EDIT} per video, so a finished business video is priced as filming plus editing. Weekly editing plans run ${usd(W1.pricePerWeek)} a week for ${W1.videosPerWeek} video, and the Local Presence on-site production plan starts from ${ON_SITE_MONTH} a month. Broward County is inside the included travel zone, so a Fort Lauderdale shoot carries no travel fee. ${TRAVEL_EN} Every figure is a starting point; tell us what footage exists, what has to be filmed, where it will run and the date, and the written quote follows that scope.`,
      },
    ],
    es: [
      {
        id: "production-cost",
        question: "¿Cuánto cuesta la producción de video en Fort Lauderdale?",
        answer: `Grabar en Fort Lauderdale cuesta ${HALF} por medio día de hasta 4 horas y ${FULL} por día completo de hasta 8 horas, más ${EXTRA_HOUR} por cada hora extra, y la edición empieza desde ${EDIT} por video, así que un video de negocio terminado se precia como grabación más edición. Los planes semanales de edición cuestan ${usd(W1.pricePerWeek)} por semana por ${W1.videosPerWeek} video, y el plan de producción en sitio Presencia Local empieza desde ${ON_SITE_MONTH} al mes. El condado de Broward está dentro de la zona de traslado incluido, así que una sesión en Fort Lauderdale no lleva tarifa de traslado. ${TRAVEL_ES} Cuéntanos qué material existe, qué hay que grabar y la fecha, y la cotización por escrito sigue ese alcance.`,
      },
    ],
  },

  "private-party-south-florida": {
    en: [
      {
        id: "party-cost",
        question: "How much does it cost to film a private party in South Florida?",
        answer: `A private party starts at ${LIGHT} for up to 4 hours of filming, two edited Reels and the raw footage; a finished film starts from ${PARTY_HALF} for a half day, a full day from ${PARTY_FULL}, and a full day with a two-person crew from ${PARTY_TWO}, covering the consultation, the coverage and an edited highlight film. Filming only, with no edit, is ${HALF} for a half day of up to 4 hours and ${FULL} for a full day of up to 8 hours, plus ${EXTRA_HOUR} for each extra hour. If you already filmed the party, editing your clips starts from ${EDIT} per video. ${TRAVEL_EN} Send the date, the venue, the guest count and the moments you cannot miss, and the written quote confirms the scope before the date.`,
      },
      {
        id: "birthday-fort-lauderdale",
        question: "Who films a birthday party in Fort Lauderdale?",
        answer: `Esteban Moreno Media films birthday parties from its Fort Lauderdale base, and a Broward County party sits inside the included travel zone, so the price is the film itself. The light package starts at ${LIGHT}: up to 4 hours of filming, two edited highlight Reels and the raw footage within 48 hours. A half-day birthday film starts from ${PARTY_HALF} and a full day from ${PARTY_FULL}, each with an edited highlight film. If family and friends already filmed the day, editing those clips into a short video starts from ${EDIT}. The same booking works for a quinceañera, a christening, a graduation or a baby shower. Send the date, the place, who has to appear and the one or two moments to keep, and the written quote comes back for that exact scope. Any drone shot is flown by an FAA Part 107 licensed pilot partner and named as its own line.`,
      },
    ],
    es: [
      {
        id: "party-cost",
        question: "¿Cuánto cuesta grabar una fiesta privada en el sur de Florida?",
        answer: `Una fiesta privada parte desde ${LIGHT} por 4 horas, dos Reels editados y el material en bruto; una película terminada parte desde ${PARTY_HALF} por medio día, el día completo desde ${PARTY_FULL} y el día completo con dos personas de equipo desde ${PARTY_TWO}, e incluye la consulta, la cobertura y una película resumen editada. Solo grabación, sin edición, cuesta ${HALF} por medio día de hasta 4 horas y ${FULL} por día completo de hasta 8 horas, más ${EXTRA_HOUR} por cada hora extra. Si ya grabaste la fiesta, editar tus clips empieza desde ${EDIT} por video. ${TRAVEL_ES} Envía la fecha, el lugar, la cantidad de invitados y los momentos que no pueden faltar, y la cotización por escrito confirma el alcance antes de la fecha.`,
      },
      {
        id: "birthday-fort-lauderdale",
        question: "¿Quién graba una fiesta de cumpleaños en Fort Lauderdale?",
        answer: `Esteban Moreno Media graba fiestas de cumpleaños desde su base en Fort Lauderdale, y una fiesta en el condado de Broward está dentro de la zona de traslado incluido, así que el precio es el de la película. El paquete ligero parte desde ${LIGHT}: hasta 4 horas de grabación, dos Reels editados y el material en bruto en 48 horas. Una película de cumpleaños de medio día parte desde ${PARTY_HALF} y un día completo desde ${PARTY_FULL}, ambas con una película resumen editada. Si familia y amigos ya grabaron el día, editar esos clips en un video corto empieza desde ${EDIT}. La misma reserva sirve para una quinceañera, un bautizo, una graduación o un baby shower. Envía la fecha, el lugar, quién debe aparecer y uno o dos momentos que guardar, y la cotización por escrito vuelve para ese alcance exacto. Cualquier toma con dron la vuela un piloto aliado con licencia FAA Part 107 y se nombra como una línea propia.`,
      },
    ],
  },

  "real-estate-listing-south-florida": {
    en: [
      {
        id: "listing-cost",
        question: "How much does a real estate listing video cost in Fort Lauderdale?",
        answer: `A vertical listing Reel of up to ${DERIVED_PRICES.listingReelMaxSeconds} seconds costs ${usd(DERIVED_PRICES.listingReel)}, and a listing walkthrough with a horizontal cut and a vertical cut costs ${usd(DERIVED_PRICES.listingWalkthrough)}, with no travel fee inside the included zone that covers Broward County. A longer premium listing video is ${usd(REAL_ESTATE_MEDIA_PRICES.premiumListingVideoPerMinute)} per finished minute, a reshoot is ${usd(REAL_ESTATE_MEDIA_PRICES.reshootFee)}, and a property outside the usual area adds ${usd(REAL_ESTATE_MEDIA_PRICES.outOfAreaFee)} per property. If you or the agent already filmed the home, editing it into Reels starts from ${EDIT} per video. Drone shots are flown by an FAA Part 107 licensed pilot partner. Send the address area, the size of the home and the cuts you want, and the written quote follows.`,
      },
    ],
    es: [
      {
        id: "listing-cost",
        question: "¿Cuánto cuesta un video de listado de bienes raíces en Fort Lauderdale?",
        answer: `Un Reel vertical de una propiedad de hasta ${DERIVED_PRICES.listingReelMaxSeconds} segundos cuesta ${usd(DERIVED_PRICES.listingReel)}, y un recorrido con corte horizontal y corte vertical cuesta ${usd(DERIVED_PRICES.listingWalkthrough)}, sin tarifa de traslado dentro de la zona incluida que cubre el condado de Broward. Un video de listado premium más largo cuesta ${usd(REAL_ESTATE_MEDIA_PRICES.premiumListingVideoPerMinute)} por minuto terminado, una nueva sesión de grabación cuesta ${usd(REAL_ESTATE_MEDIA_PRICES.reshootFee)} y una propiedad fuera del área habitual suma ${usd(REAL_ESTATE_MEDIA_PRICES.outOfAreaFee)} por propiedad. Si tú o el agente ya grabaron la casa, editarla en Reels empieza desde ${EDIT} por video. Las tomas con dron las vuela un piloto aliado con licencia FAA Part 107. Envía la zona, el tamaño de la casa y los cortes que quieres, y la cotización por escrito sigue.`,
      },
    ],
  },

  "creator-editing-miami": {
    en: [
      {
        id: "creator-cost",
        question: "How much does a video editor for content creators in Miami cost?",
        answer: `Editing for a content creator starts from ${EDIT} per video, with one round of changes included and each extra round ${CHANGE}. Weekly plans are ${usd(W1.pricePerWeek)} a week for ${W1.videosPerWeek} video, ${usd(W2.pricePerWeek)} for ${W2.videosPerWeek} videos and ${usd(W3.pricePerWeek)} for ${W3.videosPerWeek} videos, which is ${PER_VIDEO_WEEKLY} per video on the larger plans, and each video comes back in ${T.deliveryHoursMin} to ${T.deliveryHoursMax} hours. A single video takes at least ${DAYS} days, a floor and not a promised date. The work is remote, so you send the original clips in one folder and nobody has to travel; say whether the finished video should be in Spanish, English or both. Rush delivery adds ${RUSH}% for 24 to 48 hours.`,
      },
    ],
    es: [
      {
        id: "creator-cost",
        question: "¿Cuánto cuesta un editor de video para creadores de contenido en Miami?",
        answer: `La edición para un creador de contenido empieza desde ${EDIT} por video, con una ronda de cambios incluida y cada ronda extra a ${CHANGE}. Los planes semanales cuestan ${usd(W1.pricePerWeek)} por semana por ${W1.videosPerWeek} video, ${usd(W2.pricePerWeek)} por ${W2.videosPerWeek} videos y ${usd(W3.pricePerWeek)} por ${W3.videosPerWeek} videos, es decir ${PER_VIDEO_WEEKLY} por video en los planes grandes, y cada video vuelve en ${T.deliveryHoursMin} a ${T.deliveryHoursMax} horas. Un video suelto toma al menos ${DAYS} días, un mínimo y no una fecha prometida. El trabajo es remoto: envías los clips originales en una carpeta y nadie viaja; indica si el video final debe estar en español, inglés o ambos. La entrega urgente suma ${RUSH}% en 24 a 48 horas.`,
      },
    ],
  },
};

export function subQuestionsFor(page: SubQuestionPageId, locale: SubQuestionLocale): SubQuestion[] {
  return SUBQUESTIONS[page][locale];
}
