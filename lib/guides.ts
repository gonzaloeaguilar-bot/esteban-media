import type { Metadata } from "next";

import { buildPageMetadata } from "@/lib/site-metadata";
import { pageLastModified } from "@/lib/page-lastmod";
import { absoluteUrl, socialImage } from "@/lib/site";

import {
  PACKAGE_PRICES,
  PRICING_BANDS,
  PRODUCT_PHOTO_MARKET,
  REAL_ESTATE_PLANS,
  REAL_ESTATE_PLAN_TERMS,
  shortFormPriceText,
  shortFormWeeklyText,
  usd,
  type PackageId,
  PRODUCT_PHOTO_SESSION,
  ARRANQUE_WEEKLY_TERMS,
  ARRANQUE_WEEKLY_FROM,
  SHORT_FORM,
  SOCIAL_RETAINERS,
  filmingPriceText,
  turnaroundFor,
  REVISION_ROUNDS,
  TURNKEY_PRODUCTION_BUNDLES,
} from "@/lib/pricing";
import { REAL_ESTATE_MEDIA } from "@/lib/services-config";
import { answerFirstLead } from "@/lib/answer-first-leads";
import { COMPARISON_CHECKED, COMPARISON_GROUPS, comparisonTable } from "@/lib/competitor-comparison";
import { FILMING_RATES, TRAVEL_FEE_SCHEDULE } from "@/lib/pricing";

// Fort Lauderdale cost guide (2026-12-13, gap #17): competitor figures are read
// from the verified comparison rows, never typed here.
const CMP_ROWS = COMPARISON_GROUPS.flatMap((g) => g.rows);
const cmpRow = (name: string, service: string) => {
  const row = CMP_ROWS.find((r) => r.competitor.name.startsWith(name) && r.service.en.startsWith(service));
  if (!row) throw new Error(`Comparison row missing: ${name} / ${service}`);
  return row;
};
const FL_BEVERLY = cmpRow("Beverly Boy", "Half-day brand");
const FL_FAME = cmpRow("Fame", "Half-day event");
const FL_HALF = usd(FILMING_RATES.halfDay);
const FL_FULL = usd(FILMING_RATES.fullDay);
const FL_FREE_MILES = TRAVEL_FEE_SCHEDULE.tiers[0].maxMiles;
const flSources = (label: string) =>
  `${label}: ${comparisonTable("en", ["events", "editing"]).sources.map((u) => `[${new URL(u).hostname.replace(/^www\./, "")}](${u})`).join(", ")}.`;

const fromAmount = (p: (typeof PACKAGE_PRICES)[keyof typeof PACKAGE_PRICES]) => (p.kind === "from" ? p.amount : 0);
const ARRANQUE_FROM = fromAmount(PACKAGE_PRICES.arranque);
const CRECIMIENTO_FROM = fromAmount(PACKAGE_PRICES.crecimiento);
const PRESENCIA_LOCAL_FROM = fromAmount(PACKAGE_PRICES["presencia-local"]);
import { GUIDE_HUB_IDS, PHONE_FILMING_SECTIONS, guideHubPairs } from "@/lib/guide-hubs";
import { GUIDE_COMPARISON_IDS, guideComparisonPairs } from "@/lib/guide-comparisons";
import { GUIDE_CREATOR_IDS, guideCreatorPairs } from "@/lib/guide-creator";
import { GUIDE_PAIN_POINT_IDS, guidePainPointPairs } from "@/lib/guide-pain-points";
import { GUIDE_NICHE_CREATOR_IDS, guideNicheCreatorPairs } from "@/lib/guide-niche-creators";
import { GUIDE_NICHE_CREATOR_2_IDS, guideNicheCreator2Pairs } from "@/lib/guide-niche-creators-2";
import { GUIDE_NICHE_CREATOR_3_IDS, guideNicheCreator3Pairs } from "@/lib/guide-niche-creators-3";
import { GUIDE_LATINO_CREATOR_IDS, guideLatinoCreatorPairs } from "@/lib/guide-latino-creators";
import { GUIDE_LATINO_STREAMER_IDS, guideLatinoStreamerPairs } from "@/lib/guide-latino-streamers";

export const GUIDE_IDS = [
  "fort-lauderdale-video-editors-compared-guide",
  "reels-price-index-guide",
  "prepare-footage",
  "video-brief",
  "video-production-rfp-template",
  "formats-and-safe-zones",
  "remote-editing-handoff",
  "reels-for-business",
  "restaurant-video-ideas",
  "real-estate-reels",
  "ai-product-photography-guide",
  "product-photography-pricing-guide",
  "ai-vs-traditional-photo-guide",
  "editor-vs-videographer-guide",
  "remote-vs-local-editing-guide",
  "corporate-video-cost-guide",
  "record-with-iphone-guide",
  "reels-vs-tiktok-vs-shorts-guide",
  "ai-vs-human-editor-guide",
  "choose-video-editor-guide",
  "agency-video-editing-guide",
  "repurpose-longform-to-reels-guide",
  "fort-lauderdale-video-cost-guide",
  "script-social-ads-guide",
  "interview-lighting-audio-guide",
  "caption-styles-reels-guide",
  "transfer-large-video-files-guide",
  "bilingual-video-strategy-guide",
  "video-aspect-ratios-guide",
  "color-grading-vs-correction-guide",
  "mix-audio-social-video-guide",
  "select-broll-corporate-guide",
  "ideal-video-length-guide",
  "design-video-thumbnails-guide",
  "improve-video-retention-guide",
  "freelance-vs-post-agency-guide",
  "drone-video-editing-guidelines-guide",
  "b2b-video-funnel-guide",
  "prepare-audio-for-editing-guide",
  "testimonial-script-template-guide",
  "vertical-video-best-practices-guide",
  "raw-video-formats-explained-guide",
  "restaurant-video-cost-guide",
  "real-estate-video-cost-guide",
  "small-business-content-decision-guide",
  "video-quote-preparation-guide",
  ...GUIDE_HUB_IDS,
  ...GUIDE_COMPARISON_IDS,
  ...GUIDE_CREATOR_IDS,
  ...GUIDE_PAIN_POINT_IDS,
  ...GUIDE_NICHE_CREATOR_IDS,
  ...GUIDE_NICHE_CREATOR_2_IDS,
  ...GUIDE_NICHE_CREATOR_3_IDS,
  ...GUIDE_LATINO_CREATOR_IDS,
  ...GUIDE_LATINO_STREAMER_IDS,
] as const;

export type GuideId = (typeof GUIDE_IDS)[number];
export type GuideLocale = "en" | "es";

export type GuideSection = {
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
  /** Optional plain table rendered in the server HTML (no client state). */
  table?: {
    caption: string;
    headers: readonly string[];
    rows: readonly (readonly string[])[];
  };
  /** Optional depth in a native details element, present in the served HTML. */
  fold?: { summary: string; paragraphs: readonly string[] };
};

type GuideCopy = {
  slug: string;
  metadataTitle: string;
  title: string;
  description: string;
  /** Search snippet when the visible description runs past ~160 characters (loop row 27). */
  metaDescription?: string;
  eyebrow: string;
  answer: string;
  proof: GuideProofLink;
  /** Optional homepage-style real-work proof for a guide whose subject has one. */
  heroProof?: GuideProofLink;
  sections: readonly GuideSection[];
  faqs?: readonly { question: string; answer: string }[];
  priceIndex?: boolean;
  editorsComparison?: boolean;
};

export type GuidePair = {
  id: GuideId;
  en: GuideCopy;
  es: GuideCopy;
};

export type Guide = GuideCopy & {
  id: GuideId;
  locale: GuideLocale;
  /** Path of the other-language twin for a guide served outside guidePairs (platform hub). */
  companionPath?: string;
};

export type GuideSupportLink = {
  href: string;
  label: string;
  description: string;
};

export type GuideProofLink = {
  href: string;
  title: string;
  description: string;
};

export const guidePolicyNotes: Record<GuideLocale, string> = {
  en: "This is general project-preparation guidance, not Esteban Moreno Media policy. Packages, process, review terms, timing, file transfer, and deliverables are defined for each project.",
  es: "Esta es una guía general para preparar un proyecto, no una política de Esteban Moreno Media. Los paquetes, el proceso, las revisiones, los plazos, la transferencia de archivos y los entregables se definen para cada proyecto.",
};

// Fail at build time if a cited starting price becomes custom-only. A guide
// must then be rewritten, rather than quietly publishing a stale figure.
function packageGuidePrice(id: PackageId): string {
  const price = PACKAGE_PRICES[id];
  if (price.kind !== "from") throw new Error(`Guide requires a starting price for ${id}`);
  return usd(price.amount);
}

const listingVideo = REAL_ESTATE_MEDIA.addOns.find(({ id }) => id === "premium-listing-video")!;
const listingTour = REAL_ESTATE_MEDIA.addOns.find(({ id }) => id === "zillow-3d-tour")!;
const listingTravel = REAL_ESTATE_MEDIA.fees.find(({ id }) => id === "out-of-area")!;
const listingReshoot = REAL_ESTATE_MEDIA.fees.find(({ id }) => id === "reshoot")!;
const listingPhotoStart = REAL_ESTATE_MEDIA.photography[0];
if (listingPhotoStart.amount === null || !listingTour.note) {
  throw new Error("Cost guides require a published first photo tier and tour price conditions");
}
const listingPhotoStartingPrice = usd(listingPhotoStart.amount);

// Official platform pages read on 2026-12-07; see docs/platform-hub-sources-2026-12-07.md.
const PLAT_CHECKED = "2026-12-07";
const SRC = {
  fbReels: "https://transparency.meta.com/features/explaining-ranking/fb-reels/",
  fbFeed: "https://transparency.meta.com/features/explaining-ranking/fb-feed/",
  fbDemote: "https://transparency.meta.com/features/approach-to-ranking/types-of-content-we-demote",
  fbUnoriginal: "https://creators.facebook.com/blog/combating-unoriginal-content",
  metaAi: "https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/",
  igOriginal: "https://creators.instagram.com/original-content-guidelines/",
  igEligibility: "https://creators.instagram.com/blog/instagram-recommendations-eligibility-tips-creators",
  igAiProfile: "https://creators.instagram.com/blog/ai-generated-profile-label",
  ttGuidelines: "https://www.tiktok.com/community-guidelines/en/integrity-authenticity",
  ytInauthentic: "https://support.google.com/youtube/answer/1311392",
  ytSpam: "https://support.google.com/youtube/answer/2801973",
  ytSynthetic: "https://support.google.com/youtube/answer/14328491",
  ytCopyright: "https://support.google.com/youtube/answer/6013276",
  ytShorts: "https://support.google.com/youtube/answer/10059070",
  liAuthentic: "https://news.linkedin.com/2026/authentic-content-and-conversations",
  liAvoid: "https://www.linkedin.com/blog/content-recommendations-avoid",
  liAi: "https://www.linkedin.com/help/linkedin/answer/a1481496",
  liSpecs: "https://www.linkedin.com/help/linkedin/answer/a548372",
  liVertical: "https://www.linkedin.com/help/linkedin/answer/a6290168",
} as const;

const guidePairs: readonly GuidePair[] = [
  {
    id: "fort-lauderdale-video-editors-compared-guide",
    en: {
      slug: "video-editors-fort-lauderdale-compared",
      metadataTitle: "Fort Lauderdale Video & Reel Editors Compared: 12 Prices",
      title: "Video editors in Fort Lauderdale compared: 12 options, prices and specialties (updated November 2026)",
      description: `Compare 12 Fort Lauderdale video and Reel editors by published starting price, specialty, and format (from ${usd(SHORT_FORM.perVideoFrom)}/video). Checked November 2026.`,
      eyebrow: "Fort Lauderdale editors comparison",
      answer: "This page compares twelve video editors and studios that serve Fort Lauderdale, with each one's published starting price and specialty, checked on 4 November 2026. Esteban Moreno Media is one of them and is included on the same terms.",
      editorsComparison: true,
      proof: {
        href: "/portfolio",
        title: "Published editing work",
        description: "Review selected published work before requesting a written scope; nothing published confirms the scope or final price of another project.",
      },
      sections: [
        {
          heading: "How much does a video editor in Fort Lauderdale charge?",
          paragraphs: [
            `The cost of hiring a video editor in Fort Lauderdale depends heavily on whether you need a simple edit of footage you already recorded or full commercial production with local filming. For remote short-form editing such as Instagram Reels, TikTok videos, or YouTube Shorts using client-supplied footage, Esteban Moreno Media charges from ${usd(SHORT_FORM.perVideoFrom)} per finished video with its Starter tier, edited remotely from the clips you send; Ball Media Innovations publishes editing from $250, a general video-editing rate whose scope differs from a per-reel package, so compare what each price includes before choosing.`,
            "When you need on-location filming, corporate video production, or a dedicated camera crew in Broward County, packages range from $1,200 to $2,500 or more depending on studio time and equipment. Several local production companies like Zip In Media, Digital Cut, and C&I Studios quote projects on custom scope rather than listing flat rates online. To keep costs predictable, compare whether a quote includes raw footage rights, music licensing, motion graphics, and revision rounds before paying a deposit.",
          ],
        },
        {
          heading: "Freelancer, studio or app: which fits a small business?",
          paragraphs: [
            "Choosing between an independent freelance editor, a full-service creative studio, or an automated mobile app comes down to your content volume, budget, and hands-on time. Automated tools like CapCut or basic templates offer quick turnaround for simple personal clips, but they cannot evaluate your message, fix poorly framed shots, or establish a consistent visual identity for a growing brand. They leave the entire creative workload and platform optimization on your shoulders.",
            `A local freelance editor or specialized studio provides human editorial judgment, custom typography, sound balancing, and direct communication. Small, AI-first studios like Esteban Moreno Media offer focused vertical video editing from ${usd(SHORT_FORM.perVideoFrom)} per video, giving small businesses agency-grade polish without high monthly agency retainers. The [Reels editor in Fort Lauderdale](/services/reels-editor-fort-lauderdale) page explains how that edit works. Full-service production studios excel at complex multitrack shoots and large corporate films, though their overhead reflects in higher project floors. For businesses that film their own everyday operations, partnering with a dedicated local editor provides the ideal balance of speed, craft, and cost efficiency.`,
          ],
        },
        {
          heading: "How to check an editor before paying?",
          paragraphs: [
            "Before committing funds or hiring any video editor in Fort Lauderdale, conduct a straightforward verification of their recent work and contractual terms. Start by examining their published portfolio to ensure they have delivered vertical videos, client testimonials, or commercial pieces in your specific industry. Confirm what source files they require from you, such as 4K phone recordings or raw camera clips, and clarify their preferred file transfer system.",
            "Next, clarify turnaround time and exact revision policies in writing. Ask each editor for the earliest delivery date for your clip and how many rounds of feedback are included. Ensure the agreement clearly covers audio licensing, subtitling safe zones for mobile interfaces, and full ownership of final exports. Avoid providers who cannot show verifiable client proof or refuse to give transparent pricing parameters before beginning work.",
          ],
        },
        {
          heading: "What should I send an editor first, and how long does the first cut take?",
          paragraphs: [
            `Send the original files in one folder, the platform each video is for and the one action a viewer should take, because those three answers decide the cut. For a single short video, Esteban Moreno Media's turnaround is at least ${turnaroundFor("arranque").minimumDays} days on supplied footage, a floor and not a promised date, while weekly plans return each video in ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMin} to ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMax} hours. Ask every editor on this page for the same three things in writing: the earliest delivery date for your clip, the number of included rounds of changes, and the price of an extra round. Esteban's answer is one included round and ${usd(REVISION_ROUNDS.shortVideo)} for each extra round on a short video. If a provider quotes only after a call, ask for the written scope before sending files. The [remote editing handoff guide](/guides/remote-video-editing-handoff) lists what to put in the folder.`,
          ],
        },
        {
          heading: "Who owns the finished video, and when does a larger agency make sense?",
          paragraphs: [
            `On Esteban Moreno Media's weekly plan the finished videos are yours to post wherever you want; for any other work, ask every editor on this list to write ownership of the final exports and the music rights into the quote before you pay a deposit. A small studio fits recurring short-form work from footage you already have, and a larger agency fits work that needs several specialists at once, such as a crew on location with colour, sound and motion design in parallel. Clutch reports that "Most agencies charge between $100–$149 per hour" (pricing guide dated September 2026), so compare an hourly quote with a per-video one by asking how many hours your video takes. The [freelance editor vs post-production agency guide](/guides/freelance-video-editor-vs-post-agency) sets out when each one wins.`,
          ],
        },
      ],
      faqs: [
        {
          question: "How much does a video editor in Fort Lauderdale cost?",
          answer: `Editing supplied footage for short-form social videos starts from ${usd(SHORT_FORM.perVideoFrom)} per video with Esteban Moreno Media, while local production packages with camera crews range from $1,200 to $2,500.`,
        },
        {
          question: "What is the difference between a freelance editor and a production studio in Fort Lauderdale?",
          answer: "A freelance editor works directly on your provided recordings for focused turnaround, whereas a production studio provides multi-person crews, studio gear, and full-scale commercial filming.",
        },
        {
          question: "Can I hire a Fort Lauderdale video editor if I already filmed my own clips?",
          answer: "Yes. Remote editing of client-supplied phone or camera clips is the primary service model for short-form video editors, requiring no local studio visit.",
        },
        {
          question: "Why do many Fort Lauderdale video production companies not publish pricing online?",
          answer: "Most production companies quote each project custom based on filming days, crew size, equipment rentals, actor casting, location permits, and licensing requirements.",
        },
        {
          question: "How can I compare Fort Lauderdale video editors fairly before asking for a quote?",
          answer: "Compare their published sample work, turn-around times, included revisions, raw footage terms, and whether they publish clear entry pricing or require custom sales calls.",
        },
      ],
    },
    es: {
      slug: "editores-de-video-fort-lauderdale-comparados",
      metadataTitle: "Editores en Fort Lauderdale",
      title: "Editores de video en Fort Lauderdale comparados: 12 opciones, precios y especialidades (actualizado a noviembre de 2026)",
      description: "Esta página compara doce editores de video y estudios que prestan servicio en Fort Lauderdale, con el precio inicial publicado y la especialidad de cada uno, consultados el 4 de noviembre de 2026. Esteban Moreno Media es uno de ellos y está incluido en los mismos términos.",
      eyebrow: "Comparativa de editores en Fort Lauderdale",
      answer: "Esta página compara doce editores de video y estudios que prestan servicio en Fort Lauderdale, con el precio inicial publicado y la especialidad de cada uno, consultados el 4 de noviembre de 2026. Esteban Moreno Media es uno de ellos y está incluido en los mismos términos.",
      editorsComparison: true,
      proof: {
        href: "/es/portafolio",
        title: "Trabajo de edición publicado",
        description: "Consulta trabajo publicado antes de pedir un alcance por escrito; no publica una confirmación del alcance ni del precio final de otro proyecto.",
      },
      sections: [
        {
          heading: "¿Cuánto cobra un editor de video en Fort Lauderdale?",
          paragraphs: [
            `El costo de contratar un editor de video en Fort Lauderdale depende directamente de si solo necesitas editar material ya grabado o producir una pieza comercial completa con rodaje en locación. Para la edición de video corto como Reels de Instagram, TikTok o YouTube Shorts a partir de clips propios, Esteban Moreno Media cobra desde ${usd(SHORT_FORM.perVideoFrom)} por video terminado con su nivel Arranque, editado a distancia con los clips que envías; Ball Media Innovations publica edición desde $250, una tarifa general de edición cuyo alcance es distinto al de un paquete por reel, así que compara qué incluye cada precio antes de decidir.`,
            "Cuando el proyecto requiere grabación en locación o equipo técnico en Broward County, los paquetes de producción oscilan entre $1,200 y $2,500 en adelante según el equipamiento y horas de rodaje. La mayoría de productoras locales, como Zip In Media, Digital Cut o C&I Studios, no publican tarifas fijas y cotizan a la medida. Para comparar presupuestos con claridad, confirma siempre si el precio incluye derechos de música, subtítulos optimizados y rondas de cambios.",
          ],
        },
        {
          heading: "Freelance, estudio o app: ¿cuál conviene a un negocio pequeño?",
          paragraphs: [
            "Elegir entre un editor independiente, un estudio de producción o aplicaciones móviles depende del volumen de videos, el presupuesto y tu tiempo disponible. Aplicaciones automatizadas como CapCut ofrecen plantillas rápidas para clips sencillos, pero no corrigen problemas de encuadre, no seleccionan las mejores tomas de un negocio ni construyen una narrativa de marca coherente. El trabajo de selección y optimización recae por completo en el usuario.",
            `Un editor independiente local o un estudio especializado aporta criterio humano, diseño tipográfico, limpieza sonora y comunicación directa. Editores locales como Esteban Moreno Media ofrecen edición de video vertical desde ${usd(SHORT_FORM.perVideoFrom)} por video, permitiendo a pequeños negocios obtener calidad profesional sin pagar costos fijos de agencia. La página de [editor de videos cortos en Fort Lauderdale](/es/editor-de-reels-fort-lauderdale) explica cómo funciona esa edición. Los estudios grandes son ideales para producciones complejas con múltiples cámaras, aunque con presupuestos iniciales más elevados. Para negocios que pueden grabar su rutina diaria con el celular, trabajar con un editor especializado ofrece un equilibrio práctico entre agilidad y costo.`,
          ],
        },
        {
          heading: "¿Cómo evaluar a un editor antes de pagar?",
          paragraphs: [
            "Antes de pagar un anticipo a un editor o estudio de video en Fort Lauderdale, realiza una revisión objetiva de su portafolio reciente y sus condiciones de servicio. Comienza por revisar ejemplos reales de proyectos similares a lo que necesitas, ya sean videos verticales para redes sociales, testimonios de clientes o comerciales para tu sector. Confirma qué archivos de origen necesita recibir y cuál es la vía acordada para compartirlos sin perder calidad.",
            "Solicita por escrito los tiempos de entrega de la primera versión y cuántas rondas de cambios están incluidas en el alcance acordado. Un editor profesional define con claridad los formatos finales de entrega, el respeto a las zonas seguras de las plataformas y la licencia de los recursos sonoros. Evita contratar proveedores que no muestren muestras reales de trabajo terminado o que no puedan detallar los entregables exactos antes de comenzar la producción.",
          ],
        },
        {
          heading: "¿Qué debo enviarle primero a un editor y cuánto tarda el primer corte?",
          paragraphs: [
            `Envía los archivos originales en una carpeta, la plataforma de cada video y la acción que debe hacer quien lo ve, porque esas tres respuestas deciden el corte. Para un video corto suelto, el plazo de Esteban Moreno Media es de al menos ${turnaroundFor("arranque").minimumDays} días con material que tú envías, un mínimo y no una fecha prometida, mientras que los planes semanales devuelven cada video en ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMin} a ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMax} horas. Pide a cada editor de esta página las mismas tres cosas por escrito: la fecha de entrega más temprana para tu clip, la cantidad de rondas de cambios incluidas y el precio de una ronda extra. La respuesta de Esteban es una ronda incluida y ${usd(REVISION_ROUNDS.shortVideo)} por cada ronda extra en un video corto. Si un proveedor cotiza solo después de una llamada, pide el alcance por escrito antes de enviar archivos. La [guía de entrega para edición remota](/es/guias/entrega-para-edicion-remota-de-video) lista qué poner en la carpeta.`,
          ],
        },
        {
          heading: "¿De quién es el video final y cuándo conviene una agencia más grande?",
          paragraphs: [
            `En el plan semanal de Esteban Moreno Media los videos finales son tuyos y los publicas donde quieras; para cualquier otro trabajo, pide a cada editor de esta lista que la propiedad de los archivos finales y los derechos de la música queden por escrito en la cotización antes de pagar un anticipo. Un estudio pequeño encaja con contenido corto recurrente a partir de material que ya tienes, y una agencia grande encaja cuando hacen falta varios especialistas a la vez, como un equipo en locación con color, sonido y animación en paralelo. Clutch informa que la mayoría de las agencias cobra entre $100 y $149 por hora (guía de precios de septiembre de 2026), así que compara una cotización por hora con una por video preguntando cuántas horas toma tu video. La [guía de editor freelance vs agencia de postproducción](/es/guias/editor-de-video-freelance-vs-agencia-de-postproduccion) explica cuándo gana cada uno.`,
          ],
        },
      ],
      faqs: [
        {
          question: "¿Cuánto cuesta un editor de video en Fort Lauderdale?",
          answer: `Editar clips propios para redes sociales empieza desde ${usd(SHORT_FORM.perVideoFrom)} por video con Esteban Moreno Media, mientras que paquetes de producción con equipo técnico oscilan entre $1,200 y $2,500.`,
        },
        {
          question: "¿Cuál es la diferencia entre un editor freelance y un estudio de producción en Fort Lauderdale?",
          answer: "Un editor freelance trabaja directamente sobre las grabaciones que tú envías con entregas ágiles, mientras que un estudio de producción despliega personal en locación y equipo de filmación integral.",
        },
        {
          question: "¿Puedo contratar a un editor en Fort Lauderdale si ya grabé mis propios videos?",
          answer: "Sí. La postproducción remota con grabaciones enviadas por el cliente con celular o cámara es el modelo principal para edición de video corto sin necesidad de estudio presencial.",
        },
        {
          question: "¿Por qué muchas empresas de producción de video en Fort Lauderdale no publican precios?",
          answer: "La mayoría cotiza de manera personalizada según días de rodaje, cantidad de técnicos, alquiler de cámaras, permisos municipales y derechos de autor requeridos.",
        },
        {
          question: "¿Cómo comparar opciones de edición de video en Fort Lauderdale de forma objetiva?",
          answer: "Compara muestras reales en su portafolio, plazos de entrega, cambios incluidos, cesión de archivos finales y si publican puntos de partida transparentes antes de cotizar.",
        },
      ],
    },
  },
  {
    id: "reels-price-index-guide",
    en: {
      slug: "reels-video-editing-prices-south-florida",
      metadataTitle: "South Florida Reels Prices",
      title: "What do Reels and short-form video edits cost in South Florida?",
      description: "Compare published Reels, short-form editing, and video-production prices from South Florida providers, marketplaces, and software, checked November 3, 2026.",
      eyebrow: "South Florida price index",
      answer: "Use the dated published-price table to compare the service, unit, classification, and source before asking any provider for a written scope. The table is a starting point for a budget conversation, not a promise that unlike services cost the same.",
      priceIndex: true,
      proof: {
        href: "/portfolio",
        title: "Published editing work",
        description: "Review selected published work before requesting a written scope; nothing published confirms the scope or final price of another project.",
      },
      sections: [
        {
          heading: "How much does a video editor charge per video?",
          paragraphs: [
            `Esteban Moreno Media edits a single video from ${usd(ARRANQUE_FROM)}, with weekly arrangements ${shortFormWeeklyText("en")} (effective video editing price per video from ${usd(ARRANQUE_WEEKLY_FROM.perVideo)}), while long-form YouTube editing ranges from ${usd(PRICING_BANDS.youtube.baseMin)} to ${usd(PRICING_BANDS.youtube.baseMax)}. Editing turnaround is at least ${turnaroundFor("arranque").minimumDays} days from receiving organized raw footage.`,
            `When not to pay for an editor yet: if you have no footage filmed yet or cannot post at least once a week, do not pay for editing yet—film first (see our [guide on recording video with an iPhone](/guides/record-video-with-iphone-for-professional-editing)), because an editor cannot fix footage that does not exist.`,
          ],
        },
        { heading: "What drives the price of a Reels edit?", paragraphs: ["The main difference is scope, not the word Reels. A remote edit can begin with supplied clips, one intended platform, captions, and a defined revision path. A production package can add planning, a crew, a camera setup, a location, people on camera, multiple finished versions, and coordination before editing begins. Software subscriptions are another category: they can help create clips, but they are not a like-for-like substitute for someone reviewing footage and shaping a message. Read each row’s service description and unit before comparing its figure.", "A useful quote names the source footage, the intended length and channels, captions or graphics, revisions, filming needs, approvals, and final exports. That makes it possible to compare proposals without treating a lower entry figure as the same deliverable. The table records what each source published on its checked date; it does not rank providers or promise that a future project will have the same scope."] },
        { heading: "How do you check an editing quote before you say yes?", paragraphs: ["Use these five checks on any editing quote, ours or anyone else's, before you compare the number with another one."], bullets: ["Does it name the footage it covers: what you send and roughly how much of it?", "Is the price per finished video, per week or per month, and does it say which?", "Does it list the platforms, the captions and the number of revision rounds?", "Is filming separate from editing, or quietly bundled into the figure?", "Is the delivery date written down, and does it say who approves changes?"] },
        { heading: "Per video vs weekly vs monthly: which is cheaper?", paragraphs: ["A per-video scope is easier to understand when you have one clear clip and want to test a format, announce an offer, or finish footage already filmed. Weekly or monthly arrangements can lower the effective price of each edit when the footage, approval process, and publishing cadence repeat. They also introduce commitments: a package may include a set number of videos, management work, filming, or a minimum term that is not visible in a single-edit offer.", "Compare the unit before you compare the number. Ask whether the plan includes only editing or also planning, capture, thumbnails, captions, posting, revisions, or a long-form source video. A lower monthly entry point can be a different service than a higher single-project figure. Esteban’s table separates the published one-off, weekly, monthly, real-estate, and on-location starting points so a written scope can confirm which model fits the work."] },
        { heading: "What is included at the Starter editing level?", paragraphs: ["Starter editing is the entry point for an existing clip that needs to become a focused vertical video. The useful starting brief is the original footage, one message, the intended platform, any required wording, a reference for pacing, and the person who approves changes. Those inputs let the edit protect safe areas for platform controls, make captions readable, remove repeated takes, and finish with one clear action instead of a list of competing asks.", "The published starting point is not a promise that every request has the same duration, source quality, versions, or turnaround. A recording with missing scenes, unclear audio, multiple products, or a separate local shoot may need a different scope. The written quote is where the final deliverables and timing are confirmed. If you have several clips ready to publish on a recurring rhythm, compare the weekly rows rather than assuming a one-off edit and an ongoing program contain the same work."] },
        { heading: "When does on-location filming make sense?", paragraphs: ["On-location filming makes sense when the footage needed to explain the offer does not exist yet. That can mean showing a person at work, a space, a product detail, a process, or a local setting that a supplied phone clip cannot show. Editing and filming solve different problems: one shapes usable material that already exists; the other creates the material before the edit begins. A project can need either one or both, but they should not be assumed to be bundled together.", "Before asking about a local shoot, share the address or service area, access limits, the moments that matter, the people or products that can be filmed, and where the finished clips will be used. That gives the quote a real basis for planning and permissions. The on-location band in Esteban’s ladder is an indicative published starting range, not a fixed production package. A written scope confirms the location, capture needs, versions, and any travel considerations."] },
        { heading: "How often is this page updated?", paragraphs: ["This index is reviewed monthly. Each market row shows the date its source was checked so a reader can separate a current observation from a general claim. Provider pages can change their packages, remove a public figure, list a new scope, or publish a conflicting figure as ZipIn does in this table. A dated row is more useful than a broad statement that a price is current without a source.", "The index keeps rows that say no public price because absence is useful information when comparing what can be verified before a sales conversation. Marketplace and directory observations are marked separately from prices printed by a provider. The table also keeps software separate from editing and production services. Esteban’s own ladder is rendered from the same pricing constants used elsewhere on this site, so changing a published starting point updates this guide instead of leaving a copied price behind."] },
      ],
      faqs: [
        { question: "How much does a Reels editor cost in Fort Lauderdale?", answer: `Published South Florida starting rates for remote Reels and short-form editing of footage you already recorded run from about ${usd(ARRANQUE_FROM)} to $250 per finished video, and most local production studios do not publish a rate at all. Esteban Moreno Media provides Instagram Reels editing for Fort Lauderdale businesses from ${usd(ARRANQUE_FROM)} per video, in English and Spanish, with editing turnaround of at least ${turnaroundFor("arranque").minimumDays} days on supplied footage. On-location filming is priced separately. The table on this page lists each published figure with its source and check date.` },
        { question: "Are all prices in this table directly comparable?", answer: "No. A remote edit, a monthly retainer, software, and a filmed production package have different scopes. Read the service, unit, classification, and source before using a number as a budget reference." },
        { question: "Why are marketplace prices marked UNVERIFIED?", answer: "They come from marketplace or directory pages rather than an individual South Florida provider’s published service page. They can show a broad public listing range, but they do not establish a local provider rate." },
        { question: "Why does ZipIn appear twice?", answer: "Its page presents different starting figures for related production scopes. Both observations remain visible so the table does not hide a conflict in the source." },
        { question: "Does this index guarantee a project price?", answer: "No. A written quote confirms the footage, filming needs, deliverables, timing, revisions, location, and final price for a specific project." },
        { question: "How can I ask for a comparable editing quote?", answer: "Send original footage, the intended platform, the one message the video needs to carry, references, required wording, and the person who can approve changes. Add filming details only when new footage is needed." },
      ],
    },
    es: {
      slug: "precios-edicion-de-reels-y-video-sur-de-florida",
      metadataTitle: "Precios de Reels Florida",
      title: "¿Cuánto cuesta editar Reels y video corto en South Florida?",
      description: "Compara precios publicados de edición de Reels, video corto y producción en South Florida, marketplaces y software, consultados el 3 de noviembre de 2026.",
      eyebrow: "Índice de precios de South Florida",
      answer: "Usa la tabla con fecha, servicio, unidad, clasificación y fuente para comparar antes de pedir un alcance por escrito. Sirve como punto de partida para hablar de presupuesto, no como promesa de que servicios distintos cuestan lo mismo.",
      priceIndex: true,
      proof: {
        href: "/es/portafolio",
        title: "Trabajo de edición publicado",
        description: "Consulta trabajo publicado antes de pedir un alcance por escrito; no publica una confirmación del alcance ni del precio final de otro proyecto.",
      },
      sections: [
        {
          heading: "¿Cuánto cobra un editor de video por video?",
          paragraphs: [
            `Esteban Moreno Media edita un video individual desde ${usd(ARRANQUE_FROM)}, con planes semanales ${shortFormWeeklyText("es")} (tarifa efectiva de edición de video por video desde ${usd(ARRANQUE_WEEKLY_FROM.perVideo)}), y la edición de videos largos para YouTube se sitúa entre ${usd(PRICING_BANDS.youtube.baseMin)} y ${usd(PRICING_BANDS.youtube.baseMax)}. El tiempo de entrega de edición es de al menos ${turnaroundFor("arranque").minimumDays} días a partir de recibir el material original organizado.`,
            `Cuándo no pagar por un editor todavía: si aún no tienes material grabado o no puedes publicar al menos una vez por semana, no pagues por edición todavía; graba primero (consulta nuestra [guía para grabar video con iPhone](/es/guias/grabar-video-con-iphone-para-edicion-profesional)), porque un editor no puede arreglar tomas que no existen.`,
          ],
        },
        { heading: "¿Qué define el precio de editar un Reel?", paragraphs: ["La diferencia principal es el alcance, no la palabra Reels. Una edición remota puede comenzar con clips enviados, una plataforma, subtítulos y una ruta clara de cambios. Un paquete de producción puede sumar planificación, equipo, cámara, locación, personas en cámara, versiones finales y coordinación antes de editar. Las suscripciones de software son otra categoría: pueden ayudar a crear clips, pero no son el mismo servicio que una persona revisando material y dando forma a un mensaje. Lee el servicio y la unidad de cada fila antes de comparar una cifra.", "Una cotización útil nombra el material de origen, duración y canales, subtítulos o gráficos, cambios, necesidad de grabación, aprobaciones y archivos finales. Así puedes comparar propuestas sin asumir que una cifra inicial más baja trae el mismo trabajo. La tabla registra lo que cada fuente publicó en la fecha de consulta; no califica proveedores ni promete que un proyecto futuro tendrá el mismo alcance."] },
        { heading: "¿Cómo revisas una cotización de edición antes de aceptarla?", paragraphs: ["Aplica estas cinco revisiones a cualquier cotización de edición, la nuestra o la de otra persona, antes de comparar el número con otro."], bullets: ["¿Nombra el material que cubre: qué envías y más o menos cuánto?", "¿El precio es por video terminado, por semana o por mes, y lo dice?", "¿Enumera las plataformas, los subtítulos y las rondas de cambios?", "¿La grabación va aparte de la edición o viene mezclada dentro de la cifra?", "¿La fecha de entrega está por escrito y dice quién aprueba los cambios?"] },
        { heading: "¿Por video, semanal o mensual: qué conviene más?", paragraphs: ["Un alcance por video es más fácil de entender cuando tienes un clip claro y quieres probar un formato, anunciar algo o terminar material ya grabado. Un acuerdo semanal o mensual puede bajar el costo efectivo de cada edición si el material, las aprobaciones y el ritmo de publicación se repiten. También puede traer compromisos: un paquete puede incluir cierta cantidad de videos, gestión, grabación o un mínimo de tiempo que no aparece en una edición individual.", "Compara la unidad antes de comparar el número. Pregunta si el plan incluye solo edición o también planificación, grabación, miniaturas, subtítulos, publicación, cambios o un video largo de origen. Una entrada mensual menor puede ser un servicio distinto de un proyecto individual mayor. La tabla de Esteban separa sus puntos de partida publicados por video, semana, mes, inmuebles y grabación para que una cotización escrita confirme el modelo adecuado."] },
        { heading: "¿Qué incluye el nivel de edición Arranque?", paragraphs: ["La edición Arranque es el punto de entrada para un clip existente que debe convertirse en un video vertical claro. El brief útil incluye archivos originales, una idea, la plataforma, texto obligatorio, una referencia de ritmo y quién aprueba los cambios. Esos datos permiten proteger las zonas seguras, hacer legibles los subtítulos, cortar tomas repetidas y cerrar con una sola acción clara en lugar de varios pedidos compitiendo.", "El precio inicial publicado no promete que todas las solicitudes tengan la misma duración, calidad de origen, versiones o tiempo de entrega. Una grabación con escenas faltantes, audio poco claro, varios productos o una grabación local aparte puede requerir otro alcance. La cotización por escrito confirma entregables y tiempo. Si tienes varios clips para publicar cada semana, compara las filas semanales en vez de asumir que una edición individual y un programa continuo contienen el mismo trabajo."] },
        { heading: "¿Cuándo conviene grabar en locación?", paragraphs: ["La grabación en locación conviene cuando todavía no existe el material necesario para explicar la oferta. Puede ser mostrar a una persona trabajando, un espacio, un detalle de producto, un proceso o un contexto local que un clip de celular no alcanza a mostrar. Edición y grabación resuelven problemas distintos: una organiza material útil que ya existe; la otra crea el material antes de editar. Un proyecto puede necesitar una, la otra o ambas, pero no se deben asumir como un paquete único.", "Antes de preguntar por una grabación local, comparte la dirección o zona de servicio, límites de acceso, los momentos importantes, las personas o productos que se pueden filmar y dónde vivirán los videos terminados. Eso da una base real para planear y confirmar permisos. La banda de grabación en la escalera de Esteban es un punto de partida publicado, no un paquete fijo. La cotización escrita confirma locación, captura, versiones y posibles traslados."] },
        { heading: "¿Con qué frecuencia se actualiza esta página?", paragraphs: ["Este índice se revisa mensualmente. Cada fila muestra la fecha en que se consultó la fuente para distinguir una observación actual de una afirmación general. Las páginas de proveedores pueden cambiar paquetes, retirar un número, publicar otro alcance o mostrar cifras distintas como ZipIn en esta tabla. Una fila con fecha sirve más que decir que un precio está vigente sin mostrar la fuente.", "El índice conserva las filas sin precio público porque esa ausencia sirve al comparar lo que se puede verificar antes de una conversación comercial. Las observaciones de marketplaces y directorios se marcan aparte de los precios publicados por un proveedor. La tabla también separa software de edición y producción. La escalera de Esteban se renderiza desde las mismas constantes que usan sus demás páginas, para que un cambio publicado actualice esta guía en vez de dejar una cifra copiada."] },
      ],
      faqs: [
        { question: "¿Cuánto cuesta un editor de Reels en Fort Lauderdale?", answer: `Las tarifas iniciales publicadas en South Florida para edición remota de Reels y video corto con material ya grabado van de unos ${usd(ARRANQUE_FROM)} a $250 por video terminado, y la mayoría de las productoras locales no publican tarifa. Esteban Moreno Media ofrece edición de Instagram Reels para negocios en Fort Lauderdale desde ${usd(ARRANQUE_FROM)} por video, en español e inglés, con un plazo de entrega de edición de al menos ${turnaroundFor("arranque").minimumDays} días sobre material entregado. La grabación en locación se cotiza aparte. La tabla de esta página muestra cada cifra publicada con su fuente y fecha de verificación.` },
        { question: "¿Todos los precios de esta tabla se pueden comparar directamente?", answer: "No. Una edición remota, un plan mensual, software y un paquete de producción con grabación tienen alcances distintos. Lee servicio, unidad, clasificación y fuente antes de usar un número como referencia." },
        { question: "¿Por qué los precios de marketplaces dicen UNVERIFIED?", answer: "Vienen de marketplaces o directorios, no de la página de servicio publicada por un proveedor individual de South Florida. Muestran una referencia pública amplia, no una tarifa local comprobada." },
        { question: "¿Por qué ZipIn aparece dos veces?", answer: "Su página publica cifras distintas para alcances de producción relacionados. Las dos observaciones se mantienen visibles para no ocultar un conflicto de la fuente." },
        { question: "¿Este índice garantiza el precio de un proyecto?", answer: "No. Una cotización por escrito confirma material, grabación, entregables, tiempo, cambios, locación y precio final para un proyecto específico." },
        { question: "¿Cómo pido una cotización de edición comparable?", answer: "Envía archivos originales, la plataforma, el mensaje que debe llevar el video, referencias, texto obligatorio y quién aprueba cambios. Agrega detalles de grabación solo si hace falta material nuevo." },
      ],
    },
  },
  {
    id: "small-business-content-decision-guide",
    en: {
      slug: "do-i-need-video-social-media-or-a-website-for-my-small-business",
      metadataTitle: "Video, Social, or Website?",
      title: "Do I need video, social media help, or a website for my small business?",
      description:
        "Choose the first useful step for a South Florida small business: clarify the offer, create usable video, plan social content, or improve where people land.",
      eyebrow: "Small business content planning",
      answer:
        "Start with the decision a customer cannot make yet: understand the offer, see useful proof, find a next step, or return often enough to remember the business. The first project should remove that one obstacle instead of buying every service at once.",
      proof: {
        href: "/about",
        title: "About Esteban Moreno Media",
        description:
          "Esteban Moreno Media connects editing, social-content planning, scoped local production, and website work. The site does not publish a universal package that every business needs.",
      },
      sections: [
        {
          heading: "What should a small business improve first: the message, the footage, or the place people land?",
          paragraphs: [
            "Start with what keeps a customer from taking the next step. If a visitor cannot explain what the business offers or who it helps, clarify the message before planning a shoot. If the offer is clear but there is no useful photo or video to show, a focused filming or editing project can create the proof people need. If the content already exists but the person has nowhere clear to call, book, visit, or ask a question, improve the page or contact path before producing more clips.",
            "This keeps a small project honest. You do not need to hire a separate videographer, social-media manager, and website designer on day one. Describe the customer action you need, what assets already exist, and where people currently get stuck. That gives Esteban a starting point to scope, rather than treating a large menu of services as a required package.",
          ],
        },
        {
          heading: "When does a content shoot make more sense than a monthly plan?",
          paragraphs: [
            "A focused shoot makes sense when one useful thing is missing: a short introduction, product or service footage, a few clear social clips, or material for a page that is already being improved. Plan the shoot around where each asset will be used, not around a fixed number of posts. A product demonstration, a customer question, the work happening in the space, and a simple next step can become different pieces without pretending that every business needs the same calendar.",
            "Ongoing content makes more sense after there is a repeatable reason to publish and someone has time to use the work. Before choosing a recurring plan, name the channel, the audience, the offer, and who will review or publish it. Esteban can help shape a scoped content, editing, or digital project, while the written quote confirms the actual deliverables, timing, and responsibilities for that project.",
          ],
        },
        {
          heading: "Can one project support Reels, a website, and local discovery?",
          paragraphs: [
            "Often, yes, when the work begins with the same customer question. A short vertical edit can introduce a service on social media; selected footage can make a website explain that service more clearly; and accurate images or video can support the business information people see before visiting or contacting it. The source material, permissions, formats, and final destinations should be agreed before filming so no one assumes that one export automatically fits every channel.",
            "Start by listing what someone should understand after seeing the content and where they should go next. Then decide whether the first move is filming, editing existing clips, preparing a content plan, or improving the page that receives the visitor. For help turning that decision into a written request, use the [video quote preparation guide](/guides/what-to-send-a-videographer-before-asking-for-a-quote).",
          ],
        },
      ],
      faqs: [
        { question: "Can I start with footage I already have?", answer: "Yes. Share the original files, the publishing goal, the platforms, reference examples, and the date that matters. Esteban can then confirm whether editing existing footage, filming something new, or combining both is the clearest next scope." },
        { question: "Do I need a social media manager or a content plan first?", answer: "A content plan and usable assets can be the first step. Ongoing management makes sense when there is a real publishing rhythm, a person responsible for approvals, and an agreed scope for the work." },
        { question: "Can this guide guarantee more calls, bookings, or sales?", answer: "No. It helps choose and scope a useful first project. Results depend on the offer, audience, distribution, contact path, and how the finished work is used." },
      ],
    },
    es: {
      slug: "necesito-video-redes-o-pagina-web-para-mi-negocio",
      metadataTitle: "Video, Redes o Web: Qué Primero",
      title: "¿Necesito video, ayuda con redes o una página web para mi negocio?",
      description:
        "Elige el primer paso útil para un negocio de South Florida: aclarar la oferta, crear video, planear contenido o mejorar dónde llega la gente.",
      eyebrow: "Plan de contenido para negocios",
      answer:
        "Empieza por la decisión que el cliente todavía no puede tomar: entender la oferta, ver una prueba útil, encontrar el siguiente paso o recordar el negocio. El primer proyecto debe quitar ese obstáculo, no vender todos los servicios de una vez.",
      proof: {
        href: "/es/sobre-esteban",
        title: "Sobre Esteban Moreno Media",
        description:
          "Esteban Moreno Media conecta edición, planificación de contenido social, producción local cotizada por proyecto y trabajo web. El sitio no publica un paquete universal para todos los negocios.",
      },
      sections: [
        {
          heading: "¿Qué debe mejorar primero un negocio: el mensaje, el material o el lugar donde llega la gente?",
          paragraphs: [
            "Empieza por lo que impide que una persona dé el siguiente paso. Si alguien no puede explicar qué ofrece el negocio o a quién ayuda, aclara el mensaje antes de planear una grabación. Si la oferta está clara pero no hay fotos o videos útiles que la demuestren, una grabación o edición enfocada puede crear la prueba que falta. Si ya existe contenido pero nadie sabe dónde llamar, reservar, visitar o preguntar, mejora la página o el camino de contacto antes de producir más clips.",
            "Así el primer proyecto se mantiene honesto. No necesitas contratar a un videógrafo, un community manager y un diseñador web por separado el primer día. Cuenta qué acción necesitas que tome un cliente, qué material ya existe y dónde se está perdiendo la gente. Eso le da a Esteban un punto de partida para cotizar, en vez de tratar una lista grande de servicios como un paquete obligatorio.",
          ],
        },
        {
          heading: "¿Cuándo conviene más una grabación de contenido que un plan mensual?",
          paragraphs: [
            "Una grabación enfocada sirve cuando falta una cosa útil: una presentación corta, imágenes de un producto o servicio, algunos videos claros para redes o material para una página que ya se está mejorando. Planea la grabación según dónde se usará cada pieza, no según una cantidad fija de publicaciones. Una demostración, una duda de cliente, el trabajo dentro del local y un paso siguiente claro pueden dar piezas distintas sin fingir que todos los negocios necesitan el mismo calendario.",
            "El contenido continuo tiene más sentido cuando ya existe una razón repetible para publicar y alguien tiene tiempo de usar ese trabajo. Antes de elegir un plan recurrente, define el canal, la audiencia, la oferta y quién revisará o publicará. Esteban puede ayudar a dar forma a un proyecto de contenido, edición o presencia digital; la cotización escrita confirma los entregables, tiempos y responsabilidades reales.",
          ],
        },
        {
          heading: "¿Puede un proyecto servir para Reels, una página web y presencia local?",
          paragraphs: [
            "Muchas veces sí, si el trabajo parte de la misma pregunta del cliente. Una edición vertical corta puede presentar un servicio en redes; material seleccionado puede explicar ese servicio con más claridad en la web; e imágenes o video correctos pueden apoyar la información que alguien ve antes de visitar o contactar el negocio. El material de origen, los permisos, los formatos y los destinos finales deben acordarse antes de grabar para no suponer que una sola exportación sirve para todos los canales.",
            "Empieza anotando qué debe entender una persona después de ver el contenido y adónde debe ir después. Luego decide si el primer paso es grabar, editar material existente, preparar un plan de contenido o mejorar la página que recibe la visita. Para convertir esa decisión en una solicitud escrita, usa la [guía para pedir una cotización](/es/guias/que-enviar-a-un-videografo-antes-de-pedir-cotizacion).",
          ],
        },
      ],
      faqs: [
        { question: "¿Puedo empezar con los videos que ya tengo?", answer: "Sí. Comparte los archivos originales, la meta de publicación, las plataformas, ejemplos de referencia y la fecha importante. Esteban puede confirmar si conviene editar el material existente, grabar algo nuevo o combinar ambos." },
        { question: "¿Necesito primero un community manager o un plan de contenido?", answer: "Un plan de contenido y material útil pueden ser el primer paso. La gestión continua tiene sentido cuando existe un ritmo real de publicación, una persona que aprueba y un alcance acordado." },
        { question: "¿Esta guía garantiza más llamadas, reservas o ventas?", answer: "No. Ayuda a escoger y cotizar un primer proyecto útil. El resultado depende de la oferta, la audiencia, la distribución, el camino de contacto y cómo se use el trabajo terminado." },
      ],
    },
  },
  {
    id: "video-quote-preparation-guide",
    en: {
      slug: "what-to-send-a-videographer-before-asking-for-a-quote",
      metadataTitle: "Videographer Quote Checklist",
      title: "What should I send a videographer before asking for a quote?",
      description:
        "Use a short, practical checklist to explain your business goal, footage, location, channels, references, approval contact, and timing before requesting a video quote.",
      eyebrow: "Quote preparation guide",
      answer:
        "Send the goal, business context, where the content will live, what material already exists, any location or date, a few references, and the person who approves the work. Unknown details are fine when they are marked for a recommendation.",
      proof: {
        href: "/resources/video-project-brief-template",
        title: "Video project brief template",
        description:
          "A copy-ready template that helps turn the preparation steps into one message. It does not publish a fixed price, schedule, or deliverables before the project is scoped.",
      },
      sections: [
        {
          heading: "What does a videographer need to understand before preparing a quote?",
          paragraphs: [
            "Start with the business goal, not the camera request. Say what a viewer should understand or do after watching: ask a question, visit a location, book, buy, or remember an offer. Add a sentence about the business and the audience so the scope is tied to a real decision. Then name where the finished work should live, such as a website, an Instagram Reel, a sales conversation, or an event recap. Those details change the framing, length, captions, and versions that may be useful.",
            "Next, say whether you already have footage, photos, logos, written copy, or a page that the video needs to support. For filming, include the location, possible dates, people or products involved, access limits, and anything that must not be shown. A quote is clearer when the request distinguishes known facts from questions that need Esteban's recommendation.",
          ],
        },
        {
          heading: "Which examples, approvals, and timing should you include?",
          paragraphs: [
            "Send two or three references that show the feeling, pace, or structure you like, and explain what you like about each one. A reference is direction, not a request to copy another business. If there are words, prices, product details, names, or a required call to action, send the approved version instead of asking the editor to guess. Mention any music, brand, privacy, location, or customer-permission limits that affect what can be filmed or published.",
            "Name one person who can gather feedback and approve the final direction. Include the date that actually matters, such as an event, launch, opening, or campaign, rather than promising a delivery date before the work is understood. Esteban can use that information to confirm scope, formats, deliverables, timing, and price in writing. Use the [video brief template](/resources/video-project-brief-template) if a copy-ready outline helps.",
          ],
        },
        {
          heading: "What changes when the quote is for an event or existing phone footage?",
          paragraphs: [
            "For an event, add the date, location, schedule, moments that matter, speakers or people to prioritize, and the purpose of the finished piece. A recap, a private memory, and a social clip are different requests even when they come from the same event. Say whether filming is needed throughout the event or only for selected moments, and do not assume that extra cameras, editing versions, or rush delivery are included without a written scope.",
            "For footage you already own, send original files when possible, not copies compressed by a messaging app. Add the intended length, platform, reference style, required graphics or words, and known audio problems. If you are still deciding whether you need filming, editing, social content, or a website update, start with the [small-business content decision guide](/guides/do-i-need-video-social-media-or-a-website-for-my-small-business).",
          ],
        },
      ],
      faqs: [
        { question: "Can I ask for a quote before I know every detail?", answer: "Yes. Send what is known and label the open questions. A useful response can clarify what needs a decision before a written scope and price can be confirmed." },
        { question: "Should I send a long list of content ideas?", answer: "Send the priorities, not an unranked list. Start with the one customer question or business action the project should support, then add ideas that serve it." },
        { question: "Can I send a voice note in Spanish?", answer: "Yes. Spanish is Esteban's strongest communication channel. A written list of names, links, dates, and required wording can help preserve precision alongside a voice note." },
      ],
    },
    es: {
      slug: "que-enviar-a-un-videografo-antes-de-pedir-cotizacion",
      metadataTitle: "Checklist para Cotizar Video",
      title: "¿Qué le envío a un videógrafo antes de pedir una cotización?",
      description:
        "Usa una lista breve y práctica para explicar tu meta, material, locación, canales, referencias, responsable de aprobación y fecha antes de pedir una cotización.",
      eyebrow: "Guía para pedir cotización",
      answer:
        "Envía la meta, el contexto del negocio, dónde se usará el contenido, qué material ya existe, la locación o fecha si aplica, algunas referencias y quién aprueba. No pasa nada si faltan detalles: márcalos para recibir una recomendación.",
      proof: {
        href: "/resources/video-project-brief-template",
        title: "Plantilla de brief para proyecto de video",
        description:
          "Una plantilla para convertir estos pasos en un solo mensaje. No publica precio, fecha ni entregables fijos antes de definir el proyecto.",
      },
      sections: [
        {
          heading: "¿Qué necesita entender un videógrafo antes de preparar una cotización?",
          paragraphs: [
            "Empieza con la meta del negocio, no con la cámara. Di qué debe entender o hacer una persona después de ver el video: preguntar, visitar un lugar, reservar, comprar o recordar una oferta. Agrega una frase sobre el negocio y la audiencia para que la cotización se conecte con una decisión real. Luego indica dónde se usará el resultado: una página web, un Reel de Instagram, una conversación de ventas o un resumen de evento. Esos detalles cambian el encuadre, la duración, los subtítulos y las versiones que pueden hacer falta.",
            "Después explica si ya tienes video, fotos, logos, texto aprobado o una página que el contenido debe apoyar. Para una grabación, incluye la locación, fechas posibles, personas o productos involucrados, límites de acceso y cualquier cosa que no se debe mostrar. La cotización es más clara cuando separas hechos confirmados de preguntas para las que necesitas la recomendación de Esteban.",
          ],
        },
        {
          heading: "¿Qué ejemplos, aprobaciones y fechas conviene incluir?",
          paragraphs: [
            "Envía dos o tres referencias que muestren el tono, ritmo o estructura que te gusta y explica qué te gusta de cada una. Una referencia da dirección; no es una petición para copiar a otro negocio. Si hay texto, precios, detalles de producto, nombres o un llamado a la acción obligatorio, manda la versión aprobada en lugar de pedir que el editor adivine. Menciona límites de música, marca, privacidad, locación o permiso de clientes que afecten lo que se puede grabar o publicar.",
            "Nombra a una persona que reúna los comentarios y apruebe la dirección final. Incluye la fecha que realmente importa —un evento, lanzamiento, apertura o campaña— sin prometer una entrega antes de entender el trabajo. Con esos datos, Esteban puede confirmar por escrito alcance, formatos, entregables, tiempos y precio. Si te sirve un esquema listo para copiar, usa la [plantilla de brief](/es/guias/plantilla-brief-rfp-produccion-video-miami).",
          ],
        },
        {
          heading: "¿Qué cambia si la cotización es para un evento o para videos de teléfono existentes?",
          paragraphs: [
            "Para un evento, agrega fecha, lugar, horarios, momentos importantes, oradores o personas que deban aparecer y para qué servirá la pieza final. Un resumen, un recuerdo privado y un clip para redes son pedidos distintos aunque salgan del mismo evento. Explica si se necesita grabar todo el evento o solo momentos elegidos y no supongas que cámaras extra, versiones de edición o entrega urgente quedan incluidos sin un alcance escrito.",
            "Para videos que ya tienes, manda los originales cuando sea posible, no copias comprimidas por una aplicación de mensajes. Agrega duración esperada, plataforma, estilo de referencia, gráficos o palabras obligatorias y problemas de audio conocidos. Si todavía decides entre grabación, edición, contenido para redes o una mejora web, empieza por la [guía para decidir el primer paso](/es/guias/necesito-video-redes-o-pagina-web-para-mi-negocio).",
          ],
        },
      ],
      faqs: [
        { question: "¿Puedo pedir una cotización sin conocer todos los detalles?", answer: "Sí. Envía lo que sabes y marca las preguntas abiertas. Una respuesta útil puede aclarar qué se debe decidir antes de confirmar por escrito alcance y precio." },
        { question: "¿Debo enviar una lista larga de ideas de contenido?", answer: "Envía las prioridades, no una lista sin orden. Empieza por la duda de cliente o acción de negocio que debe apoyar el proyecto y añade las ideas que sirven a esa meta." },
        { question: "¿Puedo enviar una nota de voz en español?", answer: "Sí. El español es el canal de comunicación más fuerte de Esteban. Una lista escrita de nombres, enlaces, fechas y texto obligatorio ayuda a conservar precisión junto a la nota de voz." },
      ],
    },
  },
  {
    id: "prepare-footage",
    en: {
      slug: "prepare-footage-for-video-editing",
      metadataTitle: "Prepare Footage for Editing",
      title: "How to prepare footage for a video editor",
      description:
        "Organize original footage, project context, references, and required assets so a remote video edit can begin with fewer open questions.",
      eyebrow: "Before editing begins",
      answer:
        "Send the original footage in a clear folder structure, then add a short note with the goal, intended platform, deadline, references, and any clips or messages that must appear.",
      proof: {
        href: "/portfolio/homeowners",
        title: "Homeowners",
        description:
          "The approved portfolio lists script and video editing for this project. It is linked as relevant published work, not as evidence of a specific file-handoff process.",
      },
      sections: [
        {
          heading: "How should the source material be organised before editing?",
          paragraphs: [
            "Keep the original video and audio files available. Group files by shoot, scene, date, or camera when that distinction will help someone understand what belongs together.",
            "Use short folder and file labels that describe the content. A simple structure is more useful than renaming every clip or building a complicated archive. See how supplied clips were structured and edited in the [Homeowners real estate editing project](/portfolio/homeowners) (and the [Homeowners case study](/case-studies/homeowners)).",
          ],
          bullets: [
            "Original video files, grouped by shoot or scene",
            "Separate audio files, if the project has them",
            "Logos, approved graphics, and exact on-screen wording",
            "References in their own folder or link list",
          ],
        },
        {
          heading: "What should you explain about the result you need?",
          paragraphs: [
            "The footage does not explain the business goal by itself. Include the main message, where the video will be published, the requested format, and the deadline that matters to the project.",
            "Flag must-use moments and anything that should not be used. If there are several deliverables, name each one instead of assuming a single edit can cover every placement.",
            "Say who will watch it and what they should do afterwards: book, call, visit, buy, or simply recognise the brand next time. An editor chooses the opening, the pacing and the ending around that action, so naming it changes the cut more than any style reference does.",
          ],
          bullets: [
            "Goal and intended audience",
            "Primary platform or placement",
            "Vertical, horizontal, or both",
            "Must-use clips, names, offers, or calls to action",
            "Known audio, continuity, or permission concerns",
          ],
        },
        {
          heading: "What goes in the final handoff note?",
          paragraphs: [
            "Put the essential context in one message or document: what is included, what is missing, who will consolidate feedback, and which date or launch matters to the request.",
            "Treat the note as preparation, not as an assumed production policy. Scope, timing, review method, file transfer, and deliverables still need to be agreed for the individual project.",
          ],
        },
      ],
    },
    es: {
      slug: "preparar-material-para-edicion-de-video",
      metadataTitle: "Preparar Material para Edición",
      title: "Cómo preparar el material para un editor de video",
      description:
        "Organiza videos originales, contexto, referencias y archivos necesarios para iniciar una edición remota con menos dudas abiertas.",
      eyebrow: "Antes de empezar la edición",
      answer:
        "Envía el material original en una estructura clara de carpetas y añade una nota breve con el objetivo, el canal, la fecha, las referencias y los clips o mensajes obligatorios.",
      proof: {
        href: "/es/portafolio/homeowners",
        title: "Homeowners",
        description:
          "El portafolio aprobado registra guion y edición de video para este proyecto. Se enlaza como trabajo publicado relacionado, no como prueba de un proceso específico de entrega de archivos.",
      },
      sections: [
        {
          heading: "¿Cómo se organiza el material original antes de editar?",
          paragraphs: [
            "Conserva los archivos originales de video y audio. Agrúpalos por grabación, escena, fecha o cámara cuando esa separación ayude a entender qué material pertenece al mismo momento.",
            "Usa nombres cortos que describan el contenido. Una estructura sencilla sirve más que renombrar cada clip o crear un archivo complicado. Revisa cómo se organizó y editó el material entregado en el [proyecto Homeowners](/es/portafolio/homeowners) (y su [caso de estudio](/es/casos-de-estudio/homeowners)).",
            "Envía los archivos tal como salieron de la cámara o del teléfono, no copias guardadas desde una aplicación de mensajes, que llegan comprimidas.",
          ],
          bullets: [
            "Videos originales agrupados por grabación o escena",
            "Archivos de audio separados, si existen",
            "Logos, gráficos aprobados y texto exacto en pantalla",
            "Referencias en una carpeta o lista de enlaces aparte",
          ],
        },
        {
          heading: "¿Qué debes explicar sobre el resultado que necesitas?",
          paragraphs: [
            "El material por sí solo no explica la meta del negocio. Indica el mensaje principal, dónde se publicará el video, el formato solicitado y la fecha relevante para el proyecto.",
            "Marca los momentos obligatorios y lo que no debe usarse. Si necesitas varias piezas, nombra cada entrega en lugar de asumir que un solo corte funcionará en todos los canales.",
            "Di quién lo verá y qué debería hacer después: reservar, llamar, visitar, comprar o recordar la marca. El editor elige la apertura, el ritmo y el cierre alrededor de esa acción.",
          ],
          bullets: [
            "Meta y audiencia principal",
            "Canal o ubicación donde se publicará",
            "Formato vertical, horizontal o ambos",
            "Clips, nombres, ofertas o llamados a la acción obligatorios",
            "Problemas conocidos de audio, continuidad o permisos",
          ],
        },
        {
          heading: "¿Qué incluye la nota final de entrega?",
          paragraphs: [
            "Reúne el contexto esencial en un mensaje o documento: qué está incluido, qué falta, quién consolidará los comentarios y qué fecha o lanzamiento importa para la solicitud.",
            "Usa la nota como preparación, no como una política de producción asumida. El alcance, los plazos, el método de revisión, la transferencia de archivos y los entregables todavía deben acordarse para cada proyecto.",
          ],
        },
      ],
    },
  },
  {
    id: "video-brief",
    en: {
      slug: "write-a-useful-video-brief",
      metadataTitle: "Write a Useful Video Brief",
      title: "How to write a video brief an editor can use",
      description:
        "Build a concise video brief around the goal, audience, source material, deliverables, references, review contact, and deadline.",
      eyebrow: "Define the project",
      answer:
        "A useful video brief states the goal, audience, publishing destination, available material, requested deliverables, references, reviewer, and deadline in one place.",
      proof: {
        href: "/portfolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Approved credits list pre-production, models, location, videography, and editing. Those documented elements make the project a useful scope example, but its private brief and process are not published.",
      },
      sections: [
        {
          heading: "What decision should the video support?",
          paragraphs: [
            "Describe what the viewer should understand or do after watching. That answer is more actionable than asking for a video that is simply polished, dynamic, or engaging.",
            "Add the audience and publishing destination because pacing, framing, captions, and the call to action depend on how the piece will be used.",
            "Write that answer in one sentence at the top of the brief. If two people on your side would write a different sentence, settle it before the edit starts, because the editor can only build toward one decision at a time and the disagreement will otherwise surface in the review.",
          ],
          bullets: [
            "Goal: what should change after someone watches?",
            "Audience: who needs to understand the message?",
            "Placement: website, social feed, short-form channel, presentation, or archive",
          ],
        },
        {
          heading: "Which materials and deliverables should the brief name?",
          paragraphs: [
            "List what already exists: footage, voice-over, music direction, logos, copy, product details, and references. Then list the requested pieces separately, including their orientation when it is known. For an example of how on-location requirements and deliverable definitions come together in a local business shoot, review the [Healthy Smile Miami dental video project](/portfolio/healthy-smile) (detailed in the [Healthy Smile case study](/case-studies/healthy-smile)).",
            "If an item is undecided, label it as an open question. That is more useful than hiding uncertainty inside a vague request.",
          ],
          bullets: [
            "Source files and approved brand assets",
            "Number and type of requested pieces",
            "Vertical or horizontal orientation",
            "Required words, names, captions, or calls to action",
          ],
        },
        {
          heading: "How do you make review and timing explicit?",
          paragraphs: [
            "Include the deadline, the date the video will be used, and the person responsible for collecting feedback. These can be different facts, so write each one clearly.",
            "Use the brief to surface open questions instead of turning assumptions into promises. The eventual scope can define deliverables, timing, and review responsibilities for the individual project.",
            "Say also how feedback will be sent — one consolidated list or a shared document — so the first round does not arrive in pieces from several people.",
          ],
          bullets: [
            "Project deadline and any fixed publish date",
            "One person responsible for consolidated feedback",
            "References with a note explaining what is useful about each one",
          ],
        },
      ],
    },
    es: {
      slug: "como-escribir-un-brief-util-de-video",
      metadataTitle: "Escribir un Brief de Video",
      title: "Cómo escribir un brief de video que sí se puede usar",
      description:
        "Prepara un resumen claro con meta, audiencia, material disponible, entregables, referencias, persona encargada de revisar y fecha.",
      eyebrow: "Define el proyecto",
      answer:
        "Un brief, o resumen del proyecto, reúne en un solo lugar la meta, la audiencia, dónde se publicará, el material disponible, las piezas solicitadas, las referencias, quién revisa y la fecha.",
      proof: {
        href: "/es/portafolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Los créditos aprobados registran preproducción, modelos, locación, videografía y edición. Esos elementos documentados sirven como ejemplo de alcance, pero el brief y el proceso privado del proyecto no están publicados.",
      },
      sections: [
        {
          heading: "¿Qué decisión debe apoyar el video?",
          paragraphs: [
            "Explica qué debe entender o hacer la persona después de ver la pieza. Esa respuesta orienta mejor que pedir un video solamente dinámico, profesional o atractivo.",
            "Agrega la audiencia y el lugar de publicación porque el ritmo, el encuadre, los subtítulos y el llamado a la acción dependen del uso final.",
            "Escribe esa respuesta en una sola oración al inicio del brief. Si dos personas de tu equipo escribirían una oración distinta, resuélvanlo antes de editar, porque el editor solo puede construir hacia una decisión a la vez.",
          ],
          bullets: [
            "Meta: ¿qué debería cambiar después de ver el video?",
            "Audiencia: ¿quién necesita entender el mensaje?",
            "Uso: sitio web, red social, canal de video corto, presentación o archivo",
          ],
        },
        {
          heading: "¿Qué materiales y entregables debe nombrar el brief?",
          paragraphs: [
            "Enumera lo que ya existe: videos, voz en off, dirección musical, logos, textos, datos del producto y referencias. Después enumera cada pieza solicitada e indica su orientación cuando ya esté definida. Como ejemplo de estructuración de entregables para un negocio local, revisa el [proyecto Healthy Smile Miami](/es/portafolio/healthy-smile) (y su [caso de estudio](/es/casos-de-estudio/healthy-smile)).",
            "Si algo todavía no está decidido, márcalo como pregunta pendiente. Es más útil que esconder la duda dentro de una solicitud general.",
          ],
          bullets: [
            "Archivos originales y recursos de marca aprobados",
            "Cantidad y tipo de piezas solicitadas",
            "Orientación vertical u horizontal",
            "Palabras, nombres, subtítulos o llamados a la acción obligatorios",
          ],
        },
        {
          heading: "¿Cómo se aclaran la revisión y las fechas?",
          paragraphs: [
            "Incluye la fecha límite, la fecha en que se usará el video y la persona responsable de reunir los comentarios. Pueden ser datos diferentes, por eso conviene escribir cada uno.",
            "Usa el brief para mostrar las preguntas pendientes en vez de convertir supuestos en promesas. El alcance de cada proyecto puede definir los entregables, los plazos y la responsabilidad de revisión.",
            "Indica también cómo se enviarán los comentarios — una lista consolidada o un documento compartido — para que la primera ronda no llegue a pedazos.",
          ],
          bullets: [
            "Fecha límite y cualquier día fijo de publicación",
            "Una persona responsable de consolidar los comentarios",
            "Referencias con una nota sobre lo que sirve de cada una",
          ],
        },
      ],
    },
  },
  {
    id: "video-production-rfp-template",
    en: {
      slug: "video-production-rfp-template-miami",
      // 2026-12-14: 43 impressions at position 6.6, 0 clicks (GSC 90d to 2026-12-11).
      metadataTitle: "Free Video Production RFP Template, Miami",
      metaDescription:
        "Free RFP template for a Miami video project: scope, dates, final files, approvals and the questions to ask every studio, so the quotes you get can be compared.",
      title: "Video production RFP template for comparing Miami proposals",
      description:
        "Prepare a comparable video-production request: define scope, timing, final files, approvals, event needs, and open questions before choosing a partner.",
      eyebrow: "Compare the request, not assumptions",
      answer:
        "This template helps a team compare scope, timing, and final files before it chooses a video-production partner. Ask each provider to answer the same known requirements and to identify what still needs a decision.",
      proof: {
        href: "/portfolio/healthy-smile",
        title: "Healthy Smile Miami",
        description:
          "The published project credits on-location video, sound, and editing for a Miami clinic. It is not published as evidence of a private RFP, contract, or production policy.",
      },
      heroProof: {
        href: "/portfolio/healthy-smile",
        title: "Healthy Smile Miami",
        description:
          "A published Miami assignment where Esteban handled on-location camera, direct sound, and editing for an 18-second promotional master. It is a documented scope example, not a promise of the same plan for another project.",
      },
      sections: [
        {
          heading: "What should the RFP say about the goal, audience, and final files?",
          paragraphs: [
            "Start with the decision the video should support, who needs to understand it, and where each finished file will appear. A launch video, event recap, recruiting piece, and internal presentation can all need different footage, versions, and approvals even when they share a shoot date.",
            "List each requested output in a simple matrix: audience, placement, orientation, approximate purpose, and whether it is a first priority or an open question. Link the [corporate video cost guide](/guides/corporate-video-production-cost-miami) for budget context, then ask the provider to flag any deliverable that needs a separate scope rather than assuming it is included.",
          ],
          bullets: [
            "One sentence describing the decision the video should support",
            "Audience and publication destination for every requested file",
            "A named owner for the final list of deliverables",
          ],
        },
        {
          heading: "Which scope and budget drivers should a team put in writing?",
          paragraphs: [
            "Describe the known locations, dates, access limits, interview needs, existing footage, graphics, captions, music, and languages without guessing how a provider will staff or execute them. Confirm who owns each decision and mark uncertain items as questions. That gives every proposal the same starting point while leaving room for a provider to recommend an approach.",
            "For a brand story, compare the request with the [brand video production guide](/services/brand-video-production-miami); for a conference, use the [conference videography page](/services/conference-videographer-fort-lauderdale) to name the moments that matter. Those pages describe possible project contexts, not a promise that any particular crew, permit, equipment, or coverage plan is available.",
          ],
          bullets: [
            "Known dates, locations, access, and source material",
            "Requested languages, captions, graphics, and versions",
            "Open decisions that a provider should price or recommend separately",
          ],
        },
        {
          heading: "How do you compare approvals, timing, and proposals fairly?",
          paragraphs: [
            "Send the same version of the request to each provider, then compare what each response names, excludes, assumes, and needs confirmed. Ask for the proposed milestones, the person who can approve each stage, the number of decision-makers, and how changes after approval will be handled. A lower total is not directly comparable if it answers a smaller or different request.",
            "Keep a proposal table with columns for scope, final files, schedule assumptions, feedback owner, exclusions, rights questions, and unanswered items. Do not turn a desired launch date into an assumed delivery promise. Ask the provider to state which inputs or approvals could affect timing, and confirm who on your team can resolve them.",
          ],
          bullets: [
            "Use one shared brief version and record the date sent",
            "Compare inclusions and exclusions before comparing totals",
            "Assign one person to consolidate feedback and decisions",
          ],
        },
        {
          heading: "What should an agency or event planner attach to the request?",
          paragraphs: [
            "Attach the current brand references, known event or launch schedule, venue or client contact, required approvals, and the exact files the client expects to receive. If the agency is collecting proposals for someone else, separate client requirements from items that still need a provider recommendation.",
            "Use the [Healthy Smile Miami case study](/case-studies/healthy-smile) as a published example of an on-location assignment with camera, sound, and editing. It documents that one assignment's role and deliverables; it does not define a standard crew, schedule, or package for another project.",
          ],
          bullets: [
            "Current brand references and any required legal or regulated wording",
            "Client, venue, or event contact who can resolve access questions",
            "A clear list of what is confirmed versus what needs recommendation",
          ],
        },
        {
          heading: "What should the copy-ready request, event appendix, and permissions questions include?",
          paragraphs: [
            "Copy this outline into the request: goal and audience; requested final files; known dates and locations; source material; required messages; approval owner; fixed launch date; references; and questions still open. For an event, add run-of-show, priority moments, attendee or speaker access, venue contact, and the person who can make changes on site. Ask the provider which details are needed before proposing a plan.",
            "If filming may involve a City of Miami location, review the [City of Miami filming guidance](https://www.miami.gov/Business/Film-Permits) and ask the relevant venue or authority what applies. For Broward, review [Film Lauderdale permit requirements](https://www.filmlauderdale.org/film-permits). For ownership language, ask the provider and your adviser to address the actual agreement; the [U.S. Copyright Office overview of works made for hire](https://www.copyright.gov/circs/circ30.pdf) explains why facts and written terms matter. These are questions to resolve, not universal rules or services promised by Esteban Moreno Media.",
          ],
          bullets: [
            "Event appendix: schedule, access, priority moments, venue contact, and on-site decision owner",
            "Permissions question: which authority or venue should confirm the current requirements?",
            "Rights question: what does the signed agreement say about use, ownership, and final files?",
          ],
        },
      ],
      faqs: [
        {
          question: "What is the most common omission in a video production RFP?",
          answer: "The most frequent gap is leaving deliverables and aspect ratios unlisted. A video request should state exact target platforms (such as 9:16 vertical for social, 16:9 for websites or keynotes), approximate duration, and whether cutdowns, captions, or raw project files are expected.",
        },
        {
          question: "How should a proposal distinguish editing existing clips from planning a new shoot?",
          answer: "Specify whether usable footage already exists in cloud storage or on hard drives, or whether new production is required. Remote post-production from client-supplied material can start immediately without travel, while on-location filming requires crew, gear, site coordination, and scheduling.",
        },
        {
          question: "Who should review and approve video revisions during the project?",
          answer: "Designate a single decision-maker to consolidate and deliver feedback. Multi-stakeholder projects move significantly faster when conflicting internal revision notes are unified before submission to the editor.",
        },
        {
          question: "Can an RFP request bilingual English and Spanish deliverables?",
          answer: "Yes. Note upfront whether dialogue requires on-screen English subtitles, Spanish subtitles, bilingual graphics, or separate edits tailored to distinct language audiences.",
        },
      ],
    },
    es: {
      slug: "plantilla-brief-rfp-produccion-video-miami",
      // 2026-12-14: twin of the English snippet rewrite (43 impressions, position 6.6, 0 clicks).
      metadataTitle: "Plantilla gratis de RFP de video, Miami",
      metaDescription:
        "Plantilla gratis para pedir propuestas de video en Miami: alcance, fechas, archivos finales, aprobaciones y las preguntas para que las cotizaciones se comparen.",
      title: "Plantilla de RFP para comparar propuestas de producción de video en Miami",
      description:
        "Prepara una solicitud comparable de producción de video: define alcance, fechas, archivos finales, aprobaciones, necesidades de evento y preguntas abiertas antes de elegir un proveedor.",
      eyebrow: "Compara la solicitud, no los supuestos",
      answer:
        "Esta plantilla ayuda a comparar alcance, fechas y archivos finales antes de elegir un proveedor de producción de video. Pide a cada proveedor responder los mismos requisitos conocidos e identificar lo que todavía necesita una decisión.",
      proof: {
        href: "/es/portafolio/healthy-smile",
        title: "Healthy Smile Miami",
        description:
          "El proyecto publicado acredita video, sonido y edición en una clínica de Miami. Nada publicado confirma un RFP, contrato o política privada de producción.",
      },
      heroProof: {
        href: "/es/portafolio/healthy-smile",
        title: "Healthy Smile Miami",
        description:
          "Un encargo publicado en Miami donde Esteban manejó cámara en locación, sonido directo y edición para un master promocional de 18 segundos. Es un ejemplo documentado de alcance, no una promesa del mismo plan para otro proyecto.",
      },
      sections: [
        {
          heading: "¿Qué debe decir el RFP sobre la meta, la audiencia y los archivos finales?",
          paragraphs: [
            "Empieza con la decisión que debe apoyar el video, quién necesita entenderla y dónde aparecerá cada archivo final. Un video de lanzamiento, resumen de evento, reclutamiento o presentación interna puede requerir tomas, versiones y aprobaciones distintas aunque compartan fecha de grabación.",
            "Enumera cada pieza solicitada en una matriz sencilla: audiencia, destino, orientación, propósito aproximado y si es una prioridad o una pregunta abierta. Consulta la [guía de costos de video corporativo](/es/guias/cuanto-cuesta-la-produccion-de-video-corporativo-miami) para contexto y pide al proveedor marcar cualquier entregable que necesite un alcance separado en vez de asumir que está incluido.",
          ],
          bullets: [
            "Una oración sobre la decisión que debe apoyar el video",
            "Audiencia y destino de publicación de cada archivo solicitado",
            "Una persona responsable de la lista final de entregables",
          ],
        },
        {
          heading: "¿Qué factores de alcance y presupuesto conviene dejar por escrito?",
          paragraphs: [
            "Describe las locaciones, fechas, límites de acceso, entrevistas, material existente, gráficos, subtítulos, música e idiomas que ya se conocen, sin adivinar cómo un proveedor trabajará o armará su equipo. Confirma quién decide cada punto y marca lo incierto como pregunta. Así cada propuesta empieza con la misma información y el proveedor puede recomendar un enfoque.",
            "Para una historia de marca, compara la solicitud con la página de [producción de video de marca](/es/videografo-en-miami); para una conferencia, consulta [videografía para conferencias](/es/videografo-para-conferencias-fort-lauderdale) y nombra los momentos prioritarios. Son contextos posibles, no una promesa de equipo, permisos, equipo técnico o cobertura disponible.",
          ],
          bullets: [
            "Fechas, locaciones, acceso y material de origen conocidos",
            "Idiomas, subtítulos, gráficos y versiones solicitadas",
            "Decisiones abiertas que el proveedor debe cotizar o recomendar por separado",
          ],
        },
        {
          heading: "¿Cómo se comparan las aprobaciones, las fechas y las propuestas de forma justa?",
          paragraphs: [
            "Envía la misma versión de la solicitud a cada proveedor y compara lo que cada respuesta nombra, excluye, supone y necesita confirmar. Pide hitos propuestos, la persona que puede aprobar cada etapa, el número de personas que decidirán y cómo se tratarán los cambios después de una aprobación. Un total menor no es comparable si responde a una solicitud más pequeña o distinta.",
            "Mantén una tabla con alcance, archivos finales, supuestos de calendario, responsable de comentarios, exclusiones, preguntas de derechos y puntos sin responder. No conviertas una fecha deseada de lanzamiento en una promesa de entrega. Pide al proveedor indicar qué materiales o aprobaciones pueden afectar las fechas y confirma quién en tu equipo puede resolverlos.",
          ],
          bullets: [
            "Usa una versión compartida del brief y registra la fecha de envío",
            "Compara inclusiones y exclusiones antes de comparar totales",
            "Asigna una persona para consolidar comentarios y decisiones",
          ],
        },
        {
          heading: "¿Qué debe adjuntar una agencia o un organizador de eventos a la solicitud?",
          paragraphs: [
            "Adjunta referencias actuales de marca, el calendario conocido del evento o lanzamiento, el contacto del recinto o del cliente, las aprobaciones necesarias y los archivos exactos que el cliente espera recibir. Si la agencia reúne propuestas para otra persona, separa los requisitos del cliente de los puntos que todavía necesitan una recomendación del proveedor.",
            "Usa el [caso de estudio Healthy Smile Miami](/es/casos-de-estudio/healthy-smile) como ejemplo publicado de un encargo en locación con cámara, sonido y edición. Documenta el rol y los entregables de ese encargo; no define un equipo, calendario o paquete estándar para otro proyecto.",
          ],
          bullets: [
            "Referencias actuales de marca y cualquier texto legal o regulado obligatorio",
            "Contacto de cliente, recinto o evento que pueda resolver preguntas de acceso",
            "Una lista clara de lo confirmado y de lo que necesita recomendación",
          ],
        },
        {
          heading: "¿Qué debe incluir la solicitud copiable, el anexo de evento y las preguntas de permisos?",
          paragraphs: [
            "Copia este esquema: meta y audiencia; archivos finales solicitados; fechas y locaciones conocidas; material disponible; mensajes obligatorios; responsable de aprobación; fecha fija de lanzamiento; referencias; y preguntas abiertas. Para un evento, agrega programa, momentos prioritarios, acceso a asistentes o ponentes, contacto del recinto y la persona que puede decidir cambios allí. Pregunta al proveedor qué detalles necesita antes de proponer un plan.",
            "Si la grabación puede incluir una locación de la Ciudad de Miami, revisa la [guía de filmación de la Ciudad de Miami](https://www.miami.gov/Business/Film-Permits) y pregunta al recinto o autoridad correspondiente qué aplica. En Broward, revisa los [requisitos de permisos de Film Lauderdale](https://www.filmlauderdale.org/film-permits). Para derechos, pide que el proveedor y tu asesor revisen el acuerdo concreto; el [resumen de obras por encargo de la Oficina de Copyright de EE. UU.](https://www.copyright.gov/circs/circ30.pdf) explica por qué importan los hechos y los términos escritos. Son preguntas para resolver, no reglas universales ni servicios prometidos por Esteban Moreno Media.",
          ],
          bullets: [
            "Anexo de evento: horario, acceso, momentos prioritarios, contacto del recinto y responsable en sitio",
            "Pregunta de permisos: ¿qué autoridad o recinto debe confirmar los requisitos actuales?",
            "Pregunta de derechos: ¿qué dice el acuerdo firmado sobre uso, propiedad y archivos finales?",
          ],
        },
      ],
      faqs: [
        {
          question: "¿Cuál es la omisión más común en un RFP de producción de video?",
          answer: "El vacío más frecuente es no especificar los formatos y relaciones de aspecto de entrega. La solicitud debe indicar plataformas destino (como 9:16 vertical para redes, 16:9 para web o presentaciones), duración aproximada y si se esperan versiones cortas, subtítulos o archivos de proyecto.",
        },
        {
          question: "¿Cómo debe distinguir una propuesta entre editar clips existentes y planificar una grabación?",
          answer: "Aclara si ya existe material grabado en carpetas de nube o discos, o si se requiere producción en locación. La postproducción remota con clips suministrados por el cliente puede iniciar sin traslados, mientras que una grabación requiere equipo técnico, coordinación del lugar y agenda.",
        },
        {
          question: "¿Quién debe revisar y aprobar los cambios durante el proyecto?",
          answer: "Asigna un único responsable para consolidar comentarios. Los proyectos avanzan con mayor agilidad cuando las notas internas de varios participantes se unifican antes de enviarse al editor.",
        },
        {
          question: "¿Se pueden solicitar entregables bilingües en inglés y español?",
          answer: "Sí. Indica desde el inicio si el contenido necesita subtítulos en inglés, subtítulos en español, gráficos bilingües o versiones adaptadas por idioma.",
        },
      ],
    },
  },
  {
    id: "formats-and-safe-zones",
    en: {
      slug: "vertical-horizontal-video-exports-and-safe-zones",
      metadataTitle: "Video Formats and Safe Zones",
      title: "Vertical and horizontal video exports: a safe-zone guide",
      description:
        "Choose a primary video orientation, plan intentional reframes, and keep essential text and action clear of interface and crop areas.",
      eyebrow: "Plan the final formats",
      answer:
        "Choose the primary placement before editing, request a separate reframe when you need both vertical and horizontal versions, and keep essential faces, products, text, and calls to action away from the edges.",
      proof: {
        href: "/portfolio/my-dler",
        title: "My D'ler",
        description:
          "Approved credits list brand key visuals, social designs, a 3D video, and product mockups. That mix is relevant to format planning, but the portfolio does not publish this project's export specifications.",
      },
      sections: [
        {
          heading: "Which placement should choose the first format?",
          paragraphs: [
            "A 9:16 vertical frame and a 16:9 horizontal frame show different parts of the same shot. Decide which placement matters most before choosing the primary edit.",
            "Vertical video is commonly used in full-screen short-form feeds. Horizontal video is commonly used on YouTube, websites, presentations, and wider displays. Confirm the actual destination instead of exporting by habit.",
          ],
        },
        {
          heading: "Why is each reframe a composition decision?",
          paragraphs: [
            "A horizontal cut cannot always be cropped into a useful vertical piece. People, products, captions, and movement may need a different position or a different shot.",
            "When both orientations are requested, identify the priority version and list the secondary version separately. Do not assume one automatic crop will work; framing, text placement, and requested outputs still need to be defined for that project.",
            "When the vertical version matters most, say so before filming, so the subject is framed with room to crop rather than rescued later.",
          ],
          bullets: [
            "Keep the main subject readable in the narrower frame",
            "Check whether captions cover faces, products, or demonstrations",
            "Use a separate text layout when the crop changes",
            "Preview each export in the placement where it will appear",
          ],
        },
        {
          heading: "How do you use safe zones without one permanent template?",
          paragraphs: [
            "Platform controls, captions, account labels, and crop behavior can cover the outer parts of a frame. Keep essential information comfortably inside the composition and check the current platform preview before publishing.",
            "Avoid relying on one set of pixel measurements for every channel because interfaces can change. Save the exact wording and graphics separately so they can be repositioned when needed.",
            "A draft post or the platform's own preview shows the overlays as they are today, which no saved template can promise.",
            "If you want a margin to work to, the free [Instagram, TikTok and YouTube Shorts safe-zone template](/instagram-tiktok-youtube-shorts-safe-zone-template) gives overlay PNGs built on Esteban Moreno Media's own working margin, not on a platform measurement.",
          ],
          bullets: [
            "Keep names and calls to action away from the top and bottom edges",
            "Leave breathing room around faces, logos, and product details",
            "Check auto-captions and manually placed captions together",
            "Review the thumbnail or cover crop separately from the video",
          ],
        },
      ],
    },
    es: {
      slug: "video-vertical-horizontal-y-zonas-seguras",
      metadataTitle: "Video y Zonas Seguras",
      title: "Video vertical, horizontal y zonas seguras para exportar",
      description:
        "Elige una orientación principal, planifica cada reencuadre y mantén textos y acciones importantes fuera de las áreas de interfaz o recorte.",
      eyebrow: "Planifica los formatos finales",
      answer:
        "Define primero dónde se publicará, solicita un reencuadre separado si necesitas versiones verticales y horizontales, y mantén rostros, productos, textos y llamados importantes lejos de los bordes.",
      proof: {
        href: "/es/portafolio/my-dler",
        title: "My D'ler",
        description:
          "Los créditos aprobados registran piezas visuales de marca, diseños sociales, un video 3D y mockups de producto. Esa mezcla es relevante para planificar formatos, pero el portafolio no publica las especificaciones de exportación del proyecto.",
      },
      sections: [
        {
          heading: "¿Qué uso final debe definir el primer formato?",
          paragraphs: [
            "Un cuadro vertical 9:16 y uno horizontal 16:9 muestran partes diferentes de la misma toma. Decide qué canal es prioritario antes de elegir la edición principal.",
            "El video vertical se usa con frecuencia en canales de video corto a pantalla completa como [reels para negocios en Miami](/es/reels-para-negocios-miami) y [video para restaurantes en Miami](/es/video-para-restaurantes-miami). Para empresas y marcas que evalúan estos formatos, el encuadre 9:16 asegura máxima visibilidad en feeds móviles. El horizontal es común en YouTube, sitios web, presentaciones y pantallas anchas. Confirma el destino real en vez de exportar por costumbre.",
          ],
        },
        {
          heading: "¿Por qué cada reencuadre es una nueva composición?",
          paragraphs: [
            "Un corte horizontal no siempre se puede recortar y convertir en una pieza vertical útil. Personas, productos, subtítulos y movimientos pueden necesitar otra posición o una toma diferente.",
            "Cuando solicites ambas orientaciones, identifica la versión prioritaria y anota la secundaria por separado. No asumas que un recorte automático funcionará; el encuadre, la posición del texto y los exportes solicitados todavía deben definirse para ese proyecto.",
          ],
          bullets: [
            "Mantén el sujeto principal legible en el cuadro más estrecho",
            "Revisa si los subtítulos cubren rostros, productos o demostraciones",
            "Usa otra distribución de texto cuando cambia el recorte",
            "Prueba cada exporte en el lugar donde se publicará",
          ],
        },
        {
          heading: "¿Cómo se usan las zonas seguras sin una plantilla permanente?",
          paragraphs: [
            "Los controles, subtítulos, nombres de cuenta y recortes de cada plataforma pueden cubrir las partes exteriores. Mantén la información esencial dentro de la composición y revisa la vista previa actual antes de publicar.",
            "No dependas de una sola medida en píxeles para todos los canales porque las interfaces pueden cambiar. Guarda textos y gráficos por separado para poder moverlos cuando sea necesario.",
            "Si quieres un margen de referencia, la [plantilla gratis de zona segura para Instagram, TikTok y YouTube Shorts](/es/plantilla-zona-segura-instagram-tiktok-youtube-shorts) trae PNG de superposición basados en el margen de trabajo de Esteban Moreno Media, no en una medida de la plataforma.",
          ],
          bullets: [
            "Aleja nombres y llamados a la acción de los bordes superior e inferior",
            "Deja espacio alrededor de rostros, logos y detalles de producto",
            "Revisa juntos los subtítulos automáticos y los colocados durante la edición",
            "Comprueba por separado el recorte de la portada o miniatura",
          ],
        },
      ],
    },
  },
  {
    id: "remote-editing-handoff",
    en: {
      slug: "remote-video-editing-handoff",
      metadataTitle: "Remote Editing Handoff",
      title: "A practical handoff for remote video editing",
      description:
        "Organize source files, project context, feedback, and requested output formats for a clearer remote video-editing conversation.",
      eyebrow: "Work clearly from a distance",
      answer:
        "A useful remote-editing handoff groups source files, one project brief, clearly labeled feedback, and a list of requested output formats. The actual process and deliverables still need to be agreed for that project.",
      proof: {
        href: "/portfolio/homeowners",
        title: "Homeowners",
        description:
          "The approved portfolio credits this project with script and video editing. It is a related editing example; nothing published confirms that it used the handoff described in this general guide.",
      },
      sections: [
        {
          heading: "How do you package files and context together?",
          paragraphs: [
            "Place the original footage, audio, approved graphics, copy, and references in a structure that another person can follow. Add one brief that explains the goal, intended use, deadline, and requested deliverables. For a real-world example of remote video post-production from supplied footage, explore the [Homeowners real estate editing project](/portfolio/homeowners) (and [Homeowners case study](/case-studies/homeowners)).",
            "Keep assumptions separate from confirmed facts. This preparation does not decide which files an editor will accept or what the eventual scope, transfer method, schedule, or deliverables will include.",
            "Send the original files through a transfer link or a shared drive rather than a messaging app, which recompresses video, and keep the folder structure from each camera card so clips stay matched to their audio and their day.",
          ],
        },
        {
          heading: "How do you make feedback easy to locate?",
          paragraphs: [
            "When reviewing any shared draft, identify the exact moment or element that needs attention. Write what should change and, when useful, why it matters to the message or placement.",
            "A timestamp can help when the chosen review method supports one, but no tool, number of review rounds, or feedback process is assumed here. Collecting comments before sending them can still reduce conflicting requests.",
            "Note which version you reviewed, such as v1 or v2, so a comment on an older export is not applied to the newer one by mistake.",
          ],
          bullets: [
            "Name the exact moment or element",
            "Describe the requested change",
            "Include replacement wording when text must change",
            "Resolve conflicting feedback before sending it",
          ],
        },
        {
          heading: "Which output needs should the handoff list?",
          paragraphs: [
            "List the versions requested for web, social, or archive. Orientation, captions, text placement, and file naming may differ across those uses.",
            "Treat that list as an input to the conversation, not a promise of delivery. File transfer, schedule, accepted deliverables, and review points remain open until they are agreed for the individual project.",
          ],
          bullets: [
            "List each requested orientation and placement",
            "State whether text or captions should appear in the image",
            "Keep source material, review versions, and any approved files in separate folders",
          ],
        },
      ],
    },
    es: {
      slug: "entrega-para-edicion-remota-de-video",
      metadataTitle: "Entrega para Edición Remota",
      title: "Una entrega práctica para edición remota de video",
      description:
        "Organiza archivos, contexto, comentarios y formatos solicitados para conversar con más claridad sobre una edición de video a distancia.",
      eyebrow: "Trabaja con claridad a distancia",
      answer:
        "Una entrega útil para edición remota reúne archivos originales, un resumen del proyecto, comentarios claros y una lista de formatos solicitados. El proceso y los entregables reales todavía deben acordarse para ese proyecto.",
      proof: {
        href: "/es/portafolio/homeowners",
        title: "Homeowners",
        description:
          "El portafolio aprobado registra guion y edición de video para este proyecto. Es un ejemplo relacionado de edición; nada publicado confirma que haya usado la entrega descrita en esta guía general.",
      },
      sections: [
        {
          heading: "¿Cómo se entregan juntos los archivos y el contexto?",
          paragraphs: [
            "Organiza videos originales, audio, gráficos aprobados, textos y referencias de una forma que otra persona pueda seguir. Agrega un brief con la meta, el uso final, la fecha y los entregables solicitados. Como ejemplo práctico de postproducción remota con material externo, explora el [proyecto Homeowners](/es/portafolio/homeowners) (y su [caso de estudio](/es/casos-de-estudio/homeowners)).",
            "Separa los supuestos de los datos confirmados. Esta preparación no decide qué archivos aceptará un editor ni qué incluirán el alcance, la transferencia, el calendario o los entregables finales.",
            "Envía los archivos originales por un enlace de transferencia o una carpeta compartida, no por una aplicación de mensajes, que vuelve a comprimir el video, y conserva la estructura de cada tarjeta de cámara.",
          ],
        },
        {
          heading: "¿Cómo se hacen comentarios fáciles de ubicar?",
          paragraphs: [
            "Al revisar cualquier versión compartida, identifica el momento o elemento exacto que necesita atención. Escribe qué debe cambiar y, cuando ayude, por qué importa para el mensaje o el canal.",
            "Una marca de tiempo puede ayudar cuando el método de revisión elegido la permite, pero esta guía no supone una herramienta, cantidad de rondas ni proceso de comentarios. Reunir las observaciones antes de enviarlas puede reducir solicitudes contradictorias.",
            "Anota qué versión revisaste, como v1 o v2, para que un comentario sobre una exportación anterior no se aplique por error a la nueva.",
          ],
          bullets: [
            "Nombra el momento o elemento exacto",
            "Describe el cambio solicitado",
            "Incluye el texto nuevo cuando debe cambiar una frase",
            "Resuelve comentarios contradictorios antes de enviarlos",
          ],
        },
        {
          heading: "¿Qué formatos solicitados debe enumerar la entrega?",
          paragraphs: [
            "Enumera las versiones solicitadas para el sitio web, las redes o el archivo. La orientación, los subtítulos, la posición del texto y los nombres de archivo pueden cambiar según el uso.",
            "Trata esa lista como información para la conversación, no como una promesa de entrega. La transferencia, el calendario, los entregables aceptados y los puntos de revisión siguen pendientes hasta acordarlos para cada proyecto.",
          ],
          bullets: [
            "Enumera cada orientación y lugar de publicación solicitado",
            "Indica si el texto o los subtítulos deberían quedar integrados en la imagen",
            "Separa el material original, las versiones de revisión y cualquier archivo aprobado",
          ],
        },
      ],
    },
  },
  {
    id: "reels-for-business",
    en: {
      slug: "how-to-use-instagram-reels-for-business",
      metadataTitle: "Instagram Reels for Business",
      title: "How to use Instagram Reels for business",
      description:
        "A practical guide for business owners to plan, format, and edit short-form Instagram Reels that attract customers without wasting hours on trends.",
      eyebrow: "Short-form strategy",
      answer:
        "Focus each Reel on one clear business message, record clear audio and video, use vertical 9:16 framing, add readable captions, and close with a direct call to action.",
      proof: {
        href: "/portfolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Approved portfolio credits include pre-production, videography, and editing for this project. It is linked as a related short-form video example; nothing published confirms a specific production process.",
      },
      sections: [
        {
          heading: "Why should each Reel carry one clear message?",
          paragraphs: [
            "Short-form video works best when each piece answers a single question, shows a single feature or makes a single offer. A viewer gives a Reel a few seconds before deciding whether to keep watching, and a video that tries to cover the whole company in thirty seconds gives them nothing to hold on to.",
            "Start with a strong opening: show the product in action, name the customer's problem, or ask a direct question. For restaurants and other places people visit, the [restaurant promo video editing page](/services/restaurant-promo-video-editing-miami) shows how a dish or a room can carry that first moment on its own.",
          ],
          bullets: [
            "One core point or offer per video",
            "A strong opening in the first seconds",
            "Vertical 9:16 framing",
            "On-screen text or captions for viewers watching without sound",
          ],
        },
        {
          heading: "How do you record clean audio and purposeful visuals for Reels?",
          paragraphs: [
            "Good light and clear sound matter more than an expensive camera. Stand facing a window or another soft light source rather than with it behind you, and use a lapel or directional microphone whenever someone speaks, because the phone's own microphone at a distance records the room as loudly as the voice.",
            "Plan the shots before pressing record. A short list — the opening image, two or three supporting shots, the closing frame — keeps the filming quick and gives the editor material that fits together. Change the angle or distance every few seconds in the edit so the pace holds, but let any shot that explains something stay on screen long enough to be understood.",
          ],
        },
        {
          heading: "What makes a call to action work at the end of a Reel?",
          paragraphs: [
            "Being specific and singular. Tell the viewer exactly one next step — visit the location, tap the link in the profile, send a message with a keyword, or book through the website — and both say it and show it as text, so sound-off viewers see it too. Several requests at once usually produce none.",
            "Match the request to how warm the viewer is. Someone who has never heard of the business is more likely to follow or save than to book; someone watching a video about a specific service may be ready to ask a price. Make sure the step works before you publish: the link opens, the keyword is answered, the booking page loads on a phone. Then the views a Reel earns have somewhere to go.",
          ],
        },
      ],
    },
    es: {
      slug: "como-usar-instagram-reels-para-tu-negocio",
      metadataTitle: "Instagram Reels para Negocios",
      title: "Cómo usar Instagram Reels para tu negocio",
      description:
        "Guía práctica para planificar, formatear y editar Reels de Instagram en video corto que atraigan clientes sin perder tiempo en tendencias.",
      eyebrow: "Estrategia de video corto",
      answer:
        "Enfoca cada Reel en un mensaje comercial claro, graba audio y video nítidos, usa formato vertical 9:16, agrega subtítulos legibles y cierra con un llamado a la acción directo.",
      proof: {
        href: "/es/portafolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Los créditos aprobados del portafolio incluyen preproducción, videografía y edición para este proyecto. Se enlaza como un ejemplo relacionado de video corto; nada publicado confirma un proceso específico.",
      },
      sections: [
        {
          heading: "¿Por qué cada Reel debe llevar un solo mensaje claro?",
          paragraphs: [
            "El video corto funciona mejor cuando cada pieza responde una sola duda, muestra una sola función o hace una sola oferta. La persona le da a un Reel unos segundos antes de decidir si sigue mirando, y un video que intenta resumir toda la empresa en treinta segundos no le deja nada a qué aferrarse. Para negocios locales, la página de [reels para negocios en Miami](/es/reels-para-negocios-miami) explica cómo se plantea una serie.",
            "Empieza con una apertura fuerte: muestra el producto en acción, nombra el problema del cliente o haz una pregunta directa. En gastronomía, la [edición de video promocional para restaurantes en Miami](/es/edicion-de-video-promocional-para-restaurantes-miami) muestra cómo un plato o un salón sostienen ese primer momento.",
          ],
          bullets: [
            "Un solo punto u oferta por video",
            "Una apertura fuerte en los primeros segundos",
            "Formato vertical 9:16",
            "Texto en pantalla o subtítulos para ver sin sonido",
          ],
        },
        {
          heading: "¿Cómo se graban audio limpio y tomas con intención para Reels?",
          paragraphs: [
            "La buena luz y el sonido claro importan más que una cámara costosa. Ponte de frente a una ventana u otra luz suave, no de espaldas a ella, y usa un micrófono de solapa o direccional siempre que alguien hable, porque el micrófono del teléfono a distancia graba el cuarto tan fuerte como la voz. En gastronomía, la página de [video para restaurantes en Miami](/es/video-para-restaurantes-miami) aplica esto a la cocina.",
            "Planea las tomas antes de grabar. Una lista corta — la imagen inicial, dos o tres tomas de apoyo y el cuadro final — hace la grabación rápida y le da al editor material que encaja. En la edición, cambia el ángulo o la distancia cada pocos segundos para sostener el ritmo, pero deja que una toma que explica algo dure lo suficiente para entenderse.",
          ],
        },
        {
          heading: "¿Qué hace funcionar el llamado a la acción al final de un Reel?",
          paragraphs: [
            "Ser concreto y único. Dile a la persona un solo paso siguiente — visitar el local, tocar el enlace del perfil, enviar un mensaje con una palabra clave o reservar en el sitio web — y dilo y muéstralo como texto, para que también lo vea quien mira sin sonido. Varias peticiones a la vez suelen terminar en ninguna.",
            "Ajusta la petición a qué tan cerca está la persona de decidir. Alguien que nunca ha oído del negocio es más probable que lo siga o lo guarde que reservar; alguien que mira un video sobre un servicio concreto quizá ya quiera preguntar un precio. Comprueba que el paso funcione antes de publicar: el enlace abre, la palabra clave recibe respuesta, la página de reservas carga en el teléfono.",
          ],
        },
      ],
    },
  },
  {
    id: "restaurant-video-ideas",
    en: {
      slug: "video-content-ideas-for-restaurants",
      metadataTitle: "Video Content Ideas for Restaurants",
      title: "Video content ideas that bring customers to your restaurant",
      description:
        "Simple, high-impact video ideas for restaurants, bars, and food brands in South Florida to showcase dishes, atmosphere, and behind-the-scenes preparation.",
      eyebrow: "Restaurant video marketing",
      answer:
        "Show high-quality close-ups of signature dishes, capture peak atmosphere, introduce your culinary team, and highlight seasonal specials or customer favorites.",
      proof: {
        href: "/portfolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Approved credits list promotional video and social content for this restaurant project. It is linked as a related industry example; the portfolio does not publish private client briefs.",
      },
      sections: [
        {
          heading: "How should a restaurant film its signature dishes?",
          paragraphs: [
            "Close, in good light, and while something is happening. Steam rising, a sauce being poured, a crust being cut, a garnish placed by hand: movement and texture are what make food read on a phone screen, and they disappear in a wide shot of a finished plate. Film near a window or under the kitchen's brightest even light, and keep the background simple so the dish is the only thing the eye looks for.",
            "Shoot the same dish from two or three distances — the full plate, a close detail, the moment of serving — so the editor can build a short sequence instead of one still image. Record a few seconds of natural sound too; a sizzle or a pour says more than music alone. The [restaurant promo video editing page](/services/restaurant-promo-video-editing-miami) shows how kitchen clips like these are cut into short pieces.",
          ],
          bullets: [
            "Signature dish close-ups and plating",
            "The story behind a house speciality",
            "Cocktail preparation and pouring",
            "Guests at the table, with their permission",
          ],
        },
        {
          heading: "How do you capture a restaurant's atmosphere without disturbing guests?",
          paragraphs: [
            "Plan the timing and keep the camera discreet. A busy evening or a weekend brunch shows what visiting actually feels like, but guests did not come to be filmed, so favour wide shots where no one is recognisable, hands and plates rather than faces, and the room from the bar or a corner. Anyone who will appear clearly should be asked first.",
            "Film the room both empty and full: the empty shots, taken before opening with the lights set the way they are at service, give clean views of the space, and the full ones give the energy. Natural light and the room's own sound bring it to life, while a separate short clip of each special or event can be reused for weeks. For editing that material into vertical clips, see [short-form video editing](/services/short-form-video-editor-miami).",
          ],
        },
      ],
    },
    es: {
      slug: "ideas-de-contenido-de-video-para-restaurantes",
      metadataTitle: "Ideas de Video para Restaurantes",
      title: "Ideas de contenido en video para atraer clientes a tu restaurante",
      description:
        "Ideas sencillas y de alto impacto en video para restaurantes, bares y marcas gastronómicas en South Florida para destacar platos, ambiente y preparación.",
      eyebrow: "Marketing en video para restaurantes",
      answer:
        "Muestra primeros planos de platos estrella, captura el ambiente en horas concurridas, presenta al equipo de cocina y destaca ofertas o especialidades de la casa.",
      proof: {
        href: "/es/portafolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Los créditos aprobados registran video promocional y contenido social para este restaurante. Se enlaza como un ejemplo relacionado del sector; el portafolio no publica briefs privados de clientes.",
      },
      sections: [
        {
          heading: "¿Cómo debe grabar un restaurante sus platos estrella?",
          paragraphs: [
            "De cerca, con buena luz y mientras pasa algo. El vapor que sube, una salsa que se sirve, un corte en la costra, una guarnición puesta a mano: el movimiento y la textura son lo que hace que la comida se vea bien en un teléfono, y desaparecen en un plano general de un plato ya servido. Graba cerca de una ventana, con un fondo sencillo.",
            "Graba el mismo plato a dos o tres distancias — el plato completo, un detalle cercano, el momento de servir — para que el editor arme una secuencia corta y no una sola imagen. Para ver cómo se edita este material, revisa la [edición de video promocional para restaurantes en Miami](/es/edicion-de-video-promocional-para-restaurantes-miami) y el servicio de [video para restaurantes en Miami](/es/video-para-restaurantes-miami).",
          ],
          bullets: [
            "Primeros planos de platos estrella y emplatado",
            "La historia detrás de una especialidad de la casa",
            "Preparación y servicio de cócteles",
            "Comensales en la mesa, con su permiso",
          ],
        },
        {
          heading: "¿Cómo se capta el ambiente de un restaurante sin molestar a los clientes?",
          paragraphs: [
            "Planificando el momento y con una cámara discreta. Una noche concurrida o un brunch de fin de semana muestran cómo se siente visitar el lugar, pero los clientes no vinieron a ser grabados, así que conviene preferir planos abiertos donde nadie sea reconocible, manos y platos en vez de caras, y el salón desde la barra o una esquina. A quien vaya a aparecer con claridad se le pide permiso antes.",
            "Graba el salón vacío y lleno: las tomas vacías, hechas antes de abrir con las luces como están en el servicio, muestran el espacio limpio, y las llenas aportan la energía. La luz natural y el sonido propio del lugar le dan vida, y un clip corto de cada promoción o evento se puede reutilizar durante semanas. Para planear tomas o editar material grabado, revisa la página de [video para restaurantes en Miami](/es/video-para-restaurantes-miami).",
          ],
        },
      ],
    },
  },
  {
    id: "real-estate-reels",
    en: {
      slug: "instagram-reels-ideas-for-real-estate",
      metadataTitle: "Instagram Reels for Real Estate",
      title: "Instagram Reels ideas for real estate agents",
      description:
        "Effective short-form video ideas for real estate agents in South Florida to showcase property walkthroughs, neighborhood highlights, and buyer tips.",
      eyebrow: "Real estate video strategy",
      answer:
        "Highlight top property features in 15–30 second vertical tours, share quick homebuyer tips, and feature local neighborhood highlights to build agent authority.",
      proof: {
        href: "/portfolio/homeowners",
        title: "Homeowners",
        description:
          "Approved editing credits cover real estate video post-production. It is linked as a relevant editing sample; nothing published confirms a specific file handoff or template.",
      },
      sections: [
        {
          heading: "How do you film a property walkthrough that holds attention?",
          paragraphs: [
            "Open with the single best feature of the property (e.g., waterfront view, chef's kitchen, or master suite) rather than the front door. Keep clips under 3 seconds per room, as demonstrated in the [Homeowners real estate editing project](/portfolio/homeowners) (and [Homeowners case study](/case-studies/homeowners)), where balanced pacing and neutral lighting highlight residential spaces.",
          ],
          bullets: [
            "Feature-first property tours (15-30s)",
            "Local neighborhood spotlights and amenities",
            "First-time buyer tip of the week",
            "Market stats presented simply",
          ],
        },
        {
          heading: "Which buyer and seller advice works as a Reel?",
          paragraphs: [
            "Answer one common buyer or seller question per video (e.g., closing cost surprises, inspection tips, or staging mistakes). Position yourself as the trusted local expert.",
          ],
        },
        {
          heading: "Why feature local neighbourhood guides?",
          paragraphs: [
            "Showcase local coffee shops, parks, and dining spots near your active listings. Buyers invest in the lifestyle, not just the square footage.",
          ],
        },
        {
          heading: "What two things stop a South Florida listing shoot?",
          paragraphs: [
            "Most South Florida inventory is in a building somebody else controls, and most of it sits under controlled airspace. A condo or HOA generally has to approve filming in common areas, and some buildings ask for a certificate of insurance before a camera comes through the lobby — a question worth asking when the listing appointment is booked, not on shoot day. Separately, Fort Lauderdale, Miami and Opa-locka put a lot of the county under controlled airspace, where a drone flight needs FAA authorisation (LAANC) rather than just a licensed pilot. Both are scheduling facts, and both are why an aerial shot that was promised sometimes cannot be flown.",
          ],
          bullets: [
            "Ask about filming permission and any COI when the listing is signed",
            "Check airspace before promising an aerial",
            "Have a ground-level opening shot that works if the drone is grounded",
          ],
        },
        {
          heading: "Why cut it twice when many buyers read Spanish?",
          paragraphs: [
            "South Florida is a bilingual market, and a reel captioned only in English asks a large share of the audience to work harder than they will. The cheapest version of this is not a second shoot: it is the same footage with a second caption track and a Spanish-first hook, because the first line is what decides whether anyone watches the rest. Where an agent speaks Spanish, a short piece to camera in Spanish tends to outperform a translated caption over English audio — the language of the voice is itself the signal that this agent can represent that buyer.",
          ],
        },
      ],
      faqs: [
        {
          question: "Do I need permission to film inside a condo listing?",
          answer:
            "Usually yes for anything outside the unit itself. The association controls the lobby, pool deck, gym and grounds, and plenty of South Florida buildings require advance notice, a scheduled window, or a certificate of insurance before a camera crew comes through. The unit interior is normally the seller's call. The practical move is asking at the listing appointment, because the amenities are often the strongest footage in the building and finding out on shoot day means either losing them or rescheduling.",
        },
        {
          question: "Can I use drone footage for any South Florida listing?",
          answer:
            "Not automatically. Much of Broward and Miami-Dade sits in controlled airspace around Fort Lauderdale, Miami and Opa-locka, and flying there needs FAA authorisation through LAANC in addition to a licensed remote pilot. Some areas are restricted outright. That is worth checking against the address before an aerial is promised in a listing presentation, and it is the reason a ground-level opening shot is a better default than an aerial — the opener has to exist whether or not the drone flies.",
        },
        {
          question: "Should a real estate reel be in English or Spanish?",
          answer:
            "In South Florida the honest answer is both, from one shoot. A second caption track and a Spanish-first hook cost a fraction of a second production, and the hook matters more than the captions because it decides whether the rest gets watched. If the agent speaks Spanish, a short piece to camera in Spanish usually does better than Spanish captions over English audio — buyers read the language of the voice as a signal about who this agent represents, which a translated caption does not carry.",
        },
        {
          question: "Can I put my branding on a listing video?",
          answer:
            "On your own social accounts, yes. Inside media syndicated through the MLS the rules vary by MLS and several restrict agent branding, contact details, or calls to action in listing media — so it is worth checking your own MLS rules rather than assuming. The usual answer is two exports from one edit: an unbranded cut for the listing feed and a branded cut for social. Deciding that before the edit is cheaper than re-exporting a set of videos afterwards.",
        },
        {
          question: "What makes neighborhood content risky for an agent?",
          answer:
            "Real estate advertising is subject to fair housing rules, and neighborhood content is where marketing most easily drifts into implying who a community is for. Describing amenities, distances, and what is physically there is different from characterising the people who live there, and the second can read as steering even when nothing of the kind was meant. Keeping the copy on the place rather than the population is both the safer edit and the more useful one for a buyer.",
        },
      ],
    },
    es: {
      slug: "ideas-de-reels-para-agentes-de-bienes-raices",
      metadataTitle: "Reels de Instagram para Real Estate",
      title: "Ideas de Reels de Instagram para agentes de bienes raíces",
      description:
        "Ideas de video corto efectivas para agentes inmobiliarios en South Florida para mostrar recorridos de propiedades, vecindarios y consejos de compra.",
      eyebrow: "Estrategia de video para real estate",
      answer:
        "Muestra lo mejor de cada propiedad en recorridos verticales de 15 a 30 segundos, comparte consejos rápidos para compradores y resalta atractivos del vecindario.",
      proof: {
        href: "/es/portafolio/homeowners",
        title: "Homeowners",
        description:
          "Los créditos aprobados de edición cubren postproducción de video para real estate. Se enlaza como una muestra de edición relacionada; nada publicado confirma una plantilla específica.",
      },
      sections: [
        {
          heading: "¿Cómo se graba un recorrido de propiedad que retenga la atención?",
          paragraphs: [
            "Abre con la mejor característica de la propiedad (vista al agua, cocina equipada o suite principal) en lugar de la puerta de entrada. Mantén clips de menos de 3 segundos por espacio, tal como se implementó en el [proyecto Homeowners](/es/portafolio/homeowners) (y su [caso de estudio](/es/casos-de-estudio/homeowners)), logrando un ritmo dinámico y equilibrado.",
          ],
          bullets: [
            "Recorridos enfocados en lo mejor del inmueble (15-30s)",
            "Destacados del vecindario y comercios cercanos",
            "Consejo semanal para compradores primerizos",
            "Datos del mercado explicados de forma simple",
          ],
        },
        {
          heading: "¿Qué consejos para compradores y vendedores funcionan como Reel?",
          paragraphs: [
            "Responde una duda frecuente por video (gastos de cierre, inspecciones o errores de preparación). Posiciónate como el experto local de confianza.",
          ],
        },
        {
          heading: "¿Por qué publicar guías del vecindario?",
          paragraphs: [
            "Muestra cafeterías, parques y restaurantes cerca de tus propiedades activas. Los compradores eligen el estilo de vida, no solo los metros cuadrados.",
          ],        },
        {
          heading: "¿Qué dos cosas detienen una grabación en South Florida?",
          paragraphs: [
            "Casi todo el inventario de South Florida está en un edificio que controla alguien más, y buena parte queda bajo espacio aéreo controlado. Un condominio o HOA normalmente tiene que aprobar la grabación en áreas comunes, y varios edificios piden un certificado de seguro antes de que una cámara entre al lobby: conviene preguntarlo al firmar el listing, no el día de la grabación. Aparte, Fort Lauderdale, Miami y Opa-locka dejan gran parte del condado en espacio aéreo controlado, donde volar un dron exige autorización de la FAA (LAANC) y no solo un piloto con licencia. Las dos cosas son de agenda, y son la razón por la que a veces la toma aérea prometida no se puede volar.",
          ],
          bullets: [
            "Pregunta por el permiso de grabación y el COI al firmar el listing",
            "Revisa el espacio aéreo antes de prometer una toma aérea",
            "Ten una toma de apertura a nivel de piso que funcione sin dron",
          ],
        },
        {
          heading: "¿Por qué cortarlo dos veces cuando muchos compradores leen en español?",
          paragraphs: [
            "South Florida es un mercado bilingüe, y un reel subtitulado solo en inglés le pide a una parte grande de la audiencia más esfuerzo del que va a hacer. La versión más económica de esto no es una segunda grabación: es el mismo material con una segunda pista de subtítulos y un gancho pensado en español, porque la primera línea es la que decide si alguien ve el resto. Cuando el agente habla español, un fragmento corto a cámara en español suele rendir más que un subtítulo traducido sobre audio en inglés — el idioma de la voz es en sí la señal de que ese agente puede representar a ese comprador.",
          ],
        },
      ],
      faqs: [
        {
          question: "¿Necesito permiso para grabar dentro de un condominio?",
          answer:
            "Por lo general sí para todo lo que esté fuera de la unidad. La asociación controla el lobby, la piscina, el gimnasio y los jardines, y muchos edificios de South Florida piden aviso previo, una ventana agendada o un certificado de seguro antes de que entre una cámara. El interior de la unidad normalmente lo decide el propietario. Lo práctico es preguntarlo en la cita del listing, porque las amenidades suelen ser el mejor material del edificio y enterarse el día de la grabación significa perderlas o reagendar.",
        },
        {
          question: "¿Puedo usar dron en cualquier propiedad de South Florida?",
          answer:
            "No de forma automática. Buena parte de Broward y Miami-Dade está en espacio aéreo controlado alrededor de Fort Lauderdale, Miami y Opa-locka, y volar ahí requiere autorización de la FAA por LAANC además de un piloto remoto con licencia. Algunas zonas están restringidas del todo. Conviene revisarlo contra la dirección antes de prometer una toma aérea en una presentación de listing, y es la razón por la que una apertura a nivel de piso es mejor opción por defecto: la apertura tiene que existir vuele o no el dron.",
        },
        {
          question: "¿El reel debe ir en inglés o en español?",
          answer:
            "En South Florida la respuesta honesta es en los dos, con una sola grabación. Una segunda pista de subtítulos y un gancho pensado en español cuestan una fracción de una segunda producción, y el gancho pesa más que los subtítulos porque decide si se ve el resto. Si el agente habla español, un fragmento corto a cámara en español suele rendir mejor que subtítulos en español sobre audio en inglés: el comprador lee el idioma de la voz como una señal de a quién representa ese agente, y un subtítulo traducido no carga con eso.",
        },
        {
          question: "¿Puedo poner mi marca en el video de un listing?",
          answer:
            "En tus propias redes, sí. Dentro del material que se sindica por el MLS las reglas cambian según el MLS y varios restringen la marca del agente, sus datos de contacto o llamados a la acción en el material del listing, así que conviene revisar las reglas de tu MLS en vez de suponer. La salida habitual son dos exportaciones de una misma edición: un corte sin marca para el listing y un corte con marca para redes. Decidirlo antes de editar es más barato que reexportar una tanda de videos después.",
        },
        {
          question: "¿Qué hace riesgoso el contenido sobre el vecindario?",
          answer:
            "La publicidad inmobiliaria está sujeta a las reglas de vivienda justa, y el contenido de vecindario es donde el marketing más fácilmente empieza a insinuar para quién es una comunidad. Describir amenidades, distancias y lo que físicamente hay es distinto de caracterizar a la gente que vive ahí, y lo segundo puede leerse como direccionamiento aunque no fuera la intención. Mantener el texto sobre el lugar y no sobre la población es a la vez la edición más segura y la más útil para un comprador.",
        },
      ],
    },
  },
  {
    id: "ai-product-photography-guide",
    en: {
      slug: "how-to-use-ai-for-product-photography",
      metadataTitle: "AI Product Photography Guide",
      title: "How to use AI for product photography and e-commerce images",
      description:
        "Learn how AI-assisted image creation helps e-commerce brands, restaurants, and small businesses create high-quality product visuals faster without replacing real photography.",
      metaDescription:
        "How to use AI for product photography without faking the product: start from a real photo, then build the background and light. For stores and restaurants.",
      eyebrow: "AI image creation",
      answer:
        "Combine clean reference photos with AI-assisted background generation and scene rendering to produce high-impact product visuals while maintaining real product accuracy.",
      proof: {
        href: "/portfolio/my-dler",
        title: "My D'ler",
        description:
          "Approved portfolio credits include brand key visuals, social designs, 3D video, and product mockups. It is linked as a related visual design example; nothing published confirms a specific AI software workflow.",
      },
      sections: [
        {
          heading: "Why should AI product images start from real product photos?",
          paragraphs: [
            "Because the product a customer receives has to match the picture they bought from. AI image tools are good at inventing surroundings and unreliable at reproducing exact details: a logo can come out misspelled, a colour shifted, a proportion changed, a button moved. Starting from clean, well-lit photos of the actual product, taken from the angles you need, anchors those details so the AI only changes what it is allowed to change.",
            "For physical goods, avoid generating the product itself from a text prompt. Small differences between the image and the item tend to surface as questions, complaints and returns. Use the real photo for the product and let AI handle the background, the setting and the light.",
          ],
          bullets: [
            "Start with high-resolution reference photos",
            "Keep true product proportions and colours",
            "Use AI mainly for backgrounds, lighting and environments",
          ],
        },
        {
          heading: "How do AI tools create backgrounds and lighting around a real product?",
          paragraphs: [
            "They place a clean cut-out of the product into a generated setting — a marble counter, outdoor sunlight, a kitchen, a seasonal scene — instead of building a physical set for each one. The quality depends on how well the light in the new setting matches the light in the original photo, so it helps to photograph the product with soft, even light and to describe in the prompt where the light should come from.",
            "Check every result at full size before using it: shadows should fall in one direction, reflections should belong to the scene, and the product's edges should not blur into the background. Keep a short written description of your brand's look so that images made weeks apart still feel like one set. For restaurants pairing menu images with video, see [restaurant promo video editing](/services/restaurant-promo-video-editing-miami).",
          ],
        },
        {
          heading: "How do you keep AI-assisted brand images honest?",
          paragraphs: [
            "Be clear about what the image is. A generated lifestyle background around a real product photo is a presentation choice; an image that implies a product looks, works or is sized differently from reality is a misleading one. Keep the product itself accurate and say when an image is a mockup or a concept.",
            "Where people appear, prefer real photography or clearly illustrative imagery over invented faces presented as customers. Check the terms of the AI tool you use for commercial rights, and keep the original reference photos with the generated files, so it is always possible to show what the real product looks like. Customers forgive a styled setting; they do not forgive receiving something different from what they saw.",
          ],
        },
      ],
    },
    es: {
      slug: "como-usar-inteligencia-artificial-para-fotografia-de-producto",
      metadataTitle: "Guía de Fotografía con IA",
      title: "Cómo usar IA para fotografía de producto e imágenes de e-commerce",
      description:
        "Aprende cómo la creación de imágenes asistida por IA ayuda a marcas de e-commerce, restaurantes y pequeños negocios a crear piezas visuales sin reemplazar la fotografía real.",
      metaDescription:
        "Cómo usar IA en la fotografía de producto sin falsear el producto: parte de una foto real y crea el fondo y la luz alrededor. Para tiendas y restaurantes.",
      eyebrow: "Creación de imágenes con IA",
      answer:
        "Combina fotos de referencia limpias con generación de fondos y entornos asistidos por IA para producir imágenes de producto de alto impacto manteniendo la precisión del producto real.",
      proof: {
        href: "/es/portafolio/my-dler",
        title: "My D'ler",
        description:
          "Los créditos aprobados del portafolio incluyen piezas visuales de marca, diseños sociales, video 3D y mockups de producto. Se enlaza como un ejemplo de diseño visual relacionado; nada publicado confirma un flujo de software de IA específico.",
      },
      sections: [
        {
          heading: "¿Por qué las imágenes de producto con IA deben partir de fotos reales?",
          paragraphs: [
            "Porque el producto que recibe el cliente tiene que coincidir con la imagen con la que lo compró. Las herramientas de IA son buenas inventando entornos y poco confiables reproduciendo detalles exactos: un logo puede salir mal escrito, un color cambiado, una proporción distinta, un botón movido. Partir de fotos limpias y bien iluminadas del producto real, tomadas desde los ángulos que necesitas, fija esos detalles para que la IA solo cambie lo que se le permite.",
            "Para productos físicos, evita generar el producto mismo a partir de un texto. Las pequeñas diferencias entre la imagen y el artículo suelen aparecer después como preguntas, quejas y devoluciones. Usa la foto real para el producto y deja a la IA el fondo, el entorno y la luz.",
          ],
          bullets: [
            "Comienza con fotos de referencia en alta resolución",
            "Conserva proporciones y colores reales del producto",
            "Usa la IA principalmente para fondos, iluminación y entornos",
          ],
        },
        {
          heading: "¿Cómo crean las herramientas de IA fondos e iluminación alrededor de un producto real?",
          paragraphs: [
            "Colocan un recorte limpio del producto dentro de un entorno generado — una encimera de mármol, luz de sol al aire libre, una cocina, una escena de temporada — en lugar de armar un set físico para cada uno. La calidad depende de qué tan bien coincida la luz del nuevo entorno con la de la foto original, así que ayuda fotografiar el producto con luz suave y pareja, y describir en las instrucciones de dónde debe venir la luz.",
            "Revisa cada resultado a tamaño completo antes de usarlo: las sombras deben caer hacia un mismo lado, los reflejos deben pertenecer a la escena y los bordes del producto no deben confundirse con el fondo. Para restaurantes que combinan imágenes de menú con video, revisa el servicio de [video para restaurantes en Miami](/es/video-para-restaurantes-miami) y la [edición de video promocional para restaurantes](/es/edicion-de-video-promocional-para-restaurantes-miami).",
          ],
        },
        {
          heading: "¿Cómo se mantienen honestas las imágenes de marca hechas con ayuda de IA?",
          paragraphs: [
            "Siendo claros sobre qué es la imagen. Un fondo de estilo de vida generado alrededor de una foto real del producto es una decisión de presentación; una imagen que da a entender que el producto se ve, funciona o mide distinto de la realidad es engañosa. Mantén el producto exacto y di cuándo una imagen es un mockup o un concepto.",
            "Cuando aparecen personas, prefiere fotografía real o imágenes claramente ilustrativas antes que caras inventadas presentadas como clientes. Revisa las condiciones de uso comercial de la herramienta de IA y guarda las fotos de referencia originales junto a los archivos generados, para poder mostrar siempre cómo es el producto real. Los clientes perdonan un entorno estilizado; no perdonan recibir algo distinto de lo que vieron.",
          ],
        },
      ],
    },
  },
  {
    id: "product-photography-pricing-guide",
    en: {
      slug: "how-much-does-product-photography-cost",
      metadataTitle: "Product Photography Pricing",
      title: "How much does product photography cost? Rates & pricing guide",
      description:
        "Understand product photography pricing models (per image, per day, or project scope) for e-commerce brands and local South Florida businesses.",
      eyebrow: "Product pricing guide",
      answer:
        "Product photography rates depend on SKU volume, required angles per product, staging complexity (clean catalog vs lifestyle setting), retouching depth, and usage rights. There is no responsible single price before scope is defined.",
      proof: {
        href: "/portfolio/my-dler",
        title: "My D'ler",
        description:
          "Approved portfolio credits include brand key visuals, social designs, 3D video, and product mockups. It is linked as a related visual design example; nothing published confirms a specific pricing tier or rate sheet.",
      },
      sections: [
        {
          heading: "Which variables shape product photography costs?",
          paragraphs: [
            "Commercial product visual pricing depends directly on operational scope. In professional visual production, projects are quoted by evaluating specific scope parameters before establishing a final estimate. You can estimate an indicative reference based on your project parameters using the [budget calculator](/calculator).",
            "Critical cost variables include total SKU volume, number of retouched angles per product, and set staging complexity.",
          ],
          bullets: [
            "Total SKU count and number of final retouched angles (standard catalog vs hero composites).",
            "Catalog photography (clean white/neutral backdrop) vs lifestyle photography (contextual props and staging).",
            "Use of physical props, talent, or AI-assisted background environments.",
            "Retouching depth (basic dust/reflection cleanup vs high-end commercial composite retouching).",
            "Usage licensing scope (e-commerce & social media vs paid global advertising campaigns).",
          ],
        },
        {
          heading: "Which pricing models and market context apply?",
          paragraphs: [
            "Commercial creators and studios typically use three pricing models: per-image rates, day rates, or complete project package pricing. Standard e-commerce catalog photos are usually billed per photo for larger volumes, while custom lifestyle launches are quoted on a project scope basis.",
            `As general South Florida market context, simple white-background catalog images are commonly quoted around ${usd(PRODUCT_PHOTO_MARKET.perImageMin)} to ${usd(PRODUCT_PHOTO_MARKET.perImageMax)} USD each, with Miami studios advertising entry rates near ${usd(PRODUCT_PHOTO_MARKET.miamiEntryPerImage)} per image; styled lifestyle work with props or models is quoted far higher per image, and half-day sessions in Miami commonly run ${usd(PRODUCT_PHOTO_MARKET.halfDayMin)} to ${usd(PRODUCT_PHOTO_MARKET.halfDayMax)} USD plus production expenses. These figures are published market rates for the area, not a price commitment from Esteban Moreno Media, and the ranges move with volume, retouching depth and usage rights. For a figure tied to your actual scope use the [budget estimator](/calculator), and for a written quote reach out via [contact](/contact).`,
          ],
        },
        {
          heading: "How do you define scope for an accurate quote?",
          paragraphs: [
            "There is no responsible single price before project scope is defined. To receive an accurate quote without surprises, specify technical requirements before production begins.",
            "Define your exact SKU count, required angles (such as packaging or 45-degree detail shots), publishing channels, and visual reference examples. You can calculate an instant estimate with our [budget calculator](/calculator) or send a message via [contact](/contact) to discuss your brand's requirements.",
          ],
        },
      ],
      faqs: [
        {
          question: "What details are needed to quote product photography?",
          answer:
            "Share your total SKU count, angles per product, whether you need clean catalog or lifestyle shots, retouching expectations, and intended distribution channels.",
        },
        {
          question: "What is the difference between catalog and lifestyle product photos?",
          answer:
            "Catalog photos present products on clean white or neutral backdrops for e-commerce stores. Lifestyle photos feature styled environments, props, or usage contexts to build emotional brand connection.",
        },
        {
          question: "How does AI assistance impact product visual costs?",
          answer:
            "AI assistance can generate photorealistic backgrounds using real product reference photos, reducing physical set builds and location travel costs.",
        },
        {
          question: "Is retouching included in product photography pricing?",
          answer:
            "Yes, delivered files include standard color correction and basic cleanup. Advanced composite retouching or beauty cleanup is specified within the initial project scope.",
        },
        {
          question: "Where can I calculate an initial budget estimate?",
          answer:
            "Use our budget calculator at /calculator for an instant estimated range based on project volume, or message us via /contact for a tailored proposal.",
        },
      ],
    },
    es: {
      slug: "cuanto-cuesta-la-fotografia-de-producto",
      metadataTitle: "Guía Precios Fotos de Producto",
      title: "¿Cuánto cuesta la fotografía de producto? Guía de tarifas y costos",
      description:
        "Entiende los modelos de precios de fotografía de producto (por imagen, por jornada o por proyecto) para marcas de e-commerce y negocios en South Florida.",
      eyebrow: "Guía de tarifas de producto",
      answer:
        `Las sesiones de fotografía de producto de Esteban Moreno Media parten desde ${usd(PRODUCT_PHOTO_SESSION.from)} por sesión. El presupuesto final depende del volumen de SKUs, los ángulos por producto, la complejidad del entorno (catálogo vs estilo de vida), el retoque y los derechos de uso; no existe una tarifa única cerrada sin definir el alcance técnico del proyecto.`,
      proof: {
        href: "/es/portafolio/my-dler",
        title: "My D'ler",
        description:
          "Los créditos aprobados del portafolio incluyen piezas visuales de marca, diseños sociales, video 3D y mockups de producto. Se enlaza como un ejemplo de diseño visual relacionado; nada publicado confirma una tarifa o tabla de precios específica.",
      },
      sections: [
        {
          heading: "¿Qué variables técnicas determinan el precio por fotografía de producto?",
          paragraphs: [
            "El precio por fotografía de producto depende directamente del alcance operativo y la complejidad técnica del proyecto. En la producción comercial para e-commerce y catálogos de marca, el presupuesto final no se calcula con una cifra fija arbitraria, sino evaluando parámetros concretos antes de encender la primera luz en el estudio. Para marcas que buscan integrar tecnologías modernas de visualización, opciones como la [fotografía de producto con IA en Miami](/es/fotografia-de-producto-con-ia-miami) permiten generar entornos contextuales hiperrealistas sin los sobrecostos de construir escenografías físicas complejas.",
            "La primera variable determinante es el volumen total de productos o SKUs (Stock Keeping Units) y la cantidad de ángulos necesarios por artículo. No requiere el mismo tiempo de preparación fotografiar un lote uniforme de 50 suplementos alimenticios sobre fondo blanco estándar que capturar 10 piezas de joyería fina con superficies reflectantes que exigen difusores polarizados, macrofotografía milimétrica y apilamiento de enfoque (focus stacking) para mantener nitidez de borde a borde.",
          ],
        },
        {
          heading: "¿Cómo cambian el precio el tipo de imagen, el retoque y las licencias?",
          paragraphs: [
            "El segundo factor esencial es la tipología visual: fotografía de catálogo puro frente a fotografía de estilo de vida (lifestyle). Las tomas de catálogo sobre fondo blanco puro (RGB 255, 255, 255) o gris neutro están estandarizadas para marketplaces como Amazon, Shopify o Walmart. En contraste, las imágenes lifestyle requieren composición escénica, atrezzo temático, coordinación de iluminación ambiental y, en ocasiones, contratación de modelos de manos o locaciones específicas.",
            "Finalmente, la profundidad del retoque digital y la cesión de licencias de uso comercial completan la estructura de costo. Mientras que un revelado digital básico incluye corrección de color neutro, balance de blancos y eliminación de motas menores, el retoque comercial avanzado abarca trazados de recorte vectorial (clipping paths), reconstrucción de texturas de producto, sombras proyectadas naturales o flotantes y entrega en perfiles de color específicos (sRGB para web y Adobe RGB o CMYK para catálogos impresos).",
          ],
          bullets: [
            "Volumen total de SKUs y cantidad de ángulos por producto (vista frontal, 45°, trasera, detalle de textura y empaque)",
            "Tipo de fondo y ambientación (fondo blanco puro para e-commerce vs composiciones lifestyle con utilería)",
            "Dificultad de los materiales (vidrio, metales pulidos, joyería y cosmética reflectante exigen esquemas de luz avanzados)",
            "Profundidad de postproducción (limpieza básica vs retoque publicitario de alta gama y focus stacking)",
            "Derechos de uso comercial y formatos de entrega calibrados para web y medios impresos",
          ],
        },
        {
          heading: "¿Qué modelos de cotización se usan en fotografía de producto?",
          paragraphs: [
            "En la industria audiovisual y fotográfica comercial existen tres modelos habituales para estructurar los presupuestos de fotografía de producto: costo por imagen unitaria, tarifa por jornada de producción (day rate o half-day rate) y tarifa por paquete de proyecto cerrado.",
            "El modelo de costo por imagen unitaria es el estándar preferido en proyectos de catálogo e-commerce de mediano y alto volumen. Permite a las marcas calcular con exactitud su costo de adquisición visual por producto. En producciones donde los requisitos de iluminación y set cambian constantemente entre artículos, los fotógrafos y estudios suelen optar por tarifas de jornada, donde se reserva el estudio, el equipamiento de iluminación y el equipo humano por bloques de tiempo.",
          ],
        },
        {
          heading: "¿Qué referencias de tarifas hay en South Florida?",
          paragraphs: [
            `Como contexto general del mercado de South Florida, las fotos simples de catálogo con fondo blanco se cotizan por lo común entre ${usd(PRODUCT_PHOTO_MARKET.perImageMin)} y ${usd(PRODUCT_PHOTO_MARKET.perImageMax)} USD por imagen, y hay estudios de Miami que publican tarifas de entrada cercanas a ${usd(PRODUCT_PHOTO_MARKET.miamiEntryPerImage)} por imagen; el trabajo de estilo de vida con ambientación o modelos se cotiza bastante más alto por imagen, y las sesiones de medio día en Miami suelen ubicarse entre ${usd(PRODUCT_PHOTO_MARKET.halfDayMin)} y ${usd(PRODUCT_PHOTO_MARKET.halfDayMax)} USD más costos de producción. Son tarifas publicadas del mercado local y los rangos se mueven según volumen, nivel de retoque y derechos de uso.`,
            `Como referencia directa de Esteban Moreno Media: las sesiones de fotografía de producto parten desde ${usd(PRODUCT_PHOTO_SESSION.from)} por sesión. Es un precio inicial, nunca una cifra cerrada — el presupuesto final depende de la cantidad de productos y ángulos, del estilo requerido (catálogo sobre fondo limpio vs estilo de vida) y del formato de entrega acordado para tus canales. Para una cifra atada a tu alcance real usa la [calculadora de presupuesto](/es/calculadora), y para una cotización escrita escríbenos por [contacto](/es/contacto) o llama al (305) 497-4478. Los detalles de la sesión están en la página de [fotografía de producto en Miami](/es/fotografia-de-producto-miami).`,
          ],
          bullets: [
            "Tarifa por imagen (cost per image): ideal para catalogación masiva con iluminación constante",
            "Tarifa por jornada (half-day / full-day rate): recomendada para sesiones conceptuales y lanzamientos de marca",
            "Paquetes por proyecto: combinan fotografía de catálogo, tomas de detalle y fondos generados para campañas integrales",
          ],
        },
        {
          heading: "¿Qué incluye la preproducción en un presupuesto de fotografía?",
          paragraphs: [
            "Un presupuesto profesional y transparente desglosa el costo del proyecto a través de sus fases operativas para que el cliente comprenda con total claridad el valor entregado y no enfrente sorpresas financieras durante la producción.",
            "La fase de preproducción incluye la revisión del brief técnico, la creación de la lista de tomas prioritaria (shot list), el armado de moodboards visuales y la planificación de las directrices de iluminación. Esta etapa garantiza que tanto el fotógrafo como la marca compartan la misma expectativa antes de manipular cualquier producto físico.",
          ],
        },
        {
          heading: "¿Qué incluyen la captura y la postproducción en un presupuesto?",
          paragraphs: [
            "La fase de captura y produccion cubre el tiempo de sesion, el uso de opticas de producto y esquemas de iluminacion tecnica pensados para resaltar los materiales y las texturas sin reflejos no deseados.",
            "La fase de postproducción y entrega abarca el revelado RAW en software profesional (como Capture One o Lightroom), la alineación de perspectiva, la corrección cromática exacta contra muestras físicas de producto, la limpieza de micro-imperfecciones de fábrica y la exportación en resoluciones optimizadas para carga rápida en tiendas online y visualización en pantallas Retina y 4K.",
          ],
          bullets: [
            "Preproducción: shot list detallado, moodboards estéticos y preparación de muestras",
            "Producción: tiempo de estudio, iluminación técnica, ópticas macro y monitoreo calibrado en tiempo real",
            "Postproducción: revelado RAW, calibración de color, limpieza digital y perfiles sRGB",
            "Entrega y licencias: archivos maestros en alta resolución y formatos web optimizados con cesión de derechos",
          ],
        },
        {
          heading: "¿Cómo se prepara un brief técnico para recibir una cotización precisa?",
          paragraphs: [
            "Dado que no existe una tarifa única responsable antes de definir el brief técnico, la mejor forma de asegurar una cotización ajustada a tus necesidades reales es proporcionar especificaciones claras desde el primer contacto. Las [guías prácticas de video](/es/guias) ayudan a definir y revisar las decisiones de contenido antes de preparar ese brief.",
            "Te recomendamos preparar un inventario con el número exacto de SKUs clasificados por tipo de material (mate, reflectante, translúcido o textil), los ángulos obligatorios por artículo, los canales donde se publicarán las imágenes y ejemplos visuales de referencia que reflejen el tono estético deseado.",
            "Aclarar también las posibles exclusiones habituales —como la compra de utilería perecedera, modelos de manos o los costos de envío y devolución de las muestras físicas— permite estructurar una propuesta sin ambigüedades. Puedes explorar alternativas de producción visual y consultar nuestra [calculadora de presupuesto](/es/calculadora) o escribirnos directamente a través de [contacto](/es/contacto) para evaluar el alcance específico de tu catálogo comercial.",
          ],
        },
        {
          heading: "¿Trabajas con clientes en Latinoamérica?",
          paragraphs: [
            `Sí. Esteban Moreno trabaja a distancia con clientes de Latinoamérica, en español, que es su idioma principal de trabajo. Una sesión de fotos necesita tener el producto frente a la cámara, así que desde otro país lo que funciona a distancia son las [imágenes de producto con IA](/es/fotografia-de-producto-con-ia-miami), hechas a partir de las fotos que tú envías, y la edición de video de tus clips. El material llega por internet, con un enlace de Google Drive o Dropbox, y los archivos terminados vuelven de la misma forma.`,
            `Los precios están en dólares estadounidenses (USD). Las imágenes con IA se cotizan según la cantidad de imágenes y su uso, y editar un video cuesta desde ${usd(SHORT_FORM.perVideoFrom)} con el paquete Arranque. Cada proyecto recibe una cotización por escrito antes de empezar, así que conoces el total en dólares desde el principio, sin sorpresas al final.`,
          ],
        },
      ],
      faqs: [
        {
          question: "¿Qué factores hacen que la relación de foto producto precio varíe entre artículos?",
          answer:
            "La variación en la foto producto precio depende de la dificultad de iluminación que exige cada material (vidrio, metal pulido, joyería o cosmética reflectante), de la necesidad de atrezzo o escenografía, y del tiempo de postproducción dedicado a eliminar reflejos e imperfecciones en cada imagen.",
        },
        {
          question: "¿Cuándo conviene contratar por jornada en vez de por foto individual?",
          answer:
            "La tarifa por jornada conviene cuando se fotografían lotes grandes de artículos con requisitos de iluminación uniformes, o en sesiones de estilo de vida donde se capturan múltiples combinaciones de productos y ambientes en un mismo bloque de tiempo de estudio.",
        },
        {
          question: "¿Qué conceptos suelen quedar excluidos en una cotización estándar?",
          answer:
            "Suelen excluirse la compra de atrezzo perecedero o decorativo específico, la contratación de modelos de manos o estilistas externos, los costes de envío y devolución de las muestras del producto, y las solicitudes de retoque que excedan el alcance pactado inicialmente.",
        },
        {
          question: "¿Qué información se necesita para cotizar fotografía de producto?",
          answer:
            "Se requiere la cantidad total de SKUs, el número de ángulos por producto, si las fotos son sobre fondo limpio o estilo de vida (lifestyle), el nivel de retoque deseado y los canales de uso.",
        },
        {
          question: "¿Qué diferencia hay entre fotos de catálogo y fotos de estilo de vida?",
          answer:
            "Las fotos de catálogo muestran el producto sobre fondo blanco o neutro para e-commerce (Amazon, Shopify). Las fotos de estilo de vida incluyen ambientación, utilería o contexto de uso para conectar emocionalmente con el comprador.",
        },
        {
          question: "¿Cómo influye la Inteligencia Artificial en los costos de imagen de producto?",
          answer:
            "La IA permite generar fondos y entornos fotorrealistas a partir de fotos base del producto real, reduciendo la necesidad de construir sets físicos costosos o viajar a locaciones.",
        },
        {
          question: "¿Se incluye el retoque digital en la cotización?",
          answer:
            "Sí, cada entregable incluye corrección de color y limpieza digital básica. Retoque complejo de imperfecciones o montaje avanzado se define en el alcance del proyecto.",
        },
        {
          question: "¿Dónde puedo calcular una estimación inicial de presupuesto?",
          answer:
            "Puedes usar nuestra calculadora de presupuesto en /es/calculadora para obtener un rango estimado según el volumen y tipo de proyecto, o escribirnos en /es/contacto para una propuesta a la medida.",
        },
      ],
    },
  },
  {
    id: "ai-vs-traditional-photo-guide",
    en: {
      slug: "ai-product-photography-vs-traditional-studio",
      metadataTitle: "AI vs Studio Product Photography",
      title: "AI product photography vs traditional studio photography",
      description:
        "Compare cost, turnaround, lifestyle flexibility, and product accuracy between AI-assisted image creation and traditional studio photoshoots.",
      eyebrow: "AI vs Studio comparison",
      answer:
        "AI product photography excels at fast, cost-effective lifestyle background generation using real reference photos, while traditional studio shoots remain ideal for complex physical props and hands-on staging.",
      proof: {
        href: "/portfolio/my-dler",
        title: "My D'ler",
        description:
          "Approved portfolio credits include brand key visuals, social designs, 3D video, and product mockups. It is linked as a related visual design example; nothing published confirms a specific AI software workflow.",
      },
      sections: [
        {
          heading: "How do AI-assisted visuals and studio shoots compare on time and effort?",
          paragraphs: [
            "A studio shoot puts the whole cost up front: building or renting a set, lighting it, scheduling people and props, sometimes securing a location, then editing the results. Every new environment means another setup. AI-assisted visuals move most of that effort to after a single, simpler shoot of the product itself, because new backgrounds and settings are generated around the real photos rather than built.",
            "That makes AI assistance useful when a brand needs many variations of the same product — seasonal scenes, several colours of backdrop, versions for different campaigns — and comparatively less useful when it needs one definitive image. Either way, the starting point is the same: accurate photos of the real product, without which neither approach produces images a customer can trust.",
          ],
          bullets: [
            "Faster iteration on campaign visuals",
            "Environment variations without building a set",
            "Product accuracy only when anchored to real photos",
          ],
        },
        {
          heading: "When is traditional studio photography the better choice?",
          paragraphs: [
            "When the image depends on something physically happening. Hands using the product, a liquid splashing, fabric draping, food being cut, a texture that has to be felt through the screen: these interactions are where generated images most often look wrong, and where a camera simply records what is real. The same goes for products whose value is in fine detail, such as jewellery, where any invented reflection or edge is noticeable.",
            "A hybrid approach combines both. Photograph the product carefully in a studio, including the shots that need real interaction, then use AI tools to place those clean photos into additional settings for advertising and social media. Keep the studio images for the product page, where accuracy matters most, and use the AI-assisted variations where atmosphere matters more than exactness. Label which is which in your files.",
          ],
        },
        {
          heading: "AI-assisted images or a studio shoot: which wins for which job?",
          paragraphs: [
            "AI-assisted images win when you need many settings for the same product, and a studio shoot wins when the picture depends on something physically happening. The table matches each job to its better route, using the boundaries above.",
          ],
          table: {
            caption: "AI-assisted product images compared with studio photography",
            headers: ["", "AI-assisted images", "Studio shoot"],
            rows: [
              ["Wins when", "You need seasonal scenes, several backdrops or campaign variations of one product", "Hands, liquids, fabric or texture have to be recorded for real"],
              ["Where the effort goes", "After a single, simpler shoot of the real product", "Up front: set, lighting, people and props"],
              ["Accuracy", "Only when anchored to real photos of the product", "The camera records what is physically there"],
              ["Best use", "Extra settings for advertising and social media", "The product page, where accuracy matters most"],
            ],
          },
        },
      ],
    },
    es: {
      slug: "fotografia-de-producto-con-ia-vs-estudio-tradicional",
      metadataTitle: "IA vs Estudio de Fotografía",
      title: "Fotografía de producto con IA vs estudio tradicional",
      description:
        "Compara costo, tiempos de entrega, flexibilidad de entorno y precisión entre creación de imágenes asistida por IA y sesiones de estudio tradicionales.",
      eyebrow: "Comparación IA vs Estudio",
      answer:
        "La fotografía con IA destaca en generación rápida y rentable de entornos de estilo de vida con fotos reales de referencia, mientras que el estudio tradicional conviene para utilería física compleja.",
      proof: {
        href: "/es/portafolio/my-dler",
        title: "My D'ler",
        description:
          "Los créditos aprobados del portafolio incluyen piezas visuales de marca, diseños sociales, video 3D y mockups de producto. Se enlaza como un ejemplo de diseño visual relacionado; nada publicado confirma un flujo de software de IA específico.",
      },
      sections: [
        {
          heading: "¿Cómo se comparan en tiempo y esfuerzo las imágenes con IA y una sesión de estudio?",
          paragraphs: [
            "Una sesión de estudio concentra todo el costo al principio: armar o alquilar un set, iluminarlo, coordinar personas y utilería, a veces conseguir una locación, y luego editar los resultados. Cada ambiente nuevo implica otro montaje. Las imágenes con ayuda de IA trasladan la mayor parte de ese esfuerzo a después de una sola sesión más sencilla del producto, porque los fondos y entornos nuevos se generan alrededor de las fotos reales en lugar de construirse.",
            "Eso hace útil la IA cuando una marca necesita muchas variaciones del mismo producto — escenas de temporada, varios fondos, versiones para distintas campañas — y menos útil cuando necesita una sola imagen definitiva. En ambos casos el punto de partida es el mismo: fotos exactas del producto real.",
          ],
          bullets: [
            "Iteración más rápida de imágenes de campaña",
            "Variaciones de entorno sin construir un set",
            "Precisión del producto solo cuando parte de fotos reales",
          ],
        },
        {
          heading: "¿Cuándo conviene más la fotografía tradicional de estudio?",
          paragraphs: [
            "Cuando la imagen depende de algo que ocurre físicamente. Manos usando el producto, un líquido que salpica, una tela que cae, comida que se corta, una textura que debe sentirse a través de la pantalla: en esas interacciones es donde las imágenes generadas suelen verse mal, y donde la cámara simplemente registra lo real. Lo mismo pasa con productos cuyo valor está en el detalle fino, como la joyería, donde cualquier reflejo o borde inventado se nota.",
            "El enfoque híbrido combina ambos. Fotografía el producto con cuidado en estudio, incluidas las tomas que necesitan interacción real, y luego usa la IA para colocar esas fotos limpias en otros entornos para publicidad y redes. Reserva las imágenes de estudio para la página del producto, donde la exactitud importa más, y marca en tus archivos cuál es cuál.",
          ],
        },
        {
          heading: "¿Imágenes con IA o sesión de estudio: cuál gana en cada trabajo?",
          paragraphs: [
            "Las imágenes con IA ganan cuando necesitas muchos entornos para el mismo producto, y la sesión de estudio gana cuando la imagen depende de algo que ocurre físicamente. La tabla asigna cada trabajo a su mejor ruta, con los límites descritos arriba.",
          ],
          table: {
            caption: "Imágenes de producto con IA comparadas con fotografía de estudio",
            headers: ["", "Imágenes con IA", "Sesión de estudio"],
            rows: [
              ["Gana cuando", "Necesitas escenas de temporada, varios fondos o variaciones de campaña de un producto", "Manos, líquidos, telas o texturas deben grabarse de verdad"],
              ["Dónde va el esfuerzo", "Después de una sola sesión más simple del producto real", "Al principio: set, iluminación, personas y utilería"],
              ["Precisión", "Solo cuando parte de fotos reales del producto", "La cámara registra lo que está físicamente ahí"],
              ["Mejor uso", "Entornos adicionales para publicidad y redes", "La página del producto, donde la precisión importa más"],
            ],
          },
        },
      ],
    },
  },
  {
    id: "editor-vs-videographer-guide",
    en: {
      slug: "video-editor-vs-videographer",
      // 2026-12-14: 31 impressions at position 9.1, 0 clicks (GSC 90d to 2026-12-11). The snippet now
      // answers with both published prices from lib/pricing.ts.
      metadataTitle: "Video Editor vs Videographer: Who to Hire",
      metaDescription: `Have footage? Hire an editor, from ${usd(SHORT_FORM.perVideoFrom)} per video. Need filming? A videographer is ${usd(FILMING_RATES.halfDay)} for a half day. What each one does and when you need both.`,
      title: "Video editor vs videographer: which role do you need?",
      description:
        "Already have footage? Choose an editor. Need filming on location? Choose a videographer. Compare the work, then find the right service.",
      eyebrow: "Role & Workflow Comparison",
      answer:
        "Hire a videographer when you need physical camera operation, lighting, audio capture, and on-location direction. Hire a video editor when you already have recorded raw footage and need narrative pacing, sound design, color grading, motion graphics, and platform-specific formatting.",
      proof: {
        href: "/portfolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Approved portfolio credits include location camera capture and full video editing. It is linked as a proof example; nothing published confirms dual-role scope on all projects.",
      },
      sections: [
        {
          // Definition first (round 2, 2026-10-14): autocomplete offers "what
          // does a videographer do" and "what does a video editor do"; the
          // page compared the two roles without ever defining either.
          heading: "What is a videographer?",
          paragraphs: [
            "A videographer is the person who films the video. They run the camera, set the light and record the sound where the story happens: your business, an event, an interview or a property. On most projects their part ends when the footage is shot and ready to edit.",
            "You need one when the footage does not exist yet, or when what you have is not good enough to publish. A video editor works after that point: they sort the footage, set the pace, mix the sound, correct the color and deliver a version for each platform. Many people do both, but they are two different jobs with different tools and different prices. If your footage is already shot, start with an editor. If it still has to be filmed, start with a videographer.",
          ],
        },
        {
          heading: "What does a videographer do on location?",
          paragraphs: [
            "Start with the footage. If your team already recorded the scenes, a [video editing service](/services/short-form-video-editor-miami) can shape them into finished videos. If the footage does not exist, you need someone to plan and capture it on location; see [video production in Fort Lauderdale](/services/video-production-fort-lauderdale). A project that needs both filming and a finished cut needs both kinds of work in its quote.",
            "A videographer is an on-location production specialist. Their responsibility centers on the physical environment: scouting locations, configuring camera sensors, selecting optical focal lengths, rigging three-point lighting setups, positioning wireless lavaliers or boom microphones to control room acoustics, and directing on-camera talent. A videographer solves physical challenges in real time, capturing high-quality raw footage that provides the necessary creative coverage for the story.",
          ],
        },
        {
          heading: "What does a video editor do in post-production?",
          paragraphs: [
            "A video editor is a post-production narrative architect. Working in a specialized studio workstation environment, an editor ingests raw footage, synchronizes multi-camera audio tracks, selects the most compelling takes, establishes narrative flow, cuts out hesitation, cleans background noise, balances dialogue levels to web standards (-14 to -16 LUFS), applies color grading transforms, animates on-screen typography, and formats deliverables for vertical feeds (9:16) and widescreen platforms (16:9).",
            "Tooling highlights the operational divide. A videographer deploys cinema cameras, prime lenses, gimbals, C-stands, softboxes, field monitors, and audio recorders. An editor utilizes high-performance editing systems, color-accurate displays, DaVinci Resolve Studio, Adobe Premiere Pro, After Effects, sound design libraries, and digital audio workstations.",
          ],
          bullets: [
            "Videographer: on-site physical camera capture, scene lighting, microphone rigging, and visual composition",
            "Video editor: post-production narrative structure, pacing, audio leveling, color grading, and motion graphics",
            "Production tools: cinema camera bodies, gimbals, LED panels vs color-calibrated monitors, NLE software, and DAWs",
            "Outcome focus: raw footage capture on set vs polished, platform-ready master videos",
          ],
        },
        {
          heading: "How much does a videographer charge per hour?",
          paragraphs: [
            `Esteban Moreno Media films ${filmingPriceText("en")}, and every shoot still gets a written quote before the date is booked. Editing is priced separately, per video or per project, so an hour of filming and the edit that follows are two lines on the quote.`,
            "Videographers typically bill using half-day (4 to 5 hours) or full-day (8 to 10 hours) day rates. These rates cover not only their time on set, but also capital depreciation on expensive camera packages, lighting gear, transport, and insurance. Adding extra shoot days or specialized crew members immediately scales on-location expenses.",
          ],
        },
        {
          // DM-25 (2026-10-14): autocomplete "videografo freelance", "busco
          // editor de video freelance" (co+mx+us); EN twin for parity.
          heading: "Should you hire a freelance videographer or a production company?",
          paragraphs: [
            `Hire a freelance videographer when one person can film what you need and you want to talk directly with whoever holds the camera; hire a production company when the shoot needs a crew, several cameras or someone running sound, lights and talent at the same time. Esteban Moreno Media is the freelance option: Esteban films ${filmingPriceText("en")}, and edits the footage himself, so the person who filmed is the person who cuts.`,
            `The trade-off is size. A freelancer suits interviews, a business's space, a product in use or a small event; a production company suits a commercial with actors, a multi-room conference or a set that needs a director and a producer. Ask both for the same written quote: hours on location, number of people, finished files and rounds of changes. Local Presence, the monthly plan with planning, filming at your business and the edit, starts from ${packageGuidePrice("presencia-local")} per month.`,
          ],
        },
        {
          heading: "How do video editors price their work?",
          paragraphs: [
            "Video editors generally price their work on a per-project basis, per-deliverable package (such as monthly social media retainers or batch packs), or hourly post-production rates. Because remote editing eliminates travel time and on-location crew overhead, it allows creative budgets to go directly into editing quality, sound design, and rapid revision turnarounds.",
            "For businesses that already record internal video using high-end smartphones (such as iPhone ProRes/Log) or in-house studio cameras, hiring a dedicated remote editor is significantly more cost-effective than hiring a full production crew. Review how supplied agency footage was shaped into a refined real estate cut in the [Homeowners portfolio project](/portfolio/homeowners) (and [Homeowners case study](/case-studies/homeowners)). To explore dedicated post-production packages, view our [short-form video editing services](/services/short-form-video-editor-miami), or check our [corporate event videographer in Miami](/services/corporate-event-videographer-miami) if you require selective local camera capture.",
          ],
          bullets: [
            "Day rates: videography budgets reflect shoot days, crew size, camera kits, and travel logistics",
            "Project packages: editing budgets reflect deliverable quantity, narrative complexity, and turnaround speed",
            "Remote efficiency: sending internally recorded footage to an editor eliminates recurring on-site filming fees",
          ],
        },
        {
          heading: "When should you hire an editor, a videographer, or both?",
          paragraphs: [
            "Evaluating your available assets and production goals clarifies the exact hiring path for your business.",
            "Hire ONLY a Video Editor when: You already possess recorded footage from previous events, interviews, webinars, customer testimonials, or smartphone recordings; you want to repurpose long-form videos into high-retention short-form clips; or you need animated graphics, captions, and professional color grading applied to existing assets.",
            "Hire ONLY a Videographer when: You have an internal video editor or creative agency team that needs high-quality raw footage captured at a conference, product launch, or executive interview in South Florida, but already handles post-production internally.",
            "Hire a Combined / Full Production Team when: You are launching a major commercial campaign, brand documentary, or high-stakes corporate explainer where script development, studio lighting, multi-mic audio capture, and post-production polish must be executed under a single unified creative direction. Learn more about our complete service offerings on our [services](/services) overview page.",
          ],
          bullets: [
            "Hire an editor: you have footage and need engaging, finished videos ready for distribution",
            "Hire a videographer: you have an editing pipeline and need on-location camera capture",
            "Hire full production: you need end-to-end concept development, filming, and post-production",
          ],
        },
        {
          heading: "For an event, do you need a videographer, an editor, or both?",
          paragraphs: [
            "Choose a videographer when the event has not happened and you need someone to capture the moments on site. Choose an editor when your team, venue, or another videographer will supply the footage and you need a finished recap, highlight, or vertical clips. Choose both only when one written scope names both the coverage window and the finished files. The published [Diana & Jack project](/portfolio/diana-jack) is a real event example: it was filmed and edited by Esteban in Boston, with a 20-minute film and a roughly 90-second highlight trailer. It is a wedding, not a Miami corporate-event case study, so it does not establish conference availability, venue access, or a standard event package. For a Miami event quote, start with the [corporate event videographer service](/services/corporate-event-videographer-miami); for supplied footage, use [short-form video editing](/services/short-form-video-editor-miami).",
          ],
        },
        {
          heading: "What decision brief should you write before requesting a quote?",
          paragraphs: [
            "Before asking for pricing, write down what already exists and what still needs to be created. If the footage already exists, the conversation can focus on editing style, deliverables, pacing, captions, sound, color, and the platform where the video will appear. If the footage does not exist, the conversation needs to cover location access, people on camera, schedule, lighting, audio capture, and whether local production is realistic for the project.",
            "A useful brief does not need to be long. It should separate editing inputs from filming inputs so the person reviewing the request can tell whether you need post-production, on-location capture, or both. That prevents a vague request like \"we need a video\" from turning into a quote that includes the wrong role.",
          ],
        },
        {
          heading: "What should an editing-first or filming-first request include?",
          paragraphs: [
            "For an editing-first request, send the current footage, the desired output length, target platform, reference style, required words or graphics, and one person responsible for feedback. For a filming request, add the location, date range, people or products involved, access limits, and whether your team already has a separate editor.",
          ],
          bullets: [
            "Editing-first: existing footage, target platform, aspect ratio, captions, graphics, music direction, and review contact",
            "Filming-first: location, schedule, access, people on camera, audio needs, shot list, and post-production plan",
            "Combined scope: creative direction, capture plan, editing deliverables, approval path, and any open questions",
          ],
        },
        {
          heading: "How does the state of your raw footage change the role you should hire?",
          paragraphs: [
            "The strongest signal is whether your raw footage is already usable. If you have clear audio, stable framing, enough angles, and footage that covers the story from beginning to end, a video editor can usually turn those assets into a finished piece without sending a camera team back into the field.",
            "If the available footage is missing essential moments, has unusable audio, lacks close-ups or establishing shots, or does not include the people and products the video needs to show, an editor can improve the material but cannot create true coverage that was never captured. That is when a videographer, or a combined production plan, becomes the more honest choice.",
          ],
        },
        {
          heading: "Why do partial assets make this boundary matter for business content?",
          paragraphs: [
            "For business content, this boundary matters because many projects start with partial assets: a phone recording from an event, a webinar replay, a few customer clips, or footage from a previous contractor. An editor-first workflow can work well when those assets need structure, captions, cleanup, and platform formatting. A videographer-first workflow fits when the business needs new images, controlled lighting, interviews, and intentional sound captured on location.",
          ],
          bullets: [
            "Good editor handoff: clear speech, stable shots, multiple angles, brand references, and enough footage to tell the story",
            "Weak editor handoff: distorted audio, missing scenes, unclear subject, no establishing shots, or footage that does not match the desired message",
            "Videographer need: new interviews, product demonstrations, venue coverage, controlled lighting, or on-camera direction",
          ],
        },
        {
          heading: "Which production pitfalls should you avoid, and how do you brief each role?",
          paragraphs: [
            "A frequent and expensive mistake in video marketing is relying on the assumption that filming flaws can easily be fixed in post-production. While modern digital tools can improve imperfect footage, severe audio reverberation, clipped microphone distortion, or out-of-focus subjects cannot be magically restored without sacrificing quality. Capturing clean source media on set protects the entire project.",
            "To get the best results from a videographer, prepare a detailed shot list, schedule timeline, location access permits, and lighting expectations. To get the best results from a video editor, provide brand guidelines, typography preferences, target aspect ratios, platform delivery deadlines, and reference links demonstrating the desired pacing and aesthetic style.",
            "Clarifying project deliverables and review points upfront ensures every party stays aligned. If you are planning an upcoming video project or need guidance on whether your existing footage is ready for post-production, reach out directly through our [contact](/contact) page.",
          ],
        },
      ],
      faqs: [
        {
          question: "Can a videographer also handle video editing?",
          answer:
            "Many solo videographers offer basic editing as part of a package, but specialized video editors typically provide deeper expertise in pacing, sound design, advanced color grading, and social retention optimization.",
        },
        {
          question: "Why is hiring a remote video editor often more cost-effective?",
          answer:
            "If your team can record footage internally with smartphones or cameras, hiring a remote editor eliminates recurring camera crew fees, travel costs, and on-location studio overhead.",
        },
        {
          question: "What equipment does a videographer bring compared to an editor's workstation?",
          answer:
            "A videographer brings cinema camera bodies, prime lenses, gimbals, lighting softboxes, and wireless microphone systems. An editor works on a high-performance computer with color-calibrated monitors and professional NLE software.",
        },
        {
          question: "How do I know if my existing footage is enough for editing?",
          answer:
            "Existing footage is usually enough when the speech is clear, the key moments are captured, the framing is stable, and there is enough coverage to tell the story. If important scenes, interviews, products, or clean audio are missing, you may need new videography before editing.",
        },
        {
          question: "Can a video editor fix poor audio or bad lighting from raw footage?",
          answer:
            "Editors can apply noise suppression, equalization, and basic exposure correction, but heavily distorted audio, muffled room echo, and severely underexposed footage cannot be fully repaired without visible quality loss.",
        },
        {
          question: "How do I decide between budgeting for a day rate or per-video editing?",
          answer:
            "Budget for a day rate when you need physical filming presence on location. Budget for per-video or monthly package pricing when you already have footage and need finished edits.",
        },
        {
          question: "What information should be included in a video editing brief?",
          answer:
            "Include your project goal, target audience, primary platform (vertical 9:16 or horizontal 16:9), must-include messages, brand assets (logos, fonts), and pacing reference examples.",
        },
      ],
    },
    es: {
      slug: "editor-de-video-vs-videografo",
      // 2026-12-14: twin of the English snippet rewrite (31 impressions, position 9.1, 0 clicks).
      metadataTitle: "Editor de video o videógrafo: a quién contratar",
      metaDescription: `¿Ya grabaste? Contrata un editor, desde ${usd(SHORT_FORM.perVideoFrom)} por video. ¿Falta grabar? Un videógrafo cuesta ${usd(FILMING_RATES.halfDay)} por medio día. Qué hace cada uno y cuándo necesitas ambos.`,
      title: "Editor de video vs videógrafo: ¿cuál rol necesitas?",
      description:
        "¿Ya tienes material grabado? Busca un editor. ¿Falta grabarlo? Busca un videógrafo. Compara los trabajos y elige el servicio adecuado.",
      eyebrow: "Comparación de Roles y Flujo",
      answer:
        "Contrata un videógrafo cuando requieras presencia física, operación de cámaras, iluminación y captura de audio en locación. Contrata un editor de video cuando ya dispongas de material grabado y necesites estructurar la narrativa, corrección de color, mezcla de sonido, ritmo dinámico y adaptación a formatos verticales u horizontales.",
      proof: {
        href: "/es/portafolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Los créditos aprobados del portafolio incluyen producción en locación y edición de video. Se enlaza como ejemplo publicado; nada publicado confirma alcance dual en todos los proyectos.",
      },
      sections: [
        {
          // Respuesta de definición primero (ronda 2, 2026-10-14): GSC 90d
          // "videografo que es" 13 impresiones en posición 53, la página está
          // "Crawled - currently not indexed" desde 2026-07-27 y el autocompletado
          // sugiere "que es un videografo y para que sirve".
          heading: "¿Qué es un videógrafo y para qué sirve?",
          paragraphs: [
            "Un videógrafo es la persona que graba el video. Opera la cámara, cuida la luz y capta el sonido en el lugar donde ocurre la historia: tu negocio, un evento, una entrevista o una propiedad. En la mayoría de los proyectos, su parte termina cuando el material queda grabado y listo para editar.",
            "Sirve cuando el material todavía no existe, o cuando el que tienes no tiene la calidad para publicarse. El editor de video trabaja después: ordena ese material, define el ritmo, mezcla el sonido, corrige el color y entrega una versión para cada red. Muchas personas hacen las dos cosas, pero son dos trabajos distintos, con herramientas y precios distintos. Si ya tienes el material grabado, empieza por un editor. Si falta grabarlo, empieza por un videógrafo.",
          ],
        },
        {
          heading: "¿Qué hace un videógrafo en el set de grabación?",
          paragraphs: [
            "Empieza por el material. Si tu equipo ya grabó las escenas, un [editor de video para redes](/es/editor-de-video-corto-para-redes-miami) puede convertirlas en piezas terminadas. Si el material aún no existe, necesitas planear y grabar en locación; mira la [producción de video en Fort Lauderdale](/es/produccion-de-video-fort-lauderdale). Antes de solicitar una grabación, revisa las [áreas de servicio de Esteban](/es/areas) e indica la ciudad del proyecto para consultar disponibilidad. Si necesitas grabación y edición, pide que ambas etapas aparezcan en la cotización.",
            "Un videógrafo es el especialista técnico y creativo en el set de grabación. Su labor se concentra en el mundo físico: evaluar la acústica del espacio, diseñar esquemas de iluminación de tres puntos, seleccionar distancias focales y lentes adecuados, calibrar la exposición y perfiles de color del sensor, colocar micrófonos de solapa o direccionales y dirigir a las personas frente a cámara. El videógrafo resuelve contingencias en tiempo real para garantizar tomas nítidas, estables y bien iluminadas.",
          ],
        },
        {
          heading: "¿Qué hace un editor de video en la postproducción?",
          paragraphs: [
            "Un editor de video es el arquitecto narrativo en la fase de postproducción. Desde una estación de trabajo optimizada, el editor organiza el material en bruto, sincroniza pistas de audio multipista, selecciona las mejores tomas, define el ritmo de corte, limpia ruidos de fondo, nivela el audio a estándares de distribución (-14 a -16 LUFS para redes sociales), realiza el etalonaje de color para dar coherencia visual, añade subtítulos dinámicos y anima gráficos en pantalla.",
            "El equipamiento define la diferencia operativa: el videógrafo utiliza cámaras de cine o mirrorless, estabilizadores (gimbals), trípodes pesados, paneles LED, grabadoras portátiles y modificadores de luz. El editor trabaja con procesadores de alto rendimiento, monitores calibrados con precisión de color, software como DaVinci Resolve Studio, Adobe Premiere Pro, After Effects y librerías de diseño sonoro.",
          ],
          bullets: [
            "Videógrafo: captura en locación, encuadre, iluminación, microfonía y composición visual en set",
            "Editor de video: montaje narrativo, ritmo, mezcla de audio, corrección de color y subtitulado dinámico",
            "Herramientas de rodaje: cuerpos de cámara, gimbals, ópticas y luces vs monitores calibrados y suites NLE",
            "Entregable: material bruto de alta calidad en set vs videos terminados y listos para publicar",
          ],
        },
        {
          heading: "¿Cuánto cobra un videógrafo por hora?",
          paragraphs: [
            `Esteban Moreno Media graba ${filmingPriceText("es")}, y cada grabación recibe una cotización por escrito antes de reservar la fecha. La edición se cobra aparte, por video o por proyecto, así que la hora de grabación y la edición que viene después son dos líneas distintas en la cotización.`,
            "Los videógrafos suelen cobrar mediante tarifas por media jornada (half-day, 4 a 5 horas) o jornada completa (full-day, 8 a 10 horas). Estas tarifas amortizan la inversión en equipos de cámara, iluminación, transporte, seguros y tiempo en set. Añadir días adicionales de rodaje o asistentes técnicos incrementa directamente el presupuesto del proyecto.",
          ],
        },
        {
          // DM-25 (2026-10-14): autocomplete x3-4 "videografo freelance",
          // "busco editor de video freelance" (co+mx+us).
          heading: "¿Videógrafo freelance o productora?",
          paragraphs: [
            `Contrata un videógrafo freelance cuando una sola persona puede grabar lo que necesitas y quieres hablar directo con quien opera la cámara; contrata una productora cuando la grabación necesita un equipo, varias cámaras o alguien a cargo del sonido, la luz y las personas al mismo tiempo. Esteban Moreno Media es la opción freelance: Esteban graba ${filmingPriceText("es")}, y edita él mismo el material, así que quien grabó es quien edita.`,
            `La diferencia está en el tamaño. Un freelance encaja con entrevistas, el espacio de un negocio, un producto en uso o un evento pequeño; una productora encaja con un comercial con actores, una conferencia en varias salas o un set que necesita director y productor. Pide a los dos la misma cotización por escrito: horas en locación, cuántas personas van, archivos finales y rondas de cambios. Presencia Local, el plan mensual con planificación, grabación en tu negocio y edición, parte desde ${packageGuidePrice("presencia-local")} al mes.`,
          ],
        },
        {
          heading: "¿Cómo cobran los editores de video su trabajo?",
          paragraphs: [
            "Los editores de video, en cambio, estructuran sus honorarios por proyecto cerrado, por paquete de piezas (como planes mensuales de contenido para redes sociales) o por horas de postproducción. Al no requerir traslados ni despliegue físico de equipo, la edición remota permite que el presupuesto se destine íntegramente al perfeccionamiento narrativo, la animación gráfica y entregas ágiles.",
            "Para empresas que ya capturan contenido con teléfonos de última generación (como iPhone en formato ProRes/Log) o cámaras propias, contratar un editor remoto especializado resulta considerablemente más rentable que coordinar grabaciones presenciales continuas. Revisa cómo se transformó el material suministrado por agencia en el [proyecto Homeowners](/es/portafolio/homeowners) (y su [caso de estudio](/es/casos-de-estudio/homeowners)). Si ya tienes clips para redes en Broward, consulta el servicio de [edición de Reels en Fort Lauderdale](/es/editor-de-reels-fort-lauderdale). Para grabación presencial, revisa [producción de video en Fort Lauderdale](/es/produccion-de-video-fort-lauderdale).",
          ],
          bullets: [
            "Tarifas de videografía: basadas en días de rodaje, volumen de equipo técnico, asistentes y traslados",
            "Tarifas de edición: basadas en cantidad de entregables, complejidad de postproducción y tiempos de entrega",
            "Eficiencia remota: delegar la postproducción de material propio reduce drásticamente el costo recurrente",
          ],
        },
        {
          heading: "¿Cuándo contratar solo videógrafo, solo editor o producción integral?",
          paragraphs: [
            "Para elegir el perfil adecuado según las necesidades de tu empresa, evalúa los siguientes escenarios prácticos:",
            "Contrata SOLO a un Editor de Video cuando: Ya tienes grabaciones de conferencias, webinars, entrevistas de podcast, eventos pasados o videos grabados internamente con smartphone; necesitas transformar videos largos en clips verticales de alto impacto; o buscas mejorar la calidad de piezas existentes con subtítulos, música licenciada y color.",
            "Contrata SOLO a un Videógrafo cuando: Tu empresa o agencia ya cuenta con un equipo interno de edición y solo requiere la cobertura técnica de un evento corporativo, convención en Miami o Fort Lauderdale, recorrido arquitectónico o lanzamiento de producto.",
            "Contrata una Producción Integral cuando: Deseas desarrollar un comercial de marca, video institucional o campaña publicitaria desde cero, donde el guion, la iluminación escénica, el audio profesional y el acabado final de postproducción deben responder a una dirección creativa unificada. Conoce todas nuestras áreas de trabajo en la página general de [servicios](/es/servicios).",
          ],
          bullets: [
            "Solo editor: dispones de material grabado y requieres piezas terminadas con alto ritmo y acabado profesional",
            "Solo videógrafo: tienes capacidad de postproducción interna y requieres captura en sitio en South Florida",
            "Producción integral: requieres conceptualización, grabación profesional en locación y postproducción completa",
          ],
        },
        {
          heading: "Para un evento, ¿necesitas videógrafo, editor o ambos?",
          paragraphs: [
            "Elige un videógrafo cuando el evento aún no sucede y necesitas que alguien capture los momentos en el lugar. Elige un editor cuando tu equipo, el lugar u otro videógrafo entregará el material y necesitas un resumen, un highlight o clips verticales terminados. Elige ambos solo cuando una cotización por escrito separa las horas de cobertura y los archivos finales. El proyecto publicado [Diana & Jack](/es/portafolio/diana-jack) es una referencia real: Esteban lo grabó y editó en Boston, con una película de 20 minutos y un tráiler de alrededor de minuto y medio. Es una boda, no un caso de evento corporativo en Miami; no demuestra disponibilidad para conferencias, acceso a un lugar ni un paquete estándar. Para cotizar un evento en Miami, revisa [video para eventos corporativos](/es/videografo-para-eventos-corporativos-miami); si ya tienes el material, revisa [edición de video corto](/es/editor-de-video-corto-para-redes-miami).",
          ],
        },
        {
          heading: "¿Qué brief sencillo conviene escribir antes de pedir una cotización?",
          paragraphs: [
            "Antes de pedir precio, escribe qué material ya existe y qué falta crear. Si el material ya está grabado, la conversación puede concentrarse en estilo de edición, entregables, ritmo, subtítulos, sonido, color y plataforma de publicación. Si el material no existe, la conversación debe cubrir acceso a la locación, personas en cámara, fechas, iluminación, captura de audio y si la producción local es realista para ese proyecto.",
            "Un brief útil no tiene que ser largo. Debe separar los insumos de edición de los insumos de grabación para que quien revise la solicitud entienda si necesitas postproducción, captura en locación o ambas cosas. Así una petición general como \"necesitamos un video\" no termina en una cotización basada en el rol equivocado.",
          ],
        },
        {
          heading: "¿Qué debe incluir una solicitud de edición o de grabación?",
          paragraphs: [
            "Para una solicitud de edición, envía el material actual, duración deseada, plataforma, estilo de referencia, textos o gráficos obligatorios y una persona responsable de consolidar comentarios. Para una solicitud de grabación, agrega locación, rango de fechas, personas o productos involucrados, límites de acceso y si tu equipo ya cuenta con editor aparte.",
          ],
          bullets: [
            "Primero edición: material existente, plataforma, formato, subtítulos, gráficos, música y contacto de revisión",
            "Primero grabación: locación, agenda, acceso, personas en cámara, audio, lista de tomas y plan de postproducción",
            "Alcance combinado: dirección creativa, plan de captura, entregables de edición, ruta de aprobación y preguntas abiertas",
          ],
        },
        {
          heading: "¿Qué errores de planificación evitar y cómo preparar el brief para cada profesional?",
          paragraphs: [
            "Uno de los errores más costosos en la producción audiovisual es confiar en que cualquier fallo en la grabación se puede corregir durante la postproducción. Aunque las herramientas digitales permiten estabilizar tomas o atenuar ruidos menores, un audio con distorsión severa, exceso de reverberación o un rostro desenfocado no pueden repararse sin una pérdida evidente de calidad.",
            "Para trabajar eficazmente con un videógrafo, prepara una lista de tomas requeridas (shot list), el cronograma del día, la locación confirmada y referencias visuales del estilo de encuadre. Para un editor de video, proporciona las fuentes tipográficas de marca, logotipos en vector, especificaciones de formato y ejemplos de ritmo que reflejen el tono deseado.",
            "Establecer con claridad el alcance técnico y las fases de revisión desde el inicio garantiza una colaboración productiva. Si estás planificando una producción o deseas evaluar si tu material actual está listo para postproducción, escríbenos directamente a través de nuestra página de [contacto](/es/contacto).",
          ],
        },
      ],
      faqs: [
        {
          question: "¿Puede un videógrafo encargarse también de la edición del video?",
          answer:
            "Muchos videógrafos ofrecen edición básica en sus paquetes, pero un editor de video dedicado aporta mayor profundidad en ritmo narrativo, mezcla de audio, etalonaje de color avanzado y optimización para retención en redes sociales.",
        },
        {
          question: "¿Por qué resulta más rentable contratar un editor remoto si ya grabamos nuestro material?",
          answer:
            "Si tu equipo puede grabar internamente con smartphones o cámaras propias, contratar un editor remoto elimina los costos recurrentes de despliegue de equipo técnico en set, traslados y jornadas de rodaje.",
        },
        {
          question: "¿Qué herramientas y equipos utiliza cada profesional?",
          answer:
            "El videógrafo utiliza cámaras de cine o mirrorless, ópticas, estabilizadores, luces y microfonía en set. El editor trabaja en estaciones de alto rendimiento con monitores calibrados y software profesional de edición y postproducción.",
        },
        {
          question: "¿Puede un editor de video corregir problemas de iluminación o audio deficiente grabados con smartphone?",
          answer:
            "El editor puede realizar ajustes de exposición y reducción de ruido, pero audios con distorsión grave o tomas desenfocadas en origen no pueden corregirse completamente sin comprometer la calidad visual.",
        },
        {
          question: "¿Cómo decidir si presupuestar por jornada de grabación o por pieza editada?",
          answer:
            "Presupuesta por jornada cuando requieras presencia física y captura técnica en locación. Presupuesta por paquete o pieza editada cuando ya dispongas de material y necesites entregables finales listos para publicar.",
        },
        {
          question: "¿Qué datos debe contener el brief para un editor de video?",
          answer:
            "Debe incluir la meta del video, la plataforma de publicación (formato 9:16 o 16:9), los mensajes o llamados a la acción obligatorios, recursos de marca (logos, fuentes) y enlaces de referencia con el estilo y ritmo deseados.",
        },
      ],
    },
  },
  {
    id: "remote-vs-local-editing-guide",
    en: {
      slug: "remote-vs-local-video-editing",
      metadataTitle: "Remote vs Local Video Editing",
      title: "Remote video editing vs local production studio",
      description:
        "Compare remote video post-production turnaround, pricing flexibility, and collaboration workflows against local production agencies.",
      eyebrow: "Production Model Comparison",
      answer:
        "Remote video editing provides faster turnaround and global flexibility using cloud asset transfer, while local studios offer physical presence and local set builds.",
      proof: {
        href: "/portfolio/ml-colombia",
        title: "ML Colombia",
        description:
          "Approved portfolio credits include remote video post-production for social content. It is linked as a proof example; nothing published confirms identical turnarounds for every scope.",
      },
      sections: [
        {
          heading: "Why can remote editing remove studio overhead?",
          paragraphs: [
            "Modern post-production no longer requires booking time in an expensive edit suite. By using high-speed cloud storage links and collaborative asset transfer tools (such as Dropbox, Frame.io, Google Drive, or MASV), footage handoff happens asynchronously without physical media transit delays.",
            "Eliminating the physical edit suite removes overhead costs associated with commercial studio real estate and equipment maintenance. This allows creative budgets to focus directly on narrative craft, audio mastering, color grading, and rapid revision turnarounds. Explore how remote workflows support dynamic content on our [short-form video editing services](/services/short-form-video-editor-miami) page, or learn how to transfer raw files efficiently in our guide on [how to send large video files to an editor](/guides/fastest-way-to-send-large-video-files-to-editor).",
          ],
          bullets: [
            "Asynchronous handoff: footage transfers directly via cloud platforms without shipping physical drives",
            "Lower overhead: project budgets focus on editing craft rather than facility rental fees",
            "Rapid revision rounds: version stacking and timecode notes reduce feedback cycles",
          ],
        },
        {
          heading: "How do project-based post-production and studio day rates compare?",
          paragraphs: [
            "Understanding how local production facilities bill compared to dedicated remote editors helps marketing teams allocate creative spend predictably.",
            "Local production houses typically quote full-service day rates or half-day studio minimums to cover studio floor space, lighting grids, camera packages, and on-site engineering staff. These costs are essential when building physical sets or filming multi-camera live segments, but add unnecessary overhead when working purely with existing footage.",
            "Remote post-production is structured around per-deliverable packages, batch content retainers, or scoped project milestones. For businesses with in-house recorded assets or smartphone footage, remote editing delivers maximum cost efficiency. See how supplied agency assets were structured into a clean real estate edit in the [Homeowners portfolio project](/portfolio/homeowners) (and [Homeowners case study](/case-studies/homeowners)), or review our full range of [video production and editing services](/services).",
          ],
          bullets: [
            "Studio day rates: cover camera packages, physical sets, lighting grids, and on-site crew",
            "Remote project packages: focused exclusively on editing assembly, sound design, and color grading",
            "Flexible scaling: expand or contract editing volume month-to-month without facility commitments",
          ],
        },
        {
          heading: "Which collaboration tools and review workflows suit remote teams?",
          paragraphs: [
            "Effective remote post-production relies on standardized project handoff protocols and precision review platforms.",
            "Using timecode-accurate review tools (like Frame.io or Vimeo Review), marketing managers and creative directors can pause at any frame, draw annotations, and leave contextual notes directly on the timeline. This eliminates ambiguous email chains and ensures revision requests are addressed accurately in the next cut.",
            "For teams capturing high-resolution 4K or 6K footage, an offline proxy pipeline allows editors to cut lightweight files smoothly while raw masters stay secure. To align project scope before starting, consult our guide on [how to write a video brief](/guides/write-a-useful-video-brief) or review the distinction between camera capture and post-production in [video editor vs videographer](/guides/video-editor-vs-videographer).",
          ],
          bullets: [
            "Timecode-linked feedback: leave precise frame-by-frame annotations directly on video drafts",
            "Proxy editing pipelines: edit high-resolution camera media remotely without playback lag",
            "Centralized asset management: maintain organized project bins, graphic assets, and audio stems in shared cloud storage",
          ],
        },
        {
          heading: "When is a local studio required, and when does remote editing fit?",
          paragraphs: [
            "Choosing between a local production studio and a remote editor depends on whether your project requires on-location filming or post-production assembly.",
            "Choose a Local Production Studio when: You need to film on a physical soundstage, require custom lighting sets or cyclorama walls, or need in-person directing for multi-talent commercial shoots in South Florida.",
            "Choose Remote Video Editing when: You already have recorded footage from past events, webinars, customer interviews, or smartphone video; you need consistent social media content repurposing; or your team needs rapid turnaround on motion graphics, captions, and color grading. If you are assessing project requirements, start with our [video strategy assessment](/assessment) or reach out directly through our [contact](/contact) page.",
          ],
          bullets: [
            "Local studio: physical filming, custom set builds, in-person talent directing, and on-location camera crew",
            "Remote editor: post-production assembly, footage repurposing, sound design, color balancing, and motion graphics",
            "Hybrid model: local camera capture combined with remote post-production for maximum agility",
          ],
        },
      ],
      faqs: [
        {
          question: "How does remote video editing compare in quality to an in-person studio session?",
          answer:
            "Remote editing uses the same professional non-linear editors (DaVinci Resolve, Premiere Pro), color grading tools, and audio mixing workflows as traditional post houses. Timecode-accurate review tools ensure direct creative control without requiring physical studio attendance.",
        },
        {
          question: "What is the best way to send large camera files to a remote editor?",
          answer:
            "For files under 100 GB, accelerated cloud platforms like MASV, Google Drive, or Frame.io provide fast transfers. For multi-terabyte raw camera archives, generating lightweight 1080p ProRes or DNxHR proxies allows immediate remote editing while raw files remain local.",
        },
        {
          question: "Can a remote video editor handle color correction and audio mastering?",
          answer:
            "Yes. Professional remote post-production includes multi-node color balancing, scene-to-scene matching, vocal equalization, ambient noise reduction, and loudness compliance for web and broadcast specifications.",
        },
        {
          question: "When does a business need a local production crew instead of remote editing?",
          answer:
            "A local production crew or studio is necessary when new camera footage must be recorded on location, requiring specialized cinema equipment, set lighting, or on-camera talent direction. Once footage is captured, editing can be performed remotely.",
        },
      ],
    },
    es: {
      slug: "edicion-remota-vs-estudio-local",
      metadataTitle: "Edición Remota vs Estudio Local",
      title: "Edición remota de video vs estudio de producción local",
      description:
        "Compara tiempos de entrega, flexibilidad de precios y colaboración de postproducción remota frente a agencias locales de producción.",
      eyebrow: "Comparación de Modelos",
      answer:
        "La edición remota de video ofrece entregas más rápidas y flexibilidad mediante transferencia en la nube, mientras que el estudio local ofrece presencia física en set.",
      proof: {
        href: "/es/portafolio/ml-colombia",
        title: "ML Colombia",
        description:
          "Los créditos aprobados del portafolio incluyen postproducción remota de video para redes. Se enlaza como ejemplo publicado; nada publicado confirma tiempos idénticos para todo alcance.",
      },
      sections: [
        {
          heading: "¿Por qué la edición remota puede reducir costos fijos?",
          paragraphs: [
            "La postproducción moderna no requiere reservar horas en una sala de edición física. Mediante enlaces de almacenamiento en la nube y herramientas de transferencia colaborativa (como Dropbox, Frame.io, Google Drive o MASV), la entrega del material se realiza de forma asíncrona y sin demoras de traslado de discos.",
            "Prescindir de un estudio físico elimina costos fijos de instalaciones y mantenimiento de equipos. Esto permite canalizar el presupuesto directamente hacia la calidad narrativa, la masterización de audio, la corrección de color y revisiones ágiles. Explora nuestros [servicios de edición de video corto para redes en Miami](/es/editor-de-video-corto-para-redes-miami) o aprende a enviar archivos pesados en nuestra guía sobre [cómo enviar archivos pesados de video para edición](/es/guias/como-enviar-archivos-pesados-de-video-para-edicion).",
          ],
          bullets: [
            "Entrega asíncrona: el material se transfiere en la nube sin envíos físicos de discos",
            "Menor costo fijo: el presupuesto se invierte en edición y acabado en lugar de alquiler de instalaciones",
            "Rondas de revisión ágiles: control de versiones y notas con código de tiempo reducen los ciclos de retroalimentación",
          ],
        },
        {
          heading: "¿Cómo se comparan los paquetes de edición y las tarifas por jornada de estudio?",
          paragraphs: [
            "Conocer la diferencia entre la facturación de una productora tradicional y un servicio de edición remota permite optimizar los recursos creativos de tu empresa.",
            "Los estudios locales suelen cobrar tarifas por jornada completa o media jornada para cubrir el espacio físico, los esquemas de iluminación en set, las cámaras de cine y el personal técnico en locación. Estos costos son indispensables para rodajes complejos, pero resultan redundantes cuando solo se requiere editar material ya grabado.",
            "La postproducción remota se estructura en paquetes por entregable, planes mensuales o proyectos con alcance definido. Para empresas que generan grabaciones internas o contenido con smartphone, la edición remota maximiza el rendimiento del presupuesto. Conoce cómo transformamos material de agencia en una pieza inmobiliaria dinámica en el [proyecto Homeowners](/es/portafolio/homeowners) (y su [caso de estudio](/es/casos-de-estudio/homeowners)), o consulta nuestra visión general de [servicios](/es/servicios).",
          ],
          bullets: [
            "Jornada de estudio local: cubre equipos de filmación, escenografía, iluminación y personal en set",
            "Paquetes de edición remota: enfocados exclusivamente en montaje narrativo, diseño sonoro y colorimetría",
            "Escalabilidad flexible: ajusta el volumen de edición mes a mes sin compromisos de espacio físico",
          ],
        },
        {
          heading: "¿Qué herramientas y flujos de revisión sirven a equipos remotos?",
          paragraphs: [
            "Una postproducción remota eficiente depende de protocolos claros de entrega de archivos y plataformas de revisión precisa.",
            "A través de plataformas de revisión con código de tiempo (como Frame.io o Vimeo Review), directores creativos y responsables de marketing pueden pausar en cualquier fotograma, dibujar anotaciones y dejar comentarios exactos sobre la línea de tiempo. Esto evita cadenas interminables de correos y asegura que cada ajuste se aplique con exactitud en la siguiente versión.",
            "Para proyectos filmados en 4K o 6K, el flujo de trabajo con proxies permite editar archivos ligeros con total fluidez mientras los archivos originales se conservan intactos. Para definir el alcance de tu proyecto, consulta nuestra guía sobre [cómo escribir un brief de video](/es/guias/como-escribir-un-brief-util-de-video) o revisa las diferencias de roles en [editor de video vs videógrafo](/es/guias/editor-de-video-vs-videografo).",
          ],
          bullets: [
            "Comentarios con código de tiempo: anotaciones exactas fotograma a fotograma sobre el borrador de video",
            "Flujo de trabajo con proxies: edición fluida de tomas en alta resolución sin sobrecargar el almacenamiento",
            "Gestión centralizada de recursos: carpetas compartidas con logotipos, elementos gráficos y pistas de audio",
          ],
        },
        {
          heading: "¿Cuándo se necesita un estudio local y cuándo conviene la edición remota?",
          paragraphs: [
            "La elección entre contratar un estudio local o un editor remoto depende de si tu proyecto requiere filmación presencial o trabajo de postproducción sobre material existente.",
            "Contrata un Estudio Local cuando: Necesitas rodar en un set insonorizado o ciclorama, requieres iluminación compleja de estudio o precisas dirección presencial de actores o ponentes en el sur de Florida.",
            "Contrata Edición Remota cuando: Ya dispones de grabaciones de eventos, webinars, entrevistas o videos grabados con smartphone; necesitas transformar videos largos en clips para redes sociales; o buscas agilidad en subtitulado, ritmo y balance de color. Si deseas evaluar las necesidades de tu proyecto, completa nuestra [evaluación de estrategia de video](/es/evaluacion) o escríbenos a través de nuestra página de [contacto](/es/contacto).",
          ],
          bullets: [
            "Estudio local: rodaje en set, escenografía física, dirección presencial y equipo de cámara en locación",
            "Editor remoto: montaje de postproducción, reutilización de grabaciones, diseño de sonido y motion graphics",
            "Modelo híbrido: filmación local combinada con postproducción remota para máxima agilidad operativa",
          ],
        },
      ],
      faqs: [
        {
          question: "¿La calidad de la edición remota de video es equivalente a la de un estudio presencial?",
          answer:
            "Sí. La postproducción remota utiliza los mismos programas profesionales (DaVinci Resolve, Premiere Pro), monitores calibrados y herramientas de masterización de audio que un estudio físico. Las plataformas de revisión con código de tiempo permiten ajustar cada corte con total precisión.",
        },
        {
          question: "¿Cuál es la forma más rápida de transferir material pesado a un editor remoto?",
          answer:
            "Para carpetas de hasta 100 GB, plataformas de transferencia acelerada en la nube como MASV, Google Drive o Frame.io son ideales. Para proyectos multiterabyte, generar proxies ligeros en 1080p ProRes o DNxHR permite editar de inmediato sin demoras de subida.",
        },
        {
          question: "¿Un editor de video remoto incluye corrección de color y mezcla de sonido?",
          answer:
            "Sí. El servicio de postproducción remota abarca balance de color, concordancia entre tomas, ecualización de voces, reducción de ruido de fondo y ajuste de niveles de volumen para plataformas digitales.",
        },
        {
          question: "¿Cuándo es indispensable contratar una productora local en lugar de edición remota?",
          answer:
            "Es indispensable cuando se necesita filmar material nuevo en una locación específica con equipos de iluminación, cámaras de cine o dirección presencial de personas. Una vez grabado el material, la postproducción puede realizarse de forma remota.",
        },
      ],
    },
  },
  {
    id: "corporate-video-cost-guide",
    en: {
      slug: "corporate-video-production-cost-miami",
      metadataTitle: "Miami Corporate Video Cost Guide",
      title: "Miami corporate video production cost: what to budget and compare",
      description:
        "Learn what a Miami corporate video quote needs to cover, from filming and editing to deliverables and review terms, before you compare budgets.",
      eyebrow: "Video Pricing Guide",
      answer: `Corporate video production in Miami does not have one all-in price: the quote depends on the filming scope, number of finished videos, and post-production work. Esteban's Local Presence offer starts from ${packageGuidePrice("presencia-local")} per month, but that is a filming starting price—not a complete corporate-video price: editing, deliverables, review terms, and usage need a project-specific written quote.`,
      proof: {
        href: "/portfolio/healthy-smile",
        title: "Healthy Smile Miami",
        description:
          "The published project credits Esteban with on-location video, sound, editing, and delivery for a Miami dental clinic on assignment with 300 Bees. Nothing published confirms an identical price, process, or crew for another project.",
      },
      sections: [
        {
          // DM-1 (2026-10-14): GSC "video production miami cost" 8 imp @27.4
          // on this guide; the answer now opens the page as its own H2.
          heading: "How much does video production cost in Miami?",
          paragraphs: [
            `Video production in Miami with Esteban Moreno Media starts from ${packageGuidePrice("presencia-local")} per month on the Local Presence package, with planning, filming and the edit for one business. Shorter shoots are billed by time: filming is ${filmingPriceText("en")}. Editing is priced per video, from ${usd(SHORT_FORM.perVideoFrom)} for a short social video on the Starter package, and a corporate or explainer edit falls in the calculator's corporate band, ${usd(PRICING_BANDS.corporate.baseMin)}–${usd(PRICING_BANDS.corporate.baseMax)}.`,
            `Those bands were checked against a published market range of ${usd(PRICING_BANDS.corporate.marketMin)}–${usd(PRICING_BANDS.corporate.marketMax)} for a medium or explainer project, and they are deliberately not full-crew production-company rates, which assume a director, a producer and several operators. Every project gets a written quote that separates filming time, the number of finished videos and the rounds of changes, so two quotes can be compared line by line rather than by total.`,
          ],
        },
        {
          heading: "Which corporate video and production approach do you need?",
          paragraphs: [
            "A recruiting film, customer story, service explainer, event recap, and batch of short social edits solve different problems. Define the audience, desired action, distribution channels, and useful shelf life before discussing cameras or edit length.",
            "Esteban Moreno Media does not publish a universal fixed package for corporate video. The written quote should define the project-specific scope, deliverables, timing, review terms, and responsibilities.",
            "If your team already has usable footage, [remote video editing](/services/hire-remote-video-editor) may be the clearest scope. If the message depends on interviews, controlled sound, or consistent visual coverage, [on-location video production](/services/video-production-fort-lauderdale) may be appropriate. A hybrid scope can combine a focused shoot with multiple edits for different channels.",
            "The right choice depends on the footage and business goal—not on a generic promise that one workflow is always cheaper or faster.",
          ],
          bullets: [
            "Who needs to watch, and what should they understand or do next?",
            "Where will the video live: website, sales deck, YouTube, paid media, or social?",
            "Is this one flagship asset, a reusable content library, or both?",
          ],
        },
        {
          heading: "When should an event use a separate corporate-event scope?",
          paragraphs: [
            "For a conference, launch, or company gathering where the coverage window and final recap both matter, see [corporate event videography in Miami](/services/corporate-event-videographer-miami). That page helps define the event scope before a written quote; it does not promise a fixed event package.",
          ],
        },
        {
          heading: "Which scope details should you send for a comparable quote?",
          paragraphs: [
            "The largest differences usually come from what must happen before the edit begins and how many finished versions the project needs. A quote is easier to evaluate when every assumption is written down. [Local Presence](/pricing/local-presence) starts at a production-day price; it is not an all-in corporate-video quote.",
            "A short, concrete brief reduces assumptions and makes competing estimates easier to compare. Include what is known and label what still needs recommendation.",
          ],
          bullets: [
            "Pre-production: brief, concept, script, interview prompts, schedule, and location planning.",
            "Capture: shoot time, locations, camera and audio needs, talent, travel, and any permits supplied by the client or production team.",
            "Post-production: footage volume, story edit, sound cleanup, color work, graphics, captions, licensed assets, and review rounds.",
            "Delivery: master length, cutdowns, aspect ratios, languages, file formats, deadlines, and usage requirements.",
            "Business goal, audience, intended call to action, and target channels.",
            "Existing footage or assets, filming location, people on camera, and preferred dates.",
            "Requested master video, cutdowns, captions, language versions, and file formats.",
            "Reference links, approval owner, deadline, and any must-use brand or legal language.",
          ],
        },
        {
          heading: "How can you compare exclusions and published work?",
          paragraphs: [
            "Check whether each proposal includes pre-production, capture, editing, audio, graphics, captions, revisions, travel, licensed assets, and final versions. Ask what triggers a change order and who owns each input.",
            "Then review published work whose credited scope resembles yours. For example, the [Healthy Smile Miami dental clinic project](/portfolio/healthy-smile) (detailed in the [Healthy Smile case study](/case-studies/healthy-smile)) proves on-location video, audio, and editing execution in South Florida. A portfolio page can prove the kind of work performed; it cannot prove an unpublished price, result, or identical process for your project.",
          ],
        },
      ],
      faqs: [
        { question: "Does Esteban Moreno Media publish fixed corporate video packages?", answer: "No universal package is published. Scope, deliverables, timing, review terms, and responsibilities are defined for each project in the quote." },
        { question: "Can two corporate video quotes with the same shoot day have different totals?", answer: "Yes. The filming day is only one part of the scope. The number of finished versions, footage volume, editing, sound, graphics, captions, review rounds, and delivery requirements can change what is included." },
        { question: "Can I hire Esteban only to edit footage my team recorded?", answer: "Remote editing can be scoped when you already have usable footage. Share the original files, goal, references, required versions, and deadline so the material can be assessed." },
        { question: "What makes a corporate video quote increase?", answer: "Additional locations or capture needs, larger footage volumes, complex story or graphics work, multiple languages or formats, licensed assets, tight timing, and more review cycles can all change scope." },
        { question: "Do I need a full brief before asking for a corporate video quote?", answer: "No. Send what you know: the business goal, audience, channels, existing footage or assets, location, requested deliverables, references, approval owner, and target date. Unknowns can be marked for recommendation." },
        { question: "What should I send before asking for a quote?", answer: "Send the business goal, audience, channels, existing assets, location, desired deliverables, references, approval owner, and target date. Unknowns can be marked for recommendation." },
      ],
    },
    es: {
      slug: "cuanto-cuesta-la-produccion-de-video-corporativo-miami",
      metadataTitle: "Video Corporativo Costo Miami Guía",
      title: "¿Cuánto cuesta la producción de video corporativo en Miami?",
      description:
        "Guía de costos, presupuestos y factores de alcance para la producción y edición de video corporativo en Miami.",
      eyebrow: "Guía de Precios",
      answer: `Presencia Local de Esteban parte desde ${packageGuidePrice("presencia-local")} al mes. Es un precio inicial de grabación, no el precio completo de un video corporativo: edición, entregables, revisiones y uso necesitan una cotización escrita para el proyecto.`,
      proof: {
        href: "/es/portafolio/healthy-smile",
        title: "Healthy Smile Miami",
        description:
          "El proyecto publicado acredita a Esteban por video y sonido en locación, edición y entrega para un consultorio dental de Miami por encargo de 300 Bees. Nada publicado confirma un precio, proceso o equipo idéntico para otro proyecto.",
      },
      sections: [
        {
          // DM-1 (2026-10-14): ES twin of the answer-first price H2.
          heading: "¿Cuánto cuesta la producción de video en Miami?",
          paragraphs: [
            `La producción de video en Miami con Esteban Moreno Media parte desde ${packageGuidePrice("presencia-local")} al mes con el paquete Presencia Local, con planificación, grabación y edición para un negocio. Las grabaciones más cortas se cobran por tiempo: la grabación va ${filmingPriceText("es")}. La edición se cobra por video, desde ${usd(SHORT_FORM.perVideoFrom)} por un video corto para redes con el paquete Arranque, y una edición corporativa o explicativa entra en el rango corporativo de la calculadora, de ${usd(PRICING_BANDS.corporate.baseMin)} a ${usd(PRICING_BANDS.corporate.baseMax)}.`,
            `Esos rangos se compararon con un rango publicado del mercado de ${usd(PRICING_BANDS.corporate.marketMin)} a ${usd(PRICING_BANDS.corporate.marketMax)} por un proyecto mediano o explicativo, y a propósito no son tarifas de una productora con equipo completo, que suponen director, productor y varios operadores. Cada proyecto recibe una cotización por escrito que separa el tiempo de grabación, la cantidad de videos terminados y las rondas de cambios, así dos cotizaciones se comparan línea por línea y no solo por el total.`,
          ],
        },
        {
          heading: "¿Qué video corporativo y tipo de producción necesitas?",
          paragraphs: [
            "Un video de reclutamiento, testimonio, explicación de servicio, resumen de evento y lote de piezas sociales resuelven problemas distintos. Define audiencia, acción deseada, canales y vida útil antes de hablar de cámaras o duración.",
            "Esteban Moreno Media no publica un paquete fijo universal. La cotización escrita debe definir alcance, entregables, plazos, revisiones y responsabilidades para ese proyecto.",
            "Si tu equipo ya tiene material usable, la [edición de video a distancia](/es/editor-de-video-miami) puede ser el alcance más claro. Si el mensaje depende de entrevistas, sonido controlado o cobertura visual consistente, puede convenir [producción en locación](/es/produccion-de-video-fort-lauderdale). Un alcance híbrido combina una grabación enfocada con varias ediciones.",
            "La elección depende del material y la meta; no de una promesa genérica de que un flujo siempre será más barato o rápido.",
          ],
          bullets: [
            "Quién verá el video y qué debe entender o hacer.",
            "Dónde se publicará: web, ventas, YouTube, pauta o redes.",
            "Si necesitas una pieza principal, una biblioteca reutilizable o ambas.",
          ],
        },
        {
          heading: "¿Qué detalles debes enviar para comparar cotizaciones?",
          paragraphs: [
            "Las diferencias principales suelen venir de lo que debe ocurrir antes de editar y de cuántas versiones finales necesita el proyecto. Cada supuesto debe quedar por escrito. [Presencia Local](/es/precios/presencia-local) parte desde un precio mensual publicado; no es una cotización completa para un video corporativo.",
            "Un brief corto y concreto reduce supuestos. Incluye lo conocido y marca lo que todavía necesita recomendación.",
          ],
          bullets: [
            "Preproducción: brief, concepto, guion, preguntas, agenda y locación.",
            "Grabación: tiempo, locaciones, cámara, sonido, talento, traslados y permisos.",
            "Postproducción: volumen de material, narrativa, audio, color, gráficos, subtítulos, licencias y revisiones.",
            "Entrega: duración, recortes, formatos, idiomas, archivos, fechas y uso.",
            "Meta, audiencia, llamada a la acción y canales.",
            "Material existente, locación, personas en cámara y fechas preferidas.",
            "Video principal, recortes, subtítulos, idiomas y formatos.",
            "Referencias, responsable de aprobación, fecha objetivo y lenguaje obligatorio.",
          ],
        },
        { heading: "¿Cómo comparas lo que no está incluido y los trabajos publicados?", paragraphs: ["Revisa si cada propuesta incluye preproducción, grabación, edición, audio, gráficos, subtítulos, revisiones, traslados, licencias y versiones finales. Pregunta qué genera un cambio de alcance.", "Después revisa trabajos publicados con créditos similares. Por ejemplo, el [proyecto Healthy Smile Miami](/es/portafolio/healthy-smile) (y su [caso de estudio](/es/casos-de-estudio/healthy-smile)) acredita grabación en locación, captura de sonido y edición en South Florida. El portafolio demuestra el tipo de trabajo realizado; no un precio o resultado no publicado."] },
      ],
      faqs: [
        { question: "¿Esteban Moreno Media publica paquetes fijos de video corporativo?", answer: "No hay un paquete universal publicado. El alcance, los entregables, los plazos, las revisiones y las responsabilidades se definen en cada cotización." },
        { question: "¿Puedo contratar solamente la edición del material de mi equipo?", answer: "La edición remota puede cotizarse si ya existe material usable. Comparte archivos originales, meta, referencias, versiones necesarias y fecha objetivo." },
        { question: "¿Qué puede aumentar el alcance de una cotización?", answer: "Más locaciones o necesidades de grabación, mayor volumen de material, narrativa o gráficos complejos, varios idiomas o formatos, licencias, plazos ajustados y más ciclos de revisión." },
        { question: "¿Qué debo enviar para pedir una cotización?", answer: "Envía meta, audiencia, canales, activos existentes, locación, entregables, referencias, responsable de aprobación y fecha objetivo. Marca los datos todavía desconocidos." },
      ],
    },
  },
  {
    id: "record-with-iphone-guide",
    en: {
      slug: "record-video-with-iphone-for-professional-editing",
      metadataTitle: "iPhone Video Pro Editing Guide",
      title: "How to record video content with an iPhone for professional editing",
      description:
        "Best practices for lighting, audio, frame rate settings, and file transfer when recording on smartphone for pro video editors.",
      eyebrow: "Footage Preparation",
      answer:
        "Lock focus/exposure, record in 4K 24fps or 60fps, use an external lapel microphone, and upload uncompressed files to Google Drive or Dropbox.",
      proof: {
        href: "/portfolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Approved portfolio credits include promotional video editing from client footage. Linked as a published example; nothing published confirms identical settings for every project.",
      },
      sections: [
        {
          heading: "Which iPhone camera settings give an editor clean footage?",
          paragraphs: [
            "Set the video format to 4K at 24 or 30 frames per second and leave it there for the whole shoot, because mixing frame rates in one project forces conversions that show up as stutter. Turn on the grid so the horizon and the speaker's eyes sit on the same lines from clip to clip. Lock focus and exposure by pressing and holding on the subject; otherwise the phone keeps re-measuring as people move and the brightness pulses through the take.",
            "Use the main lens rather than the ultra-wide for anyone speaking to camera, since the wide lens stretches faces near the edges. Wipe the lens before every session: a thumbprint softens the whole image in a way no edit can sharpen. Finally, record a few seconds before and after each line so the editor has room to cut without clipping the first or last word.",
          ],
        },
        {
          heading: "How should you handle sound and light before uploading?",
          paragraphs: [
            "Face the speaker toward the main light — a window or a lamp in front of them, never behind — so the face is brighter than the background. A wireless lapel microphone clipped to clothing about a hand's width below the chin captures far cleaner speech than the phone's own microphone across the room, which also records echo from bare walls and floors.",
            "Before you upload, check one clip with headphones; hum from a refrigerator or air conditioner is easy to miss in the room and hard to remove later. Send the original files from the phone through a file-transfer link or cable rather than through a messaging app, because messaging apps recompress video and throw away detail. Name the clips in the order they should appear, and add a short note on which takes you liked best.",
          ],
        },
        ...PHONE_FILMING_SECTIONS.en,
      ],
    },
    es: {
      slug: "grabar-video-con-iphone-para-edicion-profesional",
      metadataTitle: "Grabar Video iPhone Edición Pro",
      title: "Cómo grabar video con iPhone para edición profesional",
      description:
        "Recomendaciones de iluminación, audio, resolución y transferencia de archivos para grabar con smartphone y editar como profesional.",
      eyebrow: "Guía de Grabación",
      answer:
        "Bloquea el enfoque y la exposición, graba en 4K a 24fps o 60fps, usa un micrófono de solapa y sube archivos sin comprimir.",
      proof: {
        href: "/es/portafolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Los créditos aprobados del portafolio incluyen edición promocional de material de cliente. Se enlaza como ejemplo publicado; nada publicado confirma configuraciones idénticas en todo caso.",
      },
      sections: [
        {
          heading: "¿Qué ajustes del iPhone le dan al editor un material limpio?",
          paragraphs: [
            "Configura el formato de video en 4K a 24 o 30 cuadros por segundo y no lo cambies durante toda la grabación, porque mezclar velocidades en un mismo proyecto obliga a conversiones que se notan como saltos. Activa la cuadrícula para que el horizonte y los ojos de quien habla queden en las mismas líneas de un clip a otro. Fija el enfoque y la exposición manteniendo el dedo sobre el sujeto; si no, el teléfono vuelve a medir cada vez que alguien se mueve y el brillo late durante la toma.",
            "Usa el lente principal y no el gran angular para quien habla a cámara, porque el gran angular estira las caras cerca de los bordes. Limpia el lente antes de cada sesión y graba unos segundos antes y después de cada frase para que el editor pueda cortar sin comerse la primera o la última palabra.",
          ],
        },
        {
          heading: "¿Cómo se cuidan el sonido y la luz antes de enviar los archivos?",
          paragraphs: [
            "Pon a la persona de frente a la luz principal — una ventana o una lámpara delante, nunca detrás — para que la cara quede más iluminada que el fondo. Un micrófono de solapa inalámbrico, sujeto a la ropa más o menos a una mano por debajo de la barbilla, capta la voz mucho más limpia que el micrófono del teléfono al otro lado del cuarto, que además graba el eco de paredes y pisos.",
            "Antes de enviar, revisa un clip con audífonos: el zumbido de una nevera o del aire acondicionado pasa desapercibido en el lugar y es difícil de quitar después. Envía los archivos originales del teléfono por un enlace de transferencia o por cable, no por una aplicación de mensajes, que vuelve a comprimir el video. Nombra los clips en el orden en que deben ir.",
          ],
        },
        ...PHONE_FILMING_SECTIONS.es,
      ],
    },
  },
  {
    id: "reels-vs-tiktok-vs-shorts-guide",
    en: {
      slug: "reels-vs-tiktok-vs-shorts-for-local-business",
      metadataTitle: "Reels TikTok Shorts Guide",
      title: "Instagram Reels vs TikTok vs YouTube Shorts for local business",
      description:
        "Compare audience demographics, aspect ratios, caption strategies, and video formatting across vertical video platforms.",
      eyebrow: "Platform Strategy",
      answer:
        "Instagram Reels targets local community buyers, TikTok drives organic virality, and YouTube Shorts builds long-term search authority.",
      proof: {
        href: "/portfolio/homeowners",
        title: "Homeowners",
        description:
          "Approved portfolio credits include vertical social video formatting. Linked as a published example; nothing published confirms identical distribution metrics across platforms.",
      },
      sections: [
        {
          heading: "Do Reels, TikTok and Shorts need different video files?",
          paragraphs: [
            "Usually not. All three are vertical platforms built around a 9:16 frame, commonly exported at 1080x1920, so one well-made master can serve all of them. What differs is the interface laid over the video: each app places its caption, profile name and buttons in slightly different spots near the bottom and right edge, and those overlays move as the apps update.",
            "The practical answer is to design for the overlap rather than for one app. Keep faces, product shots and on-screen text inside the central area of the frame, away from the bottom strip and the right-hand column, and the same file will read cleanly wherever it is posted. If one platform matters far more to your business than the others, check the final cut on that app's own preview before publishing, since a preview is the only reliable test of what a viewer will actually see.",
          ],
        },
        {
          heading: "How can a local business cross-post one video without it looking recycled?",
          paragraphs: [
            "Edit one master with clean audio and captions burned into the safe area, then export it without any platform's watermark. Uploading a file downloaded from one app to another carries that app's logo across, which looks second-hand and gives viewers a reason to scroll past.",
            "Write the caption separately for each platform even when the video is identical. A TikTok caption tends to be short and conversational, an Instagram caption can carry the address and the booking line, and a YouTube Shorts title is searched, so it should name the thing people would type. Add the location and the business name in each one; a local viewer deciding where to eat or whom to call needs both. Keep a simple sheet of what was posted where and when, so that a video that does well on one app can be scheduled for the others. What each platform has actually said about reach is in the [dated platform changes log](/guides/platform-changes-confirmed-vs-reported).",
          ],
        },
        {
          heading: "What has Facebook said about Facebook Reels reach?",
          paragraphs: [
            `Meta's Facebook Reels page, updated 19 June 2026, says an AI system gathers candidate reels, narrows them to about 10 to 100 with a lightweight model, predicts what you will find relevant, then ranks by score. The page lists the signals behind each prediction (for example how often a reel has been watched to completion by others) ([Meta transparency](${SRC.fbReels})). It publishes no weights, and it says the models and their signals change frequently.`,
            `On originality, Meta's creators blog of 14 July 2025 says accounts that repeatedly reuse others' videos, photos or text without crediting them can lose Facebook monetization for a period and get reduced distribution on everything they share, and that copies of duplicate videos get reduced distribution ([Meta creators](${SRC.fbUnoriginal})). Meta's list of demoted content names clickbait links, engagement bait, fact-checked misinformation and content likely to break Community Standards; it does not mention unoriginal content ([Meta transparency](${SRC.fbDemote}), updated 2 July 2025).`,
          ],
          fold: {
            summary: "What we could not confirm about Facebook, and how we checked",
            paragraphs: [
              `We read Meta's Facebook Feed ranking page (updated 4 December 2026), which says integrity processes reduce distribution of problematic content but does not address original content or reposts ([Meta transparency](${SRC.fbFeed})). We could not open a Facebook Page content-protection or Recommendation Guidelines help page: the addresses we tried returned not found. We found no Meta-published 2026 Reels guidance written for small businesses, and several vendor blogs describe Facebook reach rules that no Meta page we read repeats, so we do not repeat them. Facebook's own music and copyright rules and its video size and length limits were not confirmed either. Checked ${PLAT_CHECKED}.`,
            ],
          },
        },
        {
          heading: "What does each platform's own guidance say can reduce reach?",
          paragraphs: [
            "The table fills each cell only from a platform page we opened on 7 December 2026. A cell that says not stated means the pages we could read are silent, not that the platform has no rule; several help pages returned an empty shell, and they are listed in the [platform changes log](/guides/platform-changes-confirmed-vs-reported).",
          ],
          table: {
            caption: "What each platform's own guidelines say can reduce reach, pages read 2026-12-07",
            headers: ["Platform", "Unoriginal or reposted content", "Fake engagement", "AI labelling", "Music and copyright"],
            rows: [
              ["Instagram", `May be ineligible for recommendations to non-followers; borders, watermarks and credit do not count as edits ([Instagram](${SRC.igOriginal}))`, "Not stated in the pages we could read", `Unlabelled realistic AI content can be ineligible for recommendations; profiles featuring an AI-generated person that skip the label can have reach limited ([Meta](${SRC.metaAi}), [Instagram](${SRC.igAiProfile}))`, "Not stated in the pages we could read"],
              ["TikTok", `Unoriginal or reused material is ineligible for For You ([TikTok](${SRC.ttGuidelines}))`, `Trading services and automation tools that inflate signals are prohibited ([TikTok](${SRC.ttGuidelines}))`, `Realistic AI or significantly edited content must be labelled ([TikTok](${SRC.ttGuidelines}))`, "Only says to post what you have the right to share; music pages not read"],
              ["YouTube", `Reused content without commentary is not eligible to earn ([YouTube Help](${SRC.ytInauthentic}))`, `Fake engagement and malicious clickbait are prohibited ([YouTube Help](${SRC.ytSpam}))`, `Realistic altered or synthetic content must be disclosed ([YouTube Help](${SRC.ytSynthetic}))`, `Content ID claims can block, monetize or track a video ([YouTube Help](${SRC.ytCopyright}))`],
              ["LinkedIn", `Unoriginal reposts are among content it says it avoids or limits ([LinkedIn](${SRC.liAvoid}))`, `Engagement pods and automated comments are not allowed ([LinkedIn](${SRC.liAuthentic}))`, `Disclosure is recommended when you relied heavily on AI ([LinkedIn Help](${SRC.liAi}))`, "Not stated in the pages we could read"],
              ["Facebook", `Repeat reuse can cost monetization and reduce distribution of everything the account shares ([Meta creators](${SRC.fbUnoriginal}))`, `Engagement bait is a demoted type ([Meta](${SRC.fbDemote})); fake engagement not stated in the pages we could read`, `Unlabelled realistic AI content can be ineligible for recommendations on Instagram and Facebook ([Meta](${SRC.metaAi}))`, "Not stated in the pages we could read"],
            ],
          },
        },
      ],
    },
    es: {
      slug: "reels-vs-tiktok-vs-shorts-para-negocios-locales",
      metadataTitle: "Reels TikTok Shorts Guía",
      title: "Instagram Reels vs TikTok vs YouTube Shorts para negocios locales",
      description:
        "Comparativa de audiencias, formatos, zonas seguras y estrategias de contenido en video vertical para comercios locales.",
      eyebrow: "Estrategia de Plataformas",
      answer:
        "Instagram Reels conecta con clientes locales directos, TikTok impulsa alcance viral y YouTube Shorts genera posicionamiento en búsquedas a largo plazo.",
      proof: {
        href: "/es/portafolio/homeowners",
        title: "Homeowners",
        description:
          "Los créditos aprobados del portafolio incluyen formato de video vertical para redes. Se enlaza como ejemplo publicado; nada publicado confirma métricas idénticas entre plataformas.",
      },
      sections: [
        {
          heading: "¿Reels, TikTok y Shorts necesitan archivos de video distintos?",
          paragraphs: [
            "Por lo general, no. Las tres son plataformas verticales pensadas para un cuadro 9:16, normalmente exportado en 1080x1920, así que un buen archivo maestro puede servir para todas. Lo que cambia es la interfaz que se superpone al video: cada aplicación pone el texto, el nombre del perfil y los botones en lugares un poco distintos cerca del borde inferior y del lado derecho, y esas capas se mueven cuando las aplicaciones se actualizan.",
            "La respuesta práctica es diseñar para la zona que comparten y no para una sola. Mantén caras, productos y textos en el centro del cuadro, lejos de la franja de abajo y de la columna derecha, y el mismo archivo se verá bien en cualquier lado. Si una plataforma pesa mucho más que las otras para tu negocio, revisa el corte final en la vista previa de esa aplicación antes de publicar.",
            "Para negocios locales, la página de [reels para negocios en Miami](/es/reels-para-negocios-miami) explica cómo se plantea una serie.",
          ],
        },
        {
          heading: "¿Cómo publica un negocio local el mismo video en varias redes sin que parezca reciclado?",
          paragraphs: [
            "Edita un solo maestro con audio limpio y subtítulos dentro de la zona segura, y expórtalo sin la marca de agua de ninguna plataforma. Subir a una red un archivo descargado de otra arrastra el logo de esa aplicación, se ve de segunda mano y le da al público una razón para seguir de largo.",
            "Escribe el texto de cada publicación por separado aunque el video sea idéntico. En TikTok suele funcionar un texto corto y conversacional, en Instagram cabe la dirección y la forma de reservar, y el título de un Short de YouTube se busca, así que debe nombrar lo que la gente escribiría. Incluye la ubicación y el nombre del negocio en cada una: quien decide dónde comer o a quién llamar necesita ambos datos. Lleva una hoja sencilla de qué se publicó, dónde y cuándo.",
            "Para locales de comida, revisa el servicio de [video para restaurantes en Miami](/es/video-para-restaurantes-miami).",
          ],
        },
      ],
    },
  },
  {
    id: "ai-vs-human-editor-guide",
    en: {
      slug: "ai-video-editing-vs-human-editor",
      metadataTitle: "Make Videos With AI or Hire an Editor",
      title: "Should I use AI to make my own videos or hire someone? An honest answer for small businesses",
      description:
        "When AI tools like ChatGPT and CapCut are enough to make your own business videos, when hiring an editor pays off, and what each option costs in time and money.",
      eyebrow: "Do it yourself or hire",
      answer: `Use AI tools yourself when you post a few times a month, can film on your phone and have time each week to edit: ChatGPT for ideas and scripts plus an editing app with automatic captions is enough to start. Hire someone when the video has to sell (an ad, a listing, a launch), when you cannot keep posting week after week, or when the time you spend editing costs more than the edit. At Esteban Moreno Media, editing clips you already filmed starts at ${usd(SHORT_FORM.perVideoFrom)} a video, and full monthly social media management starts at ${usd(SOCIAL_RETAINERS.youFilm.usd)} a month.`,
      proof: {
        href: "/portfolio",
        title: "Published editing work",
        description:
          "Review published work before deciding whether to hire; nothing published confirms the scope or result of another project.",
      },
      sections: [
        {
          heading: "What can you do yourself with AI tools today?",
          paragraphs: [
            "A lot of the slow, mechanical part of a short video. A chat assistant such as ChatGPT can turn a rough idea into a few hooks and a short script, or list questions your customers ask that each deserve one video. Phone editing apps can add automatic captions, remove silences, reframe a horizontal clip to vertical and apply a template, often in minutes.",
            "For a business owner who already films on the phone, that is enough to publish simple, useful clips: a quick tip, a product shown in use, an answer to one common question. Nothing about that requires an editor.",
          ],
          bullets: [
            "Ideas, hooks and short scripts from a chat assistant",
            "Automatic captions and silence removal in an editing app",
            "Reframing a horizontal clip to 9:16 for Reels, TikTok and Shorts",
            "Templates for a consistent look on simple posts",
          ],
        },
        {
          heading: "Where does doing it yourself usually break down?",
          paragraphs: [
            "Mostly in time and judgment, not in the tools. Each video still needs someone to pick the best take, decide what the first two seconds show, cut what does not help, and check that captions do not cover the face, the food, the property or the product. Automatic tools follow rules; they do not know which part of your clip makes someone stop scrolling.",
            "The second break is consistency. The first month of posting is easy; posting every week for months while running the business is the hard part. A third is look and trust: generic templates and AI-generated scenes can make a business look like everyone else, and platforms such as TikTok and Meta have rules for labelling realistic AI-generated content, so check their current rules before you post it.",
          ],
        },
        {
          heading: "Where do AI editing tools still get it wrong?",
          paragraphs: [
            "Users of the tools describe the same few failures. Reviewers of OpusClip on G2 in 2026 wrote that clips sometimes \"start in the middle of a thought\" and that the tool \"chops the clip up a little too much\" ([G2](https://www.g2.com/products/opusclip)). In Adobe's community, a user said automatic captions came out in an unrelated language on a clip recorded in English or Spanish ([Adobe Community](https://community.adobe.com/questions-729/work-with-captions-in-premiere-pro-is-a-nightmare-1419074)), and another reported a speech enhancer that changed words ([Adobe Community](https://community.adobe.com/questions-729/enhance-speech-is-way-off-completely-changing-words-via-the-faulty-ai-library-1408577)).",
            "Videos generated scene by scene can also drift in style; one creator on Indie Hackers in July 2026 wrote that nothing was broken, but the result \"did not feel like one coherent Short\" ([Indie Hackers](https://www.indiehackers.com/post/i-finished-a-faceless-youtube-short-and-still-wouldnt-publish-it-7055779016)). And no tool can undo the compression an app applies after upload, or create a moment that was never filmed. Use AI for the first draft, then have a person check the cut, every caption word and the sound before posting.",
          ],
        },
        {
          heading: "Time, cost, quality and consistency: how do the options compare?",
          paragraphs: [
            "Doing it yourself with AI tools costs little money and a lot of your own time, every week. Hiring only the edit keeps your filming time but hands off the part that takes the most judgment. Hiring full management hands off almost everything, including writing and posting.",
            `With Esteban Moreno Media the three published options are: an edit of clips you already filmed from ${usd(SHORT_FORM.perVideoFrom)} a video, or ${shortFormWeeklyText("en")}; the Growth package from ${packageGuidePrice("crecimiento")} a month for a content plan, a publishing calendar, editing and a monthly report; and monthly social media management from ${usd(SOCIAL_RETAINERS.youFilm.usd)} a month if you film for 1 to 2 hours a month on your phone, or from ${usd(SOCIAL_RETAINERS.weFilm.usd)} a month if Esteban films one session at your business. A per-video edit has a minimum turnaround of ${turnaroundFor("arranque").minimumDays} days.`,
          ],
          bullets: [
            "Do it yourself with AI: lowest cost in money, highest cost in your weekly time",
            `Hire the edit only: from ${usd(SHORT_FORM.perVideoFrom)} a video; you film, an editor cuts`,
            `Hire full management: from ${usd(SOCIAL_RETAINERS.youFilm.usd)} a month; planned, edited, written and posted for you`,
          ],
        },
        {
          heading: "When is doing it yourself enough?",
          paragraphs: [
            "Doing it yourself is enough when the stakes of each video are low and you enjoy the work. That honestly covers a lot of small businesses at the start, and nobody should pay for editing they do not need.",
          ],
          bullets: [
            "You post a few times a month and can keep that pace",
            "The videos inform rather than sell: tips, behind the scenes, quick answers",
            "You already film on your phone and like editing",
            "Your audience responds to you on camera more than to polish",
          ],
        },
        {
          heading: "When is it worth hiring someone?",
          paragraphs: [
            "Hire when a video has a job that costs money if it fails, or when your time is worth more somewhere else in the business. A good middle step is to keep filming yourself and hand off only the edit; you can move to full management later, or never.",
          ],
          bullets: [
            "The video is a paid ad, a listing video or a launch",
            "You stopped posting because there was no time to edit",
            "Your own edits get views but no messages, calls or visits",
            "You need the same video in Spanish and English",
          ],
        },
        {
          heading: "Does a professional editor use AI too?",
          paragraphs: [
            "Yes. Esteban Moreno Media is a small, AI-first studio: Esteban uses an AI assistant to sort takes, choose a hook and plan the cuts before he opens the editor, then makes the editing decisions himself. The [case study of that planning step](/case-studies/ai-edit-prep-reel) shows the method on one of his own Reels.",
            "If you want to compare options further, read [local editor vs Fiverr vs an agency](/guides/local-editor-vs-fiverr-vs-agency-miami) and [video editor vs videographer](/guides/video-editor-vs-videographer). The [Reels editor in Fort Lauderdale](/services/reels-editor-fort-lauderdale) page compares hiring an editor with editing in CapCut, the [social media management page](/services/social-media-management-fort-lauderdale-miami) covers the monthly plans, and agents can start from the [real estate video page](/real-estate).",
          ],
        },
      ],
      faqs: [
        {
          question: "Can ChatGPT make my business videos for me?",
          answer:
            "It can help you plan them: ideas, hooks, short scripts and caption text. The filming and the edit still happen in a camera and an editing app, by you or by someone you hire.",
        },
        {
          question: "Is AI video editing good enough for a small business?",
          answer:
            "For simple, low-stakes posts, often yes. For ads, listings and launches, the choices an editor makes about the first seconds, the pacing and the captions usually matter more than the tool.",
        },
        {
          question: "How much does it cost to hire someone instead?",
          answer: `With Esteban Moreno Media, editing clips you already filmed starts at ${usd(SHORT_FORM.perVideoFrom)} a video, and full monthly social media management starts at ${usd(SOCIAL_RETAINERS.youFilm.usd)} a month.`,
        },
        {
          question: "Can I start on my own and hire later?",
          answer:
            "Yes. Keep the original files of everything you film; an editor can work from those later, and posts you already made show which topics your audience responds to.",
        },
        {
          question: "Do I have to label AI-generated videos?",
          answer:
            "Platforms such as TikTok and Meta have rules for labelling realistic AI-generated content. Check each platform's current rule before posting, and never use AI to show something about your product or property that is not true.",
        },
      ],
    },
    es: {
      slug: "edicion-de-video-con-ia-vs-editor-profesional",
      metadataTitle: "¿Videos con IA tú mismo o contratar?",
      title: "¿Hago mis propios videos con IA o contrato a alguien? Una respuesta honesta para negocios pequeños",
      description:
        "Cuándo bastan herramientas de IA como ChatGPT y CapCut para hacer los videos de tu negocio, cuándo conviene contratar un editor y cuánto cuesta cada opción en tiempo y dinero.",
      eyebrow: "Hacerlo tú o contratar",
      answer: `Usa herramientas de IA tú mismo cuando publicas pocas veces al mes, grabas con el teléfono y tienes tiempo cada semana para editar: ChatGPT para ideas y guiones más una app de edición con subtítulos automáticos alcanzan para empezar. Contrata a alguien cuando el video tiene que vender (un anuncio, una propiedad, un lanzamiento), cuando no logras publicar semana tras semana, o cuando el tiempo que pasas editando vale más que la edición. En Esteban Moreno Media, editar clips que ya grabaste parte desde ${usd(SHORT_FORM.perVideoFrom)} por video, y el manejo mensual completo de redes sociales parte desde ${usd(SOCIAL_RETAINERS.youFilm.usd)} al mes.`,
      proof: {
        href: "/es/portafolio",
        title: "Trabajo de edición publicado",
        description:
          "Revisa trabajo publicado antes de decidir si contratas; nada publicado confirma el alcance ni el resultado de otro proyecto.",
      },
      sections: [
        {
          heading: "¿Qué puedes hacer tú mismo hoy con herramientas de IA?",
          paragraphs: [
            "Mucho de la parte lenta y mecánica de un video corto. Un asistente como ChatGPT puede convertir una idea suelta en varios ganchos y un guion corto, o listar las preguntas que hacen tus clientes, cada una buena para un video. Las apps de edición del teléfono pueden poner subtítulos automáticos, quitar silencios, pasar un clip horizontal a vertical y aplicar una plantilla, muchas veces en minutos.",
            "Para un dueño de negocio que ya graba con el teléfono, eso alcanza para publicar clips simples y útiles: un consejo rápido, un producto en uso, la respuesta a una pregunta común. Nada de eso exige un editor.",
          ],
          bullets: [
            "Ideas, ganchos y guiones cortos con un asistente de chat",
            "Subtítulos automáticos y corte de silencios en una app de edición",
            "Pasar un clip horizontal a 9:16 para Reels, TikTok y Shorts",
            "Plantillas para un estilo constante en publicaciones simples",
          ],
        },
        {
          heading: "¿Dónde suele fallar hacerlo tú mismo?",
          paragraphs: [
            "Sobre todo en tiempo y criterio, no en las herramientas. Cada video necesita que alguien elija la mejor toma, decida qué muestran los dos primeros segundos, corte lo que no ayuda y revise que los subtítulos no tapen la cara, el plato, la propiedad o el producto. Las herramientas automáticas siguen reglas; no saben qué parte de tu clip hace que alguien deje de deslizar.",
            "La segunda falla es la constancia. El primer mes publicando es fácil; publicar cada semana durante meses mientras manejas el negocio es lo difícil. La tercera es la imagen y la confianza: las plantillas genéricas y las escenas hechas con IA pueden hacer que tu negocio se vea como todos, y plataformas como TikTok y Meta tienen reglas para etiquetar contenido realista generado con IA, así que revisa sus reglas actuales antes de publicarlo.",
          ],
        },
        {
          heading: "¿En qué se siguen equivocando las herramientas de edición con IA?",
          paragraphs: [
            "Quienes usan estas herramientas describen las mismas fallas. Reseñas de OpusClip en G2 de 2026 dicen que a veces los clips \"start in the middle of a thought\" (empiezan en medio de una idea) y que la herramienta corta de más ([G2](https://www.g2.com/products/opusclip)). En la comunidad de Adobe, un usuario contó que los subtítulos automáticos salieron en un idioma que no correspondía, en un clip grabado en inglés o en español ([Adobe Community](https://community.adobe.com/questions-729/work-with-captions-in-premiere-pro-is-a-nightmare-1419074)), y otro reportó un mejorador de voz que cambiaba palabras ([Adobe Community](https://community.adobe.com/questions-729/enhance-speech-is-way-off-completely-changing-words-via-the-faulty-ai-library-1408577)).",
            "Los videos generados escena por escena también pueden cambiar de estilo; un creador en Indie Hackers escribió en julio de 2026 que nada estaba roto, pero que el resultado no se sentía como un solo Short coherente ([Indie Hackers](https://www.indiehackers.com/post/i-finished-a-faceless-youtube-short-and-still-wouldnt-publish-it-7055779016)). Y ninguna herramienta deshace la compresión que aplica la app al subir, ni crea un momento que nunca se grabó. Usa la IA para el primer borrador y que una persona revise el corte, cada palabra de los subtítulos y el sonido antes de publicar.",
          ],
        },
        {
          heading: "Tiempo, costo, calidad y constancia: ¿cómo se comparan las opciones?",
          paragraphs: [
            "Hacerlo tú con herramientas de IA cuesta poco dinero y mucho de tu tiempo, cada semana. Contratar solo la edición mantiene tu tiempo de grabación pero delega la parte que más criterio exige. Contratar el manejo completo delega casi todo, incluso escribir y publicar.",
            `Con Esteban Moreno Media, las tres opciones publicadas son: editar clips que ya grabaste desde ${usd(SHORT_FORM.perVideoFrom)} por video, o ${shortFormWeeklyText("es")}; el paquete Crecimiento desde ${packageGuidePrice("crecimiento")} al mes con plan de contenido, calendario de publicación, edición e informe mensual; y el manejo mensual de redes sociales desde ${usd(SOCIAL_RETAINERS.youFilm.usd)} al mes si grabas 1 a 2 horas al mes con tu teléfono, o desde ${usd(SOCIAL_RETAINERS.weFilm.usd)} al mes si Esteban graba una sesión en tu negocio. La edición por video tiene un plazo mínimo de ${turnaroundFor("arranque").minimumDays} días.`,
          ],
          bullets: [
            "Hacerlo tú con IA: el menor costo en dinero y el mayor costo en tu tiempo semanal",
            `Contratar solo la edición: desde ${usd(SHORT_FORM.perVideoFrom)} por video; tú grabas, un editor corta`,
            `Contratar el manejo completo: desde ${usd(SOCIAL_RETAINERS.youFilm.usd)} al mes; planeado, editado, escrito y publicado por ti`,
          ],
        },
        {
          heading: "¿Cuándo basta con hacerlo tú mismo?",
          paragraphs: [
            "Hacerlo tú basta cuando lo que está en juego en cada video es poco y disfrutas el trabajo. Con honestidad, eso cubre a muchos negocios pequeños al principio, y nadie debería pagar una edición que no necesita.",
          ],
          bullets: [
            "Publicas pocas veces al mes y puedes mantener ese ritmo",
            "Los videos informan más que venden: consejos, detrás de cámaras, respuestas rápidas",
            "Ya grabas con el teléfono y te gusta editar",
            "Tu público responde más a ti en cámara que al pulido",
          ],
        },
        {
          heading: "¿Cuándo conviene contratar a alguien?",
          paragraphs: [
            "Contrata cuando el video tiene un trabajo que cuesta dinero si falla, o cuando tu tiempo vale más en otra parte del negocio. Un buen paso intermedio es seguir grabando tú y delegar solo la edición; puedes pasar al manejo completo después, o nunca.",
          ],
          bullets: [
            "El video es un anuncio pagado, el video de una propiedad o un lanzamiento",
            "Dejaste de publicar porque no había tiempo para editar",
            "Tus ediciones tienen vistas pero no mensajes, llamadas ni visitas",
            "Necesitas el mismo video en español y en inglés",
          ],
        },
        {
          heading: "¿Un editor profesional también usa IA?",
          paragraphs: [
            "Sí. Esteban Moreno Media es un estudio pequeño enfocado en IA: Esteban usa un asistente de IA para ordenar las tomas, elegir el gancho y planear los cortes antes de abrir el editor, y luego toma él mismo las decisiones de edición. El [caso de ese paso de planificación](/es/casos-de-estudio/ai-edit-prep-reel) muestra el método en uno de sus propios Reels.",
            "Para comparar más opciones, lee [editor local vs Fiverr vs agencia](/es/guias/editor-local-vs-fiverr-vs-agencia-miami) y [editor de video vs videógrafo](/es/guias/editor-de-video-vs-videografo). El [editor de Reels en Fort Lauderdale](/es/editor-de-reels-fort-lauderdale) compara contratar a un editor con editar en CapCut, la página de [manejo de redes sociales](/es/manejo-de-redes-sociales-fort-lauderdale-miami) cubre los planes mensuales, y los agentes pueden empezar por la página de [bienes raíces](/es/bienes-raices).",
          ],
        },
      ],
      faqs: [
        {
          question: "¿ChatGPT puede hacer los videos de mi negocio?",
          answer:
            "Puede ayudarte a planearlos: ideas, ganchos, guiones cortos y textos. La grabación y la edición siguen ocurriendo en una cámara y una app de edición, tú o alguien que contrates.",
        },
        {
          question: "¿La edición con IA alcanza para un negocio pequeño?",
          answer:
            "Para publicaciones simples y de poco riesgo, muchas veces sí. Para anuncios, propiedades y lanzamientos, las decisiones de un editor sobre los primeros segundos, el ritmo y los subtítulos suelen pesar más que la herramienta.",
        },
        {
          question: "¿Cuánto cuesta contratar a alguien?",
          answer: `Con Esteban Moreno Media, editar clips que ya grabaste parte desde ${usd(SHORT_FORM.perVideoFrom)} por video, y el manejo mensual completo de redes sociales parte desde ${usd(SOCIAL_RETAINERS.youFilm.usd)} al mes.`,
        },
        {
          question: "¿Puedo empezar por mi cuenta y contratar después?",
          answer:
            "Sí. Guarda los archivos originales de todo lo que grabes; un editor puede trabajar con ellos después, y lo que ya publicaste muestra qué temas le interesan a tu público.",
        },
        {
          question: "¿Tengo que etiquetar los videos hechos con IA?",
          answer:
            "Plataformas como TikTok y Meta tienen reglas para etiquetar contenido realista generado con IA. Revisa la regla actual de cada plataforma antes de publicar, y nunca uses IA para mostrar algo de tu producto o propiedad que no sea cierto.",
        },
      ],
    },
  },
  {
    id: "choose-video-editor-guide",
    en: {
      slug: "how-to-choose-a-video-editor-in-miami",
      metadataTitle: "How to Choose a Video Editor Miami",
      title: "How to choose a professional video editor in Miami",
      description:
        "Essential criteria for evaluating portfolio proof, communication clarity, turnaround expectations, and scoping questions.",
      eyebrow: "Hiring Guide",
      answer:
        "Evaluate real published portfolio credits, demand clear scoping questions, confirm English/Spanish communication, and avoid agencies with unverified claims.",
      proof: {
        href: "/portfolio/homeowners",
        title: "Homeowners",
        description:
          "Approved portfolio credits include published client post-production. Linked as a published example; nothing published confirms identical turnaround times across all projects.",
      },
      sections: [
        {
          heading: "How do you verify an editor's portfolio credits?",
          paragraphs: [
            "Look for named projects with a stated role, not a reel of unlabeled clips. A reel can mix stock footage, other people's shots and the editor's own work in a way nobody can untangle; a project page that names the client, the year and exactly what the editor did can be checked. The [Homeowners project](/portfolio/homeowners) is an example of that format: a social video Esteban edited from footage supplied by the agency 300 Bees, and its [case study](/case-studies/homeowners) says so rather than implying he filmed it.",
            "When you review any editor, ask which parts of a piece were theirs — filming, editing, colour, sound, motion graphics — and whether the footage was supplied. Then ask for one project close to yours in format and length. A strong portfolio is one where the credits are specific enough that you could contact the client to confirm them.",
          ],
        },
        {
          heading: "What should communication with an editor look like before you hire?",
          paragraphs: [
            "Good scoping questions arrive before any price does: what the video is for, where it will be published, how long it should run, what footage exists, who approves it and when it is needed. An editor who quotes without asking those is guessing, and the guess usually shows up later as extra rounds or a surprise invoice.",
            "Language matters in South Florida, so confirm it plainly instead of assuming. Esteban works Spanish-first with fluent English: briefs, calls and notes in Spanish are his strongest channel, and English-language projects are handled in writing where it helps precision. For a published example of on-location work, see [Healthy Smile Miami](/portfolio/healthy-smile), a dental clinic's social videos filmed and edited on assignment with 300 Bees, and its [case study](/case-studies/healthy-smile). Agree in writing on the number of revision rounds and how feedback will be sent.",
          ],
        },
      ],
    },
    es: {
      slug: "como-elegir-un-editor-de-video-en-miami",
      metadataTitle: "Cómo Elegir Editor de Video Miami",
      title: "Cómo elegir un editor de video profesional en Miami",
      description:
        "Criterios esenciales para evaluar portafolios, claridad de comunicación, expectativas de entrega y alcance en Miami.",
      eyebrow: "Guía de Contratación",
      answer:
        "Evalúa trabajos reales publicados, exige preguntas claras de alcance y confirma comunicación fluida bilingüe.",
      proof: {
        href: "/es/portafolio/homeowners",
        title: "Homeowners",
        description:
          "Los créditos aprobados del portafolio incluyen postproducción publicada. Se enlaza como ejemplo publicado; nada publicado confirma tiempos idénticos para todo alcance.",
      },
      sections: [
        {
          heading: "¿Cómo se verifican los créditos del portafolio de un editor?",
          paragraphs: [
            "Busca proyectos con nombre y con el rol indicado, no un reel de clips sin etiqueta. Un reel puede mezclar material de stock, tomas de otras personas y trabajo propio sin que nadie pueda separarlos; una página de proyecto que nombra al cliente, el año y lo que hizo exactamente el editor se puede comprobar. El [proyecto Homeowners](/es/portafolio/homeowners) es un ejemplo: un video social que Esteban editó con material de la agencia 300 Bees, y su [caso de estudio](/es/casos-de-estudio/homeowners) lo dice en lugar de dar a entender que él lo grabó.",
            "Con cualquier editor, pregunta qué partes de una pieza fueron suyas — grabación, edición, color, sonido, gráficos — y si el material le fue entregado. Luego pide un proyecto parecido al tuyo en formato y duración. Un buen portafolio es aquel cuyos créditos son tan concretos que podrías confirmarlos con el cliente.",
          ],
        },
        {
          heading: "¿Cómo debería ser la comunicación con un editor antes de contratarlo?",
          paragraphs: [
            "Las buenas preguntas de alcance llegan antes que el precio: para qué es el video, dónde se publicará, cuánto debe durar, qué material existe, quién lo aprueba y para cuándo se necesita. Un editor que cotiza sin preguntar eso está adivinando, y la adivinanza suele aparecer después como rondas extra o una factura inesperada.",
            "En South Florida el idioma importa, así que confírmalo sin suponer. Esteban trabaja primero en español y tiene un inglés fluido: los briefs, las llamadas y las notas en español son su canal más fuerte, y los proyectos en inglés se apoyan en lo escrito para ganar precisión. Como ejemplo de trabajo en locación, mira [Healthy Smile Miami](/es/portafolio/healthy-smile), videos para redes de una clínica dental grabados y editados por encargo de 300 Bees, y su [caso de estudio](/es/casos-de-estudio/healthy-smile). Para edición remota en español, revisa el servicio de [editor de video en Miami](/es/editor-de-video-miami).",
          ],
        },
      ],
    },
  },
  {
    id: "agency-video-editing-guide",
    en: {
      slug: "video-editing-workflow-for-agencies-miami",
      metadataTitle: "Agency Video Editing Workflow Guide",
      title: "White-label video editing workflow for marketing agencies in Miami",
      description:
        "How marketing agencies outsource high-volume video editing with standardized asset handoff, master timelines, and review cycles.",
      eyebrow: "Agency Workflow",
      answer:
        "Establish standardized folder structures, shared drive sync, clear video briefs, and dedicated Slack/email feedback rounds.",
      proof: {
        href: "/portfolio/my-dler",
        title: "My D'ler",
        description:
          "Approved portfolio credits include agency-level white-label post-production. Linked as a published example; nothing published confirms identical agency retainer terms.",
      },
      sections: [
        {
          heading: "How should an agency structure folders for an editing handoff?",
          paragraphs: [
            "One top folder per project, with the same sub-folders every time: camera files by camera or angle, separate audio, brand assets, music, references, and a brief. Keep the original folder structure from each card instead of flattening everything into one list, because the file names and metadata are how an editor matches a clip to the right audio and the right day.",
            "Brand assets should be vectors or layered files, not a logo copied from a website, and the brief should name each deliverable with its aspect ratio, length, destination and file name. If the footage was shot in a log profile or with a set look, include the camera model and any LUT. For an example of editing agency-supplied material, see the [Homeowners project](/portfolio/homeowners), edited from footage the agency 300 Bees provided, and the [Homeowners case study](/case-studies/homeowners).",
          ],
        },
        {
          heading: "How do you keep revision rounds under control on client campaigns?",
          paragraphs: [
            "Consolidate. Every round should be one list of notes, gathered from everyone who has a say, with timecodes and a clear instruction per note. Feedback that arrives in pieces from several people tends to contradict itself, and each contradiction costs another pass over the timeline.",
            "Agree before the edit starts how many rounds are included and who gives final approval; on agency work that person is usually on the agency side, so the end client's comments travel through one named contact. A review tool that pins comments to a frame removes the guesswork of notes like \"the part near the end\". Mark each round as a version — v1, v2, v3 — and keep the previous exports, so a change can be undone without rebuilding it. When a note asks for something outside the brief, say so then, not at delivery.",
          ],
        },
      ],
    },
    es: {
      slug: "flujo-de-edicion-de-video-para-agencias-miami",
      metadataTitle: "Edición Video para Agencias Guía",
      title: "Flujo de edición de video marca blanca para agencias en Miami",
      description:
        "Cómo las agencias de marketing externalizan la edición de video masiva con entregas estandarizadas y rondas de revisión.",
      eyebrow: "Flujo para Agencias",
      answer:
        "Establece carpetas organizadas en la nube, briefs detallados y rondas de retroalimentación estructuradas por correo o Slack.",
      proof: {
        href: "/es/portafolio/my-dler",
        title: "My D'ler",
        description:
          "Los créditos aprobados del portafolio incluyen postproducción para agencias. Se enlaza como ejemplo publicado; nada publicado confirma términos idénticos para todo cliente.",
      },
      sections: [
        {
          heading: "¿Cómo debe organizar sus carpetas una agencia para entregar material a edición?",
          paragraphs: [
            "Una carpeta principal por proyecto, con las mismas subcarpetas siempre: archivos de cámara por cámara o ángulo, audio separado, recursos de marca, música, referencias y un brief. Conserva la estructura original de cada tarjeta en vez de aplanar todo en una sola lista, porque los nombres y los metadatos son los que permiten unir cada clip con su audio y su día de grabación.",
            "Los recursos de marca deben ir en vector o en archivos por capas, no como un logo copiado de un sitio web, y el brief debe nombrar cada entregable con su formato, duración, destino y nombre de archivo. Si se grabó en perfil log o con un look definido, incluye el modelo de cámara y la LUT. Como ejemplo de edición con material de agencia, mira el [proyecto Homeowners](/es/portafolio/homeowners), editado con material de 300 Bees, y su [caso de estudio](/es/casos-de-estudio/homeowners).",
          ],
        },
        {
          heading: "¿Cómo se mantienen bajo control las rondas de revisión en campañas de clientes?",
          paragraphs: [
            "Consolidando. Cada ronda debe ser una sola lista de notas, reunida entre todas las personas que opinan, con códigos de tiempo y una instrucción clara por nota. Los comentarios que llegan a pedazos desde varias personas suelen contradecirse, y cada contradicción cuesta otra pasada por la línea de tiempo.",
            "Acuerda antes de empezar cuántas rondas incluye el trabajo y quién da la aprobación final; en trabajos de agencia esa persona suele estar del lado de la agencia, así que los comentarios del cliente final pasan por un solo contacto. Una herramienta de revisión que fija cada comentario en un cuadro elimina notas como \"la parte cerca del final\". Marca cada ronda como versión — v1, v2, v3 — y guarda las exportaciones anteriores. Si una nota pide algo fuera del brief, dilo en ese momento.",
          ],
        },
      ],
    },
  },
  {
    id: "repurpose-longform-to-reels-guide",
    en: {
      slug: "how-to-repurpose-long-form-video-into-reels",
      metadataTitle: "Repurpose Video into Reels Guide",
      title: "How to repurpose long-form video podcasts into social Reels",
      description:
        "Step-by-step strategy for extracting high-hook moments from podcasts, webinars, and keynotes for Instagram Reels and Shorts.",
      eyebrow: "Content Repurposing",
      answer:
        "Identify emotional or high-value 30-60 second segments, reframe to 9:16 vertical, add animated captions, and craft a strong hook.",
      proof: {
        href: "/portfolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Approved portfolio credits include vertical social video repurposing. Linked as a published example; nothing published confirms identical view counts across channels.",
      },
      sections: [
        {
          heading: "Which moments in a long video or podcast make good Reels?",
          paragraphs: [
            "Moments that make sense to someone who has not heard the rest of the episode. A clip works as a Reel when it holds one complete thought: a clear opinion, a surprising answer, a short story with its own ending, or a practical tip that can be used immediately. Anything that depends on \"as I said earlier\" will confuse a viewer arriving from a feed.",
            "The quickest way to find them is a transcript. Read it with a highlighter and mark every passage under about a minute that starts strong and ends cleanly, then watch only those. A strong opening line matters most, because the first seconds decide whether the viewer stays; sometimes the best clip starts in the middle of an answer. For food and hospitality shows, the [restaurant promo video editing page](/services/restaurant-promo-video-editing-miami) shows how kitchen moments and chef interviews become short pieces.",
          ],
        },
        {
          heading: "How is horizontal podcast footage reformatted for vertical screens?",
          paragraphs: [
            "Reframe each shot to 9:16 around the person speaking, with the face in the upper-middle of the frame and the eyes roughly a third of the way down. On a two-person conversation, cut between speakers rather than shrinking both into one tiny frame, which is unreadable on a phone. If the original was filmed wide enough, each speaker can be cropped from the same camera.",
            "Captions carry most of the message, since many people watch with the sound off. Place them in the central safe area, above the strip where the app shows its own text, and keep each line short enough to read at a glance. Add the episode or show name at the start or the end so the clip leads somewhere. Export at 1080x1920 from the original files, not from a compressed upload of the full episode, so the crop stays sharp.",
          ],
        },
      ],
    },
    es: {
      slug: "como-reutilizar-video-largo-en-reels",
      metadataTitle: "Reutilizar Video en Reels Guía",
      title: "Cómo reutilizar videos largos y podcasts en Reels y Shorts",
      description:
        "Estrategia paso a paso para extraer ganchos de valor en podcasts y seminarios web para publicar en Instagram Reels y Shorts.",
      eyebrow: "Reutilización de Contenido",
      answer:
        "Identifica momentos clave de 30 a 60 segundos, adapta el encuadre a 9:16 vertical, añade subtítulos dinámicos y un gancho inicial.",
      proof: {
        href: "/es/portafolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Los créditos aprobados del portafolio incluyen adaptación de video vertical para redes. Se enlaza como ejemplo publicado; nada publicado confirma reproducciones idénticas en cada caso.",
      },
      sections: [
        {
          heading: "¿Qué momentos de un video largo o un podcast sirven para Reels?",
          paragraphs: [
            "Los que se entienden sin haber escuchado el resto del episodio. Un clip funciona como Reel cuando contiene una idea completa: una opinión clara, una respuesta sorprendente, una historia corta con su propio final o un consejo práctico que se puede usar de inmediato. Todo lo que dependa de \"como dije antes\" confunde a quien llega desde el feed.",
            "La forma más rápida de encontrarlos es una transcripción. Léela con un resaltador y marca cada pasaje de menos de un minuto que empiece fuerte y termine limpio; después mira solo esos. La primera frase es lo que más pesa, porque los primeros segundos deciden si la persona se queda, y a veces el mejor clip empieza a mitad de una respuesta. Para programas de comida y hospitalidad, la página de [edición de video promocional para restaurantes](/es/edicion-de-video-promocional-para-restaurantes-miami) muestra cómo una cocina y una entrevista se vuelven piezas cortas.",
            "Para restaurantes, también está el servicio de [video para restaurantes en Miami](/es/video-para-restaurantes-miami).",
          ],
        },
        {
          heading: "¿Cómo se adapta el material horizontal de un podcast a pantallas verticales?",
          paragraphs: [
            "Reencuadra cada toma a 9:16 alrededor de quien habla, con la cara en la parte media alta del cuadro y los ojos más o menos a un tercio desde arriba. En una conversación de dos personas, corta entre ellas en lugar de meter a ambas en un cuadro diminuto, que en el teléfono no se lee. Si el original se grabó lo bastante abierto, cada persona puede recortarse de la misma cámara.",
            "Los subtítulos llevan buena parte del mensaje, porque mucha gente mira sin sonido. Colócalos en la zona segura central, por encima de la franja donde la aplicación muestra su propio texto, con líneas cortas que se lean de un vistazo. Agrega el nombre del programa al inicio o al final para que el clip lleve a algún lado, y exporta en 1080x1920 desde los archivos originales.",
            "Para negocios que publican seguido, revisa [reels para negocios en Miami](/es/reels-para-negocios-miami).",
          ],
        },
      ],
    },
  },
  {
    id: "fort-lauderdale-video-cost-guide",
    en: {
      slug: "video-production-cost-fort-lauderdale",
      metadataTitle: "Fort Lauderdale Video Editing Costs",
      title: "How much does video editing cost in Fort Lauderdale for small business reels?",
      description:
        "Compare Fort Lauderdale video editors and production studios for social media reels. Review published rates, deliverables, footage requirements, and workflows.",
      eyebrow: "Budgeting / Fort Lauderdale",
      // 2026-12-13 (gap #17): answer-first lead; 'video production cost Fort Lauderdale' was mentioned 1/34, cited 0.
      answer: answerFirstLead("/guides/video-production-cost-fort-lauderdale"),
      proof: {
        href: "/portfolio/my-dler",
        title: "My D'ler",
        description:
          "Approved portfolio credits include published brand animation and commercial video editing. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "How should Fort Lauderdale businesses evaluate editors for reels?",
          paragraphs: [
            "Hiring a video editor for Instagram Reels, TikTok, and YouTube Shorts in Fort Lauderdale depends on whether your company already records internal footage or requires full on-location camera capture. For local restaurants, dealerships, retail shops, and professional firms that record video on smartphones or in-house cameras, hiring an editing-first specialist avoids the substantial overhead of commercial studio space.",
            "A short-form editor turns raw footage into vertical videos with pacing, captions, color, and sound. See the supplied-footage [Homeowners editing project](/portfolio/homeowners) and its [case study](/case-studies/homeowners). If you already have clips, see [Reels editing in Fort Lauderdale](/services/reels-editor-fort-lauderdale).",
          ],
          bullets: [
            "Editing-first workflow: You record raw clips on smartphone or camera; the editor handles pacing, hooks, captions, color, and audio mastering",
            "On-location production: The videographer brings cinema cameras, lighting, and audio gear to your physical business in Fort Lauderdale or Broward",
            "Monthly social cadence: Predictable batch turnaround of 4 to 16 reels per month with structured revision cycles",
          ],
        },
        {
          heading: "What do Fort Lauderdale and South Florida studios charge, checked ${COMPARISON_CHECKED}?",
          paragraphs: [
            `Esteban Moreno Media films a half day in Fort Lauderdale for ${FL_HALF} and a full day for ${FL_FULL}, and the table below sets those rates next to prices other South Florida studios publish on their own pages, checked ${COMPARISON_CHECKED}. Fame lists a half-day Miami event crew at ${FL_FAME.competitor.price.en}, and Beverly Boy Productions lists a half-day brand or interview shoot at ${FL_BEVERLY.competitor.price.en}. The difference column is computed from the two published figures and only shows a saving when our price is lower, so a later price change cannot leave a false claim on this page. Compare the same job before you choose: hours on location, crew size, whether the raw footage or an edit is included, and what travel adds beyond the first ${FL_FREE_MILES} estimated drive miles from Fort Lauderdale. Each row links back to the competitor's page in the comparison on our [pricing page](/pricing).`,
          ],
          table: comparisonTable("en", ["events", "editing"]),
          fold: { summary: "Where each competitor price comes from", paragraphs: [flSources(`Competitor prices read on each studio's own page on ${COMPARISON_CHECKED}`)] },
        },
        {
          heading: "How do freelance editors and production agencies compare?",
          paragraphs: [
            "When small businesses compare local video editing and production providers in Fort Lauderdale, options range between freelance marketplaces, specialized boutique editors, and full-service commercial production agencies.",
            // 2026-12-13: the unsourced "$50 to $150 per hour", "$2,000 to $10,000+" and "$2,500-$10,000+" ranges contradicted each other; replaced with figures read on the studios' own pages.
            `Freelance platforms (like Thumbtack, Upwork, or Bark) list individual freelancers whose rates, quality, turnaround discipline and bilingual fluency vary widely, so compare the same job on each quote. Full-service production companies quote multi-person crews by the day: Beverly Boy Productions publishes a half-day Miami brand or interview shoot at ${FL_BEVERLY.competitor.price.en} on its own page (checked ${COMPARISON_CHECKED}), which can be more than a business needs for consistent weekly social reels.`,
          ],
          bullets: [
            "Freelance marketplaces: Variable quality and communication; useful for one-off tasks with low strategic requirements",
            "Full-service production agencies: Built for multi-person crews and broadcast commercials, quoted by the shoot day",
          ],
        },
        {
          heading: "What are Esteban’s package starting prices?",
          paragraphs: [
            `Esteban Moreno Media provides a focused, editing-led model based in Fort Lauderdale. With remote editing packages starting from ${usd(ARRANQUE_FROM)} per video ([Starter package](/pricing/starter)) and ongoing monthly content management starting from ${usd(CRECIMIENTO_FROM)}/month ([Growth package](/pricing/growth)), small businesses get dedicated bilingual editing, sound design, and vertical formatting without studio markups. When physical filming is required, the Local Presence plan starts from ${usd(PRESENCIA_LOCAL_FROM)} per month ([Local Presence package](/pricing/local-presence)). The [Fort Lauderdale service area page](/fort-lauderdale) lists what is available close to the base.`,
            "Compare the named package with the work you actually need. Ask the written proposal to distinguish supplied footage, filming, editing, and final versions so that the starting price and the complete scope stay connected.",
          ],
          bullets: [
            `Editing-led boutique studio (Esteban Moreno Media): Clear starting packages (${usd(ARRANQUE_FROM)} per video / ${usd(CRECIMIENTO_FROM)} per month), rapid turnaround, and bilingual English/Spanish delivery`,
          ],
        },
        {
          heading: "What footage and assets should you send your editor for social reels?",
          paragraphs: [
            "To keep editing turnaround fast and avoid billing disputes, Fort Lauderdale business owners should prepare a simple handoff folder before post-production begins.",
            "Upload uncompressed raw video files (4K 24fps or 30fps recorded on iPhone ProRes or mirrorless cameras) via Google Drive, Dropbox, or MASV. Include separate audio tracks if recorded with wireless lavaliers, brand logo files with transparent backgrounds, font names or brand guidelines, and 1 to 2 reference links showing the pacing or editing style you desire. For detailed handoff preparation, explore our guide on [how to prepare footage for video editing](/guides/prepare-footage-for-video-editing) or check our [fastest way to send large video files guide](/guides/fastest-way-to-send-large-video-files-to-editor).",
          ],
          bullets: [
            "Raw uncompressed footage: 4K 24/30/60fps files without in-app filters or heavy compression",
            "Visual assets: Vector logos (.PNG or .SVG), brand color codes, and approved typography",
            "Clear creative brief: Target audience, main benefit, must-include dialogue, and call-to-action",
            "Platform destinations: Vertical 9:16 for Reels/TikTok/Shorts, or 16:9 widescreen for YouTube/Web",
          ],
        },
        {
          heading: "Which deliverables, revisions, and timing should you agree on?",
          paragraphs: [
            "A dependable editing engagement defines exact deliverable formats, aspect ratios, and revision parameters upfront so there are no unexpected surcharges.",
            "Standard social reel deliverables include full-resolution 1080x1920 MP4 files optimized for Instagram and TikTok compression, burned-in styled subtitles placed above platform UI safe zones, and master audio mixed to web standards (-14 LUFS). Package scopes include one consolidated round of timeline revisions to fine-tune pacing, text callouts, and music selection. For businesses ready to plan their next video project, get started through our [contact](/contact) page, browse our full [video services](/services), or review our dedicated [short-form video editing services](/services/short-form-video-editor-miami).",
          ],
          bullets: [
            "Clean export files: 1080x1920 H.264/MP4 files color-graded and ready for direct mobile publishing",
            "Safe-zone compliance: Captions and graphics positioned away from Instagram and TikTok interface overlays",
            "Structured revisions: Frame-accurate feedback incorporated in one comprehensive review cycle",
          ],
        },
      ],
      faqs: [
        {
          question: "How much does it cost to hire a video editor in Fort Lauderdale for social media reels?",
          answer:
            `Remote editing for single social media reels starts from ${usd(ARRANQUE_FROM)} per video (Starter package), while ongoing monthly editing packages start from ${usd(CRECIMIENTO_FROM)} per month (Growth package). On-location filming with post-production starts from ${usd(PRESENCIA_LOCAL_FROM)} per month (Local Presence).`,
        },
        {
          question: "What is the difference between hiring a freelance editor and a full video production company?",
          answer:
            `Freelance marketplaces offer low-cost individual editors but require you to manage quality and workflow directly. Full production companies provide multi-person filming crews quoted by the day; Beverly Boy Productions publishes a half-day Miami shoot at ${FL_BEVERLY.competitor.price.en}. Esteban Moreno Media offers an agile middle tier: direct, bilingual editing and social planning starting from ${usd(ARRANQUE_FROM)} to ${usd(CRECIMIENTO_FROM)}, with selective on-location capture available in Fort Lauderdale.`,
        },
        {
          question: "What files should a Fort Lauderdale business send to an editor for social media reels?",
          answer:
            "Send raw uncompressed video files, separate audio tracks if recorded, high-resolution logos, approved brand fonts/colors, a brief explaining the goal, and reference links of desired editing styles.",
        },
        {
          question: "Can Esteban edit video in both English and Spanish for South Florida audiences?",
          answer:
            "Yes. Esteban Moreno Media provides bilingual editing support, crafting dynamic captions and pacing in both English and Spanish to engage South Florida's diverse demographic.",
        },
      ],
    },
    es: {
      slug: "cuanto-cuesta-la-produccion-de-video-en-fort-lauderdale",
      metadataTitle: "Edición Video Ft Lauderdale Costos",
      title: "¿Cuánto cuesta la edición de video en Fort Lauderdale para reels de pequeños negocios?",
      description:
        "Compara opciones de edición de video y productoras en Fort Lauderdale para reels de Instagram y TikTok. Conoce tarifas publicadas, entregables y flujos de trabajo.",
      eyebrow: "Presupuesto / Fort Lauderdale",
      answer: answerFirstLead("/es/guias/cuanto-cuesta-la-produccion-de-video-en-fort-lauderdale"),
      proof: {
        href: "/es/portafolio/my-dler",
        title: "My D'ler",
        description:
          "Los créditos aprobados del portafolio incluyen edición y postproducción corporativa de marca. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Cómo eliges un editor de reels en Fort Lauderdale?",
          paragraphs: [
            "Contratar un editor de video para Reels, TikTok y Shorts en Fort Lauderdale depende de si tu negocio ya graba material interno o necesita rodaje en locación. Para negocios locales que registran video con teléfono o cámaras propias, contratar un especialista en edición elimina altos costos de estudio.",
            "Un editor profesional transforma tomas en bruto en videos verticales 9:16 de alta retención con ganchos en los primeros 3 segundos, subtítulos en zonas seguras, color y sonido. Revisa cómo editamos tomas de agencia en el [proyecto Homeowners](/es/portafolio/homeowners) (y su [caso de estudio](/es/casos-de-estudio/homeowners)). Para consultar el alcance directo con material existente, revisa nuestra página de [editor de Reels en Fort Lauderdale](/es/editor-de-reels-fort-lauderdale).",
          ],
          bullets: [
            "Flujo centrado en edición: Tú grabas los videos; el editor se encarga del ritmo, ganchos, subtítulos, color y audio",
            "Producción en locación: El videógrafo acude con equipo de cámara, iluminación y sonido a tu local en Fort Lauderdale o Broward",
            "Plan social mensual: Entregas constantes de 4 a 16 reels al mes con revisiones organizadas",
          ],
        },
        {
          heading: `¿Cuánto cobran los estudios de Fort Lauderdale y del sur de la Florida, según lo revisado el ${COMPARISON_CHECKED}?`,
          paragraphs: [
            `Esteban Moreno Media graba medio día en Fort Lauderdale por ${FL_HALF} y un día completo por ${FL_FULL}, y la tabla de abajo pone esas tarifas junto a los precios que otros estudios del sur de la Florida publican en sus propias páginas, revisados el ${COMPARISON_CHECKED}. Fame publica medio día de un equipo para eventos en Miami a ${FL_FAME.competitor.price.es}, y Beverly Boy Productions, medio día de grabación de marca o entrevista a ${FL_BEVERLY.competitor.price.es}. La columna de diferencia se calcula con las dos cifras publicadas y solo muestra un ahorro cuando nuestro precio es menor, así que un cambio de precio no puede dejar una afirmación falsa en esta página. Antes de elegir, compara el mismo trabajo: horas en el lugar, tamaño del equipo, si incluye el material en bruto o la edición, y cuánto suma el traslado más allá de las primeras ${FL_FREE_MILES} millas estimadas desde Fort Lauderdale. Cada fila enlaza a la página del competidor en la comparación de nuestra [página de precios](/es/precios).`,
          ],
          table: comparisonTable("es", ["events", "editing"]),
          fold: { summary: "De dónde sale cada precio de la competencia", paragraphs: [flSources(`Precios leídos en la página de cada estudio el ${COMPARISON_CHECKED}`)] },
        },
        {
          heading: "¿Cómo se comparan los editores independientes y las productoras?",
          paragraphs: [
            "Al comparar proveedores de video en Fort Lauderdale, las opciones abarcan plataformas freelance, estudios boutique de edición y productoras tradicionales de cine publicitario.",
            `Las plataformas freelance (como Thumbtack, Upwork o Bark) reúnen editores independientes cuyas tarifas, calidad, puntualidad y dominio del español varían mucho, así que compara el mismo trabajo en cada cotización. Las productoras tradicionales cotizan equipos de varias personas por jornada: Beverly Boy Productions publica en su propia página medio día de grabación de marca o entrevista en Miami a ${FL_BEVERLY.competitor.price.es} (revisado el ${COMPARISON_CHECKED}), algo que puede sobrar si tu negocio solo necesita reels semanales.`,
          ],
          bullets: [
            "Directorios freelance: Calidad variable y gestión directa requerida por el cliente al comparar propuestas y seleccionar al profesional",
            "Productoras comerciales tradicionales: Enfocadas en equipos de varias personas y spots publicitarios, cotizados por jornada",
          ],
        },
        {
          heading: "¿Desde cuánto cuestan los paquetes de Esteban?",
          paragraphs: [
            `Esteban Moreno Media ofrece un modelo directo y ágil desde Fort Lauderdale. Con paquetes de edición remota desde ${usd(ARRANQUE_FROM)} por video ([paquete Arranque](/es/precios/arranque)) y planes mensuales desde ${usd(CRECIMIENTO_FROM)} al mes ([paquete Crecimiento](/es/precios/crecimiento)), los negocios obtienen postproducción profesional, diseño sonoro y entregas bilingües sin costos de agencia. Para rodajes presenciales, el plan Presencia Local parte desde ${usd(PRESENCIA_LOCAL_FROM)} al mes ([paquete Presencia Local](/es/precios/presencia-local)).`,
            "Compara el paquete con el trabajo que realmente necesitas para tu negocio. Pide que la propuesta escrita distinga el material que ya tienes, la grabación, la edición y las versiones finales. Así puedes relacionar el precio inicial con el pedido completo antes de contratar.",
          ],
          bullets: [
            `Estudio de edición especializado (Esteban Moreno Media): Paquetes claros (${usd(ARRANQUE_FROM)} por video / ${usd(CRECIMIENTO_FROM)} al mes), entregas rápidas y atención bilingüe en español e inglés`,
          ],
        },
        {
          heading: "¿Qué material debes entregar a tu editor para los reels?",
          paragraphs: [
            "Para asegurar entregas ágiles y evitar retrasos, los dueños de negocios en Fort Lauderdale deben organizar los archivos antes de iniciar la postproducción.",
            "Sube los videos originales sin compresión (grabados en 4K 24fps o 30fps) en carpetas de Google Drive, Dropbox o MASV. Incluye archivos de audio independientes si usaste micrófonos inalámbricos, logotipos con fondo transparente (.PNG o .SVG), tipografías de marca y 1 o 2 enlaces de referencia del estilo deseado. Para preparar tu entrega en detalle, consulta nuestra guía sobre [cómo preparar el material para un editor de video](/es/guias/preparar-material-para-edicion-de-video) o la guía de [cómo enviar archivos pesados de video para edición](/es/guias/como-enviar-archivos-pesados-de-video-para-edicion).",
          ],
          bullets: [
            "Videos en bruto sin compresión adicional: Archivos 4K a 24/30fps sin filtros aplicados",
            "Elementos visuales: Logotipos vectoriales, códigos de color y fuentes aprobadas",
            "Brief de objetivos claro: Audiencia objetivo, mensaje principal y llamado a la acción",
            "Formatos de destino: Vertical 9:16 para Reels/TikTok/Shorts u horizontal 16:9 para web y YouTube",
          ],
        },
        {
          heading: "¿Qué entregables, revisiones y fechas debes acordar?",
          paragraphs: [
            "Un servicio de edición confiable define los entregables, formatos de archivo y rondas de revisión desde el inicio para garantizar transparencia total.",
            "Los entregables estándar para redes sociales incluyen archivos MP4 en 1080x1920 optimizados para compresión de Instagram y TikTok, subtítulos estilizados dentro de las zonas seguras de la interfaz y audio masterizado a estándares web (-14 LUFS). Los paquetes incluyen una ronda consolidada de revisiones para ajustar ritmo, textos y música. Para planificar tu próximo proyecto, contáctanos a través de nuestra página de [contacto](/es/contacto), explora la visión general de [servicios](/es/servicios) o revisa nuestros [servicios de edición de video corto para redes en Miami](/es/editor-de-video-corto-para-redes-miami).",
          ],
          bullets: [
            "Archivos finales listos para publicar: Formato 1080x1920 MP4 con color corregido",
            "Respeto a zonas seguras: Subtítulos y gráficos situados fuera de los botones de la interfaz móvil",
            "Ronda de revisión estructurada: Comentarios sobre la línea de tiempo consolidados en una sola entrega",
          ],
        },
      ],
      faqs: [
        {
          question: "¿Cuánto cuesta contratar un editor de video en Fort Lauderdale para reels y redes sociales?",
          answer:
            `La edición remota de videos individuales para redes sociales parte desde ${usd(ARRANQUE_FROM)} por video (paquete Arranque), mientras que los planes mensuales de contenido parten desde ${usd(CRECIMIENTO_FROM)} al mes (paquete Crecimiento). Las grabaciones en locación con edición incluida parten desde ${usd(PRESENCIA_LOCAL_FROM)} al mes (Presencia Local).`,
        },
        {
          question: "¿Cuál es la diferencia entre contratar un freelancer y una productora de video?",
          answer:
            `Las plataformas freelance ofrecen editores independientes pero exigen supervisar la calidad directamente. Las productoras tradicionales cotizan equipos de filmación completos por jornada; Beverly Boy Productions publica medio día en Miami a ${FL_BEVERLY.competitor.price.es}. Esteban Moreno Media ofrece un punto medio ágil: edición directa, profesional y bilingüe desde ${usd(ARRANQUE_FROM)} a ${usd(CRECIMIENTO_FROM)}, con opción de grabación selectiva en Fort Lauderdale.`,
        },
        {
          question: "¿Qué archivos debe enviar un negocio de Fort Lauderdale a su editor de video?",
          answer:
            "Envía videos originales sin compresión, pistas de audio separadas, logotipos en alta resolución, fuentes y colores de marca, un brief con el objetivo del video y enlaces de referencia.",
        },
        {
          question: "¿Esteban realiza edición de video en español e inglés?",
          answer:
            "Sí. Esteban Moreno Media ofrece atención y edición bilingüe completa, estructurando subtítulos, narrativa y ritmo tanto en español como en inglés para el mercado de South Florida.",
        },
      ],
    },
  },
  {
    id: "script-social-ads-guide",
    en: {
      slug: "how-to-script-social-video-ads",
      metadataTitle: "How to Script Social Video Ads",
      title: "How to script high-converting social video ads",
      description:
        "Learn how to structure 15-to-30-second vertical video scripts with visual hooks, problem-solving, and strong calls to action.",
      eyebrow: "Scriptwriting / Social Ads",
      answer:
        "Start with a 3-second visual or verbal hook, state the core value proposition, demonstrate proof, and end with a clear CTA.",
      proof: {
        href: "/portfolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Approved portfolio credits include published brand video editing. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "What makes the first three seconds of a social ad work?",
          paragraphs: [
            "The first seconds have one job: give the viewer a reason not to scroll. That reason can be movement, a surprising image, or a sentence that names a problem the viewer already has. What it cannot be is a logo, a slow fade-in, or a greeting, because none of those tells the viewer why this video is for them.",
            "Write the opening line before the rest of the script and test it out loud: if it only makes sense after the second sentence, it is not an opening. Show the product or the result in the same moment the line is spoken, so sound-off viewers get the point from the picture. For hospitality, the [restaurant promo video editing page](/services/restaurant-promo-video-editing-miami) shows how dish and kitchen shots carry an opening without narration. Keep a few alternative first lines; swapping only the hook is the cheapest test an ad can run.",
          ],
        },
        {
          heading: "How should the rest of a short ad script be structured?",
          paragraphs: [
            "After the hook, a short ad usually needs three beats: what the offer is, why it is believable, and what to do next. Each beat should be one or two sentences, written the way people speak, and matched to a shot that shows it. A script that describes things the camera never shows leaves the editor filling the gap with generic footage.",
            "The believable part is where most scripts go wrong. A real detail — a named dish, the actual room, the person who does the work — persuades more than a superlative, and it does not promise anything the business cannot back up. End with one action stated plainly, such as booking, calling or visiting, and put it on screen as text as well as in the voice. Read the full script against a timer: if it runs long, cut a beat rather than speeding up the delivery. For on-location example work, see [Healthy Smile Miami](/portfolio/healthy-smile).",
          ],
        },
      ],
    },
    es: {
      slug: "como-escribir-guiones-para-anuncios-de-video",
      metadataTitle: "Guiones Anuncios Video Social",
      title: "Cómo escribir guiones de anuncios en video para redes sociales",
      description:
        "Aprende a estructurar guiones de video vertical de 15 a 30 segundos con ganchos iniciales y llamadas a la acción.",
      eyebrow: "Guiones / Anuncios Sociales",
      answer:
        "Comienza con un gancho de 3 segundos, presenta el beneficio principal, muestra prueba visual y concluye con un llamado claro.",
      proof: {
        href: "/es/portafolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Los créditos aprobados del portafolio incluyen edición publicitaria. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Qué hace que funcionen los primeros tres segundos de un anuncio en redes?",
          paragraphs: [
            "Los primeros segundos tienen una sola tarea: darle a la persona una razón para no seguir de largo. Esa razón puede ser movimiento, una imagen sorprendente o una frase que nombre un problema que ya tiene. Lo que no puede ser es un logo, un fundido lento o un saludo, porque nada de eso le dice por qué el video es para ella.",
            "Escribe la frase inicial antes que el resto del guion y pruébala en voz alta: si solo se entiende después de la segunda oración, no es una apertura. Muestra el producto o el resultado en el mismo momento en que se dice la frase, para que quien mira sin sonido entienda por la imagen. Para hospitalidad, la página de [edición de video promocional para restaurantes](/es/edicion-de-video-promocional-para-restaurantes-miami) muestra cómo los platos y la cocina sostienen una apertura sin narración. Ten varias primeras frases alternativas: cambiar solo el gancho es la prueba más barata.",
            "Para locales de comida, revisa también el servicio de [video para restaurantes en Miami](/es/video-para-restaurantes-miami).",
          ],
        },
        {
          heading: "¿Cómo se estructura el resto del guion de un anuncio corto?",
          paragraphs: [
            "Después del gancho, un anuncio corto suele necesitar tres momentos: cuál es la oferta, por qué es creíble y qué hacer después. Cada momento debe ser una o dos oraciones, escritas como habla la gente, y unidas a una toma que lo muestre. Un guion que describe cosas que la cámara nunca enseña obliga al editor a rellenar con material genérico.",
            "La parte creíble es donde más fallan los guiones. Un detalle real — un plato con nombre, el lugar de verdad, la persona que hace el trabajo — convence más que un superlativo y no promete nada que el negocio no pueda respaldar. Cierra con una sola acción dicha con claridad, como reservar, llamar o visitar, y ponla también en pantalla como texto. Lee el guion completo con cronómetro: si se pasa, quita un momento en vez de hablar más rápido. Como ejemplo de trabajo en locación, mira [Healthy Smile Miami](/es/portafolio/healthy-smile).",
          ],
        },
      ],
    },
  },
  {
    id: "interview-lighting-audio-guide",
    en: {
      slug: "lighting-setup-for-video-interviews-at-home",
      metadataTitle: "Home Video Interview Setup",
      title: "Lighting and microphone setup for home video interviews",
      description:
        "Practical guide to positioning soft key lights, clip-on lavalier mics, and background depth for executive home video interviews.",
      eyebrow: "Production / Home Interviews",
      answer:
        "Position key light 45 degrees to one side, place lavalier mic 6 inches from chin, and sit 5 feet away from the back wall.",
      proof: {
        href: "/portfolio/my-dler",
        title: "My D'ler",
        description:
          "Approved portfolio credits include published interview video editing. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "Where should the microphone go for clear interview dialogue?",
          paragraphs: [
            "Close to the mouth and away from anything that moves. A lavalier clipped to the shirt or jacket about a hand's width below the chin picks up the voice strongly and the room weakly, which is exactly the balance an editor needs. Run the cable under the clothing and tape a small loop near the clip so the microphone does not tug or rub when the person shifts; rustle is the most common lavalier problem and it cannot be filtered out cleanly.",
            "If a lavalier is not available, a directional microphone just outside the frame and pointed at the mouth is the next best option, far better than the camera's own microphone across the room. Record a test sentence at the level the person will actually speak, play it back on headphones, and check for hum, rustle and echo before the real interview starts. On location, see how a clinic setting was handled in [Healthy Smile Miami](/portfolio/healthy-smile), filmed with video and sound by Esteban.",
          ],
        },
        {
          heading: "How do you light an interview at home without special equipment?",
          paragraphs: [
            "Use the biggest soft light you have, which is usually a window. Place the person so the window is in front of them and slightly to one side, never behind them, and turn off overhead lights that put shadows under the eyes and mix colours. A plain lamp on the other side, bounced off a white wall, can fill in the darker half of the face.",
            "Keep the background simple and a little darker than the face, so the eye goes to the speaker. Avoid mixing daylight with warm bulbs in the same shot, because no single colour setting can make both look right. Sit the camera at eye level, a little above if anything, and frame with some space above the head. Record a few seconds of the empty room with nobody speaking; that room tone lets the editor smooth over cuts without a sudden change in background sound.",
          ],
        },
      ],
    },
    es: {
      slug: "iluminacion-y-configuracion-para-entrevistas-de-video",
      metadataTitle: "Iluminación Entrevistas Video",
      title: "Configuración de iluminación y audio para entrevistas virtuales",
      description:
        "Guía práctica de iluminación suave, micrófonos de solapa y fondo para entrevistas ejecutivas grabadas en oficina.",
      eyebrow: "Producción / Entrevistas en Casa",
      answer:
        "Ubica la luz principal a 45 grados, coloca el micrófono a 15 cm de la barbilla y mantén distancia con la pared trasera.",
      proof: {
        href: "/es/portafolio/my-dler",
        title: "My D'ler",
        description:
          "Los créditos aprobados del portafolio incluyen edición de entrevistas. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Dónde se coloca el micrófono para un diálogo claro en una entrevista?",
          paragraphs: [
            "Cerca de la boca y lejos de todo lo que se mueve. Un micrófono de solapa sujeto a la camisa o la chaqueta, más o menos a una mano por debajo de la barbilla, capta la voz con fuerza y el cuarto con poca, que es justo el equilibrio que necesita un editor. Pasa el cable por debajo de la ropa y deja un pequeño bucle con cinta cerca del clip para que el micrófono no se jale ni roce cuando la persona se mueve; el roce es el problema más común y no se limpia bien después.",
            "Si no hay micrófono de solapa, uno direccional justo fuera del cuadro y apuntando a la boca es la siguiente opción, muy superior al micrófono de la cámara al otro lado del cuarto. Graba una frase de prueba al volumen real, escúchala con audífonos y revisa zumbidos, roces y eco antes de empezar. Como ejemplo en locación, mira [Healthy Smile Miami](/es/portafolio/healthy-smile), con video y sonido grabados por Esteban.",
          ],
        },
        {
          heading: "¿Cómo se ilumina una entrevista en casa sin equipo especial?",
          paragraphs: [
            "Con la luz suave más grande que tengas, que normalmente es una ventana. Ubica a la persona con la ventana delante y un poco a un lado, nunca detrás, y apaga las luces del techo que dejan sombras bajo los ojos y mezclan colores. Una lámpara sencilla al otro lado, rebotada en una pared blanca, puede aclarar la mitad más oscura de la cara.",
            "Mantén el fondo simple y un poco más oscuro que la cara, para que la mirada vaya a quien habla. Evita mezclar luz de día con bombillas cálidas en la misma toma, porque ningún ajuste de color hace que ambas se vean bien. Pon la cámara a la altura de los ojos, si acaso un poco más arriba, y deja algo de aire sobre la cabeza. Graba unos segundos del cuarto vacío y en silencio: ese tono de sala le permite al editor suavizar los cortes.",
          ],
        },
      ],
    },
  },
  {
    id: "caption-styles-reels-guide",
    en: {
      slug: "best-caption-styles-for-instagram-reels",
      // 2026-10-28: 124 impressions at position 8.6 in the 28-day brief, 0 clicks.
      // 2026-12-07: 255 impressions, position 8.4, 3 clicks (28 days to 2026-12-05). The title now carries the
      // observed query phrase whole; the description names what the page contains (a worked restaurant Reel).
      // 2026-12-07 (wave 3): question-shaped title that keeps the observed query phrase whole;
      // the snippet now names the free safe-zone template this page links to.
      metadataTitle: "How Do You Style Captions for Better Readability on Reels?",
      title: "Best Instagram Reel caption styles for readable subtitles",
      // Round 7 (2026-10-14): top gainer in GSC this week (26 impressions at
      // 8.8, was 11; 0 clicks) with a description that answered nothing. Meta
      // only; the copy below is unchanged.
      metaDescription:
        "Style Instagram Reel captions for better readability: heavy sans-serif, two short lines, in the safe area. Free safe-zone template and a restaurant example.",
      description:
        "Explore word-by-word highlighted captions, safe zone margins, and typographic styles for maximum social video engagement.",
      eyebrow: "Subtitles / Social Reels",
      answer:
        "To style captions for better readability on Instagram Reels, use a heavy sans-serif in white with a dark outline or card, keep each caption to two short lines, and place it in the central safe area, clear of the buttons and account name. Use full sentences when someone is speaking and one or two emphasis words when the footage carries the message.",
      proof: {
        href: "/portfolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Approved portfolio credits include published caption video formatting. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "How do you style captions for better readability on Instagram Reels?",
          paragraphs: [
            "Use a heavy sans-serif in white, add a dark outline or a soft dark card behind the words, and keep each caption to two short lines of a few words. Put the block in the central safe area so the like and comment buttons, the account name and the caption bar never cover it. The result is a Reel a viewer can read on a bright phone, at arm's length, with the sound off.",
            "A sample for a restaurant Reel: the spoken line is \"We open at five, and Thursday is half-price oysters.\" Show it as two lines, \"We open at five\" and then \"Thursday: half-price oysters\", and highlight only \"half-price\" when it is said. Each line appears with the words and leaves before the next one. Preview the finished cut on a phone before you publish, then compare it with the checklist below.",
          ],
        },
        {
          heading: "How do you keep captions inside the safe zone?",
          paragraphs: [
            "Keep subtitles in the central part of the vertical frame, away from the bottom controls and top account header that Instagram places over a Reel. A caption can be technically present but still fail if a viewer has to read around interface buttons or a product, face, or food detail. Check the actual 9:16 cut on a phone before publishing, not only the editing preview.",
            "Plan the caption position with the rest of the overlay layout. To check it before you publish, lay the free [Instagram, TikTok and YouTube Shorts safe-zone template](/instagram-tiktok-youtube-shorts-safe-zone-template) over your cut. The [safe-zone guide for vertical and horizontal exports](/guides/vertical-horizontal-video-exports-and-safe-zones) explains how platform controls affect a vertical frame, while [how to use Instagram Reels for business](/guides/how-to-use-instagram-reels-for-business) helps match the reel's message to the audience before type treatment is chosen. For food-led cuts, [restaurant promo video editing in Miami](/services/restaurant-promo-video-editing-miami) shows where captions need to leave the visual subject readable.",
          ],
        },
        {
          heading: "How do you choose a caption style for the viewing context?",
          paragraphs: [
            "Reels, Shorts, and TikTok clips are often watched without sound, but the right subtitle treatment depends on how much the viewer needs to understand. Talking-head clips usually need clean sentence captions so the viewer can follow a complete idea. Food, product, and event reels often work better with short emphasis words that support the visuals instead of repeating every frame.",
            "For a business account, keep one recognizable type style for recurring content, then adjust weight, placement, and animation speed by format. A menu reel, founder tip, customer walkthrough, and service explanation can share a brand look without using the same caption rhythm. When that recurring work needs a publishing calendar alongside editing, the [Growth monthly social plan](/pricing/growth) explains the monthly setup.",
          ],
          bullets: [
            "Use full sentence captions when spoken information carries the message",
            "Use short emphasis captions when visuals already explain the action",
            "Keep type weight heavy enough to read on a bright phone screen",
            "Avoid placing animated words over faces, products, or food texture",
          ],
        },
        {
          heading: "How do you balance word highlighting with readability?",
          paragraphs: [
            "Word-by-word highlighting can help pacing, but too much movement makes a useful video feel noisy. Highlight only the word or phrase that changes the meaning, and keep the rest of the line stable enough for a muted viewer to follow.",
            "Before publishing, preview the captioned cut at phone size and check the first three seconds, the strongest visual moment, and the final action line. Those moments decide whether the caption style supports the video or competes with it.",
          ],
          bullets: [
            "Limit active highlighting to one short phrase at a time",
            "Keep line breaks natural so viewers do not reread the same idea",
            "Check contrast against both light and dark shots",
            "Save editable text layers when versions need different platforms",
          ],
        },
      ],
      faqs: [
        {
          question: "What caption style works best for Instagram Reels?",
          answer:
            "The best caption style is high contrast, easy to read at phone size, and matched to the video type. Talking-head clips usually need full sentence subtitles, while product, food, and event reels can use shorter emphasis captions.",
        },
        {
          question: "Should every word be highlighted in a Reel caption?",
          answer:
            "No. Highlight only the word or phrase that helps the viewer follow the idea. Constant movement can reduce readability, especially when the video already has fast motion or detailed visuals.",
        },
        {
          question: "Where should captions be placed on vertical video?",
          answer:
            "Keep captions inside the central safe area so platform buttons, account labels, and crop behavior do not cover important words. Always preview the edit on the platform or phone layout before publishing.",
        },
        {
          question: "Do automatic captions work well enough for Reels?",
          answer:
            "Automatic captions work well as a rough draft. Platforms like Instagram, TikTok, and CapCut generate automatic subtitles, but human review is essential to fix misheard proper nouns, pricing, addresses, and technical terms before publishing.",
        },
        {
          question: "What fonts work best for Instagram Reel subtitles?",
          answer:
            "Heavy-weight sans-serif typefaces work best because they stay readable on small mobile screens against bright and dark shots. A subtle shadow or background card ensures contrast when the video background changes rapidly.",
        },
      ],
    },
    es: {
      slug: "mejores-estilos-de-subtitulos-para-reels",
      // 2026-12-07: 42 impressions, position 7.5, 0 clicks (28 days to 2026-12-05).
      metadataTitle: "Cómo hacer subtítulos legibles para Reels de Instagram",
      metaDescription:
        "Cinco pasos para subtítulos de Reels que se leen en el celular: borrador automático, corrección, líneas cortas, zona segura y prueba sin sonido.",
      title: "Qué estilo de subtítulos usar en Reels: legibilidad, ritmo y zona segura",
      description:
        "Elige subtítulos para Reels que se lean en celular: frases completas o palabras clave, contraste suficiente y una zona segura que no tape la interfaz.",
      eyebrow: "Subtítulos / Reels Sociales",
      answer:
        "Para que un Reel se entienda sin sonido, usa texto de alto contraste dentro de la zona segura y elige el formato según el mensaje: frases completas si la voz explica la idea o palabras clave si la imagen ya la muestra. Antes de publicar, comprueba el resultado en un celular con la interfaz de la plataforma visible.",
      proof: {
        href: "/es/portafolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Los créditos aprobados del portafolio incluyen edición de subtítulos. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Cómo hacer subtítulos para Reels?",
          paragraphs: [
            "En cinco pasos, con el video ya editado. Primero, genera un borrador: Instagram, TikTok y CapCut tienen subtítulos automáticos, y sirven como punto de partida. Segundo, corrígelo palabra por palabra, porque la transcripción automática suele equivocarse con nombres propios, precios, direcciones y frases que mezclan español e inglés. Tercero, corta el texto en líneas cortas que sigan el ritmo de la voz, de dos a cinco palabras, en lugar de pegar oraciones largas. Cuarto, colócalo en la zona central del cuadro vertical 9:16, que normalmente se exporta en 1080x1920, por encima de la franja donde la aplicación pone su propio texto y sus botones. Quinto, mira el corte en el celular con el sonido apagado: si una idea no se entiende en silencio, falta un subtítulo o sobra movimiento. Para una cuenta de negocio conviene dejar los subtítulos quemados en el archivo final, así se ven igual en Instagram, TikTok y YouTube Shorts.",
          ],
        },
        {
          heading: "¿Cómo se mantienen los subtítulos dentro de la zona segura?",
          paragraphs: [
            "Evita colocar texto sobre los botones inferiores de Instagram o el encabezado superior para garantizar lectura completa. Mantener los textos en la zona central es indispensable en [reels para negocios en Miami](/es/reels-para-negocios-miami) y [video para restaurantes en Miami](/es/video-para-restaurantes-miami) donde la mayoría de reproducciones ocurre en silencio. En reels gastronómicos, la [edición de video promocional para restaurantes en Miami](/es/edicion-de-video-promocional-para-restaurantes-miami) mantiene subtítulos limpios que no tapan los platos. Para comprobar el margen antes de publicar, pon encima de tu corte la [plantilla gratuita de zona segura](/es/plantilla-zona-segura-instagram-tiktok-youtube-shorts).",
          ],
        },
        {
          heading: "¿Cómo se elige el estilo según cómo se verá el video?",
          paragraphs: [
            "Reels, Shorts y TikToks muchas veces se ven sin sonido, pero el subtítulo correcto depende de cuánto necesita entender la persona. Un video hablado suele necesitar frases completas; un reel de comida, producto o evento puede funcionar mejor con palabras cortas de énfasis que acompañan la imagen.",
            "Para una cuenta de negocio, conviene mantener una línea visual reconocible y ajustar peso, ubicación y velocidad según el formato. Un plato, un consejo del fundador, un recorrido y una explicación de servicio pueden compartir estilo sin tener el mismo ritmo de texto. Si necesitas decidir antes de editar, empieza por el mensaje que una persona debe entender aunque no active el audio, no por una animación que se vea llamativa.",
            "La comparación útil no es entre un estilo moderno y uno anticuado, sino entre lo que la persona necesita leer y lo que ya puede ver. Si al quitar el audio se pierde la idea, aumenta el contexto del subtítulo. Si el texto tapa la acción que demuestra el punto, redúcelo o vuelve a encuadrar. Revisa también la [guía de video vertical y zonas seguras](/es/guias/video-vertical-horizontal-y-zonas-seguras) y cómo usar [Reels para negocios en Miami](/es/reels-para-negocios-miami) antes de preparar versiones para publicar.",
          ],
          bullets: [
            "Usa frases completas cuando la voz lleva el mensaje principal",
            "Usa textos cortos cuando la imagen ya explica la acción",
            "Mantén una tipografía suficientemente gruesa para leer en celular",
            "No pongas palabras animadas sobre rostros, productos o textura de comida",
          ],
        },
        {
          heading: "¿Cómo se resalta sin perder legibilidad?",
          paragraphs: [
            "El resaltado palabra por palabra puede ayudar al ritmo, pero demasiado movimiento vuelve confuso un video útil. Resalta solo la palabra o frase que cambia el sentido y deja el resto de la línea estable para que se pueda seguir sin sonido.",
            "Antes de publicar, revisa el corte con subtítulos en tamaño de celular: los primeros tres segundos, el momento visual más fuerte y la línea final de acción. Esos puntos muestran si el texto ayuda al video o compite con él.",
          ],
          bullets: [
            "Limita el resaltado activo a una frase corta por vez",
            "Corta las líneas de forma natural para no repetir la misma idea",
            "Prueba contraste sobre tomas claras y oscuras",
            "Guarda capas de texto editables cuando necesites versiones por plataforma",
          ],
        },
      ],
      faqs: [
        {
          question: "¿Qué estilo de subtítulos funciona mejor para Reels?",
          answer:
            "El mejor estilo es de alto contraste, legible en tamaño de celular y acorde al tipo de video. Los videos hablados suelen necesitar frases completas; los de producto, comida o evento pueden usar textos cortos de énfasis.",
        },
        {
          question: "¿Conviene resaltar cada palabra del subtítulo?",
          answer:
            "No. Resalta solo la palabra o frase que ayuda a seguir la idea. El movimiento constante puede reducir la lectura, sobre todo cuando el video ya tiene acción rápida o muchos detalles visuales.",
        },
        {
          question: "¿Dónde se colocan los subtítulos en video vertical?",
          answer:
            "Colócalos dentro de la zona central segura para que botones, nombres de cuenta y recortes de cada plataforma no cubran palabras importantes. Revisa siempre la vista en celular antes de publicar.",
        },
        {
          question: "¿Sirven los subtítulos automáticos para Reels?",
          answer:
            "Sirven como borrador. Instagram, TikTok y CapCut generan subtítulos automáticos, pero conviene revisarlos antes de publicar: los errores más comunes están en nombres, precios, direcciones y palabras en inglés dentro de una frase en español.",
        },
        {
          question: "¿Qué fuentes funcionan mejor para subtítulos de Reels?",
          answer:
            "Las fuentes sin serifa y de trazo grueso, que se leen en tamaño de celular sobre tomas claras y oscuras. Un borde o una caja detrás del texto ayuda cuando el fondo cambia mucho. Usa una o dos fuentes como máximo y repite la misma en toda la serie para que la cuenta se reconozca.",
        },
      ],
    },
  },
  {
    id: "transfer-large-video-files-guide",
    en: {
      slug: "fastest-way-to-send-large-video-files-to-editor",
      // 2026-12-14: 145 impressions at position 9.9, 0 clicks (GSC 90d to 2026-12-11). Title now carries the
      // query phrase; the snippet gives the three-way answer instead of a generic summary.
      metadataTitle: "Fastest Way to Send Large Video Files",
      metaDescription:
        "Cloud folder if the upload finishes in time, proxy files if your upload is slow, a hard drive for a very large archive. Verify the copy before wiping cards.",
      title: "Fastest way to send large video files to an editor",
      description:
        "Choose cloud folders for manageable footage, proxies for slower uploads, or a physical drive for a very large archive. Keep camera folders intact and verify every copy before clearing cards.",
      eyebrow: "Workflow / File Transfer",
      answer:
        "The fastest way to send large video files to an editor is to match the handoff to the folder size and your upload speed: use an organized cloud folder when it can finish on time, proxies when the originals are too slow to upload, and a physical drive for a very large archive. Keep original camera folders and filenames intact, then verify the received copy before clearing camera cards.",
      proof: {
        href: "/portfolio/homeowners",
        title: "Homeowners",
        description:
          "Approved portfolio credits include published remote video post-production. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "What is the quickest way to choose a video-file transfer method?",
          paragraphs: [
            "Start with the total folder size, the deadline, and the upload speed where the files currently live. A cloud folder is the simplest option when the upload can finish before editing needs to begin. If the original footage is too large for that window, send proxies so the editor can start the cut while the camera masters stay safely stored. When neither upload is practical, agree on a physical-drive handoff before the project is delayed.",
            "Whichever route you choose, send one short handoff note with the folder size, the intended videos, the deadline, and any missing assets. Keep camera-card folders and original clip names unchanged. For the rest of the handoff, use this [footage-preparation guide](/guides/prepare-footage-for-video-editing); if the work is for social clips, see [short-form video editing](/services/short-form-video-editor-miami).",
          ],
          bullets: [
            "Cloud folder: best when the original footage can upload before editing begins",
            "Proxy files: best when the editor can begin with lighter copies and reconnect to originals later",
            "Physical drive: best when a very large archive cannot upload in the available time",
            "Verification: confirm the editor has the complete copy before clearing any camera card",
          ],
        },
        {
          heading: "Why is upload speed the real limit when sending large video files?",
          paragraphs: [
            "Transferring large video files to a remote video editor without multi-day upload delays requires matching your transfer method to total project data volume and actual internet connection speeds. Modern digital cinema and mirrorless cameras capture substantial bitrates: standard 4K 10-bit Apple ProRes 422 HQ generates approximately 110 GB per hour of recorded footage, Sony XAVC-I reaches 240 to 600 Mbps, and raw formats like Canon Cinema RAW Light or REDCODE RAW can easily generate 500 GB to over 1 TB across a single multi-camera commercial shoot.",
            "Internet speed bottlenecks usually occur on the upload side. While commercial facilities may have symmetrical 1 Gbps fiber connections (capable of transferring 100 GB in roughly 15 to 20 minutes), typical office and residential broadband operates on asymmetric cable connections offering 300 to 500 Mbps download but only 20 to 35 Mbps upload. At 30 Mbps upload, a 150 GB raw footage folder requires over 11 hours of uninterrupted bandwidth, making unoptimized uploads a common project bottleneck.",
          ],
        },
        {
          heading: "Which transfer method fits each project size?",
          paragraphs: [
            "For a manageable folder, use a cloud transfer service or a shared folder that your editor can access without requesting each file. Keep the camera folders and original filenames intact. The [Homeowners project](/portfolio/homeowners) and its [case study](/case-studies/homeowners) show published editing work with supplied agency footage. If you already have footage and want finished social videos, see our [short-form video editing service](/services/short-form-video-editor-miami) or [all services](/services). Include the folder size, deadline and intended videos when you [contact us](/contact), so we can agree on a handoff method.",
            "When total raw project archives run to hundreds of gigabytes or more on a connection with slow upload speed, handing over a physical drive is often faster than any online transfer. Copying to an external SSD and shipping the encrypted drive by overnight courier gives a more predictable arrival time than an upload that can stall for hours.",
          ],
          bullets: [
            "MASV: browser-based accelerated UDP transfer with no file size limits, ideal for one-off large footage drops",
            "Google Drive / Dropbox: reliable background desktop sync for folders under 100 GB across recurring teams",
            "Frame.io: seamless proxy upload, version comparison, and direct timeline integration in DaVinci Resolve and Premiere Pro",
            "Physical NVMe SSD courier: the fastest and most dependable method for multi-terabyte raw cinema camera archives",
          ],
        },
        {
          heading: "What is a proxy file and why does it help remote editing?",
          paragraphs: [
            "The industry-standard solution for editing high-resolution 4K and 6K productions remotely without moving hundreds of gigabytes across the internet is the offline/online proxy workflow. Instead of uploading bulky raw camera masters, the on-set production team generates lightweight, edit-friendly proxy files locally before uploading.",
            "A proxy file is a low-bitrate duplicate of the raw footage encoded in an efficient intra-frame codec, such as Apple ProRes Proxy on macOS or Avid DNxHR LB cross-platform. Generating 1080p proxies produces a far lighter set of files that transfers in a fraction of the time, while strictly preserving original camera timecode, frame rate, reel names, clip file names, and multi-channel audio tracks, so the edit relinks cleanly to the originals at the end.",
          ],
        },
        {
          heading: "How does a proxy workflow move from offline edit to final master?",
          paragraphs: [
            "Under this workflow, a 200 GB raw camera shoot compresses to approximately 15 to 25 GB of clean proxy media, which uploads in minutes rather than hours. The remote video editor performs all narrative assembly, multi-camera audio sync, pacing cuts, title animations, and sound design using the proxies. Once the edit is approved and picture locked, the editor sends back a lightweight project file (such as a DaVinci Resolve Project DRP, Adobe Premiere Pro PRPROJ, or standard XML/EDL). The local producer then relinks the timeline back to the original raw 4K masters on their local drive for final color grading and high-resolution master export.",
          ],
          bullets: [
            "ProRes Proxy / DNxHR LB: lightweight intra-frame codecs that playback smoothly on any editing laptop or workstation",
            "Preserve exact metadata: maintain identical file names, start/end timecode, and audio channel configurations",
            "Offline edit: editor cuts the story rapidly on lightweight proxies without dropped frames or storage bloat",
            "Online relink: reconnect project XML/DRP to local camera raw masters for color grading and final 4K master delivery",
          ],
        },
        {
          heading: "Which folder hierarchy should footage follow before upload?",
          paragraphs: [
            "Organizing assets into an unambiguous folder structure before uploading eliminates missing file errors, relinking failures, and confusion over which takes are current. Never dump loose video clips, voice memos, and graphics into a single root folder.",
            "A professional folder architecture organizes source material logically from day one: `01_Footage` (subdivided by camera angle `Cam_A`, `Cam_B`, or date/card number), `02_Audio` (separate 24-bit 48kHz WAV multi-track microphone stems, boom recordings, and lavaliers), `03_Assets` (vector SVG/AI logos, brand guideline PDFs, approved graphics, and fonts), and `04_Briefs` (project summary, platform specifications, and target delivery dates).",
          ],
        },
        {
          heading: "Why avoid one giant zip file, and how do checksums help?",
          paragraphs: [
            "Avoid archiving large multi-gigabyte folder trees into a single massive .zip file. If a single byte drops or connection drops during download of a 50 GB .zip file, the entire archive often fails extraction and corrupts. Instead, upload structured folders directly using desktop sync applications or specialized transfer tools. Before clearing camera memory cards, verify transfers using checksum utilities (such as ShotPut Pro, Silverstack, or command-line `shasum -a 256`) to ensure the copied files match the source media byte for byte.",
          ],
          bullets: [
            "01_Footage: organized strictly by camera card or shooting date without renaming source clip file extensions",
            "02_Audio: dedicated folder for synced sound, field recorder WAV files, and external microphone tracks",
            "03_Assets: brand vectors, typography fonts, static reference visuals, and approved logo lockups",
            "04_Briefs: scope document, platform delivery requirements, and must-use timestamp references",
            "Checksum verification: generate MD5 or xxHash manifests before reformatting camera cards",
          ],
        },
        {
          heading: "Which technical metadata belongs in the handoff document?",
          paragraphs: [
            "Alongside the media files, include a concise project handoff document summarizing key technical metadata. Note the recorded frame rates (e.g., 23.976 fps base dialogue vs 59.94 fps high-frame-rate b-roll intended for smooth slow motion) and camera color science profiles (such as Sony S-Log3, Canon C-Log3, Apple Log, or standard Rec.709).",
            "This technical clarity enables the editor to establish accurate color management color spaces (such as DaVinci Wide Gamut or ACEScc) from the beginning of the project, avoiding unwanted color shifts during grading. Clear preparation ensures a seamless remote collaboration and keeps the focus entirely on storytelling, pacing, and visual impact.",
            "Whether you need recurring social media batch editing, YouTube post-production, or commercial video cutting, clear file handoff is the foundation of high-velocity creative production. Reach out via our [contact](/contact) page to review file transfer requirements for your upcoming production.",
          ],
        },
      ],
      faqs: [
        {
          question: "What is the fastest cloud service for sending large 4K video files?",
          answer:
            "MASV and Frame.io offer the fastest upload speeds for multi-gigabyte video packages using accelerated transfer protocols that maximize available internet bandwidth without file size caps.",
        },
        {
          question: "How do editing proxies speed up remote video file transfers?",
          answer:
            "Proxies compress bulky raw camera files into lightweight editing formats, cutting upload size substantially while preserving original timecodes and audio channels so the finished edit relinks to the originals.",
        },
        {
          question: "Should video files be zipped before uploading to cloud storage?",
          answer:
            "No, large monolithic zip files frequently corrupt during network interruptions. Upload structured folder directories directly using dedicated cloud desktop apps or accelerated transfer platforms.",
        },
        {
          question: "When is shipping a physical hard drive faster than uploading online?",
          answer:
            "When raw camera footage exceeds 500 GB to 1 TB on standard asymmetric internet connections (with upload speeds below 40 Mbps), copying to a fast NVMe SSD and overnight shipping is faster and more reliable than days of cloud uploading.",
        },
        {
          question: "How does internet upload speed impact video handoff turnaround?",
          answer:
            "Asymmetric cable connections often provide only 20–35 Mbps upload, meaning a 100 GB file can take 8 to 12 hours to upload. Symmetrical gigabit fiber connections complete the same transfer in under 20 minutes.",
        },
        {
          question: "What folder structure do professional video editors prefer for raw footage?",
          answer:
            "Editors prefer organized directories separated into 01_Footage (by camera card/date), 02_Audio (separate WAV mic tracks), 03_Assets (logos, fonts, brand guidelines), and 04_Briefs (project scope and references).",
        },
      ],
    },
    es: {
      slug: "como-enviar-archivos-pesados-de-video-para-edicion",
      // 2026-12-14: twin of the English snippet rewrite (145 impressions, position 9.9, 0 clicks).
      metadataTitle: "Cómo enviar videos pesados a un editor",
      metaDescription:
        "Carpeta en la nube si la subida termina a tiempo, archivos proxy si tu internet es lento, un disco duro si es mucho material. Verifica antes de borrar tarjetas.",
      title: "Cómo enviar archivos de video pesados a un editor",
      description:
        "Envía los videos originales en carpetas organizadas, usa archivos proxy si la subida es lenta y verifica la copia antes de borrar las tarjetas.",
      eyebrow: "Flujo / Transferencia de Archivos",
      answer:
        "Primero revisa el tamaño de la carpeta y tu velocidad de subida. Envía los archivos originales en carpetas organizadas si llegan a tiempo; si la subida es lenta, acuerda con tu editor el uso de archivos proxy o un disco físico. Verifica la copia antes de borrar las tarjetas.",
      proof: {
        href: "/es/portafolio/homeowners",
        title: "Homeowners",
        description:
          "Los créditos aprobados del portafolio incluyen posproducción remota. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Cómo se organiza el material antes de subirlo?",
          paragraphs: [
            "Con una carpeta principal por proyecto y las mismas subcarpetas siempre: video por cámara o por día de grabación, audio aparte, recursos de marca y un brief. Conserva la estructura y los nombres originales de cada tarjeta de cámara; esos nombres y sus códigos de tiempo son los que permiten unir cada clip con su audio. Renombrar todo a mano o mezclar tarjetas en una sola carpeta es la causa más común de archivos que no se vuelven a enlazar.",
            "Antes de borrar o reformatear una tarjeta, comprueba que la copia esté completa. Un programa que genera sumas de verificación (checksums) compara cada archivo copiado con el original y avisa si alguno llegó dañado. Para revisar cómo se trabaja con material entregado por una agencia, consulta el [proyecto Homeowners](/es/portafolio/homeowners) y su [caso de estudio](/es/casos-de-estudio/homeowners).",
          ],
        },
        {
          heading: "¿Cuál es la forma más rápida de enviar archivos de video pesados a un editor?",
          paragraphs: [
            "Depende del volumen total y de tu velocidad de subida, que en muchas conexiones domésticas es bastante menor que la de bajada. Para carpetas moderadas, un servicio de transferencia en la nube o una carpeta compartida (Google Drive, Dropbox, Frame.io o WeTransfer Pro) funciona bien: sube las carpetas tal como están, no un único archivo .zip gigante, porque si la conexión se corta a mitad hay que volver a empezar todo el envío.",
            "Cuando el material es muy pesado y la subida es lenta, dos opciones pueden ayudar. La primera son los archivos proxy: copias livianas del material que permiten editar la historia y, al final, volver a enlazar con los originales para el color y la exportación final. La segunda es enviar un disco físico. En ambos casos, avisa al editor qué enviaste y por qué medio. Si ya tienes las grabaciones y necesitas videos para redes, revisa el [servicio de edición de video corto](/es/editor-de-video-corto-para-redes-miami). Al escribir por [contacto](/es/contacto), incluye el tamaño de la carpeta, la fecha necesaria y las piezas que quieres recibir.",
          ],
        },
      ],
      faqs: [
        {
          question: "¿Cuál es el servicio en la nube más rápido para enviar archivos de video 4K pesados?",
          answer:
            "MASV y Frame.io ofrecen las velocidades de subida más rápidas para paquetes de video de muchos gigabytes gracias a protocolos de transferencia acelerada que aprovechan al máximo el ancho de banda disponible sin límite por archivo.",
        },
        {
          question: "¿Cómo aceleran los archivos proxy la transferencia remota de video?",
          answer:
            "Los proxies comprimen el material original pesado de la cámara en formatos ligeros de edición. Reducen notablemente el tamaño de subida y mantienen los códigos de tiempo y canales de audio originales para reconectar al corte final.",
        },
        {
          question: "¿Se deben comprimir en un archivo zip los videos antes de subirlos a la nube?",
          answer:
            "No, los archivos zip grandes suelen corromperse si la conexión se interrumpe. Conviene subir las carpetas con su estructura original directamente mediante aplicaciones de escritorio o plataformas de transferencia acelerada.",
        },
        {
          question: "¿Cuándo conviene enviar un disco físico en lugar de subir los videos por internet?",
          answer:
            "Cuando las grabaciones originales superan los 500 GB o 1 TB en conexiones con velocidades de subida menores a 40 Mbps, copiar a un disco SSD NVMe rápido y enviarlo por mensajería resulta más rápido y confiable que días de subida en la nube.",
        },
        {
          question: "¿Cómo influye la velocidad de subida en el tiempo de entrega del video?",
          answer:
            "Las conexiones de cable asimétricas suelen ofrecer entre 20 y 35 Mbps de subida, por lo que 100 GB pueden tardar de 8 a 12 horas. Una conexión simétrica de fibra de 1 Gbps completa la misma transferencia en menos de 20 minutos.",
        },
        {
          question: "¿Qué estructura de carpetas prefieren los editores de video para el material original?",
          answer:
            "Estructuras organizadas por carpetas: 01_Footage (por tarjeta de cámara o día), 02_Audio (pistas de micrófonos en WAV), 03_Assets (logotipos, tipografías y recursos de marca) y 04_Briefs (guía de estilo y referencias del proyecto).",
        },
      ],
    },
  },
  {
    id: "bilingual-video-strategy-guide",
    en: {
      slug: "bilingual-video-marketing-strategy-south-florida",
      metadataTitle: "Bilingual Video Strategy SoFlo",
      title: "Why bilingual English & Spanish video content wins in South Florida",
      description:
        "Discover how dual-language captioning and mirrored video campaigns expand market reach across Miami, Broward, and Palm Beach.",
      eyebrow: "Strategy / Bilingual Marketing",
      answer:
        "Create mirrored English and Spanish landing pages and dual-captioned social reels to capture South Florida's diverse commercial market.",
      proof: {
        href: "/portfolio/banacol",
        title: "Banacol",
        description:
          "Approved portfolio credits include published international bilingual video production. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "Why publish separate English and Spanish videos in South Florida?",
          paragraphs: [
            "Because people search, read captions and decide in the language they are most comfortable in, and in South Florida that is often Spanish. A Spanish-speaking customer who types a question in Spanish is matched to pages and videos in Spanish; an English-only video with Spanish subtitles added as an afterthought rarely reaches that search at all.",
            "Separate versions also let each audience get its own opening line, its own examples and its own call to action, instead of a compromise that fits neither. The practical rule is to publish each version as its own asset: its own title, description and captions in that language, and on a website its own page linked to the other. That is how search engines understand that two pages are translations of each other rather than duplicates, and how a viewer lands on the right one. Esteban works Spanish-first, so Spanish versions are written natively rather than translated word for word.",
          ],
        },
        {
          heading: "How do you produce two language versions without doubling the work?",
          paragraphs: [
            "Plan both at the shoot. If the speaker can deliver the key lines in each language, record both back to back with the same framing and light; if not, record in one language and build the other version with captions or a separate voice-over, decided before filming rather than after.",
            "Keep the visuals language-neutral where possible: product shots, the space, people at work, and on-screen text added in the edit rather than written on signs or slides. Then the same picture edit can carry two sets of captions and two end cards. Have someone fluent in each language read the captions before publishing, because automatic translation often gets local terms, prices and names wrong. Finally, track the two versions separately; whichever language responds better is information about your customers, not a reason to drop the other.",
          ],
        },
      ],
    },
    es: {
      slug: "estrategia-de-video-bilingue-south-florida",
      metadataTitle: "Estrategia Video Bilingüe Florida",
      title: "Por qué la estrategia de video bilingüe domina el mercado de South Florida",
      description:
        "Descubre cómo los subtítulos dobles y las campañas de video espejadas amplían el alcance comercial en South Florida.",
      eyebrow: "Estrategia / Marketing Bilingüe",
      answer:
        "Crea páginas de aterrizaje y reels de video en inglés y español para captar todo el mercado comercial de South Florida.",
      proof: {
        href: "/es/portafolio/banacol",
        title: "Banacol",
        description:
          "Los créditos aprobados del portafolio incluyen producción bilingüe internacional. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Por qué publicar videos separados en inglés y en español en South Florida?",
          paragraphs: [
            "Porque la gente busca, lee subtítulos y decide en el idioma en que se siente más cómoda, y en South Florida muchas veces ese idioma es el español. Quien escribe una pregunta en español recibe páginas y videos en español; un video solo en inglés con subtítulos agregados al final rara vez llega a esa búsqueda.",
            "Las versiones separadas también permiten que cada público tenga su propia frase inicial, sus propios ejemplos y su propia llamada a la acción, en vez de un punto medio que no le sirve a ninguno. La regla práctica es publicar cada versión como un recurso propio: título, descripción y subtítulos en ese idioma y, en un sitio web, su propia página enlazada con la otra. Así los buscadores entienden que son traducciones y no duplicados, y cada persona llega a la suya. Esteban trabaja primero en español, así que las versiones en español se escriben de origen y no se traducen palabra por palabra.",
          ],
        },
        {
          heading: "¿Cómo se hacen dos versiones de idioma sin duplicar el trabajo?",
          paragraphs: [
            "Planificándolas desde la grabación. Si quien habla puede decir las frases clave en ambos idiomas, grábalas una tras otra con el mismo encuadre y la misma luz; si no, graba en un idioma y arma la otra versión con subtítulos o una voz en off aparte, decidido antes de grabar y no después.",
            "Mantén las imágenes neutras en cuanto a idioma siempre que puedas: productos, el lugar, personas trabajando y textos agregados en la edición en lugar de escritos en carteles o diapositivas. Así un mismo montaje sirve para dos juegos de subtítulos y dos cierres. Pide que alguien con dominio de cada idioma lea los subtítulos antes de publicar, porque la traducción automática suele equivocarse con términos locales, precios y nombres. Y mide cada versión por separado: el idioma que mejor responde te dice algo de tus clientes.",
            "Para restaurantes con clientela en ambos idiomas, revisa el servicio de [video para restaurantes en Miami](/es/video-para-restaurantes-miami).",
          ],
        },
      ],
    },
  },
  {
    id: "video-aspect-ratios-guide",
    en: {
      slug: "video-aspect-ratios-cheat-sheet",
      metadataTitle: "Video Aspect Ratio Cheat Sheet",
      title: "Video aspect ratios and safe zones cheat sheet for social media",
      description:
        "Complete guide to 16:9 widescreen, 9:16 vertical, 1:1 square, and 4:5 vertical video dimensions for all platforms.",
      eyebrow: "Formatting / Aspect Ratios",
      answer:
        "Export 9:16 (1080x1920) for Reels/TikTok, 16:9 (1920x1080) for YouTube/Web, and 4:5 (1080x1350) for Instagram Feed posts.",
      proof: {
        href: "/portfolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Approved portfolio credits include published multi-format video exports. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "Which aspect ratio should each destination get?",
          paragraphs: [
            "Start from where the video will be watched. Full-screen vertical feeds — Reels, TikTok, YouTube Shorts and Stories — use 9:16, commonly exported at 1080x1920. A YouTube video, a website header or a presentation uses horizontal 16:9, commonly 1920x1080. Feed posts that sit between other posts often work better at 4:5, which takes up more of a phone screen than a square without being cropped.",
            "Exporting to the native shape matters because the platform otherwise decides for you: it crops a horizontal video into a vertical frame, or surrounds it with black or blurred bars, and either way the composition you approved is not what people see. If one shoot has to serve several destinations, list them before filming so the camera operator leaves room around the subject, and name each export with its ratio so the right file goes to the right place.",
          ],
        },
        {
          heading: "What video length and shape does each platform state?",
          paragraphs: [
            "The table lists only figures printed on a platform's own help or creator page that we opened on 7 December 2026. Where a platform's page did not load or carried no number, the cell says not confirmed. Third-party spec charts disagree on TikTok and Facebook limits, so we do not copy them. Use the [safe-zone template](/instagram-tiktok-youtube-shorts-safe-zone-template) to keep text clear of each app's overlays.",
          ],
          table: {
            caption: "Platform video specs from official pages, read 2026-12-07",
            headers: ["Platform", "Aspect ratio", "Maximum length", "Source"],
            rows: [
              ["Instagram Reels", "9 x 16 vertical, no borders", "3 minutes or less to be recommended (a recommendation rule, not an upload cap)", `[Instagram creators](${SRC.igEligibility}), updated April 2023`],
              ["YouTube Shorts", "Vertical", "Up to 3 minutes", `[YouTube Help](${SRC.ytShorts})`],
              ["TikTok", "Not confirmed", "Not confirmed", "TikTok help pages returned an empty shell to our reader"],
              ["LinkedIn", "1:2.4 to 2.4:1 allowed; larger ratios may be cropped", "15 minutes", `[LinkedIn Help](${SRC.liSpecs}), last updated 2 years ago; [vertical feed](${SRC.liVertical})`],
              ["Facebook Reels", "Not confirmed", "Not confirmed", "Meta help pages returned not found; Meta's ranking pages state no limits"],
            ],
          },
          fold: {
            summary: "Why some cells say not confirmed",
            paragraphs: [
              "TikTok's Creator Academy and Help Center addresses we opened showed only navigation text with no specification. For Facebook Reels, the Meta Business Help addresses we tried returned not found, and a web search surfaced only third-party charts that disagree with each other on maximum length. Those charts may be right, but a vendor chart is not a platform statement, so the cell stays open until an official page can be read. Instagram's 3 minute figure comes from a 2023 recommendations page, so confirm it in the app before a long upload.",
            ],
          },
        },
        {
          heading: "What is a safe zone, and how much of the frame should stay clear?",
          paragraphs: [
            "A safe zone is the part of the frame no app interface will cover. On vertical platforms the account name, caption, music line and buttons sit over the bottom of the video and along the right edge, so text placed there gets hidden behind them. Those overlays differ between apps and change with updates, which is why there is no single exact measurement that holds everywhere.",
            "The workable approach is to keep anything that must be read or seen — faces, product, prices, captions, a phone number — in the central part of the frame, with generous margins at the bottom and on the right. Check the final export in each app's own preview or a draft post before publishing; that is the only reliable test of what a viewer will actually see. On horizontal video, keep titles away from the very edges, where some players place controls.",
          ],
        },
        {
          heading: "How does Instagram's taller profile grid crop your posts and Reel covers?",
          paragraphs: [
            "Instagram's profile grid stopped showing square thumbnails in January 2025 and now shows taller rectangles. PetaPixel reported the change rolled out to all users, and quoted Instagram's head, Adam Mosseri, saying most uploads are vertical and that cropping them down to square is \"pretty brutal\" ([PetaPixel](https://petapixel.com/2025/01/23/instagram-swaps-square-profile-grids-for-rectangles/)). The result is that a post or Reel cover designed for the old square grid can lose its edges, or show a face or headline cut off, on your profile page.",
            "Plan the profile thumbnail when you plan the video. Put the subject and any cover text in the middle of the frame, away from the top and bottom edges, and check the preview on your profile after posting. If a thumbnail crops badly, change the preview in the post's settings instead of re-uploading the video.",
          ],
        },
      ],
    },
    es: {
      slug: "guia-de-relaciones-de-aspecto-de-video",
      metadataTitle: "Guía Relaciones Aspecto Video",
      title: "Guía de relaciones de aspecto y zonas seguras para redes sociales",
      description:
        "Guía completa de dimensiones de video 16:9 horizontal, 9:16 vertical, 1:1 cuadrado y 4:5 para todas las plataformas.",
      eyebrow: "Formato / Relaciones de Aspecto",
      answer:
        "Exporta 9:16 (1080x1920) para Reels/TikTok, 16:9 (1920x1080) para YouTube/Web y 4:5 (1080x1350) para publicaciones en feed.",
      proof: {
        href: "/es/portafolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Los créditos aprobados del portafolio incluyen exportación multiformato. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Qué relación de aspecto conviene para cada destino?",
          paragraphs: [
            "Empieza por dónde se va a ver el video. Los feeds verticales a pantalla completa — Reels, TikTok, YouTube Shorts e Historias — usan 9:16, normalmente exportado en 1080x1920. Un video de YouTube, el encabezado de un sitio web o una presentación usan 16:9 horizontal, normalmente 1920x1080. Las publicaciones que aparecen entre otras en el feed suelen funcionar mejor en 4:5, que ocupa más pantalla que un cuadrado sin recortarse.",
            "Exportar en la forma nativa importa porque, si no, la plataforma decide por ti: recorta un video horizontal dentro de un cuadro vertical o lo rodea de barras negras o borrosas, y en ambos casos lo que aprobaste no es lo que la gente ve. Si una sola grabación debe servir a varios destinos, haz la lista antes de grabar para que quien filma deje espacio alrededor del sujeto, y nombra cada archivo con su formato.",
          ],
        },
        {
          heading: "¿Qué es una zona segura y cuánto del cuadro conviene dejar libre?",
          paragraphs: [
            "La zona segura es la parte del cuadro que ninguna interfaz va a tapar. En las plataformas verticales, el nombre de la cuenta, el texto, la línea de música y los botones van encima de la parte de abajo del video y a lo largo del borde derecho, así que un texto puesto ahí queda oculto. Esas capas cambian entre aplicaciones y con cada actualización, por eso no existe una medida exacta que sirva en todos lados.",
            "Lo práctico es mantener todo lo que se debe leer o ver — caras, producto, precios, subtítulos, un teléfono — en la parte central del cuadro, con márgenes amplios abajo y a la derecha. Revisa la exportación final en la vista previa de cada aplicación o en un borrador antes de publicar; es la única prueba confiable de lo que verá la gente. En video horizontal, aleja los títulos de los bordes, donde algunos reproductores ponen controles.",
          ],
        },
        {
          heading: "¿Cómo recorta la cuadrícula más alta de Instagram tus publicaciones y portadas de Reels?",
          paragraphs: [
            "La cuadrícula del perfil de Instagram dejó de mostrar miniaturas cuadradas en enero de 2025 y ahora muestra rectángulos más altos. PetaPixel informó que el cambio llegó a todos los usuarios y citó al jefe de Instagram, Adam Mosseri, diciendo que la mayoría de lo que se sube es vertical y que recortarlo a cuadrado es \"pretty brutal\" (bastante brutal) ([PetaPixel](https://petapixel.com/2025/01/23/instagram-swaps-square-profile-grids-for-rectangles/)). El resultado es que una publicación o portada de Reel pensada para la cuadrícula cuadrada puede perder sus bordes, o mostrar una cara o un titular cortado, en tu perfil.",
            "Planea la miniatura del perfil cuando planeas el video. Pon al protagonista y cualquier texto de portada en el centro del cuadro, lejos de los bordes de arriba y abajo, y revisa la vista previa en tu perfil después de publicar. Si una miniatura se recorta mal, cambia la vista previa en la configuración de la publicación en lugar de volver a subir el video.",
          ],
        },
      ],
    },
  },
  {
    id: "color-grading-vs-correction-guide",
    en: {
      slug: "color-grading-vs-color-correction-guide",
      metadataTitle: "Color Grading vs Correction",
      title: "Color grading vs color correction: What is the difference?",
      description:
        "Understand technical color correction (white balance, exposure) vs creative color grading (stylized looks, LUTs, mood).",
      eyebrow: "Post-Production / Color",
      answer:
        "Color correction fixes exposure and white balance; color grading applies stylistic creative looks and emotional tones.",
      proof: {
        href: "/portfolio/my-dler",
        title: "My D'ler",
        description:
          "Approved portfolio credits include published color grading and post-production. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "What is the difference between color correction and color grading?",
          paragraphs: [
            "Correction makes the footage accurate; grading makes it look a particular way. Correction comes first and is technical: setting white balance so white things look white, bringing exposure to a sensible level, recovering detail in highlights and shadows, and matching clips from different cameras or different times of day so they cut together without a jump.",
            "Grading comes second and is a creative decision: warmer or cooler, more or less contrast, a muted or saturated palette, a look that suits the brand. Doing them in that order matters. A creative look or LUT applied to uncorrected footage amplifies whatever was wrong underneath — a blue cast becomes a stronger blue cast — and every clip ends up needing its own fix. Footage shot in a LOG or RAW profile looks flat on purpose and always needs the correction step before it resembles the scene.",
          ],
        },
        {
          heading: "What can you do during filming to make colour work easier?",
          paragraphs: [
            "Set white balance manually instead of leaving it on automatic, which shifts as the camera moves between windows and lamps and leaves the editor matching drifting colour clip by clip. Avoid mixing light sources of different colours on the same face; daylight from a window and warm bulbs overhead pull skin in two directions at once, and no setting fixes both.",
            "Expose for the skin and protect the brightest areas. A white shirt, a sky or a polished surface that is blown out to pure white has no detail left to recover. If you have several cameras, set them to the same profile, frame rate and white balance before the shoot, and film a few seconds of the same scene on all of them for reference. Tell the editor which profile was used and send any LUT supplied by the camera maker, so the correction starts from the right place.",
          ],
        },
      ],
    },
    es: {
      slug: "correccion-de-color-vs-colorimetria-guia",
      metadataTitle: "Colorimetría vs Corrección Color",
      title: "Corrección de color vs colorimetría creativa: ¿Cuál es la diferencia?",
      description:
        "Comprende la diferencia entre corrección de color técnica (balance de blancos) y colorimetría estilizada creativa.",
      eyebrow: "Posproducción / Color",
      answer:
        "La corrección de color ajusta exposición y balance; la colorimetría aporta estilo creativo y personalidad visual.",
      proof: {
        href: "/es/portafolio/my-dler",
        title: "My D'ler",
        description:
          "Los créditos aprobados del portafolio incluyen corrección de color y posproducción. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Cuál es la diferencia entre corrección de color y colorimetría?",
          paragraphs: [
            "La corrección hace que el material sea fiel; la colorimetría le da un aspecto concreto. La corrección va primero y es técnica: ajustar el balance de blancos para que lo blanco se vea blanco, llevar la exposición a un nivel razonable, recuperar detalle en luces y sombras, y igualar clips de distintas cámaras o distintas horas para que se corten sin saltos.",
            "La colorimetría va después y es una decisión creativa: más cálido o más frío, más o menos contraste, una paleta apagada o saturada, un aspecto que vaya con la marca. El orden importa. Un look o una LUT aplicados sobre material sin corregir amplifican lo que estaba mal debajo — un tono azul se vuelve más azul — y cada clip termina necesitando su propio arreglo. El material grabado en perfil LOG o RAW se ve plano a propósito y siempre necesita la corrección antes de parecerse a la escena.",
          ],
        },
        {
          heading: "¿Qué se puede hacer al grabar para facilitar el trabajo de color?",
          paragraphs: [
            "Ajusta el balance de blancos de forma manual en vez de dejarlo en automático, que cambia cuando la cámara pasa de una ventana a una lámpara y obliga al editor a igualar un color que se mueve clip por clip. Evita mezclar fuentes de luz de colores distintos sobre una misma cara: la luz de día de una ventana y las bombillas cálidas del techo tiran de la piel en dos direcciones y ningún ajuste corrige ambas.",
            "Expón para la piel y protege las zonas más brillantes. Una camisa blanca, un cielo o una superficie pulida que queda en blanco puro ya no tiene detalle que recuperar. Si hay varias cámaras, configúralas con el mismo perfil, la misma velocidad y el mismo balance antes de grabar, y filma unos segundos de la misma escena con todas como referencia. Dile al editor qué perfil usaste y envía la LUT del fabricante si la hay.",
          ],
        },
      ],
    },
  },
  {
    id: "mix-audio-social-video-guide",
    en: {
      slug: "how-to-mix-audio-for-social-video",
      metadataTitle: "How to Mix Audio for Social Video",
      title: "How to mix speech, music, and sound effects for social video",
      description:
        "Learn essential audio mixing techniques: ducking background music, mastering dialogue levels (-14 LUFS), and adding impact SFX.",
      eyebrow: "Audio / Post-Production",
      answer:
        "Set dialogue at -12dB to -6dB, duck music to -22dB under speech, and master final audio output to -14 LUFS for social platforms.",
      proof: {
        href: "/portfolio/healthy-smile",
        title: "Healthy Smile",
        description:
          "Approved portfolio credits include published audio dialogue mastering. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "How do you keep music from burying speech in a social video?",
          paragraphs: [
            "By ducking: lowering the music every time someone speaks and letting it rise again in the pauses. Editing software can do this automatically from the dialogue track, but it is worth checking by ear, because automatic ducking can pump up and down awkwardly between short phrases. The goal is that every word is understood on a phone speaker, which is where most social video is heard and where low voices disappear first.",
            "Choose music that leaves room for a voice. Tracks with prominent vocals or busy melodies in the same range as speech compete with it no matter how far they are lowered, while instrumental tracks with a steady rhythm sit underneath more easily. Make sure the track is licensed for the platform and the use; music that is fine for a personal post can be blocked or muted on a business account. Listen to the final mix once on headphones and once on a phone before publishing.",
          ],
        },
        {
          heading: "Where do sound effects and natural sound fit in the mix?",
          paragraphs: [
            "Use them to support what the picture already shows, and sparingly. A sizzle on a grill, a door, a pour, the click of a product closing: short natural sounds make a cut feel real and help sound-on viewers notice the moment. Added effects such as whooshes on every transition quickly turn into noise and pull attention away from the message.",
            "Keep a clear order of importance in the mix. Speech comes first, then the sounds that carry meaning, then music as the bed underneath. Levels should be consistent from clip to clip, so a viewer is not reaching for the volume when the scene changes. Record a few seconds of room tone on location; it lets the editor fill gaps between cuts with the same background sound instead of silence. On location, see the clinic example in [Healthy Smile Miami](/portfolio/healthy-smile), recorded with video and sound by Esteban.",
          ],
        },
      ],
    },
    es: {
      slug: "como-mezclar-audio-para-videos-en-redes",
      metadataTitle: "Mezcla de Audio para Video Social",
      title: "Cómo mezclar voz, música y efectos de sonido para videos en redes",
      description:
        "Aprende técnicas esenciales de mezcla: atenuación de música de fondo (ducking), niveles de diálogo (-14 LUFS) y efectos SFX.",
      eyebrow: "Audio / Posproducción",
      answer:
        "Ajusta voces entre -12dB y -6dB, atenúa la música a -22dB bajo la voz y masteriza el resultado final a -14 LUFS para redes.",
      proof: {
        href: "/es/portafolio/healthy-smile",
        title: "Healthy Smile",
        description:
          "Los créditos aprobados del portafolio incluyen mezcla de audio. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Cómo se evita que la música tape la voz en un video para redes?",
          paragraphs: [
            "Con ducking: bajando la música cada vez que alguien habla y dejándola subir en las pausas. Los programas de edición pueden hacerlo de forma automática a partir de la pista de diálogo, pero conviene revisarlo de oído, porque el ducking automático puede subir y bajar de forma torpe entre frases cortas. La meta es que cada palabra se entienda en el altavoz de un teléfono, que es donde se escucha la mayoría del video para redes y donde las voces bajas desaparecen primero.",
            "Elige música que deje espacio a la voz. Las canciones con letra o con melodías muy cargadas en el mismo rango que el habla compiten con ella aunque las bajes mucho; las instrumentales con ritmo constante se acomodan mejor debajo. Asegúrate de que la música tenga licencia para esa plataforma y ese uso, y escucha la mezcla final una vez con audífonos y otra en un teléfono.",
          ],
        },
        {
          heading: "¿Dónde encajan los efectos y el sonido natural en la mezcla?",
          paragraphs: [
            "Úsalos para reforzar lo que la imagen ya muestra, y con moderación. El chisporroteo de una parrilla, una puerta, algo que se sirve, el clic de un producto al cerrarse: los sonidos naturales cortos hacen que un corte se sienta real y ayudan a que quien tiene el sonido activado note el momento. Los efectos agregados, como un silbido en cada transición, se vuelven ruido rápidamente y distraen del mensaje.",
            "Mantén un orden claro en la mezcla. Primero la voz, luego los sonidos que llevan significado y después la música como base. Los niveles deben ser parejos de un clip a otro para que nadie tenga que tocar el volumen cuando cambia la escena. Graba unos segundos de tono de sala en el lugar; así el editor llena los huecos entre cortes con el mismo fondo y no con silencio. Como ejemplo en locación, mira [Healthy Smile Miami](/es/portafolio/healthy-smile).",
          ],
        },
      ],
    },
  },
  {
    id: "select-broll-corporate-guide",
    en: {
      slug: "how-to-select-broll-for-corporate-video",
      metadataTitle: "How to Select Corporate B-Roll",
      title: "How to select supporting B-roll footage for corporate videos",
      description:
        "Learn how to pair spoken interview points with context-relevant B-roll, movement shots, and workplace interactions.",
      eyebrow: "Editing / B-Roll Selection",
      answer:
        "Select B-roll that visually demonstrates what the speaker describes, alternating wide establishing shots with tight action cutaways.",
      proof: {
        href: "/portfolio/my-dler",
        title: "My D'ler",
        description:
          "Approved portfolio credits include published corporate B-roll integration. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "How do you choose B-roll that supports what the speaker is saying?",
          paragraphs: [
            "Match each cutaway to a specific sentence. B-roll works when it shows the thing being described at the moment it is described: the warehouse when the speaker mentions shipping, the team at a whiteboard when they talk about planning, a customer at the counter when they talk about service. Generic shots of hands on keyboards or city skylines fill time without adding information, and viewers learn to ignore them.",
            "Cut to B-roll on a natural pause or the start of a phrase, and come back to the speaker for the sentence that carries the main point, so the audience sees who is making the claim. Build a shot list from the script before filming: underline every noun and action the speaker mentions and plan one or two shots for each. That list is what turns a talking-head recording into a corporate video that explains rather than simply records.",
          ],
        },
        {
          heading: "What B-roll should a company film so the editor has enough to work with?",
          paragraphs: [
            "More variety than seems necessary, in short, steady clips. For each location, film a wide shot that shows the whole space, a medium shot of people working, and several close details — hands, products, screens, tools, signage. Hold each shot still for around ten seconds; short clips with movement in the first and last second are difficult to use.",
            "Film people doing their real work rather than posing, and get permission from anyone who will be recognisable. Avoid screens showing confidential information and whiteboards with client names. Capture a few moments with movement through the space, such as a slow walk down a corridor or someone opening a door, which help the editor move between ideas. Label the folders by location and send a short note naming any shot that must not be used, so nothing sensitive reaches the final cut.",
          ],
        },
      ],
    },
    es: {
      slug: "como-seleccionar-broll-para-video-corporativo",
      metadataTitle: "Selección B-Roll Video Corporativo",
      title: "Cómo seleccionar tomas de apoyo B-roll para videos corporativos",
      description:
        "Aprende a combinar relatos de entrevistas con tomas de apoyo relevantes, movimiento e interacciones de equipo.",
      eyebrow: "Edición / Selección B-Roll",
      answer:
        "Elige tomas de apoyo que ilustren exactamente lo que relata el hablante, alternando planos generales con detalles de acción.",
      proof: {
        href: "/es/portafolio/my-dler",
        title: "My D'ler",
        description:
          "Los créditos aprobados del portafolio incluyen integración de tomas de apoyo B-roll. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Cómo se elige el material de apoyo que refuerza lo que dice quien habla?",
          paragraphs: [
            "Uniendo cada toma de apoyo a una frase concreta. El B-roll funciona cuando muestra lo que se describe en el momento en que se describe: el almacén cuando se habla de envíos, el equipo frente a una pizarra cuando se habla de planificación, un cliente en el mostrador cuando se habla de servicio. Las tomas genéricas de manos en un teclado o de edificios llenan tiempo sin aportar nada, y el público aprende a ignorarlas.",
            "Corta al material de apoyo en una pausa natural o al inicio de una frase, y vuelve a la persona para la oración que lleva la idea principal, así el público ve quién lo afirma. Arma una lista de tomas a partir del guion antes de grabar: subraya cada sustantivo y cada acción que menciona quien habla y planea una o dos tomas para cada uno. Esa lista convierte una cabeza parlante en un video corporativo que explica en vez de solo registrar.",
          ],
        },
        {
          heading: "¿Qué material de apoyo debe grabar una empresa para que el editor tenga suficiente?",
          paragraphs: [
            "Más variedad de la que parece necesaria, en clips cortos y estables. En cada lugar, graba un plano general que muestre todo el espacio, un plano medio de personas trabajando y varios detalles cercanos: manos, productos, pantallas, herramientas, letreros. Sostén cada toma quieta unos diez segundos; los clips cortos con movimiento al principio y al final son difíciles de usar.",
            "Graba a las personas haciendo su trabajo real en lugar de posar, y pide permiso a cualquiera que vaya a ser reconocible. Evita pantallas con información confidencial y pizarras con nombres de clientes. Captura algunos momentos con movimiento por el espacio, como caminar despacio por un pasillo o abrir una puerta, que ayudan al editor a pasar de una idea a otra. Nombra las carpetas por lugar y avisa qué tomas no se deben usar.",
            "Para cocinas y salones, mira el servicio de [video para restaurantes en Miami](/es/video-para-restaurantes-miami).",
          ],
        },
      ],
    },
  },
  {
    id: "ideal-video-length-guide",
    en: {
      slug: "ideal-video-length-for-social-platforms",
      metadataTitle: "Ideal Video Length by Platform",
      title: "Ideal video length best practices across social platforms",
      description:
        "Recommended duration benchmarks for Instagram Reels (15-30s), TikTok (20-45s), YouTube Shorts (<60s), and YouTube (8-15 mins).",
      eyebrow: "Strategy / Video Length",
      answer:
        "Keep paid social ads under 30 seconds, organic Reels/TikToks between 20 to 45 seconds, and YouTube content between 8 to 12 minutes.",
      proof: {
        href: "/portfolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Approved portfolio credits include published short-form video editing. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "How long should a social video be?",
          paragraphs: [
            "As long as the idea needs and not a second longer. There is no single ideal length that holds across platforms or topics; what holds is that viewers on a mobile feed decide in the first few seconds and leave the moment a video stops giving them something new. A fifteen-second clip that drags loses people faster than a ninety-second clip where every few seconds something changes or a new point lands.",
            "A practical way to set length is to write the message as a list of beats — the hook, each point, the call to action — and give each beat only the time it needs to be understood. If a beat can be cut without the viewer missing anything, cut it. Short vertical feeds reward single ideas; a longer explanation usually belongs on YouTube or a website, with a short clip pointing to it rather than trying to contain it.",
          ],
        },
        {
          heading: "How can you tell whether a video is too long?",
          paragraphs: [
            "Check where people stop watching. Instagram, TikTok and YouTube all show a retention graph for each video in their analytics, and the shape is more useful than the average: a steep drop in the first seconds means the opening did not earn attention, while a sudden fall later points to the exact moment the video lost its way.",
            "Compare a few of your own videos rather than an industry rule. If people consistently leave at the same kind of moment — a long introduction, a pause while the speaker thinks, a repeated point — that is what to cut next time. Before publishing, watch the edit once on a phone at normal speed without skipping; anything you are tempted to skip, a viewer will skip too, usually by leaving. Keep the important information early, so even viewers who leave before the end have the main point.",
          ],
        },
      ],
    },
    es: {
      slug: "duracion-ideal-de-video-para-redes-sociales",
      metadataTitle: "Duración Ideal Video en Redes",
      title: "Duración ideal de video recomendada según cada plataforma social",
      description:
        "Duraciones recomendadas para Instagram Reels (15-30s), TikTok (20-45s), Shorts (<60s) y YouTube (8-15 min).",
      eyebrow: "Estrategia / Duración de Video",
      answer:
        "Mantén anuncios pagados por debajo de 30 segundos, Reels/TikToks orgánicos entre 20 y 45 segundos y YouTube entre 8 y 12 minutos.",
      proof: {
        href: "/es/portafolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Los créditos aprobados del portafolio incluyen edición en formato corto. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Cuánto debe durar un video para redes?",
          paragraphs: [
            "Lo que la idea necesite y ni un segundo más. No hay una duración ideal única que sirva para todas las plataformas o temas; lo que sí se cumple es que en un feed móvil la gente decide en los primeros segundos y se va en cuanto el video deja de darle algo nuevo.",
            "Una forma práctica de fijar la duración es escribir el mensaje como una lista de momentos — el gancho, cada punto, la llamada a la acción — y darle a cada uno solo el tiempo que necesita para entenderse. Si un momento se puede quitar sin que la persona se pierda nada, quítalo. Los feeds verticales premian una sola idea; una explicación larga suele ir en YouTube o en un sitio web, con un clip corto que lleve hacia allí.",
            "Para locales de comida, revisa el servicio de [video para restaurantes en Miami](/es/video-para-restaurantes-miami).",
          ],
        },
        {
          heading: "¿Cómo saber si un video es demasiado largo?",
          paragraphs: [
            "Mirando dónde deja de verlo la gente. Instagram, TikTok y YouTube muestran en sus estadísticas una gráfica de retención para cada video, y su forma dice más que el promedio: una caída fuerte en los primeros segundos indica que la apertura no ganó atención, y una caída repentina más adelante señala el momento exacto en que el video perdió el rumbo.",
            "Compara varios de tus propios videos en lugar de seguir una regla general. Si la gente se va siempre en el mismo tipo de momento — una introducción larga, una pausa mientras alguien piensa, una idea repetida — eso es lo que hay que cortar la próxima vez. Antes de publicar, mira la edición una vez en el teléfono, a velocidad normal y sin adelantar: lo que tengas ganas de saltar, el público también lo saltará, normalmente yéndose. Pon la información importante al principio.",
          ],
        },
      ],
    },
  },
  {
    id: "design-video-thumbnails-guide",
    en: {
      slug: "how-to-design-clickable-video-thumbnails",
      metadataTitle: "Designing Clickable Thumbnails",
      title: "How to design high-CTR clickable video thumbnails",
      description:
        "Principles of high-click-through-rate video thumbnails: expressive faces, high-contrast text, 3-element composition, and mobile preview scaling.",
      eyebrow: "Visual Design / Thumbnails",
      answer:
        "Combine an expressive close-up facial crop, a 3-word bold title hook, and a high-contrast background element at 1280x720 resolution.",
      proof: {
        href: "/portfolio/my-dler",
        title: "My D'ler",
        description:
          "Approved portfolio credits include published thumbnail visual design. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "What makes a video thumbnail clear on a small screen?",
          paragraphs: [
            "Few elements and strong contrast. Most thumbnails are seen at the size of a fingertip in a feed or a search result, so anything beyond about three focal points — usually a face, an object and a few words — turns into clutter. Pick one main subject, make it large, and separate it from the background with light, colour or a clean edge.",
            "Text should be short enough to read at a glance and say something the title does not; repeating the title wastes the space. Use a heavy, simple font and keep letters away from the bottom-right corner on YouTube, where the video length is displayed. A face showing a clear expression draws attention, but only if it relates to the video's subject. Design at full resolution, then check the thumbnail shrunk down to phone size next to other videos before you decide.",
          ],
        },
        {
          heading: "How do you make a thumbnail that matches the video and gets clicked for the right reasons?",
          paragraphs: [
            "Build it from a real frame or a photo taken during the shoot, not a promise the video does not keep. A thumbnail that shows something the viewer never sees produces the click and then the immediate exit, which tells the platform the video disappointed people. Planning a thumbnail shot during filming — the product held up to camera, the finished result, the speaker reacting — gives you a sharp, well-lit image instead of a blurry still pulled from motion.",
            "Keep a consistent layout across a series, such as the same position for text and the same brand colour, so returning viewers recognise your videos in a crowded feed. On YouTube you can test alternatives over time; on Instagram and TikTok, choose the cover frame deliberately rather than accepting whatever the app picks. Save the layered design file so the next thumbnail starts from it.",
          ],
        },
      ],
    },
    es: {
      slug: "como-disenar-miniaturas-de-video-atractivas",
      metadataTitle: "Diseño Miniaturas de Video",
      title: "Cómo diseñar miniaturas de video atractivas y de alto clic (CTR)",
      description:
        "Principios de diseño para miniaturas con alto porcentaje de clics: expresiones faciales, contraste y regla de 3 elementos.",
      eyebrow: "Diseño Visual / Miniaturas",
      answer:
        "Combina una expresión facial cercana, un texto en negrita de 3 palabras y un fondo de alto contraste en resolución 1280x720.",
      proof: {
        href: "/es/portafolio/my-dler",
        title: "My D'ler",
        description:
          "Los créditos aprobados del portafolio incluyen diseño de miniaturas. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Qué hace que una miniatura de video se vea clara en una pantalla pequeña?",
          paragraphs: [
            "Pocos elementos y mucho contraste. La mayoría de las miniaturas se ven del tamaño de la yema de un dedo en un feed o en un resultado de búsqueda, así que más de unos tres puntos de atención — normalmente una cara, un objeto y pocas palabras — se convierte en desorden. Elige un sujeto principal, hazlo grande y sepáralo del fondo con luz, color o un borde limpio.",
            "El texto debe ser lo bastante corto para leerse de un vistazo y decir algo que el título no dice; repetir el título desperdicia el espacio. Usa una letra gruesa y sencilla, y en YouTube aleja el texto de la esquina inferior derecha, donde aparece la duración. Una cara con una expresión clara llama la atención, pero solo si tiene que ver con el tema. Diseña a resolución completa y luego revisa la miniatura reducida al tamaño de un teléfono junto a otros videos.",
          ],
        },
        {
          heading: "¿Cómo se hace una miniatura que coincida con el video y reciba clics por las razones correctas?",
          paragraphs: [
            "Partiendo de un cuadro real o de una foto tomada en la grabación, no de una promesa que el video no cumple. Una miniatura que muestra algo que la persona nunca ve consigue el clic y luego la salida inmediata, y eso le indica a la plataforma que el video decepcionó. Planear una toma para la miniatura durante la grabación — el producto frente a la cámara, el resultado terminado, la reacción de quien habla — te da una imagen nítida y bien iluminada en vez de un cuadro borroso sacado de un movimiento.",
            "Mantén un diseño constante en una serie, con el texto en el mismo lugar y el mismo color de marca, para que quien vuelve reconozca tus videos. En Instagram y TikTok, elige la portada a propósito en lugar de aceptar la que propone la aplicación, y guarda el archivo de diseño por capas para la siguiente.",
          ],
        },
      ],
    },
  },
  {
    id: "improve-video-retention-guide",
    en: {
      slug: "how-to-improve-video-retention-rate",
      metadataTitle: "Improving Video Retention Rates",
      title: "How to improve audience retention rates in video editing",
      description:
        "Editing techniques to fix viewer drop-off: pattern interrupts, sound effects, speed ramping, and removing verbal fluff.",
      eyebrow: "Post-Production / Retention",
      answer:
        "Insert visual pattern interrupts every 4 to 6 seconds, cut dead air pauses, and use subtle sound effects to signal scene shifts.",
      proof: {
        href: "/portfolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Approved portfolio credits include published fast-paced video editing. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "What are pattern interrupts, and how do they keep people watching?",
          paragraphs: [
            "A pattern interrupt is a small visual or audio change that resets attention: a cut to a closer angle, a gentle zoom on a key word, a text label appearing, a cutaway to what the speaker is describing, a short sound accent. Attention fades when a shot stays the same for too long, especially on a phone, and a change every few seconds gives the eye a new reason to stay.",
            "The change should mean something. Zooming in on the sentence that matters, or cutting to the product as it is named, keeps viewers and helps them follow; random effects on every line feel restless and make the message harder to absorb. Filming with this in mind helps the editor a great deal: two camera angles, a few close-ups and some B-roll of the subject give natural interrupts that do not have to be manufactured with digital zooms.",
          ],
        },
        {
          heading: "Which editing choices raise retention more than effects do?",
          paragraphs: [
            "Cutting dead air and getting to the point. The largest gains usually come from removing the slow start, the repeated sentence and the pause while someone searches for a word, not from adding motion graphics. Start on the most interesting moment, then explain; viewers forgive a fast opening far more readily than a slow one.",
            "Captions keep sound-off viewers following along, and a clear structure helps everyone: say what the video will cover, deliver it in order, and signal when a new point begins. Avoid announcing the ending too early, since a viewer who thinks the video is finished leaves. After publishing, check the retention graph in the platform's analytics and look for the exact second people drop; the next edit can fix that kind of moment. Small, repeated improvements to openings and pacing outlast any single trick.",
          ],
        },
      ],
    },
    es: {
      slug: "como-mejorar-la-retencion-de-audiencia-en-video",
      metadataTitle: "Retención Audiencia en Video",
      title: "Cómo mejorar la retención de audiencia en la edición de video",
      description:
        "Técnicas de edición para evitar la caída de espectadores: interrupción de patrones, efectos de sonido y eliminación de pausas.",
      eyebrow: "Posproducción / Retención",
      answer:
        "Aplica interrupciones visuales cada 4 a 6 segundos, elimina pausas muertas y utiliza efectos de sonido para marcar cambios.",
      proof: {
        href: "/es/portafolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Los créditos aprobados del portafolio incluyen edición rítmica. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Qué son las interrupciones de patrón y cómo hacen que la gente siga mirando?",
          paragraphs: [
            "Una interrupción de patrón es un pequeño cambio visual o de sonido que reinicia la atención: un corte a un ángulo más cercano, un zoom suave en una palabra clave, un texto que aparece, una toma de apoyo de lo que se describe, un acento sonoro breve. La atención baja cuando una toma se mantiene igual demasiado tiempo, sobre todo en el teléfono, y un cambio cada pocos segundos le da a la mirada una nueva razón para quedarse.",
            "El cambio debe significar algo. Acercarse en la frase que importa, o cortar al producto cuando se nombra, retiene y ayuda a seguir el hilo; los efectos al azar en cada línea se sienten inquietos y dificultan entender el mensaje. Grabar pensando en esto ayuda mucho al editor: dos ángulos de cámara, algunos primeros planos y material de apoyo dan interrupciones naturales que no hay que fabricar con zooms digitales.",
          ],
        },
        {
          heading: "¿Qué decisiones de edición suben la retención más que los efectos?",
          paragraphs: [
            "Quitar los tiempos muertos e ir al grano. Las mayores mejoras suelen venir de eliminar el inicio lento, la frase repetida y la pausa mientras alguien busca una palabra, no de agregar gráficos animados. Empieza por el momento más interesante y luego explica: el público perdona mucho más una apertura rápida que una lenta.",
            "Los subtítulos permiten seguir el video sin sonido, y una estructura clara ayuda a todos: di qué se va a ver, entrégalo en orden y marca cuándo empieza un punto nuevo. Evita anunciar el final demasiado pronto, porque quien cree que el video terminó se va. Después de publicar, revisa la gráfica de retención en las estadísticas de la plataforma y busca el segundo exacto en que la gente se va; la próxima edición puede corregir ese tipo de momento. Las mejoras pequeñas y repetidas duran más que cualquier truco.",
          ],
        },
      ],
    },
  },
  {
    id: "freelance-vs-post-agency-guide",
    en: {
      slug: "freelance-video-editor-vs-post-agency",
      metadataTitle: "Freelance Editor vs Post Agency",
      title: "Freelance video editor vs post-production agency: Which fits?",
      description:
        "Compare working directly with a specialized remote editor vs hiring a full-service post-production agency for video projects.",
      eyebrow: "Hiring / Decision Guide",
      answer:
        "Hire a specialized remote editor for direct communication, fast turnaround, and lower overhead; hire an agency for multi-team projects.",
      proof: {
        href: "/portfolio/my-dler",
        title: "My D'ler",
        description:
          "Approved portfolio credits include published specialized video editing. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "When does a freelance editor fit better than a post-production agency?",
          paragraphs: [
            "When the project needs one consistent hand and direct conversation more than it needs a large team. With a freelancer, the person who reads your notes is the person who makes the change, so nothing is lost passing between an account manager, a producer and an editor. That suits recurring social content, a single brand film, or a business that wants the same eye on every video month after month.",
            "The trade-off is capacity. One editor has a finite calendar, so very large volumes, simultaneous projects or a sudden deadline can stretch further than a team would. Ask any freelancer how they schedule work, what happens if they are unavailable, and how files are stored and backed up. The direct relationship is the advantage, but only if those practical answers are clear before the first project starts.",
          ],
        },
        {
          heading: "When is a post-production agency the better choice?",
          paragraphs: [
            "When the work needs several specialists at once or a volume one person cannot carry. An agency can put a colourist, a sound mixer, a motion designer and several editors on the same campaign, run them in parallel and absorb holidays and sick days without the client noticing. Broadcast deliverables, large multi-language campaigns and projects with strict technical specifications often benefit from that structure.",
            "The cost of the structure is distance and overhead. Notes usually travel through a producer, so it helps to agree how feedback is collected and how many rounds are included. When you compare quotes, compare what each one includes — editing, colour, sound, graphics, revisions, file formats — rather than the total alone. A freelancer and an agency can both be right; the deciding question is how many different skills the project needs at the same time.",
          ],
        },
        {
          heading: "How much does a freelance video editor charge?",
          paragraphs: [
            `It depends on how the editor bills: per video, per hour or per project. Esteban Moreno Media, a small, AI-first studio in Fort Lauderdale where Esteban edits personally, edits one Reel, TikTok or Short from your own clips for ${usd(SHORT_FORM.perVideoFrom)} per video (Starter), so the price is fixed before the edit starts. Agencies more often bill by the hour: Clutch's video production pricing guide says most agencies charge $100 to $149 an hour. Before you compare quotes, ask each editor the same three questions: how many rounds of changes are included, who keeps the project files, and whether captions and extra sizes such as 9:16 and 1:1 cost more. A per-video price and an hourly rate only compare once you know how many hours a video takes. The [local editor vs Fiverr vs agency guide](/guides/local-editor-vs-fiverr-vs-agency-miami) has the full figures and their sources.`,
          ],
        },
        {
          heading: "Is an in-house editor or an outside editor the better hire?",
          paragraphs: [
            `An in-house editor wins when you publish video every working day and need someone inside the team, and an outside editor wins when your volume is steady but smaller. The US Bureau of Labor Statistics reports that "The median annual wage for film and video editors was $75,420 in May 2025" ([BLS Occupational Outlook Handbook](https://www.bls.gov/ooh/media-and-communication/film-and-video-editors-and-camera-operators.htm), page updated August 2026). That is wages only, before benefits, software and equipment, and it covers every kind of video editor, not short-form specialists. As plain arithmetic and not a forecast, that wage would pay for about ${Math.floor(75420 / SHORT_FORM.perVideoFrom)} single videos at ${usd(SHORT_FORM.perVideoFrom)}, roughly ${Math.floor(75420 / SHORT_FORM.perVideoFrom / 52)} a week for a year. If you need fewer than that, outsourcing costs less; if you need many more, or need editing in the room, an employee fits better.`,
          ],
        },
        {
          heading: "How much does a video editor charge per hour?",
          paragraphs: [
            `Many editors and agencies bill editing by the hour, but Esteban Moreno Media does not. Editing is priced per video, from ${usd(SHORT_FORM.perVideoFrom)} on the Starter package, not by the hour, so you know the price before work starts; only filming is billed by time, ${filmingPriceText("en")}. With an hourly rate the total stays open until the end: it depends on how many hours the edit took, and a slow session or an extra round of changes adds to the bill. With a per-video price, what you pay for one finished video is fixed before the edit begins, and the written quote says how many rounds of changes are included.`,
            "To compare an hourly quote with a per-video one, ask the hourly editor how many hours a video like yours usually takes, multiply by the rate, and then add the same extras to both: captions, extra sizes and revision rounds. That gives you two numbers for the same finished video.",
          ],
        },
        {
          heading: "Freelance editor or agency: which one wins for which job?",
          paragraphs: [
            "A freelance editor wins for recurring short-form work that needs one consistent hand, and an agency wins when several specialists must work in parallel on the same campaign. The table puts the two side by side using the boundaries above, so you can match your own project to a column before asking for quotes.",
          ],
          table: {
            caption: "Freelance video editor compared with a post-production agency",
            headers: ["", "Freelance editor", "Post-production agency"],
            rows: [
              ["Wins when", "You need one consistent hand and direct conversation, such as recurring social content", "The work needs several specialists at once or a volume one person cannot carry"],
              ["Communication", "The person who reads your notes makes the change", "Notes usually travel through a producer"],
              ["Capacity", "One editor has a finite calendar", "A team absorbs holidays and sick days in parallel"],
              ["What to compare", "Per-video or per-hour pricing, included rounds of changes", "What each quote includes: editing, colour, sound, graphics, revisions, file formats"],
            ],
          },
        },
      ],
    },
    es: {
      slug: "editor-de-video-freelance-vs-agencia-de-postproduccion",
      metadataTitle: "Editor de Video Freelance o Agencia",
      title: "Editor de video freelance vs agencia de posproducción: ¿Cuál conviene?",
      description:
        "Compara un editor de video freelance desde $100 por video frente a una agencia de postproducción ($100-$149/h). Cuál conviene para tu proyecto.",
      eyebrow: "Contratación / Guía de Decisión",
      answer:
        "Elige un editor remoto especializado para trato directo y entregas rápidas; contrata agencia para proyectos con múltiples equipos.",
      proof: {
        href: "/es/portafolio/my-dler",
        title: "My D'ler",
        description:
          "Los créditos aprobados del portafolio incluyen edición remota especializada. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Cuándo conviene más un editor independiente que una agencia de postproducción?",
          paragraphs: [
            "Cuando el proyecto necesita una mano constante y conversación directa más que un equipo grande. Con un editor independiente, quien lee tus notas es quien hace el cambio, así que nada se pierde entre un ejecutivo de cuenta, un productor y un editor. Eso encaja con contenido recurrente para redes, un video de marca puntual o un negocio que quiere la misma mirada en cada video, mes tras mes.",
            "La contrapartida es la capacidad. Un solo editor tiene un calendario limitado, así que volúmenes muy grandes, varios proyectos simultáneos o una fecha límite repentina pueden tardar más de lo que tardaría un equipo. Pregúntale a cualquier editor independiente cómo organiza su agenda, qué pasa si no está disponible y cómo guarda y respalda los archivos. La relación directa es la ventaja, siempre que esas respuestas prácticas estén claras antes del primer proyecto.",
          ],
        },
        {
          heading: "¿Cuándo es mejor opción una agencia de postproducción?",
          paragraphs: [
            "Cuando el trabajo necesita varios especialistas a la vez o un volumen que una sola persona no puede llevar. Una agencia puede poner a un colorista, un mezclador de sonido, un diseñador de animación y varios editores en la misma campaña, trabajar en paralelo y cubrir vacaciones o ausencias sin que el cliente lo note. Las entregas para televisión, las campañas grandes en varios idiomas y los proyectos con especificaciones técnicas estrictas suelen aprovechar esa estructura.",
            "El costo de esa estructura es la distancia y los gastos generales. Las notas suelen pasar por un productor, así que conviene acordar cómo se reúnen los comentarios y cuántas rondas se incluyen. Al comparar cotizaciones, compara lo que incluye cada una — edición, color, sonido, gráficos, revisiones, formatos — y no solo el total. La pregunta decisiva es cuántas habilidades distintas necesita el proyecto al mismo tiempo.",
          ],
        },
        {
          heading: "¿Cuánto cobra un editor de video freelance?",
          paragraphs: [
            `Depende de cómo cobra: por video, por hora o por proyecto. Esteban Moreno Media, un pequeño estudio enfocado en IA en Fort Lauderdale donde Esteban edita personalmente, edita un Reel, TikTok o Short con tus propios clips por ${usd(SHORT_FORM.perVideoFrom)} por video (paquete Arranque), así que el precio queda fijo antes de empezar la edición. Las agencias cobran más a menudo por hora: la guía de precios de producción de video de Clutch dice que la mayoría cobra entre $100 y $149 por hora. Antes de comparar cotizaciones, hazle a cada editor las mismas tres preguntas: cuántas rondas de cambios incluye, quién se queda con los archivos del proyecto y si los subtítulos y los formatos extra, como 9:16 y 1:1, cuestan más. Un precio por video y una tarifa por hora solo se pueden comparar cuando sabes cuántas horas toma un video. La [guía de editor local vs Fiverr vs agencia](/es/guias/editor-local-vs-fiverr-vs-agencia-miami) tiene las cifras completas y sus fuentes.`,
          ],
        },
        {
          heading: "¿Conviene más un editor interno o uno externo?",
          paragraphs: [
            `Un editor interno gana cuando publicas video todos los días laborales y necesitas a alguien dentro del equipo, y un editor externo gana cuando tu volumen es constante pero menor. La Oficina de Estadísticas Laborales de EE. UU. (BLS) informa que el salario anual mediano de los editores de cine y video fue de $75,420 en mayo de 2025 ([BLS Occupational Outlook Handbook](https://www.bls.gov/ooh/media-and-communication/film-and-video-editors-and-camera-operators.htm), página actualizada en agosto de 2026). Es solo salario, antes de beneficios, software y equipo, y abarca todo tipo de editores de video, no solo especialistas en video corto. Como aritmética simple y no un pronóstico, ese salario pagaría unos ${Math.floor(75420 / SHORT_FORM.perVideoFrom)} videos sueltos a ${usd(SHORT_FORM.perVideoFrom)}, aproximadamente ${Math.floor(75420 / SHORT_FORM.perVideoFrom / 52)} por semana durante un año. Si necesitas menos que eso, externalizar cuesta menos; si necesitas muchos más, o edición dentro de la oficina, un empleado encaja mejor.`,
          ],
        },
        {
          heading: "¿Cuánto cobra un editor de video por hora?",
          paragraphs: [
            `Muchos editores y agencias cobran la edición por hora, pero Esteban Moreno Media no. La edición se cobra por video, desde ${usd(SHORT_FORM.perVideoFrom)} con el paquete Arranque, no por hora, así que sabes el precio antes de que empiece el trabajo; solo la grabación se cobra por tiempo, ${filmingPriceText("es")}. Con una tarifa por hora el total queda abierto hasta el final: depende de cuántas horas tomó la edición, y una sesión lenta o una ronda extra de cambios suben la cuenta. Con un precio por video, lo que pagas por un video terminado queda fijo antes de editar, y la cotización por escrito dice cuántas rondas de cambios incluye.`,
            "Para comparar una cotización por hora con una por video, pregúntale al editor que cobra por hora cuántas horas suele tomar un video como el tuyo, multiplícalo por su tarifa y suma a los dos los mismos extras: subtítulos, formatos adicionales y rondas de cambios. Si estás en Latinoamérica, Esteban trabaja a distancia y en español, con precios en dólares estadounidenses (USD).",
          ],
        },
        {
          heading: "¿Editor freelance o agencia: cuál gana en cada trabajo?",
          paragraphs: [
            "Un editor freelance gana en trabajo corto y recurrente que necesita una sola mano constante, y una agencia gana cuando varios especialistas deben trabajar en paralelo en la misma campaña. La tabla pone ambas opciones lado a lado con los límites descritos arriba, para que ubiques tu proyecto en una columna antes de pedir cotizaciones.",
          ],
          table: {
            caption: "Editor de video freelance comparado con una agencia de postproducción",
            headers: ["", "Editor freelance", "Agencia de postproducción"],
            rows: [
              ["Gana cuando", "Necesitas una sola mano constante y conversación directa, como en contenido social recurrente", "El trabajo requiere varios especialistas a la vez o un volumen que una persona no puede llevar"],
              ["Comunicación", "Quien lee tus notas es quien hace el cambio", "Las notas suelen pasar por un productor"],
              ["Capacidad", "Un editor tiene un calendario finito", "Un equipo absorbe vacaciones y ausencias en paralelo"],
              ["Qué comparar", "Precio por video o por hora, rondas de cambios incluidas", "Qué incluye cada cotización: edición, color, sonido, gráficos, revisiones, formatos de archivo"],
            ],
          },
        },
      ],
    },
  },
  {
    id: "drone-video-editing-guidelines-guide",
    en: {
      slug: "drone-video-editing-guidelines-florida",
      metadataTitle: "Drone Video Editing Guidelines",
      title: "Drone & aerial video editing best practices and guidelines",
      description:
        "Learn how to color grade 4K aerial shots, stabilize flight motion, add property boundary graphics, and sync aerial cuts to music.",
      eyebrow: "Aerial / Drone Post-Production",
      answer:
        "Apply digital stabilization, balance sky-to-water color exposure, and add clean graphics overlays to highlight property boundaries.",
      proof: {
        href: "/portfolio/homeowners",
        title: "Homeowners",
        description:
          "Approved portfolio credits include published aerial real estate video editing. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "How is wobbly drone footage stabilised in post-production?",
          paragraphs: [
            "With software stabilisation applied clip by clip, and with restraint. Wind and quick stick movements leave small shakes and jolts in aerial footage; a warp stabiliser analyses the motion and smooths it, which can turn a nervous pass into a calm glide. It works by cropping slightly into the frame, so it needs some spare resolution around the subject, and pushed too far it bends straight lines and makes buildings or horizons wobble like jelly.",
            "This guide is about editing aerial footage that the client or their licensed pilot supplies. The flight itself, and the licence it requires, are the pilot's responsibility; the editor works only with the files. The best results come from original files straight from the drone rather than copies downloaded from social media, which are compressed and carry less detail in sky and water. For an example of editing supplied footage, see [Homeowners](/portfolio/homeowners) and its [case study](/case-studies/homeowners).",
          ],
        },
        {
          heading: "What else does an editor check before using aerial clips?",
          paragraphs: [
            "The horizon, the colour and the cut points. A tilted horizon is the first thing viewers notice, so each clip is levelled before anything else, which again uses some of the frame. Aerial footage is often filmed in a flat profile and with the sky much brighter than the ground, so colour correction balances the two and matches the aerials to the ground-level shots in the same video.",
            "Aerial clips work best as openers, transitions and reveals rather than long sequences; a few seconds of a smooth move usually says more than a minute of circling. The editor also looks for problems that should not be published, such as recognisable people on private property or a propeller in the frame. Send the clips with a note of where and when each was filmed and who flew them, so any question about the footage can go to the person responsible for the flight.",
          ],
        },
      ],
    },
    es: {
      slug: "guias-de-edicion-de-video-con-dron-florida",
      metadataTitle: "Guía Edición Video con Dron",
      title: "Mejores prácticas y guías para edición de video aéreo con dron",
      description:
        "Aprende a realizar corrección de color en tomas aéreas 4K, estabilizar movimientos de vuelo e integrar líneas de propiedad.",
      eyebrow: "Aéreo / Posproducción con Dron",
      answer:
        "Aplica estabilización digital, equilibra el tono entre cielo y agua e integra gráficos limpios para señalar límites de terrenos.",
      proof: {
        href: "/es/portafolio/homeowners",
        title: "Homeowners",
        description:
          "Los créditos aprobados del portafolio incluyen edición de video aéreo. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Cómo se estabiliza en postproducción un video de dron con temblores?",
          paragraphs: [
            "Con estabilización por software aplicada clip por clip, y con moderación. El viento y los movimientos bruscos de los controles dejan pequeños temblores y sacudidas en las tomas aéreas; un estabilizador analiza el movimiento y lo suaviza, y puede convertir una pasada nerviosa en un deslizamiento tranquilo. Funciona recortando un poco el cuadro, así que necesita algo de resolución de sobra alrededor del sujeto, y si se fuerza demasiado dobla las líneas rectas y hace que edificios y horizontes se vean de gelatina.",
            "Esta guía trata de editar material aéreo que entrega el cliente o su piloto con licencia. El vuelo, y la licencia que exige, son responsabilidad del piloto; el editor trabaja solo con los archivos. Los mejores resultados salen de los archivos originales del dron, no de copias descargadas de redes. Como ejemplo de edición con material entregado, mira [Homeowners](/es/portafolio/homeowners) y su [caso de estudio](/es/casos-de-estudio/homeowners).",
          ],
        },
        {
          heading: "¿Qué más revisa un editor antes de usar tomas aéreas?",
          paragraphs: [
            "El horizonte, el color y los puntos de corte. Un horizonte torcido es lo primero que nota el público, así que cada clip se nivela antes que nada, lo que también consume parte del cuadro. Las tomas aéreas suelen grabarse en un perfil plano y con el cielo mucho más brillante que el suelo, de modo que la corrección de color equilibra ambos y las iguala con las tomas a nivel de suelo del mismo video.",
            "Las tomas aéreas funcionan mejor como aperturas, transiciones y revelaciones que como secuencias largas; unos segundos de un movimiento suave suelen decir más que un minuto dando vueltas. El editor también busca problemas que no deben publicarse, como personas reconocibles en una propiedad privada o una hélice dentro del cuadro. Envía los clips con una nota de dónde y cuándo se grabó cada uno y quién los voló.",
          ],
        },
      ],
    },
  },
  {
    id: "b2b-video-funnel-guide",
    en: {
      slug: "b2b-video-marketing-funnel-strategy",
      metadataTitle: "B2B Video Marketing Funnel",
      title: "How to build a B2B video marketing conversion funnel",
      description:
        "Structure top-of-funnel educational videos, middle-of-funnel case studies, and bottom-of-funnel product walkthroughs.",
      eyebrow: "B2B / Video Strategy",
      answer:
        "Align video formats to buyer awareness: educational reels for cold reach, case story edits for consideration, and demo reels for closing.",
      proof: {
        href: "/portfolio/my-dler",
        title: "My D'ler",
        description:
          "Approved portfolio credits include published B2B video marketing editing. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "Which videos belong at each stage of a B2B funnel?",
          paragraphs: [
            "Short, problem-first videos at the top; proof and detail lower down. At the awareness stage a buyer does not yet know your company, so the video should name a problem they recognise in the first seconds and offer one useful idea, usually as a short clip on LinkedIn, YouTube or Instagram. At the consideration stage the buyer is comparing options, so explainers, demonstrations and a walk through how the work is done carry more weight.",
            "At the decision stage the buyer wants evidence and a next step: a customer story told in the customer's own words, a clear outline of what working together involves, and a page where the call can be booked. Map the videos you already have to these stages before making new ones; most companies find several pieces at the top and nothing to help a buyer who is nearly ready to decide.",
          ],
        },
        {
          heading: "How do you connect funnel videos so viewers move to the next step?",
          paragraphs: [
            "Give every video one next step and make it match the stage. A short awareness clip should point to a longer explainer or an article, not straight to a sales call; a detailed demonstration can point to a booking page. When a video asks for too much too early, viewers simply leave.",
            "Host the deeper videos on your own website pages, next to the text that explains the offer, so the person who arrives from a social clip finds the full answer in one place. Use the same names, colours and opening style across the series, so a viewer recognises your company from one video to the next. Then measure each stage separately: views and watch time at the top, clicks to the next piece in the middle, and enquiries at the end. A gap in that chain shows exactly which video to make next.",
          ],
        },
        {
          heading: "What does LinkedIn say about how video reaches people?",
          paragraphs: [
            "LinkedIn's help page says you cannot post straight to the full-screen vertical video feed on mobile: you post a video normally, and it may become eligible for the video tab or carousel based on relevance and performance. It also says taller ratios may be cropped and wider ones fitted to the screen, and that the tab is not available on desktop ([LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/a6290168), read 7 December 2026).",
            "On 12 March 2026 LinkedIn said it is reducing engagement bait, including comment-to-agree prompts and videos that do not match their text ([LinkedIn news](https://news.linkedin.com/2026/ImprovingTheFeed)). A day later it said engagement pods and automated comments are not allowed and that it limits the reach of inauthentic activity ([LinkedIn news](https://news.linkedin.com/2026/authentic-content-and-conversations)). In the edit: frame for both crops, add captions, and make the post text describe the video exactly. Vendor claims about first-hour windows are not on these pages; see the [platform change log](/guides/platform-changes-confirmed-vs-reported).",
          ],
          fold: {
            summary: "What LinkedIn says it avoids recommending",
            paragraphs: [
              "LinkedIn's content recommendations page lists posts that only promote products or events without useful insight, explicit asks for likes or shares, and copying others' content without adding your own insight, as content it avoids or limits. It shows no date, only a 2026 footer ([LinkedIn](https://www.linkedin.com/blog/content-recommendations-avoid), read 7 December 2026). Its AI guidance recommends, but does not require, telling readers when AI heavily shaped a post ([LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/a1481496)).",
            ],
          },
        },
      ],
    },
    es: {
      slug: "estrategia-de-embudo-de-video-marketing-b2b",
      metadataTitle: "Embudo Video Marketing B2B",
      title: "Cómo construir un embudo de conversión con video marketing B2B",
      description:
        "Estructura videos educativos para atracción, casos de éxito para evaluación y demostraciones de producto para cierre.",
      eyebrow: "B2B / Estrategia de Video",
      answer:
        "Adapta el contenido a cada etapa del cliente: reels educativos para alcance, historias de éxito para evaluación y demos para venta.",
      proof: {
        href: "/es/portafolio/my-dler",
        title: "My D'ler",
        description:
          "Los créditos aprobados del portafolio incluyen edición de video B2B. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Qué videos corresponden a cada etapa de un embudo B2B?",
          paragraphs: [
            "Videos cortos que empiezan por el problema arriba, y prueba y detalle más abajo. En la etapa de descubrimiento el comprador todavía no conoce tu empresa, así que el video debe nombrar en los primeros segundos un problema que reconozca y ofrecer una idea útil, normalmente como clip corto en LinkedIn, YouTube o Instagram. En la etapa de evaluación el comprador compara opciones, y ahí pesan más las explicaciones, las demostraciones y un recorrido por cómo se hace el trabajo.",
            "En la etapa de decisión el comprador quiere evidencia y un siguiente paso: la historia de un cliente contada con sus propias palabras, un resumen claro de lo que implica trabajar juntos y una página donde reservar la llamada. Ubica los videos que ya tienes en estas etapas antes de hacer nuevos; muchas empresas tienen varias piezas arriba y nada para quien está a punto de decidir.",
          ],
        },
        {
          heading: "¿Cómo se conectan los videos del embudo para que la gente avance al siguiente paso?",
          paragraphs: [
            "Dándole a cada video un solo siguiente paso, acorde con su etapa. Un clip corto de descubrimiento debe llevar a una explicación más larga o a un artículo, no directo a una llamada de ventas; una demostración detallada sí puede llevar a una página de reservas. Cuando un video pide demasiado demasiado pronto, la gente simplemente se va.",
            "Publica los videos más profundos en páginas de tu propio sitio, junto al texto que explica la oferta, para que quien llega desde un clip en redes encuentre la respuesta completa en un solo lugar. Usa los mismos nombres, colores y estilo de apertura en toda la serie, para que se reconozca tu empresa de un video a otro. Luego mide cada etapa por separado: reproducciones y tiempo de visualización arriba, clics a la siguiente pieza en el medio y solicitudes al final. Un hueco en esa cadena indica qué video hacer después.",
          ],
        },
        {
          heading: "¿Qué dice LinkedIn sobre cómo llega el video a las personas?",
          paragraphs: [
            "La página de ayuda de LinkedIn dice que no puedes publicar directamente en el feed vertical de video a pantalla completa en el móvil: publicas un video de la forma normal, y puede volverse apto para la pestaña o el carrusel de video según su relevancia y su rendimiento. También dice que las proporciones más altas pueden recortarse y las más anchas ajustarse a la pantalla, y que la pestaña no está disponible en escritorio ([Ayuda de LinkedIn](https://www.linkedin.com/help/linkedin/answer/a6290168), leída el 7 de diciembre de 2026).",
            "El 12 de marzo de 2026 LinkedIn dijo que reduce el anzuelo de interacción, incluidas las peticiones de comentar para estar de acuerdo y los videos que no coinciden con su texto ([noticias de LinkedIn](https://news.linkedin.com/2026/ImprovingTheFeed)). Un día después dijo que los grupos de engagement (pods) y los comentarios automatizados no están permitidos y que limita el alcance de la actividad no auténtica ([noticias de LinkedIn](https://news.linkedin.com/2026/authentic-content-and-conversations)). En la edición: encuadra para ambos recortes, añade subtítulos y haz que el texto de la publicación describa el video con exactitud. Las afirmaciones de proveedores sobre ventanas de la primera hora no están en estas páginas; mira el [registro de cambios de plataforma](/es/guias/cambios-de-plataformas-confirmados-vs-reportados).",
          ],
          fold: {
            summary: "Lo que LinkedIn dice que evita recomendar",
            paragraphs: [
              "La página de recomendaciones de contenido de LinkedIn lista como contenido que evita o limita las publicaciones que solo promocionan productos o eventos sin una idea útil, los pedidos explícitos de me gusta o de compartir, y copiar el contenido de otros sin aportar una idea propia. No muestra fecha, solo un pie de página de 2026 ([LinkedIn](https://www.linkedin.com/blog/content-recommendations-avoid), leída el 7 de diciembre de 2026). Su guía sobre IA recomienda, pero no exige, avisar a los lectores cuando la IA dio forma en gran medida a una publicación ([Ayuda de LinkedIn](https://www.linkedin.com/help/linkedin/answer/a1481496)).",
            ],
          },
        },
      ],
    },
  },
  {
    id: "prepare-audio-for-editing-guide",
    en: {
      slug: "how-to-prepare-audio-for-video-editing",
      metadataTitle: "How to Prepare Audio for Editing",
      title: "How to prepare and organize audio files for video editing",
      description:
        "Best practices for exporting 24-bit WAV audio stems, syncing external lavalier tracks, and eliminating ambient room noise.",
      eyebrow: "Audio / Preparation",
      answer:
        "Export uncompressed 24-bit 48kHz WAV audio files, record a reference clap for visual sync, and record 10 seconds of room tone.",
      proof: {
        href: "/portfolio/healthy-smile",
        title: "Healthy Smile",
        description:
          "Approved portfolio credits include published audio track restoration. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "Why should you record room tone on location?",
          paragraphs: [
            "Because every room has its own background sound, and the editor needs a clean sample of it. Before or after the interview, ask everyone to stay still and silent and record about ten seconds of the empty room with the same microphones in the same positions. That recording lets the editor fill gaps between cuts with matching background sound instead of dead silence, which the ear notices immediately as a jump.",
            "Room tone also gives noise-reduction tools a reference: they can learn the hum of an air conditioner or a refrigerator and remove it from the dialogue more cleanly than when they have to guess. Record a fresh sample whenever something in the room changes, such as a fan switched on or a window opened. On location, see the clinic example in [Healthy Smile Miami](/portfolio/healthy-smile), where Esteban recorded video and sound, and the [Healthy Smile case study](/case-studies/healthy-smile).",
          ],
        },
        {
          heading: "How should audio files be organised before they go to the editor?",
          paragraphs: [
            "Keep every audio file exactly as the recorder made it, in a folder per recorder or per microphone, and never rename them in a way that removes the original name; that name and its timestamp are how an editor syncs sound to picture. If the recorder writes a separate file per channel, send all of them, even the ones that seem silent.",
            "Add a simple note: which microphone was on which person, which recorder matches which camera, and any take where something went wrong, such as a dropped signal or a loud noise. A clap at the start of each take, visible on camera and audible on every recorder, makes syncing fast and reliable. Send music and voice-over as separate files rather than mixed into the video, at the highest quality you have, so the editor can balance levels instead of working around them.",
          ],
        },
      ],
    },
    es: {
      slug: "como-preparar-audio-para-edicion-de-video",
      metadataTitle: "Preparar Audio para Edición",
      title: "Cómo preparar y organizar archivos de audio para edición de video",
      description:
        "Buenas prácticas para exportar archivos WAV a 24 bits, sincronizar micrófonos de solapa y eliminar ruido ambiental.",
      eyebrow: "Audio / Preparación",
      answer:
        "Exporta audio WAV a 48kHz sin compresión, graba una palmada de sincronización y registra 10 segundos de tono de sala.",
      proof: {
        href: "/es/portafolio/healthy-smile",
        title: "Healthy Smile",
        description:
          "Los créditos aprobados del portafolio incluyen restauración de pistas de audio. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Por qué conviene grabar el tono de sala en el lugar?",
          paragraphs: [
            "Porque cada espacio tiene su propio sonido de fondo y el editor necesita una muestra limpia. Antes o después de la entrevista, pide a todos que se queden quietos y en silencio, y graba unos diez segundos del cuarto vacío con los mismos micrófonos en las mismas posiciones. Esa grabación permite rellenar los huecos entre cortes con el mismo fondo en lugar de con silencio total, que el oído nota de inmediato como un salto.",
            "El tono de sala también sirve de referencia a las herramientas de reducción de ruido: aprenden el zumbido del aire acondicionado o de una nevera y lo quitan del diálogo con más limpieza que si tuvieran que adivinar. Graba una muestra nueva cada vez que cambie algo en el cuarto. Como ejemplo en locación, mira [Healthy Smile Miami](/es/portafolio/healthy-smile), donde Esteban grabó video y sonido, y su [caso de estudio](/es/casos-de-estudio/healthy-smile).",
          ],
        },
        {
          heading: "¿Cómo se organizan los archivos de audio antes de enviarlos al editor?",
          paragraphs: [
            "Conserva cada archivo de audio tal como lo creó la grabadora, en una carpeta por grabadora o por micrófono, y nunca lo renombres de forma que se pierda el nombre original: ese nombre y su marca de tiempo son los que permiten sincronizar el sonido con la imagen. Si la grabadora crea un archivo por canal, envíalos todos, incluso los que parezcan vacíos.",
            "Agrega una nota sencilla: qué micrófono llevaba cada persona, qué grabadora corresponde a qué cámara y en qué toma algo salió mal, como una señal que se cortó o un ruido fuerte. Una palmada al inicio de cada toma, visible en cámara y audible en todas las grabadoras, hace la sincronización rápida y confiable. Envía la música y la voz en off como archivos separados y no mezclados en el video, con la mayor calidad que tengas, para que el editor pueda equilibrar los niveles.",
          ],
        },
      ],
    },
  },
  {
    id: "testimonial-script-template-guide",
    en: {
      slug: "customer-testimonial-video-script-template",
      metadataTitle: "Testimonial Video Script Template",
      title: "Customer testimonial video question framework & script template",
      description:
        "Effective 5-question interview framework to elicit authentic, story-driven customer video testimonials.",
      eyebrow: "Testimonials / Script Template",
      answer:
        "A client testimonial video script is a list of questions, not lines to read. Ask the customer, in the order the story happened, about their situation before working with you, what made them hesitate, the moment they decided, what changed afterwards and who they would recommend you to, then ask them to repeat each question inside their answer so every clip stands alone. Below you will find a copy-and-paste opening to read aloud, twelve interview questions with follow-ups, a one-sentence permission line and a cut order for a one to two minute website version. Nothing in it is written for the customer: the words are theirs, and the edit builds the story from their answers.",
      proof: {
        href: "/portfolio/healthy-smile",
        title: "Healthy Smile Miami",
        description:
          "Social-media videos for a Miami dental clinic, made on assignment with the agency 300 Bees: filmed on location with video and sound, then edited. Not a testimonial: linked as a public sample of on-location filming with sound, not as evidence of testimonial work.",
      },
      sections: [
        // Definition-first and a usable script (overnight loop row 32): GSC
        // "client testimonial video script" 8 impressions at position 46;
        // autocomplete "what is a video testimonial", "testimonial video questions".
        {
          heading: "What is a video testimonial?",
          paragraphs: [
            "A video testimonial is a short recorded interview in which a real customer explains, in their own words, the problem they had, why they chose a business and what changed afterwards. It works because the viewer hears it from someone like them rather than from the company. The usual form is a seated interview filmed with clean sound, cut into one full version for the website and a few short clips for social media.",
            "It is not an ad read from a script, and it is not a screenshot of a review. The customer answers open questions and the editor builds the story from those answers, so nothing in it is written for them. That is also why it needs the customer's signed permission to publish their face, name and words before anything goes live.",
          ],
        },
        {
          heading: "What does a testimonial video script look like?",
          paragraphs: [
            "A testimonial script is a plan for the interview and the edit, not lines for the customer to read. Write the questions, their order and a target length for each answer, and leave the words to the customer. Ask them to repeat the question inside each answer (\"Before we worked with them, we…\") so every clip stands alone without the interviewer's voice, and leave a second of silence after each answer so the editor has a clean cut. Each answer can then become its own vertical clip for Reels or Shorts.",
            "For a website version of one to two minutes, this order cuts cleanly:",
          ],
          bullets: [
            "Who they are (about 10 seconds): \"Tell us your name, your business and what you do.\"",
            "Before (20 to 30 seconds): \"What was going on before you started working with [business]?\"",
            "The doubt (15 to 20 seconds): \"What almost stopped you from going ahead?\"",
            "The decision (15 to 20 seconds): \"What made you decide, and what did you notice first?\"",
            "After (20 to 30 seconds): \"What is different now?\" Numbers only if the customer has them.",
            "The recommendation (about 10 seconds): \"Who would you tell to do the same, and what would you tell them?\"",
          ],
        },
        {
          heading: "What can I read to the customer before the camera rolls?",
          paragraphs: [
            "Copy this opening, fill in the brackets and read it aloud, so every customer hears the same ground rules and answers in a usable way:",
            "\"Thanks for doing this, [name]. There are no wrong answers, and we can redo any answer as many times as you like. Please start every answer by repeating the question in your own words, for example, 'Before I hired [business], I...'. Speak to me, not to the camera. Take a breath before you answer. We will only publish this with your written permission, and you can watch the cut before it goes live. Ready? Tell me your name, your business, and what you do.\"",
            "Close the same way each time: \"Is there anything we did not ask that you want people to know?\" That last answer is often the best clip, because the customer says it without a prompt.",
          ],
        },
        {
          heading: "Which testimonial interview questions can I copy as they are?",
          paragraphs: [
            "Ask these in order, one at a time, and pause two seconds after each answer so the editor has a clean cut. Follow-ups go in brackets; use one only if the first answer is short or vague. Skip a question the customer already answered, and never reword one to hint at the answer you want: a leading question produces a stiff answer, and the viewer hears it. If the customer gives a number, ask them to say what it was measured against. If they stumble, say nothing and let them restart; the pause is cut out later. Twelve questions fill about 15 to 20 minutes of recording.",
          ],
          bullets: [
            "What does your business do, and who do you serve?",
            "What was the problem you needed solved? [How long had it been going on?]",
            "What had you already tried? [What did not work?]",
            "How did you find [business]?",
            "What almost stopped you from hiring us? [What worried you?]",
            "What made you say yes?",
            "What was the first thing you noticed after we started?",
            "What is different in your day or your business now? [A number, a date, a before-and-after.]",
            "What was it like to work with us? [Describe one moment.]",
            "What would you say to someone who is unsure?",
            "Who is this a good fit for, and who is it not?",
            "Is there anything we did not ask that you want people to know?",
          ],
        },
        {
          heading: "What should a testimonial video permission line say?",
          paragraphs: [
            "Get consent in writing before filming and again before publishing. A plain sentence you can adapt: \"I, [full name], agree that [business] may record me and publish the video, my name, my job title and my words on its website, social media accounts and advertising. I understand I may ask to see the final cut before it is published.\" Add the platforms, the start date and an end date if the customer wants one, and have them sign and date it.",
            "Keep the signed file with the footage. This is a working template, not legal advice: if a testimonial mentions health, money or results, have your own lawyer review it, and never write the customer's words for them or publish lines they did not say.",
          ],
        },
        {
          heading: "How much does a customer testimonial video cost in Miami?",
          paragraphs: [
            `If the interview is already recorded, the editing is priced on the calculator's corporate band: ${usd(PRICING_BANDS.corporate.baseMin)}–${usd(PRICING_BANDS.corporate.baseMax)} per project, an editing-led freelancer range with a 10% introductory discount, checked against a published market of ${usd(PRICING_BANDS.corporate.marketMin)}–${usd(PRICING_BANDS.corporate.marketMax)}. If it still has to be filmed, filming on location is ${filmingPriceText("en")}, or the [Local Presence](/pricing/local-presence) package starts from ${packageGuidePrice("presencia-local")} per month, covering pre-production, capture and editing.`,
            "These are budgeting starting points, not a quote. The price moves with how many customers are interviewed, how many short cut-downs are needed for social, and whether captions or a second language are part of the delivery. Full-crew Miami production companies quote on a different model, with a larger crew on set, so their ranges are not directly comparable.",
          ],
        },
        {
          heading: "What questions should a testimonial interview ask?",
          paragraphs: [
            "Five, asked in the order the story happened. What was the situation before you started working with the business? What almost stopped you from going ahead? What was the moment you decided, and why? What changed afterwards, in numbers if the customer has them and in plain words if not? And who would you tell to do the same?",
            "The order matters because a testimonial is cut as a short before-and-after, and answers recorded in sequence fall into that shape with fewer jumps. Ask each question open-ended and ask the customer to answer in a full sentence that repeats the question, so the clip makes sense without your voice in it. Never hand the customer a script to read: a recited line sounds recited.",
          ],
        },
        {
          heading: "How long should a video testimonial be?",
          paragraphs: [
            "Plan two lengths from the same interview. The full version, usually one to three minutes, belongs on the website or a sales page, where the viewer chose to watch. The short versions, one answer each, go to Reels, TikTok and Shorts, where the first seconds decide whether anyone stays.",
            `Planning both before the shoot changes the questions: each answer has to stand alone, so the customer should name the business and the problem inside the sentence. On the calculator, short social cuts are priced like Starter, ${shortFormPriceText("en")}. List them in the brief so the quote covers them from the start instead of after the main cut is approved.`,
          ],
        },
        {
          heading: "What should you send before a testimonial is filmed or edited?",
          paragraphs: [
            "For an edit only: the original camera files, the separately recorded audio if a lavalier or recorder was used, the customer's name and title spelled correctly, the logo as a vector file, and the customer's signed permission to publish their face and words. For a shoot as well: the location, a quiet room, and a time slot long enough to set up light and sound before the customer arrives.",
            "Sound decides a testimonial more than picture does; a soft image is forgiven before an echo is. For the agency 300 Bees, Esteban filmed social videos at a Miami dental clinic on location, recording video and sound, then edited and delivered them ([Healthy Smile Miami](/portfolio/healthy-smile)). It is not a testimonial, but it is the published example of the same on-location conditions.",
          ],
        },
      ],
    },
    es: {
      slug: "plantilla-de-guion-para-video-testimonial",
      metadataTitle: "Guión Video Testimonial Template",
      title: "Plantilla de guión y estructura de preguntas para video testimonial",
      description:
        "Estructura efectiva de 5 preguntas para obtener testimoniales de clientes auténticos y orientados a la conversión.",
      eyebrow: "Testimoniales / Plantilla",
      answer:
        "Pregunta sobre la situación previa, la duda inicial, el momento de cambio y los resultados específicos y medibles obtenidos.",
      proof: {
        href: "/es/portafolio/healthy-smile",
        title: "Healthy Smile Miami",
        description:
          "Videos para redes de un consultorio odontológico en Miami, por encargo de la agencia 300 Bees: grabados en locación con video y sonido, y luego editados. No es un testimonial: se enlaza como ejemplo de grabación en locación con sonido, no como prueba de trabajo testimonial.",
      },
      sections: [
        {
          heading: "¿Qué es un video testimonial?",
          paragraphs: [
            "Un video testimonial es una entrevista corta grabada en la que un cliente real cuenta, con sus propias palabras, qué problema tenía, por qué eligió a un negocio y qué cambió después. Funciona porque quien lo ve lo escucha de alguien como él y no de la empresa. La forma habitual es una entrevista sentada, grabada con buen sonido, que se edita en una versión completa para la web y en algunos clips cortos para redes.",
            "No es un anuncio leído de un guion ni la captura de pantalla de una reseña. El cliente responde preguntas abiertas y el editor arma la historia con esas respuestas, así que nada se escribe por él. Por eso también necesita el permiso firmado del cliente para publicar su imagen, su nombre y sus palabras antes de que salga al aire.",
          ],
        },
        {
          heading: "¿Cómo es el guion de un video testimonial?",
          paragraphs: [
            "El guion de un testimonial es un plan para la entrevista y la edición, no frases para que el cliente lea. Escribe las preguntas, su orden y una duración objetivo para cada respuesta, y deja las palabras al cliente. Pídele que repita la pregunta dentro de cada respuesta (\"Antes de trabajar con ellos, nosotros…\") para que cada clip se entienda sin la voz de quien entrevista, y deja un segundo de silencio después de cada respuesta para que el editor tenga un corte limpio. Cada respuesta puede convertirse después en su propio clip vertical para Reels o Shorts.",
            "Para una versión web de uno a dos minutos, este orden se edita sin saltos:",
          ],
          bullets: [
            "Quién es (unos 10 segundos): \"Dinos tu nombre, tu negocio y a qué te dedicas.\"",
            "Antes (20 a 30 segundos): \"¿Qué pasaba antes de empezar a trabajar con [negocio]?\"",
            "La duda (15 a 20 segundos): \"¿Qué casi te detuvo?\"",
            "La decisión (15 a 20 segundos): \"¿Qué te hizo decidir y qué notaste primero?\"",
            "Después (20 a 30 segundos): \"¿Qué es distinto ahora?\" Cifras solo si el cliente las tiene.",
            "La recomendación (unos 10 segundos): \"¿A quién le dirías que haga lo mismo y qué le dirías?\"",
          ],
        },
        {
          heading: "¿Cuánto cuesta un video testimonial en Miami?",
          paragraphs: [
            `Si la entrevista ya está grabada, la edición se calcula con la banda corporativa de la calculadora: ${usd(PRICING_BANDS.corporate.baseMin)}–${usd(PRICING_BANDS.corporate.baseMax)} por proyecto, un rango de editor independiente con un descuento introductorio del 10 %, comparado con un mercado publicado de ${usd(PRICING_BANDS.corporate.marketMin)}–${usd(PRICING_BANDS.corporate.marketMax)}. Si todavía hay que grabarla, la grabación en locación va ${filmingPriceText("es")}, o el paquete [Presencia Local](/es/precios/presencia-local) parte desde ${packageGuidePrice("presencia-local")} al mes, con preproducción, grabación y edición.`,
            "Son puntos de partida para presupuestar, no una cotización. El precio cambia según cuántos clientes se entrevisten, cuántos cortes breves se necesiten para redes y si la entrega incluye subtítulos o un segundo idioma. Las productoras de Miami con equipo completo cotizan con otro modelo, con más personas en el set, así que sus rangos no se comparan directamente.",
          ],
        },
        {
          heading: "¿Qué preguntas debe tener una entrevista testimonial?",
          paragraphs: [
            "Cinco, en el orden en que pasó la historia. ¿Cuál era la situación antes de trabajar con el negocio? ¿Qué casi te detuvo? ¿En qué momento decidiste y por qué? ¿Qué cambió después, con cifras si el cliente las tiene y con palabras sencillas si no? ¿Y a quién le dirías que haga lo mismo?",
            "El orden importa porque un testimonial se monta como un antes y después breve, y las respuestas grabadas en secuencia caen en esa forma con menos saltos. Haz preguntas abiertas y pide al cliente que responda con una frase completa que repita la pregunta, para que el clip se entienda sin tu voz. Nunca le des un guion para leer: una frase recitada suena recitada.",
          ],
        },
        {
          heading: "¿Cuánto debe durar un video testimonial?",
          paragraphs: [
            "Planea dos duraciones a partir de la misma entrevista. La versión completa, normalmente de uno a tres minutos, va en la web o en una página de ventas, donde quien la ve eligió verla. Las versiones cortas, una respuesta cada una, van a Reels, TikTok y Shorts, donde los primeros segundos deciden si alguien se queda.",
            `Planear ambas antes de grabar cambia las preguntas: cada respuesta tiene que sostenerse sola, así que el cliente debe nombrar el negocio y el problema dentro de la frase. En la calculadora, los cortes breves para redes se cotizan como el Arranque, ${shortFormPriceText("es")}. Inclúyelos en el brief para que la cotización los cubra desde el inicio y no después de aprobar el corte principal.`,
          ],
        },
        {
          heading: "¿Qué debes enviar antes de grabar o editar un testimonial?",
          paragraphs: [
            "Solo para edición: los archivos originales de cámara, el audio grabado por separado si se usó corbatero o grabadora, el nombre y cargo del cliente bien escritos, el logo en vector y el permiso firmado del cliente para publicar su imagen y sus palabras. Si también hay grabación: el lugar, una sala silenciosa y un horario con tiempo para preparar luz y sonido antes de que llegue el cliente.",
            "En un testimonial el sonido pesa más que la imagen: se perdona una imagen suave antes que un eco. Para la agencia 300 Bees, Esteban grabó videos para redes en un consultorio odontológico de Miami, en locación y con sonido, y luego los editó y entregó ([Healthy Smile Miami](/es/portafolio/healthy-smile)). No es un testimonial, pero es el ejemplo publicado de las mismas condiciones de grabación en locación.",
          ],
        },
      ],
    },
  },
  {
    id: "vertical-video-best-practices-guide",
    en: {
      slug: "vertical-video-editing-best-practices",
      metadataTitle: "Vertical Video Editing Best Practices",
      title: "Vertical video editing best practices for Reels, Shorts & TikTok",
      description:
        "Master 9:16 vertical editing: mobile framing, text positioning, fast-cut pacing, and background blur fills.",
      eyebrow: "Vertical Video / Best Practices",
      answer:
        "Frame subjects in the vertical center third, place text in safe margins, and edit at a crisp 1.5x pacing speed for mobile feeds.",
      proof: {
        href: "/portfolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Approved portfolio credits include published vertical video editing. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "How do you turn widescreen footage into a vertical video?",
          paragraphs: [
            "Reframe it shot by shot rather than applying one crop to everything. A 16:9 frame contains roughly three vertical frames side by side, so each shot needs a decision about which part matters: the speaker's face, the product, the action. When the subject moves across the frame, the crop can follow it with a slow pan so it never drifts out of view.",
            "When a shot cannot be cropped without losing what matters — a wide group, a room, a landscape — place the full horizontal image in the middle of the vertical frame and fill the space above and below with a blurred or styled version of the same image, or with titles. Use that sparingly, because a small picture in the middle of a phone screen is harder to watch. If you know before filming that the video will be vertical, frame wider than usual and keep the subject near the centre.",
          ],
        },
        {
          heading: "What separates a good vertical edit from a cropped horizontal one?",
          paragraphs: [
            "Closeness, pace and text that belongs to the frame. Vertical video is watched at arm's length on a small screen, so closer shots read better than wide ones, and faces should fill more of the frame than they would on a television. Cuts tend to come more often, because each shot holds less information.",
            "On-screen text and captions should be designed for the vertical frame: large enough to read on a phone, placed in the central safe area above the strip where the app shows its own caption and buttons, and short enough to read before the cut. Keep the important information in the upper two-thirds of the frame. Export at 1080x1920 from the original files rather than from a compressed horizontal export, and watch the finished video on a phone before publishing, since a desktop preview hides most vertical problems.",
          ],
        },
        {
          heading: "How do you speed up a talking video without making the voice sound like a chipmunk?",
          paragraphs: [
            "Speeding up a clip in most editors also raises the pitch of the voice, which is why a talk sped up a little starts to sound thin and cartoonish. Editors ask for a fix in Adobe's own forums: one request asks to increase playback \"without the voice chipmunking so bad\" ([Adobe Community](https://community.adobe.com/feature-requests-545/no-chipmunk-on-playback-with-increased-speed-1435983)). The fix is an option that keeps the pitch while the speed changes; Adobe announced in August 2026 that Premiere's new audio stretching modes \"hold pitch through speed and duration changes\" ([Adobe Community](https://community.adobe.com/announcements-732/available-now-in-27-0-new-audio-stretching-modes-in-premiere-1638934)).",
            "Speed is rarely the best tool for pace, though. Cutting pauses, repeated starts and filler words keeps the speaker's natural voice and usually shortens a talking video more than a speed change does. When you do speed up, change it a little, keep the pitch option on, and listen on a phone speaker before posting, because that is where a thin voice is most obvious.",
          ],
        },
      ],
    },
    es: {
      slug: "mejores-practicas-de-edicion-de-video-vertical",
      metadataTitle: "Prácticas Edición Video Vertical",
      title: "Mejores prácticas de edición de video vertical para Reels y TikTok",
      description:
        "Domina la edición en 9:16: encuadre móvil, ubicación de subtítulos, ritmo rápido y rellenos de desenfoque de fondo.",
      eyebrow: "Video Vertical / Mejores Prácticas",
      answer:
        "Encuadra al sujeto en el tercio central vertical, coloca textos dentro de márgenes seguros y edita a ritmo ágil para móviles.",
      proof: {
        href: "/es/portafolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description:
          "Los créditos aprobados del portafolio incluyen edición de video vertical. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Cómo se convierte material horizontal en un video vertical?",
          paragraphs: [
            "Reencuadrando toma por toma en lugar de aplicar el mismo recorte a todo. Un cuadro 16:9 contiene más o menos tres cuadros verticales uno al lado del otro, así que cada toma necesita una decisión sobre qué parte importa: la cara de quien habla, el producto, la acción. Cuando el sujeto cruza el cuadro, el recorte puede seguirlo con un paneo lento para que nunca salga de la vista.",
            "Cuando una toma no se puede recortar sin perder lo importante — un grupo amplio, un espacio, un paisaje — coloca la imagen horizontal completa en el centro del cuadro vertical y llena el espacio de arriba y de abajo con una versión desenfocada de la misma imagen o con títulos. Úsalo con moderación, porque una imagen pequeña en medio del teléfono cuesta más verla. Si sabes antes de grabar que el video será vertical, encuadra más abierto de lo normal y mantén al sujeto cerca del centro.",
          ],
        },
        {
          heading: "¿Qué distingue una buena edición vertical de un video horizontal recortado?",
          paragraphs: [
            "La cercanía, el ritmo y un texto pensado para el cuadro. El video vertical se mira a la distancia del brazo en una pantalla pequeña, así que los planos cercanos se leen mejor que los generales, y las caras deben ocupar más cuadro que en un televisor. Los cortes suelen llegar más seguido, porque cada toma contiene menos información.",
            "Los textos y subtítulos deben diseñarse para el formato vertical: lo bastante grandes para leerse en el teléfono, ubicados en la zona segura central por encima de la franja donde la aplicación muestra su propio texto y sus botones, y lo bastante cortos para leerse antes del corte. Mantén la información importante en los dos tercios superiores del cuadro. Exporta en 1080x1920 desde los archivos originales y mira el video terminado en un teléfono antes de publicar.",
          ],
        },
        {
          heading: "¿Cómo aceleras un video hablado sin que la voz suene a ardilla?",
          paragraphs: [
            "En la mayoría de los editores, acelerar un clip también sube el tono de la voz, y por eso una charla un poco acelerada empieza a sonar delgada y caricaturesca. Los editores lo piden en los foros de Adobe: una solicitud pide acelerar la reproducción sin que la voz suene a ardilla ([Adobe Community](https://community.adobe.com/feature-requests-545/no-chipmunk-on-playback-with-increased-speed-1435983)). La solución es una opción que mantiene el tono mientras cambia la velocidad; Adobe anunció en agosto de 2026 que los nuevos modos de estiramiento de audio de Premiere mantienen el tono al cambiar la velocidad y la duración ([Adobe Community](https://community.adobe.com/announcements-732/available-now-in-27-0-new-audio-stretching-modes-in-premiere-1638934)).",
            "Aun así, la velocidad casi nunca es la mejor herramienta para el ritmo. Cortar pausas, arranques repetidos y muletillas conserva la voz natural de quien habla y suele acortar un video hablado más que un cambio de velocidad. Si aceleras, hazlo poco, deja activada la opción de mantener el tono y escucha en el altavoz de un teléfono antes de publicar, porque ahí se nota más una voz delgada.",
          ],
        },
      ],
    },
  },
  {
    id: "raw-video-formats-explained-guide",
    en: {
      slug: "raw-video-file-formats-explained",
      metadataTitle: "RAW Video Formats Explained",
      title: "RAW video file formats, LOG profiles, and codecs explained",
      description:
        "Demystifying ProRes, H.264/H.265, Sony S-Log3, Canon C-Log, and REDCODE RAW for non-technical clients and creators.",
      eyebrow: "Technical / Video Codecs",
      answer:
        "LOG profiles capture maximum dynamic range for color grading, ProRes retains quality for editing, and H.264 delivers final web exports.",
      proof: {
        href: "/portfolio/homeowners",
        title: "Homeowners",
        description:
          "Approved portfolio credits include published multi-codec video post-production. Linked as a public sample; not published as evidence of identical deliverables in every engagement.",
      },
      sections: [
        {
          heading: "What is the difference between RAW, LOG and standard video?",
          paragraphs: [
            "They differ in how much decision the camera makes for you. Standard video bakes in contrast, colour and sharpening at the moment of recording, so it looks finished straight away but has little room for adjustment. LOG profiles record a flat, low-contrast image that keeps more detail in highlights and shadows, leaving the final look to colour correction. RAW keeps even more of the sensor data, so white balance and exposure can be changed afterwards with fewer side effects.",
            "More flexibility comes with larger files and more work. LOG and RAW footage must be corrected before anyone can judge it, and RAW files can fill drives quickly. For quick social content shot in good light, a standard profile is often the sensible choice; for a brand film, mixed lighting or footage that must match other cameras, LOG or RAW gives the editor room to make everything consistent.",
          ],
        },
        {
          heading: "Which export codec should each destination receive?",
          paragraphs: [
            "Two kinds of file serve most projects. A high-quality master, such as Apple ProRes 422, keeps the finished edit with very little loss and is the file to archive and to re-export from later. A delivery file, typically H.264 or H.265 in an MP4 with AAC audio, is small enough to upload and plays everywhere, which is what websites and social platforms expect.",
            "Platforms recompress whatever you upload, so sending them a clean, well-made MP4 at the right resolution gives better results than sending a huge master and letting them shrink it. Keep the frame rate the same as the original footage, and name exports with the destination and the ratio so the right version reaches the right place. When footage from different cameras is combined into one graded master, as in the [Homeowners project](/portfolio/homeowners) edited from agency-supplied files, that master is the file worth keeping.",
          ],
        },
      ],
    },
    es: {
      slug: "formatos-de-archivo-de-video-raw-explicados",
      metadataTitle: "Formatos Video RAW Explicados",
      title: "Formatos de archivo de video RAW, perfiles LOG y códecs explicados",
      description:
        "Entiende ProRes, H.264/H.265, Sony S-Log3, Canon C-Log y REDCODE RAW de forma sencilla para tus proyectos de video.",
      eyebrow: "Técnico / Códecs de Video",
      answer:
        "Los perfiles LOG conservan el rango dinámico para color; ProRes mantiene calidad para edición y H.264 optimiza el archivo web.",
      proof: {
        href: "/es/portafolio/homeowners",
        title: "Homeowners",
        description:
          "Los créditos aprobados del portafolio incluyen posproducción multi-códec. Se enlaza como ejemplo publicado; nada publicado confirma entregables idénticos en cada caso.",
      },
      sections: [
        {
          heading: "¿Qué diferencia hay entre RAW, LOG y el video estándar?",
          paragraphs: [
            "Se diferencian en cuántas decisiones toma la cámara por ti. El video estándar fija el contraste, el color y la nitidez en el momento de grabar, así que se ve terminado de inmediato pero deja poco margen para ajustes. Los perfiles LOG graban una imagen plana y de bajo contraste que conserva más detalle en luces y sombras, y dejan el aspecto final a la corrección de color. El RAW guarda aún más información del sensor, de modo que el balance de blancos y la exposición se pueden cambiar después con menos efectos secundarios.",
            "Más flexibilidad implica archivos más pesados y más trabajo. El material LOG y RAW debe corregirse antes de poder juzgarlo, y los archivos RAW llenan los discos rápido. Para contenido rápido en buena luz, un perfil estándar suele ser lo sensato; para un video de marca, luz mezclada o material que debe igualarse con otras cámaras, LOG o RAW dan margen al editor.",
          ],
        },
        {
          heading: "¿Qué códec de exportación necesita cada destino?",
          paragraphs: [
            "La mayoría de los proyectos se resuelven con dos tipos de archivo. Un maestro de alta calidad, como Apple ProRes 422, guarda la edición terminada casi sin pérdida y es el archivo para archivar y volver a exportar más adelante. Un archivo de entrega, normalmente H.264 o H.265 en MP4 con audio AAC, es lo bastante liviano para subirlo y se reproduce en todos lados, que es lo que esperan los sitios web y las redes.",
            "Las plataformas vuelven a comprimir lo que subes, así que enviarles un MP4 limpio y bien hecho a la resolución correcta da mejor resultado que subir un maestro enorme y dejar que lo reduzcan. Mantén la misma velocidad de cuadro del material original y nombra cada exportación con su destino y su formato. Cuando se combina material de varias cámaras en un maestro corregido, como en el [proyecto Homeowners](/es/portafolio/homeowners), ese maestro es el archivo que vale la pena guardar.",
          ],
        },
      ],
    },
  },
  {
    id: "restaurant-video-cost-guide",
    en: {
      slug: "how-much-does-restaurant-video-cost-miami",
      metadataTitle: "Restaurant Video Cost in Miami",
      title: "How much does a restaurant video cost in Miami?",
      description: "Compare Esteban's restaurant editing starting prices, indicative filming ranges, and monthly options before requesting a Miami restaurant video quote.",
      eyebrow: "Restaurant video costs",
      answer: `Esteban Moreno Media's Starter editing package starts from ${packageGuidePrice("arranque")} per video; restaurant filming can be scoped through Local Presence from ${packageGuidePrice("presencia-local")} per month. Existing footage, filming needs, finished versions, and publishing frequency change the quote.`,
      proof: {
        href: "/portfolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description: "A social-media promo spot for a Miami restaurant, with on-location videography and editing for the venue's Instagram. Nothing published confirms a price for this project.",
      },
      sections: [
        {
          heading: "What does restaurant video editing start from?",
          paragraphs: [
            `The [Starter package](/pricing/starter) starts from ${packageGuidePrice("arranque")} per video, while [Growth](/pricing/growth) starts from ${packageGuidePrice("crecimiento")} per month. These are Esteban's package starting points. They are useful when you already record your food, team, or dining room and need help turning that material into finished posts. A package name alone does not confirm the number of videos, filming, or every requested version.`,
            `The calculator prices short-form the same way as Starter: one video at a time, or ${shortFormWeeklyText("en")} if you post every week. These are starting points rather than a binding quote, so ask which approach fits your footage and intended posts. Full-crew Miami production companies quote a different model, so their proposals should be compared by included work.`,
          ],
        },
        {
          heading: "How does filming at the restaurant change the budget?",
          paragraphs: [
            `Filming at the restaurant, without editing, is ${filmingPriceText("en")}. The [Local Presence package](/pricing/local-presence) separately starts from ${packageGuidePrice("presencia-local")} per month. The capture add-on and package describe different scopes; neither should be treated as an all-inclusive restaurant campaign or combined without reviewing what is included. The indicative capture range uses the same editing-led freelancer basis and introductory discount.`,
            "Explain whether the camera needs to cover food preparation, plated dishes, staff speaking, or the dining room. Share the location, access arrangements, proposed filming window, and any restrictions during service. Those details help separate time spent filming from editing afterward. Review the [restaurant promo video service](/services/restaurant-promo-video-editing-miami), then ask for a written breakdown of capture, editing, final versions, and any additional expenses before agreeing to the shoot.",
          ],
        },
        {
          heading: "What can a published restaurant video help you compare?",
          paragraphs: [
            "The [Bar Door Monkey Miami project](/portfolio/bar-door-monkey) is a social-media promo spot for a Miami restaurant. Its published credits identify on-location videography and editing for the venue's Instagram. That makes it a relevant example when you want to discuss a restaurant social video. It does not establish what the restaurant paid, how long another shoot will take, or what results your own post will produce.",
            "Use the example to explain what you want viewers to notice about your venue. Point to the atmosphere, food, or overall presentation that matters to you, without assuming that every visual choice belongs in your project. Bring examples of your existing posts too. Comparing the desired finished piece with footage you already have helps identify whether you need editing alone or additional filming before a price is confirmed.",
          ],
        },
        {
          heading: "What should you send for a restaurant video quote?",
          paragraphs: [
            `Start with your restaurant's location, the dishes or experience you want to feature, and where you plan to publish. State whether you have original footage or need filming. The ${packageGuidePrice("arranque")} Starter price is a starting point for an editing project, so include samples of the material instead of assuming that a menu description is enough to price the work.`,
            "List the finished videos you need, language and caption preferences, requested delivery date, and who will approve the edit. If the content is intended for advertising, say so when discussing music and other assets. Use the [budget calculator](/calculator) for an indicative range, then send the information through [contact](/contact). The useful outcome is a written quote that identifies the work, versions, review terms, and agreed timing; a calculator result alone does not book production.",
          ],
        },
      ],
      faqs: [
        { question: "What is Esteban's starting price for an editing project?", answer: `Starter begins from ${packageGuidePrice("arranque")} per video. Posting every week, it is ${shortFormWeeklyText("en")}. The quote identifies which scope applies.` },
        { question: "Is restaurant filming included in the editing price?", answer: `Do not assume it is included. Filming is ${filmingPriceText("en")}, while Local Presence starts from ${packageGuidePrice("presencia-local")} per month.` },
        { question: "Is there a monthly option?", answer: `Growth starts from ${packageGuidePrice("crecimiento")} per month. Confirm the content scope and whether filming is required before comparing it with a standalone edit.` },
        { question: "Can I see a restaurant example?", answer: "See the [Bar Door Monkey project](/portfolio/bar-door-monkey), a Miami restaurant promo with videography and editing for Instagram. Its published credits do not establish your project's price." },
      ],
    },
    es: {
      slug: "cuanto-cuesta-un-video-para-restaurante-miami",
      metadataTitle: "Video para Restaurantes: Costos",
      title: "¿Cuánto cuesta un video para restaurante en Miami?",
      description: "Revisa los precios iniciales de edición de Esteban, los rangos orientativos de grabación y las opciones mensuales para tu restaurante en Miami.",
      eyebrow: "Precios para restaurantes",
      answer: `El paquete Arranque de Esteban Moreno Media parte desde ${packageGuidePrice("arranque")} por video; para grabar en tu restaurante, Presencia Local parte desde ${packageGuidePrice("presencia-local")} al mes. El material disponible, la grabación, las versiones y la frecuencia de publicación cambian la cotización.`,
      proof: {
        href: "/es/portafolio/bar-door-monkey",
        title: "Bar Door Monkey Miami",
        description: "Video promocional para las redes de un restaurante de Miami, con grabación en locación y edición para su Instagram. Nada publicado confirma el precio de ese proyecto.",
      },
      sections: [
        {
          heading: "¿Cuánto cuesta editar material que ya tienes?",
          paragraphs: [
            `[Arranque](/es/precios/arranque) parte desde ${packageGuidePrice("arranque")} por video y [Crecimiento](/es/precios/crecimiento) desde ${packageGuidePrice("crecimiento")} al mes. Son precios iniciales de los paquetes de Esteban. Si ya grabas platos, al equipo o el ambiente del local, sirven para empezar a conversar sobre la edición. El nombre del paquete no confirma por sí solo cuántos videos recibirás ni si incluye grabación.`,
            `La calculadora cotiza el formato corto igual que el Arranque: un video a la vez, o ${shortFormWeeklyText("es")} si publicas cada semana. Son precios de partida, no una cotización cerrada; pregunta qué opción encaja con tu material y tus publicaciones. Las productoras de Miami con equipos completos trabajan con otro modelo: compara lo que incluye cada propuesta antes de comparar sus totales.`,
          ],
        },
        {
          heading: "¿Qué cambia si necesitas grabar en el restaurante?",
          paragraphs: [
            `La grabación en el restaurante, sin edición, va ${filmingPriceText("es")}. Por separado, [Presencia Local](/es/precios/presencia-local) parte desde ${packageGuidePrice("presencia-local")} al mes. No son servicios idénticos ni cantidades que debas sumar sin revisar lo incluido. El rango de grabación mantiene la misma base de profesional independiente y descuento introductorio.`,
            "Explica si quieres mostrar la preparación de los platos, conversar con el equipo o recorrer el comedor. Comparte la dirección, el acceso disponible, el horario propuesto y las limitaciones durante el servicio. Así puedes separar la grabación de la edición posterior. Revisa el servicio de [video promocional para restaurantes](/es/edicion-de-video-promocional-para-restaurantes-miami) y pide que la propuesta detalle grabación, edición, versiones finales y gastos adicionales antes de acordar la sesión.",
          ],
        },
        {
          heading: "¿Qué puedes comparar con el video de Bar Door Monkey?",
          paragraphs: [
            "El [proyecto Bar Door Monkey Miami](/es/portafolio/bar-door-monkey) es un video promocional para las redes de un restaurante de Miami. Los créditos publicados incluyen grabación en locación y edición para el Instagram del establecimiento. Puedes usarlo como referencia del tipo de trabajo realizado, sin asumir cuánto pagó el restaurante ni qué resultados tendrá tu publicación.",
            "Al compartirlo, explica qué quieres que se vea de tu negocio: la comida, el ambiente o la presentación del lugar. Señala qué te interesa del ejemplo y qué harías diferente para tu restaurante. Incluye también publicaciones tuyas y muestras del material que ya tienes. Esa comparación ayuda a conversar sobre la pieza final y a decidir si basta con editar o si hace falta grabar. El ejemplo orienta la conversación; la propuesta escrita define el trabajo que vas a contratar.",
          ],
        },
        {
          heading: "¿Qué necesitas enviar para recibir una cotización?",
          paragraphs: [
            `Comparte la ubicación del restaurante, los platos o la experiencia que quieres destacar y los canales donde publicarás. Aclara si tienes archivos originales o necesitas grabación. Arranque parte desde ${packageGuidePrice("arranque")} por video, pero ese precio inicial no sustituye revisar el material y acordar las piezas que necesitas. Adjunta muestras que permitan entender tu punto de partida.`,
            "Indica las versiones finales, el idioma, los subtítulos, la fecha solicitada y quién aprobará los cambios. Si vas a pautar el video, menciónalo al conversar sobre música y otros recursos. Puedes usar la [calculadora de presupuesto](/es/calculadora) como orientación y enviar la información por [contacto](/es/contacto). Al terminar esta conversación, debes tener una cotización escrita con el trabajo incluido, las revisiones y las fechas acordadas. El resultado de la calculadora por sí solo no reserva una grabación.",
          ],
        },
      ],
      faqs: [
        { question: "¿Cuál es el precio inicial de edición?", answer: `Arranque parte desde ${packageGuidePrice("arranque")} por video. Si publicas cada semana, es ${shortFormWeeklyText("es")}. La cotización indica cuál corresponde a tu pedido.` },
        { question: "¿La edición incluye grabar en mi restaurante?", answer: `Debes confirmarlo. La grabación va ${filmingPriceText("es")}; Presencia Local parte desde ${packageGuidePrice("presencia-local")} al mes.` },
        { question: "¿Hay una opción mensual?", answer: `Crecimiento parte desde ${packageGuidePrice("crecimiento")} al mes. Confirma las piezas incluidas y si necesitas grabación antes de compararlo con un proyecto de edición individual.` },
        { question: "¿Dónde puedo ver un ejemplo para restaurantes?", answer: "Mira el [proyecto Bar Door Monkey](/es/portafolio/bar-door-monkey), con grabación y edición para el Instagram de un restaurante de Miami. Sus créditos no establecen el precio de tu proyecto." },
      ],
    },
  },
  {
    id: "real-estate-video-cost-guide",
    en: {
      slug: "how-much-does-real-estate-video-cost-miami",
      metadataTitle: "Miami Real Estate Photo/Video Cost",
      title: "How much does real estate photo and video cost in Miami?",
      description: "Read Esteban's property photography tiers, listing video rate, Zillow tour starting price, travel fees, and monthly plans before booking Miami listing media.",
      eyebrow: "Listing photo and video costs",
      answer: `Esteban's listing photography starts at ${listingPhotoStartingPrice} for ${REAL_ESTATE_MEDIA.photography[0].label.en.toLowerCase()}, and premium listing video is ${usd(listingVideo.amount)} per minute. Property size, selected services, travel, and repeat visits determine the applicable charges.`,
      proof: {
        href: "/portfolio/homeowners",
        title: "Homeowners",
        description: "A social-media video edited by Esteban from agency-supplied footage. Nothing published confirms a listing shoot or price for that project.",
      },
      sections: [
        {
          // DM-28 (2026-10-14): autocomplete "how much does real estate
          // videography cost" x4, "how much do videographers charge for real
          // estate" x5; the answer was below the photography tiers.
          heading: "How much does real estate videography cost in Miami?",
          paragraphs: [
            `Real estate videography with Esteban Moreno Media is priced per minute of finished video: ${listingVideo.name.en.toLowerCase()} is ${usd(listingVideo.amount)} per minute, and a ${listingTour.name.en} starts from ${usd(listingTour.amount)}. Agents who list every month can choose a monthly plan instead, from ${usd(REAL_ESTATE_PLANS[0].price)} to ${usd(REAL_ESTATE_PLANS[REAL_ESTATE_PLANS.length - 1].price)} a month with a ${REAL_ESTATE_PLAN_TERMS.minimumMonths}-month minimum, which bundles the shoots and the social posts for a set number of properties.`,
            `What a videographer charges for real estate depends on what you buy: a listing video, a tour, or a short social ad cut from footage you already have. Editing a short real estate ad falls in the calculator's band of ${usd(PRICING_BANDS.realestate.baseMin)}–${usd(PRICING_BANDS.realestate.baseMax)}, checked against a published market range of ${usd(PRICING_BANDS.realestate.marketMin)}–${usd(PRICING_BANDS.realestate.marketMax)} for short ad creative. The sections below list the photography tiers, the travel and reshoot fees, and the plan terms.`,
          ],
        },
        {
          heading: "What are the photography prices by property size?",
          paragraphs: [
            "Esteban's published listing photography card prices a shoot by the property's square footage. These are exact rates for the stated size tiers, rather than the broader calculator's indicative video-editing ranges. Confirm the property's size before selecting a tier and explain which spaces you need photographed. The largest tier requires a conversation rather than an assumed price.",
            "Use the [real-estate rate card](/pricing/real-estate) to discuss photography as a separate line from video or a tour. A low photography figure should not be read as the price of every listing service together. Share the address and access arrangements with your request so the applicable travel charge can also be checked.",
          ],
          bullets: REAL_ESTATE_MEDIA.photography.map((tier) => `${tier.label.en}: ${tier.amount === null ? "call to discuss" : usd(tier.amount)}.`),
        },
        {
          heading: "What do video, tours, and additional visits cost?",
          paragraphs: [
            `${listingVideo.name.en} is ${usd(listingVideo.amount)} per minute. A ${listingTour.name.en} starts from ${usd(listingTour.amount)}; ${listingTour.note.en.toLowerCase()} These are separate services, so specify whether you want photographs, a listing video, a tour, or a combination. Confirm the intended video length and finished files before treating a per-minute rate as a total project price.`,
            `The out-of-area fee is ${usd(listingTravel.amount)}. ${listingTravel.note.en} That stated boundary matters for a Miami address: ask how it applies to your location before booking. A reshoot costs ${usd(listingReshoot.amount)}. ${listingReshoot.note.en} Make sure the property is ready and that access is arranged for the agreed visit. If conditions change, discuss the next visit rather than assuming that weather or a preparation issue creates a free replacement session.`,
          ],
        },
        {
          heading: "How do the monthly property plans compare?",
          paragraphs: [
            "Monthly property plans are a separate offer from the per-shoot photography card. Choose between them by the properties you expect to market and the work you need each month. Do not read a monthly fee as a discount automatically applied to every standalone service, or assume that unused work carries forward without an agreement.",
            `The published minimum is ${REAL_ESTATE_PLAN_TERMS.minimumMonths} months. Review the [real-estate plans and prices](/pricing/real-estate) and confirm property eligibility, scheduled work, and any separately quoted services before choosing a plan. Share your likely listing schedule so the conversation starts with actual needs rather than the highest package. A written scope should make clear which monthly plan you selected and how additional requests will be handled.`,
          ],
          bullets: REAL_ESTATE_PLANS.map((plan) => `${plan.id.charAt(0).toUpperCase() + plan.id.slice(1)}: ${usd(plan.price)} per month; ${plan.properties} ${plan.properties === 1 ? "property" : "properties"} per month.`),
        },
        {
          heading: "Which terms should you read before booking?",
          paragraphs: [
            `${REAL_ESTATE_MEDIA.terms.en} These are the terms printed with the rate card, and they should be considered alongside the prices rather than after selecting a service. The reshoot fee is ${usd(listingReshoot.amount)}, with the stated exceptions and limits described above. Clarify preparation, access, and the requested services before agreeing to the visit.`,
            "Send the property size, address, requested photography or video services, and preferred date through [contact](/contact). Ask for the applicable rate, any travel charge, and the finished files to be confirmed together. The general [budget calculator](/calculator) can help with a separately scoped editing project, but it does not replace this property-size rate card. Your confirmed booking details should identify the service and conditions, without assuming that every package elsewhere on the site has the same pricing basis.",
          ],
        },
      ],
      faqs: [
        { question: "What is the first photography tier?", answer: `${REAL_ESTATE_MEDIA.photography[0].label.en}: ${listingPhotoStartingPrice}. Larger properties use the remaining published size tiers; the largest tier says call to discuss.` },
        { question: "Is listing video priced per minute?", answer: `Yes. ${listingVideo.name.en} is ${usd(listingVideo.amount)} per minute. Confirm the requested length and scope before calculating the total.` },
        { question: "Is the Zillow tour a fixed price?", answer: `The ${listingTour.name.en} starts from ${usd(listingTour.amount)}. ${listingTour.note.en}` },
        { question: "What commitment do monthly plans require?", answer: `The published minimum is ${REAL_ESTATE_PLAN_TERMS.minimumMonths} months. Confirm the selected plan and monthly work before booking. ${REAL_ESTATE_MEDIA.terms.en}` },
      ],
    },
    es: {
      slug: "cuanto-cuesta-video-inmobiliario-miami",
      metadataTitle: "Foto y Video Inmobiliario: Costos",
      title: "¿Cuánto cuesta el video y la foto inmobiliaria en Miami?",
      description: "Consulta las tarifas de fotos por tamaño, video por minuto, recorridos Zillow, traslados y planes mensuales de Esteban para propiedades en Miami.",
      eyebrow: "Precios de foto y video inmobiliario",
      answer: `La fotografía inmobiliaria de Esteban empieza en ${listingPhotoStartingPrice} para propiedades de ${REAL_ESTATE_MEDIA.photography[0].label.es.toLowerCase()}, y el video premium cuesta ${usd(listingVideo.amount)} por minuto. El tamaño, los servicios elegidos, el traslado y las visitas adicionales determinan los cargos aplicables.`,
      proof: {
        href: "/es/portafolio/homeowners",
        title: "Homeowners",
        description: "Video para redes editado por Esteban con material entregado por la agencia. Nada publicado confirma una sesión inmobiliaria ni un precio para ese proyecto.",
      },
      sections: [
        {
          // DM-28 (2026-10-14): ES twin of the answer-first videography H2.
          heading: "¿Cuánto cuesta un videógrafo inmobiliario en Miami?",
          paragraphs: [
            `El video inmobiliario con Esteban Moreno Media se cobra por minuto de video terminado: el ${listingVideo.name.es.toLowerCase()} cuesta ${usd(listingVideo.amount)} por minuto, y un ${listingTour.name.es.charAt(0).toLowerCase() + listingTour.name.es.slice(1)} empieza en ${usd(listingTour.amount)}. Los agentes que publican propiedades cada mes pueden elegir un plan mensual, de ${usd(REAL_ESTATE_PLANS[0].price)} a ${usd(REAL_ESTATE_PLANS[REAL_ESTATE_PLANS.length - 1].price)} al mes con un mínimo de ${REAL_ESTATE_PLAN_TERMS.minimumMonths} meses, que reúne las grabaciones y las publicaciones para redes de una cantidad fija de propiedades.`,
            `Lo que cobra un videógrafo inmobiliario depende de lo que compras: un video de la propiedad, un recorrido o un anuncio corto para redes hecho con material que ya tienes. Editar un anuncio inmobiliario corto entra en el rango de la calculadora de ${usd(PRICING_BANDS.realestate.baseMin)} a ${usd(PRICING_BANDS.realestate.baseMax)}, comparado con un rango publicado del mercado de ${usd(PRICING_BANDS.realestate.marketMin)} a ${usd(PRICING_BANDS.realestate.marketMax)} por anuncio corto. Las secciones de abajo detallan las fotos por tamaño, los cargos de traslado y de repetición, y las condiciones de los planes.`,
          ],
        },
        {
          heading: "¿Cuánto cuestan las fotos según el tamaño de la propiedad?",
          paragraphs: [
            "La tarifa publicada de fotografía inmobiliaria depende del tamaño de la propiedad en pies cuadrados, indicado como SF. Son precios exactos para cada rango de tamaño, distintos de los estimados generales de edición de video. Confirma la superficie antes de elegir una tarifa y explica qué espacios necesitas fotografiar. Para la categoría más grande hay que conversar sobre el trabajo.",
            "Revisa la [lista de precios inmobiliarios](/es/precios/inmobiliaria) separando las fotos del video y del recorrido virtual. El precio de fotografía no representa todos los servicios juntos. Comparte también la dirección y las condiciones de acceso: así puedes confirmar el traslado aplicable y preparar la propiedad para la visita acordada.",
          ],
          bullets: REAL_ESTATE_MEDIA.photography.map((tier) => `${tier.label.es}: ${tier.amount === null ? "llama para conversar" : usd(tier.amount)}.`),
        },
        {
          heading: "¿Cuánto cuestan el video, el recorrido y las visitas adicionales?",
          paragraphs: [
            `El ${listingVideo.name.es.toLowerCase()} cuesta ${usd(listingVideo.amount)} por minuto. El ${listingTour.name.es.toLowerCase()} parte desde ${usd(listingTour.amount)}. ${listingTour.note.es} Son servicios separados: indica si necesitas fotos, video, recorrido o una combinación. Acuerda la duración del video y los archivos que recibirás antes de interpretar la tarifa por minuto como el total del trabajo.`,
            `El cargo fuera del área es de ${usd(listingTravel.amount)}. ${listingTravel.note.es} Esa condición importa para una dirección en Miami; confirma cómo aplica a tu propiedad. Repetir la sesión cuesta ${usd(listingReshoot.amount)}. ${listingReshoot.note.es} Organiza el acceso y prepara los espacios antes de la visita. Si cambia el clima o la propiedad no está lista, conversa sobre la nueva sesión sin asumir que quedará incluida gratuitamente.`,
          ],
        },
        {
          heading: "¿Cómo se comparan los planes inmobiliarios mensuales?",
          paragraphs: [
            "Los planes mensuales son una oferta diferente de la tarifa de fotografía por sesión. Compáralos según las propiedades que esperas publicar y el trabajo que necesitas durante el mes. No supongas que el pago mensual reduce automáticamente cada servicio individual ni que el trabajo no utilizado se acumula sin un acuerdo.",
            `El mínimo publicado es de ${REAL_ESTATE_PLAN_TERMS.minimumMonths} meses. Revisa los [planes y precios inmobiliarios](/es/precios/inmobiliaria) y confirma qué propiedades aplican, qué trabajo se programa y qué se cotiza aparte. Comparte tu calendario previsto de propiedades para escoger según necesidades concretas. La propuesta debe indicar el plan elegido y cómo se atenderán los pedidos adicionales, de modo que puedas comparar el compromiso mensual con contratar sesiones individuales.`,
          ],
          bullets: REAL_ESTATE_PLANS.map((plan) => `${({ essential: "Esencial", plus: "Plus", premium: "Premium" })[plan.id]}: ${usd(plan.price)} al mes; ${plan.properties} ${plan.properties === 1 ? "propiedad" : "propiedades"} al mes.`),
        },
        {
          heading: "¿Qué condiciones debes revisar antes de reservar?",
          paragraphs: [
            `${REAL_ESTATE_MEDIA.terms.es} Son las condiciones impresas con las tarifas; conviene leerlas al elegir el servicio. Repetir una sesión cuesta ${usd(listingReshoot.amount)}, con las excepciones y los límites descritos arriba. Antes de acordar la visita, aclara la preparación de la propiedad, el acceso y los servicios solicitados para evitar supuestos sobre lo incluido.`,
            "Envía el tamaño, la dirección, las fotos o el video que necesitas y tu fecha preferida por [contacto](/es/contacto). Pide confirmar juntos la tarifa aplicable, el traslado y los archivos finales. La [calculadora de presupuesto](/es/calculadora) sirve para orientar un proyecto de edición cotizado por separado; no reemplaza esta lista por tamaño de propiedad. Al reservar, debes tener claro qué servicio contratas y bajo qué condiciones, sin trasladar automáticamente los precios de otros paquetes a una sesión inmobiliaria.",
          ],
        },
      ],
      faqs: [
        { question: "¿Cuál es la primera tarifa de fotografía?", answer: `${REAL_ESTATE_MEDIA.photography[0].label.es}: ${listingPhotoStartingPrice}. Para propiedades mayores aplican los demás rangos publicados; en la categoría más grande debes llamar para conversar.` },
        { question: "¿El video inmobiliario se cobra por minuto?", answer: `Sí. El ${listingVideo.name.es.toLowerCase()} cuesta ${usd(listingVideo.amount)} por minuto. Confirma la duración y el trabajo incluido antes de calcular el total.` },
        { question: "¿El recorrido de Zillow tiene un precio fijo?", answer: `El ${listingTour.name.es.toLowerCase()} parte desde ${usd(listingTour.amount)}. ${listingTour.note.es}` },
        { question: "¿Cuál es el compromiso de los planes mensuales?", answer: `El mínimo publicado es de ${REAL_ESTATE_PLAN_TERMS.minimumMonths} meses. Confirma el plan y el trabajo mensual antes de reservar. ${REAL_ESTATE_MEDIA.terms.es}` },
      ],
    },
  },
  ...guideHubPairs,
  ...guideComparisonPairs,
  ...guideCreatorPairs,
  ...guidePainPointPairs,
  ...guideNicheCreatorPairs,
  ...guideNicheCreator2Pairs,
  ...guideNicheCreator3Pairs,
  ...guideLatinoCreatorPairs,
  ...guideLatinoStreamerPairs,
];

export const guidesIndexCopy = {
  en: {
    path: "/guides",
    metadataTitle: "Practical Video Production Guides",
    description:
      "Practical guides for preparing footage, writing a video brief, choosing export formats, social Reels, restaurant marketing, and real estate video strategy.",
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Guides",
    breadcrumbLabel: "Breadcrumb",
    eyebrow: "Practical video guides",
    title: "Make the next video project easier to define and review.",
    answerLabel: "Quick answer:",
    answer:
      "Start with the guide that matches your next decision: organize footage, write the brief, choose final formats, or prepare a remote-editing handoff.",
    intro:
      "These guides offer general preparation steps, not Esteban Moreno Media policies. They do not assume a package, price, turnaround, review method, transfer method, or set of deliverables. If you want to audit your video approach first, try the [video strategy diagnostic](/assessment).",
    readLabel: "Read the guide",
    listFoldSummary: "See every guide",
    listFoldHint:
      "The other {count} guides: formats, pricing, audio, delivery, social, real estate and restaurants.",
    languageLabel: "Leer las guías en español",
    answers: [
      {
        question: "Which guide should you read first?",
        paragraphs: [
          "Pick the guide that matches the decision in front of you. Before filming, read [how to prepare footage for an editor](/guides/prepare-footage-for-video-editing) and [how to record on an iPhone for professional editing](/guides/record-video-with-iphone-for-professional-editing), so the clips you send are usable. Before hiring, read [how to write a video brief](/guides/write-a-useful-video-brief), [how a local editor compares with Fiverr and an agency](/guides/local-editor-vs-fiverr-vs-agency-miami), and the cost guides for [Fort Lauderdale](/guides/video-production-cost-fort-lauderdale) and [Miami](/guides/corporate-video-production-cost-miami). Before publishing, read the [safe-zone guide for vertical and horizontal exports](/guides/vertical-horizontal-video-exports-and-safe-zones) and the [caption styles guide](/guides/best-caption-styles-for-instagram-reels). Restaurants and real estate agents each have their own idea lists below. Every guide is free and written by Esteban Moreno Media in Fort Lauderdale, and none of them asks you to hire anyone.",
        ],
      },
      {
        question: "Where can you see what Instagram, TikTok, YouTube and LinkedIn have actually said about reach?",
        paragraphs: [
          "Vendor blogs disagree about how each platform ranks video, so these pages separate what the platform says on its own pages from what only third parties claim, with the official link beside every statement. Start with the [dated log of platform changes, confirmed versus reported](/guides/platform-changes-confirmed-vs-reported), then read [Instagram Reels reach](/guides/instagram-reels-reach-what-instagram-says), [TikTok reach](/guides/tiktok-reach-what-tiktok-says), [YouTube Shorts reach](/guides/youtube-shorts-reach-what-youtube-says) and the [LinkedIn video section](/guides/b2b-video-marketing-funnel-strategy). Each ends on what to change in the edit, not on a posting trick, and none promises a result.",
        ],
      },
      {
        question: "What do the cost guides say a video edit costs?",
        paragraphs: [
          `The cost guides quote the prices Esteban Moreno Media publishes. One edited short video starts at ${usd(SHORT_FORM.perVideoFrom)}. Weekly editing is ${shortFormWeeklyText("en")}, with a ${ARRANQUE_WEEKLY_TERMS.minimumWeeks}-week minimum, and each weekly video comes back in ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMin} to ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMax} hours. A monthly social media plan, with the content calendar and the editing, starts at ${PACKAGE_PRICES.crecimiento.kind === "from" ? usd(PACKAGE_PRICES.crecimiento.amount) : ""} a month. Filming at your business starts at ${PACKAGE_PRICES["presencia-local"].kind === "from" ? usd(PACKAGE_PRICES["presencia-local"].amount) : ""} per month. The guides also show market ranges from other sources, such as ${usd(SHORT_FORM.marketMin)} to ${usd(SHORT_FORM.marketMax)} per short-form video, so you can compare before you ask anyone for a quote. Every project still gets a written quote before work starts. All prices are on [the pricing page](/pricing).`,
        ],
      },
    ],
    relatedEyebrow: "From planning to proof",
    relatedTitle: "Use the guides with real services and published work.",
  },
  es: {
    path: "/es/guias",
    metadataTitle: "Guías Prácticas de Video",
    description:
      "Guías prácticas en español para preparar material, escribir un brief, elegir formatos, entender los costos y planear video para redes, inmobiliaria y restaurantes.",
    breadcrumbHome: "Inicio",
    breadcrumbCurrent: "Guías",
    breadcrumbLabel: "Migas de pan",
    eyebrow: "Guías prácticas de video",
    title: "Define y revisa tu próximo proyecto de video con más claridad.",
    answerLabel: "Respuesta rápida:",
    answer:
      "Empieza por la decisión que tienes pendiente: organizar el material, escribir el brief, elegir los formatos finales o preparar una edición remota.",
    intro:
      "Estas guías ofrecen pasos generales de preparación, no políticas de Esteban Moreno Media. No asumen paquetes, precios, plazos, método de revisión, transferencia ni entregables definidos. Si prefieres revisar primero el enfoque de tu contenido, puedes usar el [diagnóstico de estrategia de video](/es/evaluacion).",
    readLabel: "Leer la guía",
    listFoldSummary: "Ver todas las guías",
    listFoldHint:
      "Las otras {count} guías: formatos, precios, audio, entrega, redes, inmobiliaria y restaurantes.",
    languageLabel: "Read the guides in English",
    answers: [
      {
        question: "¿Qué guía conviene leer primero?",
        paragraphs: [
          "Elige la guía que corresponde a la decisión que tienes pendiente. Antes de grabar, lee [cómo preparar el material para un editor](/es/guias/preparar-material-para-edicion-de-video) y [cómo grabar con iPhone para una edición profesional](/es/guias/grabar-video-con-iphone-para-edicion-profesional), para que los clips que envíes sirvan. Antes de contratar, lee [cómo escribir un brief de video](/es/guias/como-escribir-un-brief-util-de-video), [en qué se diferencia un editor local de Fiverr y de una agencia](/es/guias/editor-local-vs-fiverr-vs-agencia-miami) y las guías de costos de [Fort Lauderdale](/es/guias/cuanto-cuesta-la-produccion-de-video-en-fort-lauderdale) y [Miami](/es/guias/cuanto-cuesta-la-produccion-de-video-corporativo-miami). Antes de publicar, lee la [guía de zonas seguras para video vertical y horizontal](/es/guias/video-vertical-horizontal-y-zonas-seguras) y la de [estilos de subtítulos](/es/guias/mejores-estilos-de-subtitulos-para-reels). Restaurantes y agentes inmobiliarios tienen sus propias listas de ideas más abajo. Todas las guías son gratis, están escritas por Esteban Moreno Media en Fort Lauderdale y ninguna te pide contratar a nadie.",
        ],
      },
      {
        question: "¿Dónde puedes ver lo que Instagram, TikTok, YouTube y LinkedIn han dicho de verdad sobre el alcance?",
        paragraphs: [
          "Los blogs de proveedores no se ponen de acuerdo sobre cómo cada plataforma clasifica el video, así que estas páginas separan lo que la plataforma dice en sus propias páginas de lo que solo afirman terceros, con el enlace oficial junto a cada afirmación. Empieza por el [registro con fechas de los cambios de plataforma, confirmados vs reportados](/es/guias/cambios-de-plataformas-confirmados-vs-reportados) y luego lee el [alcance de los Reels en Instagram](/es/guias/alcance-reels-instagram-lo-que-dice-instagram), el [alcance en TikTok](/es/guias/alcance-tiktok-lo-que-dice-tiktok), el [alcance de los YouTube Shorts](/es/guias/alcance-youtube-shorts-lo-que-dice-youtube) y la [sección sobre video en LinkedIn](/es/guias/estrategia-de-embudo-de-video-marketing-b2b). Cada una termina en qué cambiar en la edición, no en un truco de publicación, y ninguna promete un resultado.",
        ],
      },
      {
        question: "¿Cuánto cuesta editar un video según las guías de costos?",
        paragraphs: [
          `Las guías de costos citan los precios que publica Esteban Moreno Media. Un video corto editado cuesta desde ${usd(SHORT_FORM.perVideoFrom)}. La edición semanal cuesta ${shortFormWeeklyText("es")}, con un mínimo de ${ARRANQUE_WEEKLY_TERMS.minimumWeeks} semanas, y cada video semanal se entrega en ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMin} a ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMax} horas. Un plan mensual de redes, con el calendario de contenido y la edición, empieza en ${PACKAGE_PRICES.crecimiento.kind === "from" ? usd(PACKAGE_PRICES.crecimiento.amount) : ""} al mes. La grabación en tu negocio empieza en ${PACKAGE_PRICES["presencia-local"].kind === "from" ? usd(PACKAGE_PRICES["presencia-local"].amount) : ""} al mes. Las guías también muestran rangos del mercado de otras fuentes, como ${usd(SHORT_FORM.marketMin)} a ${usd(SHORT_FORM.marketMax)} por video corto, para que compares antes de pedir una cotización. Cada proyecto recibe una cotización por escrito antes de empezar. Todos los precios están en [la página de precios](/es/precios).`,
        ],
      },
    ],
    relatedEyebrow: "De la planificación a la prueba",
    relatedTitle: "Conecta las guías con servicios reales y trabajos publicados.",
  },
} as const;

const supportLinks: Record<GuideLocale, readonly GuideSupportLink[]> = {
  en: [
    {
      href: "/services#editing",
      label: "Explore video editing services",
      description:
        "Review the published video-editing service, which prioritizes remote editing for clients who already have footage.",
    },
    {
      href: "/services/short-form-video-editor-miami",
      label: "Short-form editing help",
      description:
        "Go straight to Reels, TikTok, and Shorts editing when the guide points to social video output.",
    },
    {
      href: "/services/ai-product-photography-miami",
      label: "AI product photo help",
      description:
        "Use the AI product photography page when the project is about ecommerce visuals, lifestyle product images, or ad concepts.",
    },
    {
      href: "/pricing",
      label: "Check starting prices",
      description:
        "Use the pricing page when a guide raises budget, quote, package, or cost questions.",
    },
    {
      href: "/portfolio",
      label: "Review selected video work",
      description:
        "Browse approved public projects with the descriptions and credits currently available.",
    },
    {
      href: "/contact",
      label: "Share a project brief",
      description:
        "Ask about a video-editing project and what information is needed to evaluate it.",
    },
    {
      href: "/how-many-words-is-a-10-minute-video",
      label: "Words per minute calculator",
      description:
        "Free tool: turn a video length into a script word count, or a script into a running time.",
    },
    {
      href: "/youtube-thumbnail-size",
      label: "YouTube thumbnail size",
      description:
        "Free answer page with the thumbnail size, file limit and format YouTube Help lists.",
    },
    {
      href: "/video-file-size-and-upload-time-calculator",
      label: "File size and upload time calculator",
      description:
        "Free tool: estimate how big an export will be and how long the upload will take.",
    },
  ],
  es: [
    {
      href: "/es/servicios#edicion",
      label: "Explorar servicios de edición",
      description:
        "Consulta el servicio publicado de edición, enfocado en trabajo remoto para clientes que ya tienen material.",
    },
    {
      href: "/es/editor-de-video-corto-para-redes-miami",
      label: "Ayuda con reels y shorts",
      description:
        "Ve directo a la página de edición vertical cuando la guía habla de Reels, TikTok o Shorts.",
    },
    {
      href: "/es/fotografia-de-producto-con-ia-miami",
      label: "Ayuda con fotos de producto con IA",
      description:
        "Usa la página de fotografía de producto con IA para imágenes de ecommerce, lifestyle o conceptos de anuncios.",
    },
    {
      href: "/es/precios",
      label: "Ver precios iniciales",
      description:
        "Consulta precios cuando una guía hable de presupuesto, cotización, paquetes o costos.",
    },
    {
      href: "/es/portafolio",
      label: "Ver trabajos de video publicados",
      description:
        "Explora proyectos públicos aprobados con las descripciones y los créditos disponibles.",
    },
    {
      href: "/es/contacto",
      label: "Compartir el brief de un proyecto",
      description:
        "Pregunta por un proyecto de edición y qué información se necesita para evaluarlo en español.",
    },
    {
      href: "/es/cuantas-palabras-son-10-minutos-de-video",
      label: "Calculadora de palabras por minuto",
      description:
        "Herramienta gratis: convierte la duración de un video en palabras de guion, o un guion en minutos.",
    },
    {
      href: "/es/tamano-de-miniatura-de-youtube",
      label: "Tamaño de miniatura de YouTube",
      description:
        "Página gratis con el tamaño, el peso máximo y el formato que indica la Ayuda de YouTube.",
    },
    {
      href: "/es/calculadora-de-tamano-y-tiempo-de-subida-de-video",
      label: "Calculadora de tamaño y tiempo de subida",
      description:
        "Herramienta gratis: estima cuánto pesará tu exportación y cuánto tardará en subir.",
    },
  ],
};

export function getGuides(locale: GuideLocale): Guide[] {
  return guidePairs.map((pair) => ({
    id: pair.id,
    locale,
    ...pair[locale],
  }));
}

export function getGuideBySlug(locale: GuideLocale, slug: string) {
  return getGuides(locale).find((guide) => guide.slug === slug);
}

export function getGuideById(locale: GuideLocale, id: GuideId) {
  return getGuides(locale).find((guide) => guide.id === id);
}

export function getGuidePath(guide: Guide) {
  return guide.locale === "es"
    ? `/es/guias/${guide.slug}`
    : `/guides/${guide.slug}`;
}

export function getGuideCompanion(guide: Guide) {
  return getGuideById(guide.locale === "en" ? "es" : "en", guide.id);
}

export function getGuideAlternates(guide: Guide) {
  const englishGuide = getGuideById("en", guide.id);
  const spanishGuide = getGuideById("es", guide.id);

  if (!englishGuide || !spanishGuide) {
    throw new Error(`Missing localized guide pair for ${guide.id}`);
  }

  const englishPath = getGuidePath(englishGuide);
  const spanishPath = getGuidePath(spanishGuide);

  return {
    "en-US": englishPath,
    "es-US": spanishPath,
    "x-default": englishPath,
  };
}

export function getGuideSupportLinks(locale: GuideLocale) {
  return supportLinks[locale];
}

export function getGuideStaticParams(locale: GuideLocale) {
  return getGuides(locale).map(({ slug }) => ({ slug }));
}

export function buildGuideMetadata(guide: Guide): Metadata {
  return buildPageMetadata({
    title: guide.metadataTitle,
    description: guide.metaDescription ?? guide.description,
    path: getGuidePath(guide),
    locale: guide.locale,
    languages: getGuideAlternates(guide),
  });
}

export function buildGuidesIndexMetadata(locale: GuideLocale): Metadata {
  const copy = guidesIndexCopy[locale];
  return buildPageMetadata({
    title: copy.metadataTitle,
    description: copy.description,
    path: copy.path,
    locale,
    languages: {
      "en-US": guidesIndexCopy.en.path,
      "es-US": guidesIndexCopy.es.path,
      "x-default": guidesIndexCopy.en.path,
    },
  });
}

function buildBreadcrumbList(
  id: string,
  items: readonly { name: string; path: string }[],
) {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildGuideStructuredData(guide: Guide) {
  const copy = guidesIndexCopy[guide.locale];
  const path = getGuidePath(guide);
  const pageUrl = absoluteUrl(path);
  const breadcrumbsId = `${pageUrl}#breadcrumbs`;
  const modified = pageLastModified(path);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: guide.title,
        description: guide.description,
        inLanguage: guide.locale === "es" ? "es-US" : "en-US",
        isPartOf: { "@id": absoluteUrl("/#website") },
        breadcrumb: { "@id": breadcrumbsId },
        ...(modified ? { dateModified: modified } : {}),
      },
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        url: pageUrl,
        headline: guide.title,
        description: guide.description,
        inLanguage: guide.locale === "es" ? "es-US" : "en-US",
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
        ...(modified ? { dateModified: modified } : {}),
        // No guide shows a byline, so the Article does not name a person as
        // author; both nodes point at the sitewide business entity instead of
        // anonymous Person/Organization stubs (SEO/GEO audit 2026-10-10, fix 7).
        // Bylines are an open owner decision.
        author: { "@id": absoluteUrl("/#business") },
        publisher: { "@id": absoluteUrl("/#business") },
        image: socialImage.url,
      },
      buildBreadcrumbList(breadcrumbsId, [
        {
          name: copy.breadcrumbHome,
          path: guide.locale === "es" ? "/es" : "/",
        },
        { name: copy.breadcrumbCurrent, path: copy.path },
        { name: guide.title, path },
      ]),
      ...(guide.faqs?.length
        ? [{
            "@type": "FAQPage",
            "@id": `${pageUrl}#faq`,
            mainEntity: guide.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }]
        : []),
    ],
  };
}

export function buildGuidesIndexStructuredData(locale: GuideLocale) {
  const copy = guidesIndexCopy[locale];
  const pageUrl = absoluteUrl(copy.path);
  const breadcrumbsId = `${pageUrl}#breadcrumbs`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: copy.metadataTitle,
        description: copy.description,
        inLanguage: locale === "es" ? "es-US" : "en-US",
        isPartOf: { "@id": absoluteUrl("/#website") },
        breadcrumb: { "@id": breadcrumbsId },
        hasPart: getGuides(locale).map((guide) => ({
          "@type": "WebPage",
          "@id": `${absoluteUrl(getGuidePath(guide))}#webpage`,
          url: absoluteUrl(getGuidePath(guide)),
          name: guide.title,
        })),
      },
      buildBreadcrumbList(breadcrumbsId, [
        {
          name: copy.breadcrumbHome,
          path: locale === "es" ? "/es" : "/",
        },
        { name: copy.breadcrumbCurrent, path: copy.path },
      ]),
    ],
  };
}
