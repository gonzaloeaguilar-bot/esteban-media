import { COMPARISON_CHECKED } from "@/lib/competitor-comparison";
import {
  ARRANQUE_WEEKLY_OPTIONS,
  CELEBRATION_FILM_BUNDLES,
  COMPETITIVE_OFFERS,
  FILMING_RATES,
  REAL_ESTATE_PLANS,
  RESTAURANT_PROMO,
  SHORT_FORM,
  SUBTITLING_PRICES,
  TRAVEL_FEE_SCHEDULE,
  TURNKEY_PRODUCTION_BUNDLES,
  YACHT_PRODUCTION,
  YOUTUBE_LENGTH_LADDER,
  usd,
} from "@/lib/pricing";
import { realEstatePerPost } from "@/lib/real-estate-plans";

/**
 * Answer-first opening paragraphs (2026-12-13, gaps #13, #15, #16, #20-#23, #25,
 * #26 in the vault page esteban-50-gaps-2026-12-13).
 *
 * Why: on 2026-12-08 ChatGPT named Esteban Moreno Media on 12 of 54 non-brand
 * buyer questions; on the Spanish-editor and birthday questions he was named
 * 13/13 times but his own page was cited 0/13, and 57 of 145 citations went to
 * the home page. The pages that should own those questions opened with a
 * slogan, so an engine quoting the first paragraph had no price, no scope and
 * no place to quote. Each entry below is the page's FIRST paragraph: it names
 * the business, answers the tracked question (scratchpad prompts.json id in the
 * comment) with the price, what it includes and the area, in the page's own
 * language.
 *
 * Truth rules: every figure is read from lib/pricing.ts (or computed from it);
 * no turnaround is promised unless pricing.ts carries it; drone work is never
 * mentioned here; the studio is "a small, AI-first studio".
 */

const EDIT = usd(SHORT_FORM.perVideoFrom);
const HALF = usd(FILMING_RATES.halfDay);
const FULL = usd(FILMING_RATES.fullDay);
const H_HOURS = FILMING_RATES.halfDayHours;
const F_HOURS = FILMING_RATES.fullDayHours;
const C = CELEBRATION_FILM_BUNDLES;
const O = COMPETITIVE_OFFERS;
const S = SUBTITLING_PRICES;
const FREE_MILES = TRAVEL_FEE_SCHEDULE.tiers[0].maxMiles;
const [YT1, YT2, YT3] = YOUTUBE_LENGTH_LADDER;
const WEEK_ONE = ARRANQUE_WEEKLY_OPTIONS[0];
const RE_PRICES = REAL_ESTATE_PLANS.map((p) => usd(p.price));
const RE_ESSENTIAL = REAL_ESTATE_PLANS[0];
const RE_ESSENTIAL_POST = realEstatePerPost(RE_ESSENTIAL);

export const ANSWER_FIRST_LEADS = {
  // birthday / private party, Fort Lauderdale (AI 12-08: named 13/13, cited 0/13)
  "/services/private-party-videographer-south-florida": `Esteban Moreno Media films birthday parties and private celebrations in Fort Lauderdale and across South Florida from ${usd(C.light)}: up to ${C.lightHours} hours of filming, ${C.lightReels} edited highlight Reels with music and captions, and all the raw footage within ${C.lightRawFilesHours} hours. Up to 6 hours with ${O.celebrationSixHourReels} Reels is ${usd(O.celebrationSixHour)}, up to 8 hours with ${O.celebrationEightHourReels} Reels is ${usd(O.celebrationEightHour)}, and there is no travel fee within the first ${FREE_MILES} estimated drive miles of Fort Lauderdale.`,
  "/es/videografo-para-fiestas-privadas-sur-de-florida": `Esteban Moreno Media graba cumpleaños y fiestas privadas en Fort Lauderdale y en todo el sur de la Florida desde ${usd(C.light)}: hasta ${C.lightHours} horas de grabación, ${C.lightReels} Reels editados con música y subtítulos, y todo el material en bruto en ${C.lightRawFilesHours} horas. Hasta 6 horas con ${O.celebrationSixHourReels} Reels cuesta ${usd(O.celebrationSixHour)}, hasta 8 horas con ${O.celebrationEightHourReels} Reels cuesta ${usd(O.celebrationEightHour)}, y no hay cargo de traslado en las primeras ${FREE_MILES} millas estimadas desde Fort Lauderdale.`,

  // spanish-subtitles-miami (AI 12-08: answer went to Traducasa)
  "/services/bilingual-video-subtitling-service": `Esteban Moreno Media adds Spanish and English subtitles to business videos for Miami and South Florida companies: ${usd(S.perShortVideo)} per short video up to ${S.maxShortSeconds} seconds, or ${usd(S.longFormPerMinute)} per minute of audio for longer recordings (${usd(S.longFormMinimum)} minimum). Esteban translates and times every line himself and delivers the captions burned into the video, as an SRT file, or both.`,
  "/es/servicio-de-subtitulado-bilingue-de-video": `Esteban Moreno Media pone subtítulos en español e inglés a videos de empresas de Miami y del sur de la Florida: ${usd(S.perShortVideo)} por video corto de hasta ${S.maxShortSeconds} segundos, o ${usd(S.longFormPerMinute)} por minuto de audio en grabaciones largas (mínimo ${usd(S.longFormMinimum)}). Esteban traduce y sincroniza cada línea él mismo y entrega los subtítulos quemados en el video, como archivo SRT o en los dos formatos.`,

  // talking-head-cleanup-sfl / talking-head-cleanup-en (AI 12-08: BarkFlair, free previews)
  "/services/talking-head-video-editing": `Esteban Moreno Media cuts the pauses and retakes out of talking-head videos and cleans the audio, remotely from Fort Lauderdale for South Florida and anywhere else: a finished YouTube video of ${YT1.minMinutes} to ${YT1.maxMinutes} minutes is ${usd(YT1.usd)}, ${YT2.minMinutes} to ${YT2.maxMinutes} minutes ${usd(YT2.usd)} and ${YT3.minMinutes} to ${YT3.maxMinutes} minutes ${usd(YT3.usd)}. Each vertical Short cut from it starts at ${EDIT}, and Spanish or English captions are ${usd(S.longFormPerMinute)} per minute of audio (${usd(S.longFormMinimum)} minimum).`,
  "/es/edicion-de-video-hablando-a-camara": `Esteban Moreno Media corta las pausas y las repeticiones de tus videos hablando a cámara y limpia el audio, a distancia desde Fort Lauderdale para el sur de la Florida y cualquier otro lugar: un video de YouTube terminado de ${YT1.minMinutes} a ${YT1.maxMinutes} minutos cuesta ${usd(YT1.usd)}, de ${YT2.minMinutes} a ${YT2.maxMinutes} minutos ${usd(YT2.usd)} y de ${YT3.minMinutes} a ${YT3.maxMinutes} minutos ${usd(YT3.usd)}. Cada Short vertical sacado de ese video parte desde ${EDIT}, y los subtítulos en español o inglés cuestan ${usd(S.longFormPerMinute)} por minuto de audio (mínimo ${usd(S.longFormMinimum)}).`,

  // realtor-monthly-reels-ftl / realtor-reels-monthly-en (AI 12-08: The Visuals Lab)
  "/services/real-estate-reels-video-editor-south-florida": `Esteban Moreno Media turns Fort Lauderdale and South Florida agents' listing walkthrough clips into Reels: one Reel edited from your clips starts at ${EDIT}, and the monthly real estate plans, with the property shoots included, are ${RE_PRICES.join(", ")} a month. On the ${RE_ESSENTIAL.postsPerWeek}-a-week Essential plan that is about ${usd(RE_ESSENTIAL_POST.max)} per post or Reel, counting 4 weeks a month.`,
  "/es/editor-de-video-real-estate-miami": `Esteban Moreno Media convierte en Reels los recorridos que graban los agentes inmobiliarios de Miami, Fort Lauderdale y el sur de la Florida: un Reel editado con tus clips parte desde ${EDIT}, y los planes mensuales de bienes raíces, con las sesiones de las propiedades incluidas, cuestan ${RE_PRICES.join(", ")} al mes. En el plan Essential, de ${RE_ESSENTIAL.postsPerWeek} publicaciones por semana, sale a unos ${usd(RE_ESSENTIAL_POST.max)} por publicación o Reel, contando 4 semanas al mes.`,

  // yacht-video-ftl (AI 12-08: Coastal Creative Media; gap #25)
  "/services/yacht-charter-video-production-fort-lauderdale": `Esteban Moreno Media films yacht and boat videos in Fort Lauderdale for charters and sales: a half-day shoot is ${usd(YACHT_PRODUCTION.halfDaySolo)} for raw footage or ${usd(TURNKEY_PRODUCTION_BUNDLES.yachtHalfDay)} turnkey with the edit, a boat listing is ${usd(O.boatListingPerFoot)} per foot (${usd(O.boatListingMinimum)} minimum) for photos and video, and a ${O.yachtPartyLightHours}-hour yacht party package with ${O.yachtPartyLightReels} Reels is ${usd(O.yachtPartyLight)}. Editing your own boat footage starts at ${EDIT} per video, with captions in English and Spanish.`,

  // restaurant videographer Miami (gap #26) / es-restaurante-latino-ftl
  "/services/restaurant-promo-video-editing-miami": `Esteban Moreno Media films and edits restaurant video for Miami from its Fort Lauderdale base: filming is ${HALF} for a half day (up to ${H_HOURS} hours) or ${FULL} for a full day (up to ${F_HOURS} hours), a promo edit from your restaurant's own footage starts at ${usd(RESTAURANT_PROMO.from)} per project, and one Reel from your clips is ${EDIT}, in Spanish or English.`,
  "/es/video-para-restaurantes-miami": `Esteban Moreno Media hace videos cortos en español para Instagram y TikTok de restaurantes de Miami, Fort Lauderdale y el sur de la Florida: un Reel editado con tus clips cuesta ${EDIT}, una promoción para tu local parte desde ${usd(RESTAURANT_PROMO.from)} por proyecto y, si hay que grabar, medio día (hasta ${H_HOURS} horas) cuesta ${HALF}.`,

  // phone-footage-es-miami / bilingual-editor-miami (AI 12-08: named, page not cited)
  "/es/editor-de-video-miami": `Esteban Moreno Media edita en español los videos que grabaste con el celular para tu negocio en Miami y los convierte en Reels: desde ${EDIT} por video con una ronda de cambios, o ${usd(WEEK_ONE.pricePerWeek)} por semana por ${WEEK_ONE.videosPerWeek} video semanal. Esteban trabaja a distancia desde Fort Lauderdale para todo Miami-Dade; su idioma principal es el español y habla inglés con fluidez para proyectos bilingües.`,

  // video production cost Fort Lauderdale (gap #17: mentioned 1/34, cited 0)
  "/guides/video-production-cost-fort-lauderdale": `Video production in Fort Lauderdale costs ${HALF} for a half day of filming (up to ${H_HOURS} hours) and ${FULL} for a full day (up to ${F_HOURS} hours) with Esteban Moreno Media, a small, AI-first studio based in Fort Lauderdale; editing footage you already have starts at ${EDIT} per video, and a turnkey half day with the edit included starts at ${usd(TURNKEY_PRODUCTION_BUNDLES.soloHalfDay)}. The table below sets these prices next to other South Florida studios' published rates, checked ${COMPARISON_CHECKED}.`,
  "/es/guias/cuanto-cuesta-la-produccion-de-video-en-fort-lauderdale": `La producción de video en Fort Lauderdale cuesta ${HALF} por medio día de grabación (hasta ${H_HOURS} horas) y ${FULL} por día completo (hasta ${F_HOURS} horas) con Esteban Moreno Media, un pequeño estudio enfocado en IA con base en Fort Lauderdale; editar material que ya tienes parte desde ${EDIT} por video, y medio día llave en mano con la edición incluida parte desde ${usd(TURNKEY_PRODUCTION_BUNDLES.soloHalfDay)}. La tabla de abajo compara estos precios con las tarifas publicadas por otros estudios del sur de la Florida, revisadas el ${COMPARISON_CHECKED}.`,
} as const;

export type AnswerFirstPath = keyof typeof ANSWER_FIRST_LEADS;

export function answerFirstLead(path: AnswerFirstPath): string {
  return ANSWER_FIRST_LEADS[path];
}
