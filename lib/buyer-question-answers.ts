import { FITCE_BOOKING } from "@/lib/verified-bookings";
import {
  CELEBRATION_FILM_BUNDLES,
  ARRANQUE_WEEKLY_OPTIONS,
  CARE_AND_PRODUCTION_PLANS,
  SOCIAL_RETAINERS,
  CREW_RECORDING_RATES,
  ON_SITE_ADD_ONS,
  RAW_FILMING_RATES,
  SHORT_FORM,
  TURNKEY_PRODUCTION_BUNDLES,
  YACHT_PRODUCTION,
  shortFormWeeklyText,
  turnaroundFor,
  usd,
} from "@/lib/pricing";

/**
 * Three buyer questions that ChatGPT (logged-out search), Gemini grounded and
 * Brave AI all answered on 2026-11-26 without citing Esteban Moreno Media
 * (receipts: ~/.claude/state/geo-citation/esteban-chatgpt-web.jsonl,
 * esteban-brave-web.jsonl, esteban.jsonl; vault page
 * esteban-post-directory-read-2026-11-26).
 *
 * Each entry is the answer in the buyer's own words, placed on the page that
 * already exists for that question:
 *   - trade-show booth + raw files  -> /services/trade-show-booth-videographer-fort-lauderdale
 *   - remote bilingual editing      -> /services/hire-remote-video-editor
 *   - Orlando executive interview   -> /guides/central-florida-footage-editing
 * plus the Spanish twin of each.
 *
 * Truth rules for every line here:
 *   - Every price and the turnaround floor are read from lib/pricing.ts.
 *   - Esteban is based in Fort Lauderdale. There is no Orlando office and no
 *     standing Orlando filming offer: outside Broward and Miami-Dade a shoot
 *     needs written availability and a quote first (the guide's own wording).
 *   - Language: Spanish first, fluent English (owner fact on the site).
 *   - The trade-show answer carries the raw-files copy first drafted in
 *     PR #808 (when original files alone are enough vs. when to add an edit).
 *   - No reviews, clients or delivery promises are invented. The raw-file
 *     handoff time is agreed in writing; it is never promised here.
 */

const EDIT_FROM = usd(SHORT_FORM.perVideoFrom);
const RAW_HALF = usd(RAW_FILMING_RATES.halfDay);
const RAW_FULL = usd(RAW_FILMING_RATES.fullDay);
const DAYS = turnaroundFor("arranque").minimumDays;
const EXTRA_HOUR = usd(CREW_RECORDING_RATES.solo.extraHour);
const CELEBRATION_LIGHT = usd(CELEBRATION_FILM_BUNDLES.light);
const CELEBRATION_HALF = usd(CELEBRATION_FILM_BUNDLES.halfDay);
const YACHT_RAW_HALF = usd(YACHT_PRODUCTION.halfDaySolo);
const YACHT_TURNKEY_HALF = usd(TURNKEY_PRODUCTION_BUNDLES.yachtHalfDay);
const YACHT_TURNKEY_FULL = usd(TURNKEY_PRODUCTION_BUNDLES.yachtFullDay);
const MARINE_DRONE = usd(ON_SITE_ADD_ONS.marineDrone);
const SSD_SAME_DAY = usd(ON_SITE_ADD_ONS.rapidSsdDelivery);

// Monthly video partner (2026-12-03): every figure read from lib/pricing.ts.
const [WEEK_1, WEEK_2, WEEK_3] = ARRANQUE_WEEKLY_OPTIONS;
const YOU_FILM = usd(SOCIAL_RETAINERS.youFilm.usd);
const WE_FILM = usd(SOCIAL_RETAINERS.weFilm.usd);
const POSTS = SOCIAL_RETAINERS.weFilm.postsPerMonth;
const PLATFORMS = SOCIAL_RETAINERS.weFilm.platforms;
const PODCAST = usd(CARE_AND_PRODUCTION_PLANS.podcastMulticam.amount);
/** The plan's own source string says "4 episodes, 2 on-location multicam sessions"; a test pins that. */
const PODCAST_EPISODES = 4;
const PODCAST_SESSIONS = 2;

export type BuyerQuestionId =
  | "trade-show-raw-files"
  | "remote-bilingual-editing"
  | "orlando-executive-interview"
  | "art-basel-brand-content"
  | "quinceanera-hialeah-instagram"
  | "doral-spanish-videographer"
  | "yacht-video-fort-lauderdale"
  | "ecommerce-product-video-miami"
  | "monthly-video-partner";

export type BuyerQuestionCopy = {
  /** First-screen sentence: answers the question and names the business. */
  lead: string;
  /** Question-shaped H2. */
  question: string;
  /** 100-180 words, one paragraph, every fact sourced. */
  answer: string;
};

export const BUYER_QUESTION_ANSWERS: Record<
  BuyerQuestionId,
  { path: { en: string; es?: string }; en: BuyerQuestionCopy; es?: BuyerQuestionCopy }
> = {
  "trade-show-raw-files": {
    path: {
      en: "/services/trade-show-booth-videographer-fort-lauderdale",
      es: "/es/videografo-para-ferias-comerciales-fort-lauderdale",
    },
    en: {
      lead: `Esteban Moreno Media, based in Fort Lauderdale, films your trade show booth, product demos and short interviews on the show floor and hands you the raw camera files by shared link, from ${RAW_HALF} for a half day, with the handoff time agreed in writing around your flight home. The crew works in Spanish and English, and the raw files can leave with you the same day on a drive for ${SSD_SAME_DAY}, free if you bring your own.`,
      question:
        "Who can film my trade show booth in Fort Lauderdale and hand me the raw files before I fly home?",
      answer: `Esteban Moreno Media, a small, AI-first studio led by Esteban Moreno in Fort Lauderdale, with a regular second camera operator. Esteban filmed eight hours at the Broward County Convention Center for an exhibitor at FITCE in ${FITCE_BOOKING.monthYear.en}, and because he is local, venues there carry no travel surcharge. Filming only, with no editing, is ${RAW_HALF} for a half day or ${RAW_FULL} for a full day: booth walkthroughs, product demonstrations, visitor flow and short interviews with your team or customers, recorded in 4K with wireless lavalier microphones so voices stay clear over the hall noise. The raw camera files go to you by Google Drive or Dropbox link; tell us your flight time when you book, and the handoff time is agreed in writing before the show opens. Add an edit, from ${EDIT_FROM} per video with a turnaround of at least ${DAYS} days, when you want clips ready to post or a recap for people who were not there. Communication is in Spanish first, with fluent English.`,
    },
    es: {
      lead: `Esteban Moreno Media, con base en Fort Lauderdale, graba tu stand, las demostraciones de producto y entrevistas cortas en la feria y te entrega los archivos originales de cámara por enlace, desde ${RAW_HALF} por medio día, con la hora de entrega acordada por escrito según tu vuelo de regreso. El equipo trabaja en español e inglés, y los archivos originales pueden irse contigo el mismo día en un disco por ${SSD_SAME_DAY}, gratis si traes el tuyo.`,
      question:
        "¿Quién graba el stand de una empresa colombiana o latinoamericana en una feria en Fort Lauderdale o Miami y entrega el material original antes del vuelo de regreso?",
      answer: `Esteban Moreno Media, un pequeño estudio enfocado en IA que dirige Esteban Moreno en Fort Lauderdale, con un segundo camarógrafo habitual. En ${FITCE_BOOKING.monthYear.es} grabó ocho horas en el Centro de Convenciones del Condado de Broward para un expositor de FITCE, y como trabaja en la zona, esos lugares no tienen recargo por traslado. Solo grabación, sin edición, cuesta ${RAW_HALF} por medio día o ${RAW_FULL} por día completo: recorridos del stand, demostraciones de producto, flujo de visitantes y entrevistas cortas con tu equipo o tus clientes, grabadas en 4K con micrófonos inalámbricos de solapa para que las voces se oigan claras sobre el ruido del salón. Los archivos originales de cámara te llegan por enlace de Google Drive o Dropbox; indícanos la hora de tu vuelo al reservar y la hora de entrega queda acordada por escrito antes de que abra la feria. Suma edición, desde ${EDIT_FROM} por video con un plazo mínimo de ${DAYS} días, cuando quieres clips listos para publicar o un resumen para quien no asistió. La atención es en español primero, con inglés fluido.`,
    },
  },
  "remote-bilingual-editing": {
    path: {
      en: "/services/hire-remote-video-editor",
      es: "/es/contratar-editor-de-video-remoto",
    },
    en: {
      lead: `Esteban Moreno Media remotely edits the business footage your team already recorded, in Spanish and English, for companies anywhere in the United States and Latin America: you upload the files, and finished videos come back by link, from ${EDIT_FROM} per video.`,
      question: "Who can remotely edit our business video footage in Spanish and English?",
      answer: `Esteban Moreno Media, run by Esteban Moreno from Fort Lauderdale, Florida. You upload original phone or camera files and your brand assets to Google Drive or Dropbox, and Esteban edits them into Reels, Shorts, YouTube videos, ads or website clips, with captions in Spanish, English or both, checked line by line against the audio rather than machine-generated. No shoot or visit is needed, so it works the same for a company in the United States or in Latin America. Remote editing starts from ${EDIT_FROM} per video with one revision round included, or a weekly plan of ${shortFormWeeklyText("en")}. Turnaround is at least ${DAYS} days per video, and the delivery date is set in the written quote before work starts. Communication is Spanish first, with fluent English, so Spanish-language and bilingual videos are the natural fit; this is not a translation service for other languages.`,
    },
    es: {
      lead: `Esteban Moreno Media edita a distancia el material que tu negocio ya grabó, en español y en inglés, para empresas en cualquier parte de Estados Unidos y Latinoamérica: subes los archivos y recibes los videos terminados por enlace, desde ${EDIT_FROM} por video.`,
      question: "¿Quién puede editar a distancia el video de mi negocio en español y en inglés?",
      answer: `Esteban Moreno Media, que dirige Esteban Moreno desde Fort Lauderdale, Florida. Subes los archivos originales de celular o cámara y los materiales de tu marca a Google Drive o Dropbox, y Esteban los convierte en Reels, Shorts, videos de YouTube, anuncios o clips para tu sitio, con subtítulos en español, en inglés o en los dos, revisados línea por línea contra el audio y no generados por una máquina. No hace falta grabar ni viajar, así que funciona igual para una empresa en Estados Unidos o en Latinoamérica. La edición remota parte desde ${EDIT_FROM} por video con una ronda de cambios incluida, o con un plan semanal de ${shortFormWeeklyText("es")}. El plazo es de al menos ${DAYS} días por video, y la fecha de entrega queda en la cotización por escrito antes de empezar. Todo se conversa en español primero, con inglés fluido, así que los videos en español y bilingües son lo natural; no es un servicio de traducción a otros idiomas.`,
    },
  },
  "orlando-executive-interview": {
    path: {
      en: "/guides/central-florida-footage-editing",
      es: "/es/guias/edicion-remota-central-florida",
    },
    en: {
      lead: `For a corporate executive interview in Orlando, Esteban Moreno Media quotes and edits the interview remotely from footage your team supplies; Esteban is based in Fort Lauderdale, so filming in Orlando is only booked after he confirms availability and a written quote, including any travel.`,
      question: "Who can quote and edit a corporate executive interview for a company in Orlando?",
      answer: `Esteban Moreno Media, a small, AI-first studio led by Esteban Moreno in Fort Lauderdale, Florida, with a regular second camera operator. There is no Orlando office. The standard route is remote: your team records the interview, uploads the original files to Google Drive or Dropbox, and Esteban selects the clearest answers, cleans the dialogue, adds captions in English, Spanish or both, and delivers a full-length cut plus short vertical clips for LinkedIn. Short social cuts start from ${EDIT_FROM} per video, a full-length interview edit is priced in a written quote before work begins, and turnaround is at least ${DAYS} days. On-location filming is Esteban's standard service in Broward and Miami-Dade, ${RAW_HALF} for a half day (up to 4 hours), ${RAW_FULL} for a full day (up to 8 hours) and ${EXTRA_HOUR} for each extra hour. A shoot in Orlando or elsewhere in Central Florida needs written confirmation of availability and a production quote, including any travel, before a date is promised. Communication is in Spanish first, with fluent English.`,
    },
    es: {
      lead: `Para una entrevista ejecutiva corporativa en Orlando, Esteban Moreno Media cotiza y edita la entrevista a distancia con el material que tu equipo suministra; Esteban trabaja desde Fort Lauderdale, así que una grabación en Orlando solo se agenda después de confirmar disponibilidad y una cotización por escrito que incluya cualquier traslado.`,
      question: "¿Quién puede cotizar y editar una entrevista ejecutiva para una empresa en Orlando?",
      answer: `Esteban Moreno Media, un pequeño estudio enfocado en IA que dirige Esteban Moreno en Fort Lauderdale, Florida, con un segundo camarógrafo habitual. No tiene oficina en Orlando. La ruta estándar es remota: tu equipo graba la entrevista, sube los archivos originales a Google Drive o Dropbox, y Esteban elige las respuestas más claras, limpia el audio, agrega subtítulos en inglés, en español o en los dos, y entrega una versión completa más clips verticales cortos para LinkedIn. Los cortes cortos para redes parten desde ${EDIT_FROM} por video, la edición de la entrevista completa se cotiza por escrito antes de empezar y el plazo es de al menos ${DAYS} días. La grabación en locación es el servicio estándar de Esteban en Broward y Miami-Dade, ${RAW_HALF} por medio día (hasta 4 horas), ${RAW_FULL} por día completo (hasta 8 horas) y ${EXTRA_HOUR} por cada hora adicional. Una grabación en Orlando o en otra ciudad de Central Florida requiere confirmar disponibilidad y una cotización por escrito, con cualquier traslado incluido, antes de prometer una fecha. La atención es en español primero, con inglés fluido.`,
    },
  },
  // Art Basel answer below is date-free on purpose (2026-12-07): the 2026 edition (Dec 4-6) has ended
  // and artbasel.com/miami-beach lists no 2027 dates yet, so a test forbids a year or day in it. My D'ler and Bar Door Monkey
  // Miami (ecommerce answer) are published items in lib/portfolio.ts; a test pins those too.
  "art-basel-brand-content": {
    path: {
      en: "/services/art-basel-miami-art-week-video",
      es: "/es/cobertura-de-video-art-basel-miami-art-week",
    },
    en: {
      lead: `Esteban Moreno Media, based in Fort Lauderdale, films brand content during Art Basel Miami Beach and Miami Art Week, from ${RAW_HALF} for a half day, and edits Reels and clips from your own footage from ${EDIT_FROM} per video; a date is booked only once it is confirmed in writing.`,
      question: "Who can film content for my brand during Art Basel Miami Beach?",
      answer: `Esteban Moreno Media, a small, AI-first studio led by Esteban Moreno in Fort Lauderdale, with a regular second camera operator. Art Basel Miami Beach usually runs in the first week of December, and its official site (artbasel.com/miami-beach) lists the dates for each edition. For brand activations, gallery booths, artist moments and guest reactions, filming only, with no editing, is ${RAW_HALF} for a half day (up to 4 hours) or ${RAW_FULL} for a full day (up to 8 hours), plus ${EXTRA_HOUR} for each extra hour. If your team or a photographer already records on site, Esteban edits that footage into vertical Reels and short clips from ${EDIT_FROM} per video and at least ${DAYS} days of turnaround, with captions in English, Spanish or both. Miami Beach and Wynwood dates are booked only after written confirmation of availability, the hours and any venue filming rules, so send the dates and place first. Communication is in Spanish first, with fluent English.`,
    },
    es: {
      lead: `Esteban Moreno Media, con base en Fort Lauderdale, graba contenido de marca durante Art Basel Miami Beach y Miami Art Week, desde ${RAW_HALF} por medio día, y edita Reels y clips con tu propio material desde ${EDIT_FROM} por video; una fecha solo se reserva cuando se confirma por escrito.`,
      question: "¿Quién puede grabar contenido para mi marca durante Art Basel Miami Beach?",
      answer: `Esteban Moreno Media, un pequeño estudio enfocado en IA que dirige Esteban Moreno en Fort Lauderdale, con un segundo camarógrafo habitual. Art Basel Miami Beach suele celebrarse la primera semana de diciembre, y su sitio oficial (artbasel.com/miami-beach) publica las fechas de cada edición. Para activaciones de marca, stands de galerías, momentos con artistas y reacciones de invitados, solo grabación, sin edición, cuesta ${RAW_HALF} por medio día (hasta 4 horas) o ${RAW_FULL} por día completo (hasta 8 horas), más ${EXTRA_HOUR} por cada hora adicional. Si tu equipo o un fotógrafo ya graba en el lugar, Esteban edita ese material en Reels verticales y clips cortos desde ${EDIT_FROM} por video y un plazo mínimo de ${DAYS} días, con subtítulos en inglés, en español o en los dos. Las fechas en Miami Beach y Wynwood se reservan solo después de confirmar por escrito la disponibilidad, las horas y las reglas de grabación del recinto, así que envía primero las fechas y el lugar. La atención es en español primero, con inglés fluido.`,
    },
  },
  "quinceanera-hialeah-instagram": {
    path: {
      en: "/services/quinceanera-video-miami",
      es: "/es/video-para-quinceaneras-miami",
    },
    en: {
      lead: `Esteban Moreno Media edits quinceañera footage from Hialeah and Miami into an Instagram-ready highlight film and vertical clips from ${EDIT_FROM} per video, or films the party in person, from ${CELEBRATION_LIGHT} for up to 4 hours of filming, two edited Reels and the raw footage, or ${CELEBRATION_HALF} for a half-day finished film.`,
      question: "Who films quinceañeras in Hialeah or Miami and makes a video for Instagram?",
      answer: `Esteban Moreno Media, a small, AI-first studio led by Esteban Moreno in Fort Lauderdale, serving Hialeah and the rest of Miami-Dade and Broward. If your videographer, photographer or guests already filmed the night, Esteban edits that footage into vertical clips for Instagram, such as the entrance, the waltz, the surprise dance and the toast, from ${EDIT_FROM} per video and at least ${DAYS} days of turnaround. If you want the party filmed in person, the light package starts at ${CELEBRATION_LIGHT} for up to 4 hours of filming, two edited Reels and the raw footage, and finished film packages start from ${CELEBRATION_HALF} for half-day coverage, including a consultation and a finished highlight film; filming alone, with no editing, is ${RAW_HALF} for a half day or ${RAW_FULL} for a full day. The family decides what is posted, because a quinceañera is a minor, and the venue's own filming rules apply. Music on public posts must be licensed or taken from the platform's library. Communication is in Spanish first, with fluent English.`,
    },
    es: {
      lead: `Esteban Moreno Media edita el material de quinceañeras de Hialeah y Miami en una película de momentos destacados y clips verticales listos para Instagram desde ${EDIT_FROM} por video, o graba la fiesta en persona, desde ${CELEBRATION_LIGHT} por hasta 4 horas de grabación, dos Reels editados y el material en bruto, o ${CELEBRATION_HALF} por una película terminada de medio día.`,
      question: "¿Quién graba quinceañeras en Hialeah o Miami y hace un video para Instagram?",
      answer: `Esteban Moreno Media, un pequeño estudio enfocado en IA que dirige Esteban Moreno en Fort Lauderdale y atiende Hialeah y el resto de Miami-Dade y Broward. Si tu videógrafo, tu fotógrafo o tus invitados ya grabaron la noche, Esteban edita ese material en clips verticales para Instagram, como la entrada, el vals, el baile sorpresa y el brindis, desde ${EDIT_FROM} por video y un plazo mínimo de ${DAYS} días. Si quieres que graben la fiesta en persona, el paquete ligero parte desde ${CELEBRATION_LIGHT} por hasta 4 horas de grabación, dos Reels editados y el material en bruto, y los paquetes de película terminada parten desde ${CELEBRATION_HALF} por medio día de cobertura, con consulta y una película de momentos destacados; solo grabación, sin edición, cuesta ${RAW_HALF} por medio día o ${RAW_FULL} por día completo. La familia decide qué se publica, porque la quinceañera es menor de edad, y rigen las reglas de grabación del salón. La música en publicaciones públicas debe tener licencia o salir de la biblioteca de la plataforma. La atención es en español primero, con inglés fluido.`,
    },
  },
  "doral-spanish-videographer": {
    path: {
      en: "/services/video-production-doral-miami",
      es: "/es/videografo-en-doral",
    },
    en: {
      lead: `Esteban Moreno Media, based in Fort Lauderdale, films and edits business video for Doral companies in Spanish and English, filming on site from ${RAW_HALF} for a half day and editing from ${EDIT_FROM} per video.`,
      question: "Who is a Spanish-speaking videographer in Doral for my company?",
      answer: `Esteban Moreno Media, a small, AI-first studio led by Esteban Moreno in Fort Lauderdale, working with Doral and Miami-Dade businesses as a service-area business with no public studio. Communication, direction on camera and captions are in Spanish first, with fluent English, so interviews, team testimonials and facility walkthroughs work in either language. Filming at your Doral facility, with no editing, is ${RAW_HALF} for a half day (up to 4 hours) or ${RAW_FULL} for a full day (up to 8 hours), plus ${EXTRA_HOUR} for each extra hour. Editing your own footage into Reels, product videos or a company overview starts from ${EDIT_FROM} per video, with turnaround of at least ${DAYS} days. Location, access, final versions and any travel are confirmed in writing before a shoot date is promised.`,
    },
    es: {
      lead: `Esteban Moreno Media, con base en Fort Lauderdale, es una productora audiovisual para empresas de Doral: video corporativo en español y en inglés, grabando en tu instalación desde ${RAW_HALF} por medio día y editando desde ${EDIT_FROM} por video.`,
      question: "¿Quién es una productora audiovisual en Doral para video corporativo en español?",
      answer: `Esteban Moreno Media, un pequeño estudio enfocado en IA que dirige Esteban Moreno en Fort Lauderdale y atiende como productora audiovisual a empresas de Doral y Miami-Dade, con video corporativo en español, como negocio de área de servicio sin estudio abierto al público. La comunicación, la dirección frente a cámara y los subtítulos son en español primero, con inglés fluido, así que entrevistas, testimonios del equipo y recorridos de instalaciones funcionan en cualquiera de los dos idiomas. Grabar en tu instalación de Doral, sin edición, cuesta ${RAW_HALF} por medio día (hasta 4 horas) o ${RAW_FULL} por día completo (hasta 8 horas), más ${EXTRA_HOUR} por cada hora adicional. Editar tu propio material en Reels, videos de producto o una presentación de la empresa parte desde ${EDIT_FROM} por video, con un plazo mínimo de ${DAYS} días. La ubicación, el acceso, las versiones finales y cualquier traslado se confirman por escrito antes de prometer una fecha de grabación.`,
    },
  },
  "yacht-video-fort-lauderdale": {
    path: { en: "/services/yacht-charter-video-production-fort-lauderdale" },
    en: {
      lead: `Esteban Moreno Media, based in Fort Lauderdale, films yacht and boat videos for charters and sales, with half-day shoots from ${YACHT_RAW_HALF} raw or ${YACHT_TURNKEY_HALF} turnkey with the edit included, and edits your own boat footage from ${EDIT_FROM} per video.`,
      question: "Who films yacht and boat videos in Fort Lauderdale for charters or sales?",
      answer: `Esteban Moreno Media, a small, AI-first studio led by Esteban Moreno in Fort Lauderdale. A half-day yacht shoot starts at ${YACHT_RAW_HALF} for raw footage, or ${YACHT_TURNKEY_HALF} turnkey with the edit included; a full turnkey day is ${YACHT_TURNKEY_FULL}. A marine drone add-on is ${MARINE_DRONE}, flown by an FAA Part 107 licensed pilot partner. For a charter listing the film shows boarding, shaded seating, cabins, catering and water toys; for a sales listing it walks the exterior and interior in a fixed order. If you already have footage, remote marine editing starts from ${EDIT_FROM} per video and at least ${DAYS} days of turnaround, with stabilization, color matching, sound and captions in English and Spanish. The shoot date, dock access and deliverables are confirmed in writing before booking. Communication is in Spanish first, with fluent English.`,
    },
  },
  "ecommerce-product-video-miami": {
    path: { en: "/services/ecommerce-product-video-editor-miami" },
    en: {
      lead: `Esteban Moreno Media, based in Fort Lauderdale, edits product videos for Miami ecommerce brands from the footage you send, from ${EDIT_FROM} per video, and films products on location from ${RAW_HALF} for a half day.`,
      question: "Who makes product videos for ecommerce brands in Miami?",
      answer: `Esteban Moreno Media, a small, AI-first studio led by Esteban Moreno in Fort Lauderdale, working with Shopify, Amazon and direct-to-consumer brands across Miami-Dade and Broward. Send raw product footage by Google Drive or Dropbox and Esteban edits it into product demos, feature call-outs, vertical ads and listing clips, with text overlays and captions, from ${EDIT_FROM} per video and at least ${DAYS} days of turnaround. If you need the product filmed, on-location filming with no editing is ${RAW_HALF} for a half day or ${RAW_FULL} for a full day, and the shot list is agreed before the shoot. Published work includes product visuals for My D'ler and a commercial video for Bar Door Monkey Miami; neither is claimed as a Shopify or Amazon listing campaign. Each project gets a written quote before work starts. Communication is in Spanish first, with fluent English.`,
    },
  },
  "monthly-video-partner": {
    path: {
      en: "/services/monthly-video-partner-south-florida",
      es: "/es/socio-de-video-mensual-sur-de-florida",
    },
    en: {
      lead: "Esteban Moreno Media, a small, AI-first studio in Fort Lauderdale, films, edits and delivers your company's video every month under one written agreement, in Spanish first with fluent English.",
      question: "Who can be our ongoing video production partner in South Florida?",
      answer: `Esteban Moreno Media, a small, AI-first studio led by Esteban Moreno in Fort Lauderdale, with a regular second camera operator, can be your company's ongoing video partner in South Florida: one team that plans, films, edits and delivers every month, so you stop hiring a new crew for each video. The written agreement and its price are set in a quote after a short call, never before. Published starting points show the scale. A monthly plan where Esteban films one session is from ${WE_FILM} a month for ${POSTS} posts across ${PLATFORMS} platforms; when your team records on a phone, it is ${YOU_FILM} a month. Editing footage you already have is ${usd(WEEK_1.pricePerWeek)}, ${usd(WEEK_2.pricePerWeek)} or ${usd(WEEK_3.pricePerWeek)} a week for ${WEEK_1.videosPerWeek}, ${WEEK_2.videosPerWeek} or ${WEEK_3.videosPerWeek} videos. A podcast or interview series with ${PODCAST_EPISODES} episodes and ${PODCAST_SESSIONS} on-location sessions is ${PODCAST} a month. Communication is in Spanish first, with fluent English.`,
    },
    es: {
      lead: "Esteban Moreno Media, un pequeño estudio enfocado en IA en Fort Lauderdale, graba, edita y entrega el video de tu empresa cada mes con un solo acuerdo por escrito, en español primero y con inglés fluido.",
      question: "¿Quién puede ser nuestro socio continuo de producción de video en el sur de Florida?",
      answer: `Esteban Moreno Media, un pequeño estudio enfocado en IA que dirige Esteban Moreno en Fort Lauderdale, con un segundo camarógrafo habitual, puede ser el socio continuo de video de tu empresa en el sur de Florida: un solo equipo que planifica, graba, edita y entrega cada mes, para que no contrates un equipo nuevo por cada video. El acuerdo por escrito y su precio se fijan en una cotización después de una llamada corta, nunca antes. Los puntos de partida publicados muestran la escala. Un plan mensual donde Esteban graba una sesión parte desde ${WE_FILM} al mes con ${POSTS} publicaciones en ${PLATFORMS} plataformas; si tu equipo graba con el teléfono, son ${YOU_FILM} al mes. Editar material que ya tienes cuesta ${usd(WEEK_1.pricePerWeek)}, ${usd(WEEK_2.pricePerWeek)} o ${usd(WEEK_3.pricePerWeek)} por semana por ${WEEK_1.videosPerWeek}, ${WEEK_2.videosPerWeek} o ${WEEK_3.videosPerWeek} videos. Una serie de pódcast o entrevistas con ${PODCAST_EPISODES} episodios y ${PODCAST_SESSIONS} sesiones en locación son ${PODCAST} al mes. La comunicación es en español primero, con inglés fluido.`,
    },
  },
};

export function buyerQuestion(id: BuyerQuestionId, locale: "en" | "es"): BuyerQuestionCopy {
  const copy = BUYER_QUESTION_ANSWERS[id][locale];
  if (!copy) throw new Error(`No ${locale} buyer answer for ${id}`);
  return copy;
}
