/**
 * Monthly video partner for companies in South Florida (EN + ES twin), added
 * 2026-12-03.
 *
 * Why: the site sells single videos, weekly edits and social plans, and has a
 * repurposing retainer and a white-label page, but nothing speaks to the person
 * who signs a company-level recurring video agreement. Buyer question this
 * page owns: "who can be our ongoing video production partner in South
 * Florida?". It does not repeat the two neighbours:
 *   - /services/monthly-video-repurposing-retainer  turns long recordings into clips
 *   - /services/white-label-video-editing-for-agencies  editing delivered under an agency's name
 *
 * Truth rules for every line here:
 *   - Every number is read from lib/pricing.ts or lib/verified-bookings.ts.
 *     Nothing is hand-typed; a test fails on any "$" figure in this file.
 *   - There is NO company-level price and NO standard company contract. The
 *     agreement's terms are "set in a written quote". Retainer rhythms that do
 *     appear (kickoff call, monthly call, report, one included round of
 *     changes) are labelled as the PUBLISHED plans' rhythm, never as the terms
 *     of a company agreement.
 *   - Drone footage is always "flown by an FAA Part 107 licensed pilot partner"
 *     (owner rule 2026-11-30). Esteban never flies, is licensed or owns it.
 *   - Positioning: "a small, AI-first studio led by Esteban Moreno ... with a
 *     regular second camera operator". Never solo, one-person or freelancer.
 *   - The only client named is the FITCE exhibitor, as the owner approved in
 *     lib/verified-bookings.ts. No reviews, results or logos are invented.
 */
import type { CraftCard, DeepDiveSection, RelatedService, ServiceFaq } from "@/components/service-depth";
import { buyerQuestion } from "@/lib/buyer-question-answers";
import { DRONE_PARTNER_PHRASE } from "@/lib/drone-videography-content";
import {
  ARRANQUE_WEEKLY_OPTIONS,
  ARRANQUE_WEEKLY_TERMS,
  CARE_AND_PRODUCTION_PLANS,
  COMMERCIAL_VIDEO_TIERS,
  RAW_FILMING_RATES,
  RETAINER_TERMS,
  REVISION_ROUNDS,
  SHORT_FORM,
  SOCIAL_RETAINERS,
  priceTermsText,
  usd,
} from "@/lib/pricing";
import { FITCE_BOOKING } from "@/lib/verified-bookings";

export const MONTHLY_PARTNER_PATHS = {
  en: "/services/monthly-video-partner-south-florida",
  es: "/es/socio-de-video-mensual-sur-de-florida",
} as const;

const [WEEK_1, WEEK_2, WEEK_3] = ARRANQUE_WEEKLY_OPTIONS;
const YOU_FILM = usd(SOCIAL_RETAINERS.youFilm.usd);
const WE_FILM = usd(SOCIAL_RETAINERS.weFilm.usd);
const POSTS = SOCIAL_RETAINERS.weFilm.postsPerMonth;
const PLATFORMS = SOCIAL_RETAINERS.weFilm.platforms;
const SESSION_HOURS = SOCIAL_RETAINERS.weFilm.filmingSessionHours;
const PODCAST = usd(CARE_AND_PRODUCTION_PLANS.podcastMulticam.amount);
/** The plan's own source string says "4 episodes, 2 on-location multicam sessions"; a test pins that. */
const PODCAST_EPISODES = 4;
const PODCAST_SESSIONS = 2;
const EDIT_FROM = usd(SHORT_FORM.perVideoFrom);
const DELIVERY_MIN = ARRANQUE_WEEKLY_TERMS.deliveryHoursMin;
const DELIVERY_MAX = ARRANQUE_WEEKLY_TERMS.deliveryHoursMax;
const MAX_SECONDS = ARRANQUE_WEEKLY_TERMS.maxVideoSeconds;
const MAX_FOOTAGE_MIN = ARRANQUE_WEEKLY_TERMS.maxFootageMinutes;
const MIN_WEEKS = ARRANQUE_WEEKLY_TERMS.minimumWeeks;
const START_MONTHS = RETAINER_TERMS.startMonths;
const KICKOFF = RETAINER_TERMS.kickoffCallMinutes;
const MONTHLY_CALL = RETAINER_TERMS.monthlyCallMinutes;
const DISCOVERY = RETAINER_TERMS.discoveryCallMinutes;
const REPORT_DAYS = RETAINER_TERMS.reportEveryDays;
const REPLY_DAYS = RETAINER_TERMS.replyWithinBusinessDays;
const EXTRA_ROUND = usd(REVISION_ROUNDS.shortVideo);
const COMMERCIAL_FROM = usd(COMMERCIAL_VIDEO_TIERS.basic.from);
const RAW_HALF = usd(RAW_FILMING_RATES.halfDay);
const RAW_FULL = usd(RAW_FILMING_RATES.fullDay);

export type PartnerQuestionSection = {
  id: string;
  question: string;
  paragraphs: readonly string[];
};

export type PartnerAudienceItem = { title: string; detail: string; href: string; linkLabel: string };
export type PartnerPlan = { label: string; price: string; detail: string };

export type MonthlyPartnerContent = {
  metaTitle: string;
  metaDescription: string;
  serviceName: string;
  breadcrumbHome: string;
  breadcrumbServices: string;
  crumb: string;
  eyebrow: string;
  h1: string;
  /** First-screen sentence under the H1. */
  lead: string;
  /** Question-shaped H2 and the 100-180 word answer under it. */
  question: string;
  answer: string;
  whatsappLabel: string;
  whatsappMessage: string;
  sendFirstLabel: string;
  proofEyebrow: string;
  proofHeading: string;
  proofText: string;
  proofHref: string;
  proofLabel: string;
  audienceHeading: string;
  audienceIntro: string;
  audience: readonly PartnerAudienceItem[];
  monthHeading: string;
  monthCards: readonly CraftCard[];
  plansHeading: string;
  plans: readonly PartnerPlan[];
  plansNote: string;
  /** Agreement, then how to start: question sections of 100-180 words. */
  sections: readonly PartnerQuestionSection[];
  deepDiveTitle: string;
  deepDiveDestinations: string;
  deepDive: readonly DeepDiveSection[];
  faqEyebrow: string;
  faqHeading: string;
  faqs: readonly ServiceFaq[];
  inquiry: {
    serviceName: string;
    goalPrompt: string;
    assetPrompt: string;
    proofLabel: string;
  };
  relatedHeading: string;
  relatedLinkLabel: string;
  related: readonly RelatedService[];
};

export const MONTHLY_PARTNER_EN: MonthlyPartnerContent = {
  metaTitle: "Monthly Video Partner in South Florida | Esteban Moreno",
  metaDescription:
    "Need an ongoing video production partner in South Florida? Esteban Moreno Media films, edits and delivers monthly video for companies, in writing.",
  serviceName: "Monthly video partner for companies in South Florida",
  breadcrumbHome: "Home",
  breadcrumbServices: "Services",
  crumb: "Monthly video partner",
  eyebrow: "Companies / South Florida / Monthly",
  h1: "An ongoing video partner for your company in South Florida.",
  lead: buyerQuestion("monthly-video-partner", "en").lead,
  question: buyerQuestion("monthly-video-partner", "en").question,
  answer: buyerQuestion("monthly-video-partner", "en").answer,
  whatsappLabel: "Start on WhatsApp",
  whatsappMessage:
    "Hi Esteban, I am looking for a monthly video partner for my company. Company, what we publish and where, videos per month, and who approves:",
  sendFirstLabel: "What to send first",
  proofEyebrow: "A company job on file",
  proofHeading: "See a trade-show day filmed for a company.",
  proofText: `In ${FITCE_BOOKING.monthYear.en}, Esteban filmed ${FITCE_BOOKING.hoursOnLocation} hours at ${FITCE_BOOKING.venue.en} for ${FITCE_BOOKING.client.en}, and the raw files went out by shared link. It was a single job, not a monthly agreement.`,
  proofHref: "/services/trade-show-booth-videographer-fort-lauderdale",
  proofLabel: "Read how a trade-show day works",
  audienceHeading: "Which companies is a monthly video partner for?",
  audienceIntro:
    "Companies that publish video every month and want the same team behind every piece, instead of a new quote and a new crew each time.",
  audience: [
    {
      title: "Yacht brokerages and charter companies",
      detail: "New listings, fleet updates and boat-show season, filmed and edited by the same team.",
      href: "/services/boat-listing-video-fort-lauderdale",
      linkLabel: "Boat listing video",
    },
    {
      title: "Trade-show exhibitors, including Latin American companies",
      detail: "Booth, demonstrations and interviews on the show floor, with Spanish and English versions of the same video.",
      href: "/services/trade-show-booth-videographer-fort-lauderdale",
      linkLabel: "Trade-show videographer",
    },
    {
      title: "Real estate teams",
      detail: "Listings, Reels and neighborhood video on a monthly rhythm instead of one listing at a time.",
      href: "/real-estate",
      linkLabel: "Real estate video",
    },
    {
      title: "Medical and dental groups",
      detail:
        "Patient education, team introductions and service explainers. Medical and advertising review of the wording stays with your practice.",
      href: "/services/medical-practice-video-marketing-miami",
      linkLabel: "Medical practice video",
    },
    {
      title: "Agencies",
      detail: "Extra editing capacity for the clients you already serve. Delivery under your own name is its own page.",
      href: "/services/white-label-video-editing-for-agencies",
      linkLabel: "White-label editing",
    },
  ],
  monthHeading: "What does a month look like?",
  monthCards: [
    {
      title: "Week to week",
      detail: `You send the footage or the shoot date. On the weekly editing plans, finished videos come back in ${DELIVERY_MIN} to ${DELIVERY_MAX} hours, up to ${MAX_SECONDS} seconds each, from up to ${MAX_FOOTAGE_MIN} minutes of footage per video.`,
    },
    {
      title: "Once a month",
      detail: `On the published monthly plans there is a ${KICKOFF}-minute kickoff call, then a ${MONTHLY_CALL}-minute call each month and a report every ${REPORT_DAYS} days. A company agreement can set a different rhythm; it is written in your quote.`,
    },
    {
      title: "Approvals",
      detail: `One person on your side gives the notes, in one list. One round of changes per video is included on the published plans, and the ${WEEK_2.videosPerWeek} and ${WEEK_3.videosPerWeek} videos a week plans include ${WEEK_2.changesPerVideo}. An extra round is ${EXTRA_ROUND} per short video.`,
    },
  ],
  plansHeading: "Published starting points",
  plans: [
    {
      label: "Monthly, your team records",
      price: `${YOU_FILM} a month`,
      detail: `${POSTS} posts a month on ${PLATFORMS} platforms, written, edited and published for you.`,
    },
    {
      label: "Monthly, Esteban films",
      price: `from ${WE_FILM} a month`,
      detail: `One filming session of up to ${SESSION_HOURS} hours a month, then ${POSTS} posts on ${PLATFORMS} platforms.`,
    },
    {
      label: "Editing only, weekly",
      price: `${usd(WEEK_1.pricePerWeek)}, ${usd(WEEK_2.pricePerWeek)} or ${usd(WEEK_3.pricePerWeek)} a week`,
      detail: `For ${WEEK_1.videosPerWeek}, ${WEEK_2.videosPerWeek} or ${WEEK_3.videosPerWeek} videos a week from footage you already have. Minimum ${MIN_WEEKS} weeks.`,
    },
    {
      label: "Podcast or interview series",
      price: `${PODCAST} a month`,
      detail: `${PODCAST_EPISODES} episodes and ${PODCAST_SESSIONS} on-location multicam sessions.`,
    },
    {
      label: "One-off shoots inside the relationship",
      price: `commercial video from ${COMMERCIAL_FROM}`,
      detail: `Filming only is ${RAW_HALF} for a half day or ${RAW_FULL} for a full day.`,
    },
  ],
  plansNote: priceTermsText("en"),
  sections: [
    {
      id: "written-agreement",
      question: "What does the written agreement cover?",
      paragraphs: [
        `The agreement is a written quote that you read before any work starts, and it is the only place its terms live. It is written to name what Esteban Moreno Media films and edits each month, how many finished videos you receive and in which formats, who on your side approves them, how changes are handled, the timing and the price.`,
        `There is no standard company contract and no company-level price on this site, because both depend on your volume, your locations and your approvals. What is published are the starting points above, and every price is a starting point. If something is not written in your quote, it is not promised. The first call is ${DISCOVERY} minutes at no charge.`,
      ],
    },
    {
      id: "how-to-start",
      question: "How do we start?",
      paragraphs: [
        `Message Esteban on WhatsApp at (305) 497-4478, call that number, or write to info@estebanmorenomedia.com. Say which company you are, what you publish and where, how many videos a month you want, where the filming would happen and who approves the finished videos. Replies come within ${REPLY_DAYS} business day.`,
        `Then comes a ${DISCOVERY}-minute call, and after it a written quote for the month you described. The published monthly plans start with ${START_MONTHS} months; how long a company agreement runs is set in its own quote. Esteban talks to you directly, in Spanish first with fluent English, so what you ask for is what the quote says.`,
      ],
    },
  ],
  deepDiveTitle: "How the monthly work fits together",
  deepDiveDestinations: "One-off shoots, companies outside South Florida, drone, and the other retainer pages",
  deepDive: [
    {
      heading: "How do one-off shoots fit inside a monthly agreement?",
      paragraphs: [
        `A trade show, a boat listing, a launch day or a team event is quoted as its own shoot and written into the same agreement, so the footage lands with the team that edits your monthly videos. Filming only, with no editing, is ${RAW_HALF} for a half day or ${RAW_FULL} for a full day in Broward and Miami-Dade; a finished commercial video starts from ${COMMERCIAL_FROM}.`,
      ],
    },
    {
      heading: "What if part of our team is outside South Florida?",
      paragraphs: [
        "Editing works from files your team uploads, so it does not depend on where you are. Filming is standard in Broward and Miami-Dade; a shoot anywhere else needs written confirmation of availability and a quote, including travel, before a date is promised. Videos can be delivered in Spanish, English or both.",
      ],
    },
    {
      heading: "How is this different from the repurposing retainer and white-label editing?",
      paragraphs: [
        "The repurposing retainer turns long recordings, such as webinars and podcasts, into short clips. White-label editing is for agencies that deliver to their own client under their own name. This page is for a company that wants one team across filming and editing, with one written agreement.",
      ],
    },
    {
      heading: "Can the agreement include drone footage?",
      paragraphs: [
        `Yes, as a quoted item. Drone footage is ${DRONE_PARTNER_PHRASE.en}, who handles the aircraft and the airspace authorization. Esteban Moreno Media plans the shots and edits them into the same video as the ground footage.`,
      ],
    },
  ],
  faqEyebrow: "Before you ask for a quote",
  faqHeading: "Questions from the person signing.",
  faqs: [
    {
      question: "Do you work with companies, or only small businesses?",
      answer:
        "Both. Esteban Moreno Media is a small, AI-first studio with a regular second camera operator and a network of partners, so it suits companies that want one point of contact and one written agreement rather than a large agency team. The first call is the place to say whether the scope fits.",
    },
    {
      question: "Is there a minimum length for the agreement?",
      answer: `It is set in your written quote. For reference, the published weekly editing plans have a ${MIN_WEEKS}-week minimum and the published monthly social plans start with ${START_MONTHS} months. A company agreement may differ, and whatever applies is written down before you decide.`,
    },
    {
      question: "How much does a monthly video partner cost?",
      answer: `There is no company-level price on this site, because it depends on your volume, locations and approvals. Published starting points: ${YOU_FILM} a month when your team records, from ${WE_FILM} a month when Esteban films, and editing from ${EDIT_FROM} per video. ${priceTermsText("en")}`,
    },
    {
      question: "Can the agreement include drone footage?",
      answer: `Yes, as a quoted item. Drone footage is ${DRONE_PARTNER_PHRASE.en}; Esteban Moreno Media plans, directs and edits it with the rest of your footage.`,
    },
    {
      question: "Do you work in Spanish and English?",
      answer:
        "Yes. Communication is in Spanish first, with fluent English, so a bilingual team or a Latin American company can brief, review and receive videos in either language.",
    },
  ],
  inquiry: {
    serviceName: "a monthly video agreement for our company",
    goalPrompt: "an ongoing video partner for what we publish every month",
    assetPrompt: "our company details, how many videos a month, where we would film and who approves",
    proofLabel: "See a trade-show day filmed for a company",
  },
  relatedHeading: "Related services.",
  relatedLinkLabel: "Read more",
  related: [
    {
      title: "Monthly video repurposing",
      detail: "Long recordings such as webinars and podcasts cut into short clips every month.",
      href: "/services/monthly-video-repurposing-retainer",
    },
    {
      title: "White-label editing for agencies",
      detail: "Unbranded editing delivered under your agency's name.",
      href: "/services/white-label-video-editing-for-agencies",
    },
    {
      title: "Remote video editing",
      detail: "Footage your team already has, edited and returned by shared link.",
      href: "/services/hire-remote-video-editor",
    },
    {
      title: "Trade-show videographer",
      detail: "Booth, demonstrations and interviews on the show floor in Fort Lauderdale.",
      href: "/services/trade-show-booth-videographer-fort-lauderdale",
    },
    {
      title: "Real estate video",
      detail: "Listings, Reels and monthly plans for South Florida agents and teams.",
      href: "/real-estate",
    },
    {
      title: "Pricing",
      detail: "Every published starting price in one place.",
      href: "/pricing",
    },
  ],
};

export const MONTHLY_PARTNER_ES: MonthlyPartnerContent = {
  metaTitle: "Socio de Video Mensual en el Sur de Florida",
  metaDescription:
    "¿Buscas un socio de video continuo en el sur de Florida? Esteban Moreno Media graba, edita y entrega video mensual a empresas con acuerdo escrito.",
  serviceName: "Socio de video mensual para empresas en el sur de Florida",
  breadcrumbHome: "Inicio",
  breadcrumbServices: "Servicios",
  crumb: "Socio de video mensual",
  eyebrow: "Empresas / Sur de Florida / Mensual",
  h1: "Un socio de video continuo para tu empresa en el sur de Florida.",
  lead: buyerQuestion("monthly-video-partner", "es").lead,
  question: buyerQuestion("monthly-video-partner", "es").question,
  answer: buyerQuestion("monthly-video-partner", "es").answer,
  whatsappLabel: "Empezar por WhatsApp",
  whatsappMessage:
    "Hola Esteban, busco un socio de video mensual para mi empresa. Empresa, qué publicamos y dónde, videos por mes y quién aprueba:",
  sendFirstLabel: "Qué enviar primero",
  proofEyebrow: "Un trabajo para una empresa",
  proofHeading: "Mira un día de feria comercial grabado para una empresa.",
  proofText: `En ${FITCE_BOOKING.monthYear.es}, Esteban grabó ${FITCE_BOOKING.hoursOnLocation} horas en ${FITCE_BOOKING.venue.es} para ${FITCE_BOOKING.client.es}, y los archivos originales se entregaron por enlace compartido. Fue un solo trabajo, no un acuerdo mensual.`,
  proofHref: "/es/videografo-para-ferias-comerciales-fort-lauderdale",
  proofLabel: "Lee cómo funciona un día de feria comercial",
  audienceHeading: "¿Para qué empresas es un socio de video mensual?",
  audienceIntro:
    "Para empresas que publican video cada mes y quieren el mismo equipo detrás de cada pieza, en lugar de una cotización y un equipo nuevos cada vez.",
  audience: [
    {
      title: "Corredurías de yates y empresas de chárter",
      detail: "Nuevas embarcaciones en venta, novedades de la flota y temporada de boat show, grabadas y editadas por el mismo equipo.",
      href: "/es/video-para-venta-de-barcos-fort-lauderdale",
      linkLabel: "Video para venta de barcos",
    },
    {
      title: "Expositores de ferias comerciales, incluidas empresas latinoamericanas",
      detail: "El stand, las demostraciones y las entrevistas en el piso de la feria, con versiones en español y en inglés del mismo video.",
      href: "/es/videografo-para-ferias-comerciales-fort-lauderdale",
      linkLabel: "Videógrafo para ferias comerciales",
    },
    {
      title: "Equipos inmobiliarios",
      detail: "Propiedades, Reels y video de barrio con un ritmo mensual, en lugar de una propiedad a la vez.",
      href: "/es/bienes-raices",
      linkLabel: "Video inmobiliario",
    },
    {
      title: "Grupos médicos y dentales",
      detail:
        "Educación para pacientes, presentación del equipo y explicación de servicios. La revisión médica y publicitaria de los textos queda a cargo de tu consultorio.",
      href: "/es/marketing-de-video-para-consultorios-medicos-miami",
      linkLabel: "Video para consultorios médicos",
    },
    {
      title: "Agencias",
      detail: "Capacidad de edición adicional para los clientes que ya atiendes. La entrega con tu nombre tiene su propia página.",
      href: "/es/edicion-de-video-marca-blanca-para-agencias",
      linkLabel: "Edición en marca blanca",
    },
  ],
  monthHeading: "¿Cómo se ve un mes?",
  monthCards: [
    {
      title: "Semana a semana",
      detail: `Envías el material o la fecha de grabación. En los planes semanales de edición, los videos terminados vuelven en ${DELIVERY_MIN} a ${DELIVERY_MAX} horas, de hasta ${MAX_SECONDS} segundos cada uno, a partir de hasta ${MAX_FOOTAGE_MIN} minutos de material por video.`,
    },
    {
      title: "Una vez al mes",
      detail: `En los planes mensuales publicados hay una llamada de arranque de ${KICKOFF} minutos, luego una llamada de ${MONTHLY_CALL} minutos cada mes y un informe cada ${REPORT_DAYS} días. Un acuerdo de empresa puede fijar otro ritmo; queda por escrito en tu cotización.`,
    },
    {
      title: "Aprobaciones",
      detail: `Una persona de tu lado da los comentarios, en una sola lista. Una ronda de cambios por video está incluida en los planes publicados, y los planes de ${WEEK_2.videosPerWeek} y ${WEEK_3.videosPerWeek} videos por semana incluyen ${WEEK_2.changesPerVideo}. Una ronda adicional cuesta ${EXTRA_ROUND} por video corto.`,
    },
  ],
  plansHeading: "Puntos de partida publicados",
  plans: [
    {
      label: "Mensual, tu equipo graba",
      price: `${YOU_FILM} al mes`,
      detail: `${POSTS} publicaciones al mes en ${PLATFORMS} plataformas, escritas, editadas y publicadas por nosotros.`,
    },
    {
      label: "Mensual, Esteban graba",
      price: `desde ${WE_FILM} al mes`,
      detail: `Una sesión de grabación de hasta ${SESSION_HOURS} horas al mes y luego ${POSTS} publicaciones en ${PLATFORMS} plataformas.`,
    },
    {
      label: "Solo edición, semanal",
      price: `${usd(WEEK_1.pricePerWeek)}, ${usd(WEEK_2.pricePerWeek)} o ${usd(WEEK_3.pricePerWeek)} por semana`,
      detail: `Para ${WEEK_1.videosPerWeek}, ${WEEK_2.videosPerWeek} o ${WEEK_3.videosPerWeek} videos por semana con material que ya tienes. Mínimo ${MIN_WEEKS} semanas.`,
    },
    {
      label: "Serie de pódcast o entrevistas",
      price: `${PODCAST} al mes`,
      detail: `${PODCAST_EPISODES} episodios y ${PODCAST_SESSIONS} sesiones multicámara en locación.`,
    },
    {
      label: "Grabaciones puntuales dentro de la relación",
      price: `video comercial desde ${COMMERCIAL_FROM}`,
      detail: `Solo grabación cuesta ${RAW_HALF} por medio día o ${RAW_FULL} por día completo.`,
    },
  ],
  plansNote: priceTermsText("es"),
  sections: [
    {
      id: "acuerdo-por-escrito",
      question: "¿Qué cubre el acuerdo por escrito?",
      paragraphs: [
        `El acuerdo es una cotización por escrito que lees antes de que empiece cualquier trabajo, y es el único lugar donde viven sus términos. Está escrita para nombrar qué graba y edita Esteban Moreno Media cada mes, cuántos videos terminados recibes y en qué formatos, quién aprueba de tu lado, cómo se manejan los cambios, los plazos y el precio.`,
        `En este sitio no hay un contrato estándar para empresas ni un precio para empresas, porque ambos dependen de tu volumen, tus ubicaciones y tus aprobaciones. Lo que se publica son los puntos de partida de arriba, y todo precio es un punto de partida. Si algo no está escrito en tu cotización, no está prometido. La primera llamada dura ${DISCOVERY} minutos y no tiene costo.`,
      ],
    },
    {
      id: "como-empezar",
      question: "¿Cómo empezamos?",
      paragraphs: [
        `Escríbele a Esteban por WhatsApp al (305) 497-4478, llama a ese número o escribe a info@estebanmorenomedia.com. Cuenta qué empresa eres, qué publicas y dónde, cuántos videos al mes quieres, dónde se grabaría y quién aprueba los videos terminados. Las respuestas llegan dentro de ${REPLY_DAYS} día hábil.`,
        `Después viene una llamada de ${DISCOVERY} minutos y, tras ella, una cotización por escrito para el mes que describiste. Los planes mensuales publicados empiezan con ${START_MONTHS} meses; cuánto dura un acuerdo de empresa se fija en su propia cotización. Esteban habla contigo directamente, en español primero con inglés fluido, así que lo que pides es lo que dice la cotización.`,
      ],
    },
  ],
  deepDiveTitle: "Cómo encaja el trabajo mensual",
  deepDiveDestinations: "Grabaciones puntuales, empresas fuera del sur de Florida, dron y las otras páginas de planes",
  deepDive: [
    {
      heading: "¿Cómo encajan las grabaciones puntuales en un acuerdo mensual?",
      paragraphs: [
        `Una feria comercial, una embarcación en venta, un lanzamiento o un evento del equipo se cotiza como su propia grabación y se escribe en el mismo acuerdo, así el material llega al equipo que edita tus videos mensuales. Solo grabación, sin edición, cuesta ${RAW_HALF} por medio día o ${RAW_FULL} por día completo en Broward y Miami-Dade; un video comercial terminado parte desde ${COMMERCIAL_FROM}.`,
      ],
    },
    {
      heading: "¿Y si parte de nuestro equipo está fuera del sur de Florida?",
      paragraphs: [
        "La edición trabaja con los archivos que tu equipo sube, así que no depende de dónde estés. La grabación es estándar en Broward y Miami-Dade; una grabación en cualquier otro lugar necesita confirmar disponibilidad por escrito y una cotización, con el traslado incluido, antes de prometer una fecha. Los videos se pueden entregar en español, en inglés o en los dos.",
      ],
    },
    {
      heading: "¿En qué se diferencia del retenedor de reutilización y de la edición en marca blanca?",
      paragraphs: [
        "El retenedor de reutilización convierte grabaciones largas, como webinars y pódcast, en clips cortos. La edición en marca blanca es para agencias que entregan a su propio cliente con su propio nombre. Esta página es para una empresa que quiere un solo equipo para grabar y editar, con un acuerdo por escrito.",
      ],
    },
    {
      heading: "¿El acuerdo puede incluir material de dron?",
      paragraphs: [
        `Sí, como un elemento cotizado. El material de dron es ${DRONE_PARTNER_PHRASE.es}, que se encarga de la aeronave y de la autorización del espacio aéreo. Esteban Moreno Media planifica las tomas y las edita en el mismo video que el material de tierra.`,
      ],
    },
  ],
  faqEyebrow: "Antes de pedir una cotización",
  faqHeading: "Preguntas de quien firma.",
  faqs: [
    {
      question: "¿Trabajan con empresas o solo con negocios pequeños?",
      answer:
        "Con ambos. Esteban Moreno Media es un pequeño estudio enfocado en IA, con un segundo camarógrafo habitual y una red de aliados, así que encaja con empresas que quieren un solo punto de contacto y un acuerdo por escrito en lugar de un equipo grande de agencia. La primera llamada sirve para decir si el alcance encaja.",
    },
    {
      question: "¿Hay una duración mínima del acuerdo?",
      answer: `Se fija en tu cotización por escrito. Como referencia, los planes semanales de edición publicados tienen un mínimo de ${MIN_WEEKS} semanas y los planes mensuales de redes publicados empiezan con ${START_MONTHS} meses. Un acuerdo de empresa puede ser distinto, y lo que aplique queda escrito antes de que decidas.`,
    },
    {
      question: "¿Cuánto cuesta un socio de video mensual?",
      answer: `En este sitio no hay un precio para empresas, porque depende de tu volumen, tus ubicaciones y tus aprobaciones. Puntos de partida publicados: ${YOU_FILM} al mes cuando tu equipo graba, desde ${WE_FILM} al mes cuando Esteban graba, y edición desde ${EDIT_FROM} por video. ${priceTermsText("es")}`,
    },
    {
      question: "¿El acuerdo puede incluir material de dron?",
      answer: `Sí, como un elemento cotizado. El material de dron es ${DRONE_PARTNER_PHRASE.es}; Esteban Moreno Media lo planifica, lo dirige y lo edita con el resto de tu material.`,
    },
    {
      question: "¿Trabajan en español y en inglés?",
      answer:
        "Sí. La comunicación es en español primero, con inglés fluido, así que un equipo bilingüe o una empresa latinoamericana puede dar instrucciones, revisar y recibir videos en cualquiera de los dos idiomas.",
    },
  ],
  inquiry: {
    serviceName: "un acuerdo mensual de video para nuestra empresa",
    goalPrompt: "un socio de video continuo para lo que publicamos cada mes",
    assetPrompt: "los datos de la empresa, cuántos videos al mes, dónde grabaríamos y quién aprueba",
    proofLabel: "Ver un día de feria comercial grabado para una empresa",
  },
  relatedHeading: "Servicios relacionados.",
  relatedLinkLabel: "Ver más",
  related: [
    {
      title: "Edición de video corto y reutilización",
      detail: "Grabaciones largas como webinars y pódcast convertidas en clips cortos para redes.",
      href: "/es/editor-de-video-corto-para-redes-miami",
    },
    {
      title: "Edición en marca blanca para agencias",
      detail: "Edición sin marca entregada con el nombre de tu agencia.",
      href: "/es/edicion-de-video-marca-blanca-para-agencias",
    },
    {
      title: "Edición de video remota",
      detail: "El material que tu equipo ya tiene, editado y devuelto por enlace compartido.",
      href: "/es/contratar-editor-de-video-remoto",
    },
    {
      title: "Videógrafo para ferias comerciales",
      detail: "El stand, las demostraciones y las entrevistas en el piso de la feria en Fort Lauderdale.",
      href: "/es/videografo-para-ferias-comerciales-fort-lauderdale",
    },
    {
      title: "Video inmobiliario",
      detail: "Propiedades, Reels y planes mensuales para agentes y equipos del sur de Florida.",
      href: "/es/bienes-raices",
    },
    {
      title: "Precios",
      detail: "Todos los precios de partida publicados en un solo lugar.",
      href: "/es/precios",
    },
  ],
};
