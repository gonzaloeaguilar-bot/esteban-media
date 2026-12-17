// Esteban's packages, in the words of his own 2026-09 services guide.
//
// Source: the multi-page "Paquetes" document Esteban sends clients (the
// "¿Qué necesitas hoy?" chooser, four packages, services a la carta and the
// three-step quote process). Copy is his, shortened only where the guide
// repeats itself. Nothing here names a client, a result or a review.
//
// Prices are NOT written here. They live in lib/pricing.ts PACKAGE_PRICES so
// one edit changes every surface.

import {
  PACKAGE_PRICES,
  PRODUCT_PHOTO_SESSION,
  REAL_ESTATE_PLANS,
  usd,
  type PackageId,
  type PackagePrice,
  AI_COMMERCIAL,
  AI_CONTENT_PACK,
  ARRANQUE_WEEKLY_OPTIONS,
  COMPETITIVE_OFFERS,
  FILMING_RATES,
  PODCAST_EPISODE,
  SOCIAL_RETAINERS,
  COMMERCIAL_VIDEO_TIERS,
  PRICE_TERMS,
  priceRulesText,
  turnkeyAndExtrasText,
} from "@/lib/pricing";

export type Locale = "en" | "es";

export type PackageContent = {
  id: PackageId;
  number: string;
  name: string;
  subtitle: string;
  headline: string[];
  includes: string[];
  idealFor: string;
  image: { src: string; alt: string; focal: string; sceneFocal?: string };
  /** The need card that routes to this package. */
  need: { title: string; line: string };
};

export type ALaCarteItem = {
  id: string;
  title: string;
  note?: string;
  href?: string;
  icon: "sparkles" | "camera" | "wand" | "map" | "gauge" | "workflow";
};

type Copy = {
  chooser: { eyebrow: string; title: string; lead: string; cta: (name: string) => string; close: string };
  packages: { eyebrow: string; title: string; packageWord: string; includesLabel: string; quote: (name: string) => string };
  aLaCarte: { eyebrow: string; title: string; lead: string; items: ALaCarteItem[] };
  process: { eyebrow: string; title: string; lead: string; steps: { title: string; body: string }[]; note: string };
  closing: { title: string; lead: string; call: string; email: string };
  price: { from: string; custom: string; customLine: string; units: Record<"video" | "month" | "production-day", string> };
};

const IMAGES = {
  arranque: { src: "/portfolio/bar-door-monkey.jpg", focal: "50% 55%" },
  crecimiento: { src: "/portfolio/ml-colombia.jpg", focal: "58% 40%" },
  "presencia-local": { src: "/about/esteban-on-location.jpg", focal: "50% 38%" },
  "todo-incluido": { src: "/portfolio/front-line-auto.jpg", focal: "18% 40%", sceneFocal: "100% 30%" },
} as const;

const ES_PACKAGES: PackageContent[] = [
  {
    id: "arranque",
    number: "01",
    name: "Arranque",
    subtitle: "Edición remota",
    headline: ["Tú grabas.", "Yo lo convierto en contenido."],
    includes: [
      "Edición de video remota",
      "Formato para Reels, TikTok, YouTube o web",
      "1 ronda de revisión incluida",
    ],
    idealFor: "Ideal para emprendedores y negocios que generan su propio material.",
    image: { ...IMAGES.arranque, alt: "Fotograma de un video de Esteban para un restaurante: un plato flameado en primer plano" },
    need: { title: "Ya tengo videos", line: "Necesito que alguien los edite y los convierta en contenido." },
  },
  {
    id: "crecimiento",
    number: "02",
    name: "Crecimiento",
    subtitle: "Plan social mensual",
    headline: ["De publicar cuando puedes", "a tener un sistema."],
    includes: [
      "Plan de contenido",
      "Calendario de publicación",
      "Edición incluida",
      "Reporte mensual",
    ],
    idealFor: "Ideal para marcas que ya publican pero necesitan orden, ritmo y una sola persona responsable del contenido.",
    image: { ...IMAGES.crecimiento, alt: "Fotograma vertical de un video de Esteban para redes sociales" },
    need: { title: "Quiero publicar constantemente", line: "Necesito estrategia, contenido y edición." },
  },
  {
    id: "presencia-local",
    number: "03",
    name: "Presencia Local",
    subtitle: "Producción en sitio",
    headline: ["Tu negocio.", "Tu espacio.", "Tu contenido."],
    includes: [
      "Pre-producción y captura en locación",
      "Edición post-captura",
      "Entregables según formato",
      "Fort Lauderdale, Broward y proyectos seleccionados en Miami-Dade",
    ],
    idealFor: "Ideal para negocios físicos, propiedades, restaurantes, eventos y marcas que necesitan material propio y original.",
    image: { ...IMAGES["presencia-local"], alt: "Esteban grabando en locación al aire libre con su equipo" },
    need: { title: "Necesito crear contenido en mi negocio", line: "Quiero que alguien venga, grabe y produzca." },
  },
  {
    id: "todo-incluido",
    number: "04",
    name: "Todo Incluido",
    subtitle: "Ecosistema digital",
    headline: ["Contenido + tecnología", "+ presencia digital."],
    includes: [
      "Sitio web de conversión",
      "Chatbot y captura de clientes con IA",
      "Perfil y presencia local (Google Business, Maps)",
      "Contenido y edición",
      "Reporte de todos los canales",
    ],
    idealFor: "Ideal para negocios que están arrancando su presencia digital desde cero o que quieren juntar varios proveedores en uno solo.",
    image: { ...IMAGES["todo-incluido"], alt: "Captura de un sitio web construido por Esteban Moreno Media" },
    need: { title: "Quiero resolverlo todo", line: "Web, contenido, IA y presencia digital." },
  },
];

const EN_PACKAGES: PackageContent[] = [
  {
    id: "arranque",
    number: "01",
    name: "Starter",
    subtitle: "Remote editing",
    headline: ["You film.", "I turn it into content."],
    includes: [
      "Remote video editing",
      "Formatted for Reels, TikTok, YouTube or web",
      "1 revision round included",
    ],
    idealFor: "For founders and businesses that already shoot their own footage.",
    image: { ...IMAGES.arranque, alt: "Frame from Esteban's restaurant video: a flambéed dish in close-up" },
    need: { title: "I already have videos", line: "I need someone to edit them into content." },
  },
  {
    id: "crecimiento",
    number: "02",
    name: "Growth",
    subtitle: "Monthly social plan",
    headline: ["From posting when you can", "to having a system."],
    includes: ["Content plan", "Publishing calendar", "Editing included", "Monthly report"],
    idealFor: "For brands that already post but need order, rhythm and one person responsible for content.",
    image: { ...IMAGES.crecimiento, alt: "Vertical frame from one of Esteban's social videos" },
    need: { title: "I want to post consistently", line: "I need strategy, content and editing." },
  },
  {
    id: "presencia-local",
    number: "03",
    name: "Local Presence",
    subtitle: "On-site production",
    headline: ["Your business.", "Your space.", "Your content."],
    includes: [
      "Pre-production and on-location capture",
      "Post-capture editing",
      "Deliverables in the formats you need",
      "Fort Lauderdale, Broward and selected Miami-Dade projects",
    ],
    idealFor: "For physical businesses, properties, restaurants, events and brands that need original footage of their own.",
    image: { ...IMAGES["presencia-local"], alt: "Esteban filming outdoors on location with his crew" },
    need: { title: "I need content made at my business", line: "Someone to come, film and produce it." },
  },
  {
    id: "todo-incluido",
    number: "04",
    name: "All-In",
    subtitle: "Digital ecosystem",
    headline: ["Content + technology", "+ digital presence."],
    includes: [
      "Conversion website",
      "AI chatbot and lead capture",
      "Local profile and presence (Google Business, Maps)",
      "Content and editing",
      "Reporting across every channel",
    ],
    idealFor: "For businesses starting their digital presence from zero, or combining several vendors into one.",
    image: { ...IMAGES["todo-incluido"], alt: "Screenshot of a website built by Esteban Moreno Media" },
    need: { title: "I want it all handled", line: "Website, content, AI and digital presence." },
  },
];

const COPY: Record<Locale, Copy> = {
  es: {
    chooser: {
      eyebrow: "¿Qué necesitas hoy?",
      title: "Elige tu punto de partida.",
      lead: "Cuéntame qué necesitas y yo me encargo del resto.",
      cta: (name) => `Paquete ${name}`,
      close: "Cerrar",
    },
    packages: {
      eyebrow: "Paquetes",
      title: "Cuatro formas de empezar.",
      packageWord: "Paquete",
      includesLabel: "Incluye",
      quote: (name) => `Cotizar ${name}`,
    },
    aLaCarte: {
      eyebrow: "Servicios a la carta",
      title: "¿Solo necesitas una cosa?",
      lead: "También trabajo por proyecto en servicios puntuales.",
      items: [
        { id: "ia", title: "Comercial generado con IA", note: `Desde ${usd(AI_COMMERCIAL.from)} por video de ${AI_COMMERCIAL.lengthSeconds} s, sin material grabado`, icon: "sparkles" },
        { id: "foto", title: "Fotografía de producto o inmobiliaria", href: "/es/fotografo-en-fort-lauderdale", icon: "camera" },
        { id: "grabacion", title: "Grabación en locación sin edición", note: "Material 4K en bruto para tu equipo", href: "/es/produccion-de-video-fort-lauderdale", icon: "camera" },
        { id: "multicam", title: "Producción multicámara y conferencias", note: "2 a 3 cámaras con audio directo de consola", href: "/es/videografo-para-conferencias-fort-lauderdale", icon: "camera" },
        { id: "yate", title: "Producción audiovisual de yates y marina", note: "Solo o tripulación de 2 con opción de dron marino", href: "/es/marketing-de-video-para-alquiler-de-yates-miami", icon: "camera" },
        { id: "kickstarter", title: "Video comercial o demo de producto", note: `Demo básico ${usd(COMMERCIAL_VIDEO_TIERS.basic.from)} · Video de marca ${usd(COMMERCIAL_VIDEO_TIERS.brandNarrative.from)} · Actores y estudio ${usd(COMMERCIAL_VIDEO_TIERS.actorsAndStudio.fromMin)}+`, href: "/es/editor-de-video-para-campanas-de-crowdfunding", icon: "camera" },
        { id: "mejora", title: "Mejora de fotos con IA", note: "Inmobiliaria y producto", href: "/es/fotos-con-ia-para-bienes-raices-miami", icon: "wand" },
        { id: "seo", title: "SEO local y visibilidad en buscadores de IA", href: "/es/presencia-local-seo", icon: "map" },
      ],
    },
    process: {
      eyebrow: "Así de simple",
      title: "Tu cotización en 3 pasos.",
      lead: "Sin formularios largos. Una conversación corta.",
      steps: [
        { title: "Cuéntame tu objetivo", body: "Envíame el material que tienes y dime qué quieres lograr." },
        { title: "Confirmo contigo el alcance", body: "Formato, volumen, entregables, ubicación si aplica y plazos." },
        { title: "Recibes tu cotización", body: "Específica para tu proyecto." },
      ],
      note: `${PRICE_TERMS.es} ${priceRulesText("es")} ${turnkeyAndExtrasText("es")} No son tarifas fijas.`,
    },
    closing: {
      title: "¿Listo para empezar?",
      lead: "Cuéntame qué necesitas y te respondo con una cotización por escrito.",
      call: "Llamar",
      email: "Enviar email",
    },
    price: {
      from: "Desde",
      custom: "Personalizada",
      customLine: "Cotización",
      units: { video: "por video", month: "al mes", "production-day": "por día de producción" },
    },
  },
  en: {
    chooser: {
      eyebrow: "What do you need today?",
      title: "Pick your starting point.",
      lead: "Tell me what you need and I will handle the rest.",
      cta: (name) => `${name} package`,
      close: "Close",
    },
    packages: {
      eyebrow: "Packages",
      title: "Four ways to start.",
      packageWord: "Package",
      includesLabel: "Includes",
      quote: (name) => `Quote ${name}`,
    },
    aLaCarte: {
      eyebrow: "À la carte",
      title: "Only need one thing?",
      lead: "I also take single projects.",
      items: [
        { id: "ia", title: "AI-generated commercial", note: `From ${usd(AI_COMMERCIAL.from)} per ${AI_COMMERCIAL.lengthSeconds} s video, no footage needed`, icon: "sparkles" },
        { id: "foto", title: "Product or real estate photography", note: "Quoted per shoot", icon: "camera" },
        { id: "grabacion", title: "On-location raw video capture", note: "Raw 4K footage delivered unedited", href: "/services/video-production-fort-lauderdale", icon: "camera" },
        { id: "multicam", title: "Multi-camera and conference production", note: "2 to 3 cameras with soundboard audio feed", href: "/services/conference-videographer-fort-lauderdale", icon: "camera" },
        { id: "yate", title: "Yacht and marine video production", note: "Solo or 2-person crew with marine drone option", href: "/services/yacht-charter-video-production-fort-lauderdale", icon: "camera" },
        { id: "kickstarter", title: "Commercial video or product demo", note: `Basic demo ${usd(COMMERCIAL_VIDEO_TIERS.basic.from)} · Brand film ${usd(COMMERCIAL_VIDEO_TIERS.brandNarrative.from)} · Actors and studio ${usd(COMMERCIAL_VIDEO_TIERS.actorsAndStudio.fromMin)}+`, href: "/services/crowdfunding-video-editor-miami", icon: "camera" },
        { id: "mejora", title: "AI photo enhancement", note: "Real estate and product", href: "/services/ai-real-estate-photo-enhancement", icon: "wand" },
        { id: "seo", title: "Local SEO and AI-search visibility", href: "/services/local-presence-seo", icon: "map" },
      ],
    },
    process: {
      eyebrow: "That simple",
      title: "Your quote in 3 steps.",
      lead: "No long forms. One short conversation.",
      steps: [
        { title: "Tell me your goal", body: "Send the material you have and what you want to achieve." },
        { title: "I confirm the scope with you", body: "Format, volume, deliverables, location if needed, and timing." },
        { title: "You get your quote", body: "Specific to your project." },
      ],
      note: `${PRICE_TERMS.en} ${priceRulesText("en")} ${turnkeyAndExtrasText("en")} They are not fixed rates.`,
    },
    closing: {
      title: "Ready to start?",
      lead: "Tell me what you need and I will reply with a written quote.",
      call: "Call",
      email: "Send email",
    },
    price: {
      from: "From",
      custom: "Custom",
      customLine: "Quote",
      units: { video: "per video", month: "per month", "production-day": "per production day" },
    },
  },
};

export function packagesFor(locale: Locale): PackageContent[] {
  return locale === "es" ? ES_PACKAGES : EN_PACKAGES;
}

export function packagesCopy(locale: Locale): Copy {
  return COPY[locale];
}

export function priceFor(id: PackageId): PackagePrice {
  return PACKAGE_PRICES[id];
}

/** The WhatsApp link with the package already named, so the first message is never blank. */
export function whatsappHref(phoneE164: string, text: string): string {
  return `https://wa.me/${phoneE164.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

export function packageAnchor(id: PackageId): string {
  return `paquete-${id}`;
}

// ------------------------------------------------------------ search + AI
// Everything below is DERIVED from the same content and PACKAGE_PRICES the
// page renders, so structured data can never disagree with what a visitor sees.


export function priceSentence(locale: Locale, id: PackageId): string {
  const p = PACKAGE_PRICES[id];
  const c = COPY[locale].price;
  // Round 7 (2026-10-14): the custom branch printed "Quote custom", so the
  // All-In meta description read "The All-In package is quote custom."
  if (p.kind === "from") return `${c.from} ${usd(p.amount)} ${c.units[p.unit]}`;
  return locale === "es" ? "Cotizado a medida" : "Quoted per project";
}

/**
 * The cheapest real estate monthly plan, as the chooser prints it ("From
 * $X/mo"). Growth (a social-media plan) and the real estate plans are two
 * different products that both bill monthly; the FAQ names both so no reader
 * or model has to guess which monthly price is which.
 * Both figures come from lib/pricing.ts.
 */
export function cheapestRealEstatePlan() {
  return REAL_ESTATE_PLANS.reduce((lowest, plan) => (plan.price < lowest.price ? plan : lowest));
}

function realEstateFromText(locale: Locale): string {
  const price = usd(cheapestRealEstatePlan().price);
  return locale === "es" ? `desde ${price} al mes` : `from ${price} a month`;
}

/**
 * Offers for the two prices the home chooser prints that are not packages:
 * the real estate monthly plan and the photography session
 * (the chooser's two non-package prices). Same constants the chooser reads, so the JSON-LD and
 * the visible text cannot drift (see app/__tests__/home-price-parity.test.ts).
 */
export function chooserOffers(locale: Locale, providerId: string, startPosition: number) {
  const es = locale === "es";
  const plan = cheapestRealEstatePlan();
  const offer = (position: number, name: string, amount: number, unitText: string, serviceName: string) => ({
    "@type": "Offer",
    position,
    name,
    availableAtOrFrom: { "@type": "Place", name: "Fort Lauderdale, FL" },
    itemOffered: { "@type": "Service", name: serviceName, provider: { "@id": providerId } },
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      minPrice: amount,
      priceCurrency: "USD",
      unitText,
    },
  });
  return [
    offer(
      startPosition,
      es ? "Plan mensual inmobiliario" : "Real estate monthly plan",
      plan.price,
      es ? "al mes" : "per month",
      es ? "Reels y media para propiedades" : "Reels and listing media for properties",
    ),
    offer(
      startPosition + 1,
      es ? "Sesión de fotografía de producto" : "Product photography session",
      PRODUCT_PHOTO_SESSION.from,
      es ? "por sesión" : "per session",
      es ? "Fotografía de producto" : "Product photography",
    ),
    // Pricing doors (2026-12-16): every figure the doors print is an Offer.
    ...[
      ...ARRANQUE_WEEKLY_OPTIONS.map((o) => o.pricePerWeek),
      ARRANQUE_WEEKLY_OPTIONS[0].pricePerWeek * 4,
      FILMING_RATES.halfDay,
      FILMING_RATES.fullDay,
      AI_CONTENT_PACK.price,
      SOCIAL_RETAINERS.youFilm.usd,
      SOCIAL_RETAINERS.weFilm.usd,
      SOCIAL_RETAINERS.youFilm.usd * 3,
      SOCIAL_RETAINERS.weFilm.usd * 3,
      Math.round(SOCIAL_RETAINERS.youFilm.usd / 13),
      Math.round(SOCIAL_RETAINERS.youFilm.usd / 12),
      Math.round(SOCIAL_RETAINERS.weFilm.usd / 13),
      Math.round(SOCIAL_RETAINERS.weFilm.usd / 12),
      PODCAST_EPISODE.from,
      COMPETITIVE_OFFERS.reelPackTen,
      COMPETITIVE_OFFERS.reelPackTen / 10,
    ].map((amount, i) =>
      offer(startPosition + 2 + i, es ? "Puertas de precios" : "Pricing doors", amount, es ? "según puerta" : "per door", es ? "Edición, grabación y planes mensuales" : "Editing, filming and monthly plans"),
    ),
  ];
}

/** Short, answer-first questions for the page and for FAQPage schema. */
export function packageFaq(locale: Locale): { id: string; question: string; answer: string }[] {
  const pk = packagesFor(locale);
  const by = (id: PackageId) => pk.find((p) => p.id === id)!;
  const es = locale === "es";
  return [
    {
      id: "cuanto-edicion",
      question: es ? "¿Cuánto cobras por editar un video?" : "How much do you charge to edit a video?",
      answer: es
        ? `El paquete ${by("arranque").name} (edición remota de tu material) es ${priceSentence("es", "arranque").toLowerCase()}, con formato para Reels, TikTok, YouTube o web y una ronda de revisión.`
        : `The ${by("arranque").name} package (remote editing of your footage) is ${priceSentence("en", "arranque").toLowerCase()}, formatted for Reels, TikTok, YouTube or web, with one revision round.`,
    },
    {
      id: "plan-mensual",
      question: es ? "¿Tienes un plan mensual para redes sociales?" : "Do you have a monthly social media plan?",
      answer: es
        ? `Sí: ${by("crecimiento").name}, ${priceSentence("es", "crecimiento").toLowerCase()}. Incluye plan de contenido, calendario, edición y reporte mensual. Inmobiliaria tiene sus propios planes mensuales, ${realEstateFromText("es")}.`
        : `Yes: ${by("crecimiento").name}, ${priceSentence("en", "crecimiento").toLowerCase()}. It includes a content plan, calendar, editing and a monthly report. Real estate has its own monthly plans, ${realEstateFromText("en")}.`,
    },
    {
      id: "grabar-negocio",
      question: es ? "¿Puedes venir a grabar a mi negocio en Fort Lauderdale o Miami?" : "Can you film at my business in Fort Lauderdale or Miami?",
      answer: es
        ? `Sí, con ${by("presencia-local").name}: ${priceSentence("es", "presencia-local").toLowerCase()}, en Fort Lauderdale, Broward y proyectos seleccionados en Miami-Dade.`
        : `Yes, with ${by("presencia-local").name}: ${priceSentence("en", "presencia-local").toLowerCase()}, in Fort Lauderdale, Broward and selected Miami-Dade projects.`,
    },
    {
      id: "precios-fijos",
      question: es ? "¿Los precios son fijos?" : "Are the prices fixed?",
      answer: es
        ? "No. Son puntos de partida: cada proyecto recibe una cotización específica después de confirmar formato, volumen, entregables y plazos."
        : "No. They are starting points: every project gets a specific quote after format, volume, deliverables and timing are confirmed.",
    },
  ];
}

/**
 * The questions that belong to ONE package, and a one-sentence answer to the
 * question that page exists to answer.
 *
 * Why this is not just `packageFaq` again: the hub already carries all four
 * questions, so repeating the same FAQPage on nine URLs would be duplicate
 * structured data, and the eight package pages would be telling an answer engine
 * the same thing the hub told it. Each page gets only its own question, which is
 * also the only honest reason for it to have a URL of its own — measured
 * 2026-09-28, their whole informational payload already existed on /pricing.
 */
const FAQ_BY_PACKAGE: Record<PackageId, string[]> = {
  arranque: ["cuanto-edicion", "precios-fijos"],
  crecimiento: ["plan-mensual", "precios-fijos"],
  "presencia-local": ["grabar-negocio", "precios-fijos"],
  "todo-incluido": ["precios-fijos"],
};

export function packageFaqFor(id: PackageId, locale: Locale) {
  const wanted = FAQ_BY_PACKAGE[id];
  return packageFaq(locale).filter((q) => wanted.includes(q.id));
}

/**
 * The direct answer. One question-shaped heading and one sentence that answers
 * it without a preamble, because that sentence is the citable unit: an answer
 * engine quotes a sentence, not a page. It restates nothing from the
 * includes-list — repeating the list here would add words and no information.
 */
export function packageDirectAnswer(id: PackageId, locale: Locale) {
  const es = locale === "es";
  const pk = packagesFor(locale).find((p) => p.id === id)!;
  const price = priceSentence(locale, id).toLowerCase();
  const map: Record<PackageId, { question: string; answer: string }> = {
    arranque: {
      question: es
        ? "¿Cuánto cuesta editar un video en Fort Lauderdale?"
        : "How much does it cost to edit a video in Fort Lauderdale?",
      answer: es
        ? `El paquete ${pk.name} es ${price}: tú envías el material grabado y recibes el video editado con formato para Reels, TikTok, YouTube o web, con una ronda de revisión.`
        : `The ${pk.name} package is ${price}: you send the footage you already shot and get it back edited and formatted for Reels, TikTok, YouTube or web, with one revision round.`,
    },
    crecimiento: {
      question: es
        ? "¿Qué incluye un plan mensual de redes sociales y cuánto cuesta?"
        : "What does a monthly social media plan include, and what does it cost?",
      answer: es
        ? `${pk.name} es ${price} e incluye el plan de contenido, el calendario de publicación, la edición y un reporte mensual — una sola persona responsable del contenido en vez de publicar cuando se puede.`
        : `${pk.name} is ${price} and includes the content plan, the publishing calendar, the editing and a monthly report — one person accountable for content instead of posting when you can.`,
    },
    "presencia-local": {
      question: es
        ? "¿Cuánto cuesta un día de producción de video en Miami o Fort Lauderdale?"
        : "What does a video production day cost in Miami or Fort Lauderdale?",
      answer: es
        ? `${pk.name} es ${price} e incluye la preproducción, la captura en tu negocio y la edición posterior, en Fort Lauderdale, Broward y proyectos seleccionados en Miami-Dade.`
        : `${pk.name} is ${price} and covers pre-production, filming at your business and the editing afterwards, across Fort Lauderdale, Broward and selected Miami-Dade projects.`,
    },
    "todo-incluido": {
      question: es
        ? "¿Se puede contratar web, contenido y presencia local a un solo proveedor?"
        : "Can one provider handle the website, the content and local presence?",
      answer: es
        ? `Sí: ${pk.name} reúne el sitio web de conversión, la captura de clientes con IA, el perfil local y el contenido en un solo alcance. Se cotiza a medida porque el punto de partida cambia en cada negocio.`
        : `Yes: ${pk.name} brings the conversion website, AI lead capture, the local profile and the content into one scope. It is quoted individually because the starting point differs in every business.`,
    },
  };
  return map[id];
}

/** Service + Offer + the page's OWN question, for one package page. */
export function packageDetailJsonLd(
  id: PackageId,
  locale: Locale,
  pageUrl: string,
  providerId: string,
) {
  const pk = packagesFor(locale).find((p) => p.id === id)!;
  const price = PACKAGE_PRICES[id];
  const direct = packageDirectAnswer(id, locale);
  const service: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: pk.name,
    serviceType: pk.subtitle,
    description: direct.answer,
    url: pageUrl,
    provider: { "@id": providerId },
    inLanguage: locale === "es" ? "es-US" : "en-US",
  };
  if (price.kind === "from") {
    // `lowPrice` and no `highPrice`: the figure is a floor, and every project
    // gets a scoped quote. Publishing it as `price` would assert a fixed cost.
    service.offers = {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: price.amount,
      availability: "https://schema.org/InStock",
    };
  }
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: packageFaqFor(id, locale).map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };
  return [service, faq] as const;
}

/** OfferCatalog + FAQPage, from the rendered content. */
export function packagesJsonLd(locale: Locale, homeUrl: string, providerId: string) {
  const es = locale === "es";
  const packageList = packagesFor(locale);
  const catalog = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: es ? "Paquetes de Esteban Moreno Media" : "Esteban Moreno Media packages",
    url: `${homeUrl}#${es ? "paquetes" : "packages"}`,
    itemListElement: [
      ...packageList.map((pkg, i) => {
      const price = PACKAGE_PRICES[pkg.id];
      return {
        "@type": "Offer",
        position: i + 1,
        name: `${es ? "Paquete" : "Package"} ${pkg.name} — ${pkg.subtitle}`,
        description: `${pkg.headline.join(" ")} ${pkg.includes.join(". ")}.`,
        url: `${homeUrl}#${packageAnchor(pkg.id)}`,
        availableAtOrFrom: { "@type": "Place", name: "Fort Lauderdale, FL" },
        itemOffered: { "@type": "Service", name: `${pkg.name} — ${pkg.subtitle}`, provider: { "@id": providerId } },
        ...(price.kind === "from"
          ? {
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                minPrice: price.amount,
                priceCurrency: "USD",
                unitText: COPY[locale].price.units[price.unit],
              },
            }
          : {}),
      };
      }),
      ...chooserOffers(locale, providerId, packageList.length + 1),
    ],
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: packageFaq(locale).map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };
  return [catalog, faq] as const;
}
