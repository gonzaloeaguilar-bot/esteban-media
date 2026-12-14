// Case pages by niche ("casos por nicho"), EN + ES.
//
// Why (2026-12-14, project operator: "Arma los casos"): AI answer engines cite concrete
// examples. The site already publishes per-client case studies and portfolio
// pages, but nothing answers "show me work you did for a <niche> business and
// what it costs". These pages group work that is ALREADY published on this
// site by the kind of client, and put today's starting prices next to it.
//
// Claim discipline ("everything needs to be honest"):
// - Every example's client name, title, role and deliverables are READ from the
//   published case study (lib/case-studies.ts) or portfolio record
//   (messages/*.json), never retyped here. No new client is named.
// - Prices are READ from lib/pricing.ts and labelled as today's starting price
//   for comparable work. They are never presented as what a client paid.
// - The result of each project and the price each client paid are NOT on the
//   site. Each example carries `pending` until Esteban confirms them. While a
//   niche is not `confirmed`, its page is noindex, stays out of the sitemap and
//   no service page links to it.
//
// To publish a niche: Esteban confirms each example's result, the price paid
// (or that it stays private) and that naming the client here is fine; fill
// `result` / `pricePaid` (or set them to "not-shared"), flip `confirmed`, add
// the two paths to the sitemap freeze, add <NicheCaseLink niche=... /> to the
// two service pages in `service` (the link is added in the publishing change,
// so a live page's "Updated" date only moves when its visible content does),
// then run `pnpm lastmod:update`.

import type { Metadata } from "next";

import enMessages from "@/messages/en.json";
import esMessages from "@/messages/es.json";
import {
  getCaseStudyById,
  getCaseStudyPath,
  type CaseStudyId,
} from "@/lib/case-studies";
import { getPortfolioItemById } from "@/lib/portfolio";
import {
  aiCommercialPriceText,
  celebrationPriceText,
  chatbotPriceText,
  conversionWebsitePriceText,
  REAL_ESTATE_PLAN_TERMS,
  REAL_ESTATE_PLANS,
  RESTAURANT_PROMO,
  shortFormPriceText,
  SHORT_FORM,
  usd,
  WEDDING_PACKAGES,
} from "@/lib/pricing";
import { realEstatePlanName } from "@/lib/real-estate-plans";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl } from "@/lib/site";

export type NicheLocale = "en" | "es";

export const NICHE_CASE_IDS = [
  "realtors",
  "restaurants",
  "automotive",
  "fitness-coaching",
  "weddings",
] as const;

export type NicheCaseId = (typeof NICHE_CASE_IDS)[number];

/** Something Esteban still has to confirm. Never rendered on an indexable page. */
export type Pending = "pending";

export type NicheExampleRef =
  | { kind: "case"; id: CaseStudyId }
  | { kind: "portfolio"; id: string };

export type NicheExample = {
  ref: NicheExampleRef;
  /** The project's result, in Esteban's words. Not on the site yet. */
  result: string | "not-shared" | Pending;
  /** What the client paid, or "not-shared". Not on the site yet. */
  pricePaid: string | "not-shared" | Pending;
  /** Esteban's OK to name this client on a niche page. Names are already public on the case/portfolio page. */
  namePermission: boolean | Pending;
};

type Localized = { en: string; es: string };

export type NicheCaseDefinition = {
  id: NicheCaseId;
  /** False until Esteban confirms every example. Unconfirmed pages are noindex and unlinked. */
  confirmed: boolean;
  slug: Localized;
  title: Localized;
  metaDescription: Localized;
  eyebrow: Localized;
  /** Who the page is for, one sentence. */
  audience: Localized;
  examples: readonly NicheExample[];
  /** The matching service page, linked from the page and linking back once confirmed. */
  service: { en: { href: string; label: string }; es: { href: string; label: string } };
};

const PENDING_EXAMPLE = {
  result: "pending",
  pricePaid: "pending",
  namePermission: "pending",
} as const satisfies Pick<NicheExample, "result" | "pricePaid" | "namePermission">;

const caseRef = (id: CaseStudyId): NicheExample => ({ ref: { kind: "case", id }, ...PENDING_EXAMPLE });
const portfolioRef = (id: string): NicheExample => ({ ref: { kind: "portfolio", id }, ...PENDING_EXAMPLE });

export const NICHE_CASES: Record<NicheCaseId, NicheCaseDefinition> = {
  realtors: {
    id: "realtors",
    confirmed: false,
    slug: { en: "real-estate", es: "bienes-raices" },
    title: {
      en: "Real Estate Video and Website Examples",
      es: "Ejemplos de video y web para bienes raíces",
    },
    metaDescription: {
      en: "Published real estate work by Esteban Moreno Media: listing Reels, AI commercials and broker websites in South Florida, with today's starting prices.",
      es: "Trabajo publicado de Esteban Moreno Media para bienes raíces: Reels de propiedades, comerciales con IA y sitios web de agentes en el sur de Florida, con precios de hoy.",
    },
    eyebrow: { en: "Case studies by niche", es: "Casos por nicho" },
    audience: {
      en: "For agents, brokers and teams who need listing videos, short ads or a website that buyers and sellers can use.",
      es: "Para agentes, brókers y equipos que necesitan videos de propiedades, anuncios cortos o un sitio web que compradores y vendedores puedan usar.",
    },
    examples: [
      caseRef("real-estate-reels-davie"),
      caseRef("dupont-ai-commercial"),
      caseRef("homeowners"),
      caseRef("dupont-realty-international"),
      caseRef("caro-sells-miami"),
    ],
    service: {
      en: { href: "/services/real-estate-reels-video-editor-south-florida", label: "Real estate Reels editing" },
      es: { href: "/es/editor-de-video-real-estate-miami", label: "Edición de video para bienes raíces" },
    },
  },
  restaurants: {
    id: "restaurants",
    confirmed: false,
    slug: { en: "restaurants", es: "restaurantes" },
    title: {
      en: "Restaurant and Bar Video Examples",
      es: "Ejemplos de video para restaurantes y bares",
    },
    metaDescription: {
      en: "Published restaurant and bar videos by Esteban Moreno Media in Miami: social campaigns and an on-location promo, with today's starting prices.",
      es: "Videos publicados de Esteban Moreno Media para restaurantes y bares en Miami: campañas para redes y un promo grabado en el lugar, con precios de hoy.",
    },
    eyebrow: { en: "Case studies by niche", es: "Casos por nicho" },
    audience: {
      en: "For restaurants, bars and cafés that need short videos for Instagram, TikTok or a promotion.",
      es: "Para restaurantes, bares y cafés que necesitan videos cortos para Instagram, TikTok o una promoción.",
    },
    examples: [caseRef("juanchis-burguer"), caseRef("portosole"), portfolioRef("bar-door-monkey")],
    service: {
      en: { href: "/services/restaurant-promo-video-editing-miami", label: "Restaurant promo video editing" },
      es: { href: "/es/edicion-de-video-promocional-para-restaurantes-miami", label: "Edición de video promocional para restaurantes" },
    },
  },
  automotive: {
    id: "automotive",
    confirmed: false,
    slug: { en: "auto-dealers-and-repair-shops", es: "concesionarios-y-talleres" },
    title: {
      en: "Auto Dealer and Repair Shop Website Examples",
      es: "Ejemplos web para concesionarios y talleres",
    },
    metaDescription: {
      en: "Published work by Esteban Moreno Media for a Fort Lauderdale car dealer and an auto repair shop: websites with a 24/7 AI concierge, with today's starting prices.",
      es: "Trabajo publicado de Esteban Moreno Media para un concesionario en Fort Lauderdale y un taller: sitios web con concierge de IA 24/7, con precios de hoy.",
    },
    eyebrow: { en: "Case studies by niche", es: "Casos por nicho" },
    audience: {
      en: "For car dealers and repair shops that want a website where customers can browse, ask and book at any hour.",
      es: "Para concesionarios y talleres que quieren un sitio donde los clientes puedan buscar, preguntar y agendar a cualquier hora.",
    },
    examples: [caseRef("flas-concierge"), portfolioRef("front-line-auto")],
    service: {
      en: { href: "/services/automotive-video-marketing-miami", label: "Automotive video marketing" },
      es: { href: "/es/marketing-de-video-automotriz-miami", label: "Marketing de video automotriz" },
    },
  },
  "fitness-coaching": {
    id: "fitness-coaching",
    confirmed: false,
    slug: { en: "fitness-coaches", es: "entrenadores-fitness" },
    title: {
      en: "Fitness Coach Video and Website Examples",
      es: "Ejemplos de video y web para entrenadores fitness",
    },
    metaDescription: {
      en: "Published fitness work by Esteban Moreno Media: a 1:1 coaching website, short-form videos and an intro video, with today's starting prices.",
      es: "Trabajo publicado de Esteban Moreno Media para fitness: un sitio de coaching 1:1, videos cortos y un video de introducción, con precios de hoy.",
    },
    eyebrow: { en: "Case studies by niche", es: "Casos por nicho" },
    audience: {
      en: "For personal trainers and online coaches who need short videos, a website that explains the method, or both.",
      es: "Para entrenadores personales y coaches online que necesitan videos cortos, un sitio que explique el método, o ambos.",
    },
    examples: [caseRef("gains-from-geebs"), caseRef("gains-from-geebs-shorts"), caseRef("exatlon")],
    service: {
      en: { href: "/services/fitness-trainer-video-production-miami", label: "Fitness trainer video production" },
      es: { href: "/es/produccion-de-video-para-entrenadores-personales-miami", label: "Producción de video para entrenadores personales" },
    },
  },
  weddings: {
    id: "weddings",
    confirmed: false,
    slug: { en: "weddings", es: "bodas" },
    title: {
      en: "Wedding Film Example and Prices",
      es: "Ejemplo de película de boda y precios",
    },
    metaDescription: {
      en: "A published wedding film by Esteban Moreno Media, a full film of the day plus a highlight trailer, with today's starting prices for weddings and celebrations.",
      es: "Una película de boda publicada por Esteban Moreno Media, la película completa del día y un tráiler, con los precios de hoy para bodas y celebraciones.",
    },
    eyebrow: { en: "Case studies by niche", es: "Casos por nicho" },
    audience: {
      en: "For couples and families who want a film of the day and short highlight videos to share.",
      es: "Para parejas y familias que quieren una película del día y videos cortos para compartir.",
    },
    examples: [portfolioRef("diana-jack")],
    service: {
      en: { href: "/services/wedding-packages", label: "Wedding packages" },
      es: { href: "/es/paquetes-de-boda", label: "Paquetes de boda" },
    },
  },
};

// ---------------------------------------------------------------------------
// Paths and visibility
// ---------------------------------------------------------------------------

export function getNicheCasePath(id: NicheCaseId, locale: NicheLocale): string {
  const def = NICHE_CASES[id];
  return locale === "es"
    ? `/es/casos-de-estudio/sector/${def.slug.es}`
    : `/case-studies/industry/${def.slug.en}`;
}

export function getNicheCaseBySlug(locale: NicheLocale, slug: string): NicheCaseDefinition | undefined {
  return NICHE_CASE_IDS.map((id) => NICHE_CASES[id]).find((def) => def.slug[locale] === slug);
}

/** A niche is publishable only when it is confirmed and nothing in it is still pending. */
export function isNichePublishable(def: NicheCaseDefinition): boolean {
  return (
    def.confirmed &&
    def.examples.every(
      (example) =>
        example.result !== "pending" &&
        example.pricePaid !== "pending" &&
        example.namePermission === true,
    )
  );
}

export function publishableNicheIds(): NicheCaseId[] {
  return NICHE_CASE_IDS.filter((id) => isNichePublishable(NICHE_CASES[id]));
}

// ---------------------------------------------------------------------------
// Examples, read from the published case study or portfolio record
// ---------------------------------------------------------------------------

export type ResolvedNicheExample = {
  key: string;
  client: string;
  title: string;
  /** What was made, as published. */
  made: string;
  role: string;
  year?: number;
  href: string;
  linkLabel: string;
  image?: string;
  result: NicheExample["result"];
  pricePaid: NicheExample["pricePaid"];
  namePermission: NicheExample["namePermission"];
};

type PortfolioMessages = {
  title: string;
  summary: string;
  credits?: string;
};

function portfolioMessages(id: string, locale: NicheLocale): PortfolioMessages | undefined {
  const items = (locale === "es" ? esMessages : enMessages).Portfolio.items as Record<string, PortfolioMessages>;
  return items[id];
}

export function resolveNicheExample(example: NicheExample, locale: NicheLocale): ResolvedNicheExample {
  const pending = {
    result: example.result,
    pricePaid: example.pricePaid,
    namePermission: example.namePermission,
  };
  if (example.ref.kind === "case") {
    const study = getCaseStudyById(locale, example.ref.id);
    if (!study) throw new Error(`niche-cases: unknown case study ${example.ref.id}`);
    return {
      key: `case-${study.id}`,
      client: study.client,
      title: study.title,
      made: study.deliverables,
      role: study.role,
      year: study.year,
      href: getCaseStudyPath(study.id, locale),
      linkLabel: locale === "es" ? "Leer el caso" : "Read the case study",
      image: study.posterUrl || undefined,
      ...pending,
    };
  }
  const item = getPortfolioItemById(example.ref.id);
  const copy = portfolioMessages(example.ref.id, locale);
  if (!item || !copy) throw new Error(`niche-cases: unknown portfolio item ${example.ref.id}`);
  const image =
    item.media.kind === "image" ? item.media.src : "poster" in item.media ? item.media.poster : undefined;
  return {
    key: `portfolio-${item.id}`,
    client: copy.title,
    title: copy.title,
    made: copy.summary,
    role: copy.credits ?? "",
    year: item.year,
    href: locale === "es" ? `/es/portafolio/${item.id}` : `/portfolio/${item.id}`,
    linkLabel: locale === "es" ? "Ver el proyecto" : "View the project",
    image,
    ...pending,
  };
}

export function resolveNicheExamples(def: NicheCaseDefinition, locale: NicheLocale): ResolvedNicheExample[] {
  return def.examples.map((example) => resolveNicheExample(example, locale));
}

// ---------------------------------------------------------------------------
// Prices: every figure read from lib/pricing.ts
// ---------------------------------------------------------------------------

export type NichePriceLine = { label: string; text: string };

export function nichePriceLines(id: NicheCaseId, locale: NicheLocale): NichePriceLine[] {
  const es = locale === "es";
  const perVideo = usd(SHORT_FORM.perVideoFrom);
  switch (id) {
    case "realtors": {
      const plans = REAL_ESTATE_PLANS.map(
        (plan) => `${realEstatePlanName(plan.id)} ${usd(plan.price)}`,
      ).join(", ");
      return [
        {
          label: es ? "Un Reel de una propiedad" : "One listing Reel",
          text: es ? `Desde ${perVideo} por video, editado de tu material.` : `From ${perVideo} per video, edited from your footage.`,
        },
        {
          label: es ? "Planes mensuales" : "Monthly plans",
          text: es
            ? `${plans} al mes, con un mínimo de ${REAL_ESTATE_PLAN_TERMS.minimumMonths} meses.`
            : `${plans} a month, with a ${REAL_ESTATE_PLAN_TERMS.minimumMonths}-month minimum.`,
        },
        {
          label: es ? "Comercial con IA" : "AI commercial",
          text: `${capitalize(aiCommercialPriceText(locale))}.`,
        },
        { label: es ? "Sitio web" : "Website", text: conversionWebsitePriceText(locale) },
      ];
    }
    case "restaurants":
      return [
        {
          label: es ? "Video promocional" : "Promo video",
          text: es
            ? `Desde ${usd(RESTAURANT_PROMO.from)} por proyecto, editado del material del local, con cotización por escrito.`
            : `From ${usd(RESTAURANT_PROMO.from)} per project, edited from the venue's footage, with a written quote.`,
        },
        { label: es ? "Videos cortos para redes" : "Short videos for social", text: `${capitalize(shortFormPriceText(locale))}.` },
      ];
    case "automotive":
      return [
        { label: es ? "Sitio web" : "Website", text: conversionWebsitePriceText(locale) },
        { label: es ? "Chatbot con IA" : "AI chatbot", text: chatbotPriceText(locale) },
        { label: es ? "Videos cortos" : "Short videos", text: `${capitalize(shortFormPriceText(locale))}.` },
      ];
    case "fitness-coaching":
      return [
        { label: es ? "Videos cortos" : "Short videos", text: `${capitalize(shortFormPriceText(locale))}.` },
        { label: es ? "Sitio web" : "Website", text: conversionWebsitePriceText(locale) },
        { label: es ? "Chatbot con IA" : "AI chatbot", text: chatbotPriceText(locale) },
      ];
    case "weddings":
      return [
        {
          label: es ? "Bodas" : "Weddings",
          text: es
            ? `Medio día desde ${usd(WEDDING_PACKAGES.halfDayFrom)} y día completo desde ${usd(WEDDING_PACKAGES.fullDayFrom)}, con ${WEDDING_PACKAGES.depositPercent}% de depósito para reservar la fecha.`
            : `Half day from ${usd(WEDDING_PACKAGES.halfDayFrom)} and full day from ${usd(WEDDING_PACKAGES.fullDayFrom)}, with a ${WEDDING_PACKAGES.depositPercent}% deposit to hold the date.`,
        },
        { label: es ? "Celebraciones privadas" : "Private celebrations", text: celebrationPriceText(locale) },
      ];
  }
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// ---------------------------------------------------------------------------
// Answer-first text and FAQs (facts above only)
// ---------------------------------------------------------------------------

function listNames(names: string[], locale: NicheLocale): string {
  if (names.length <= 1) return names.join("");
  const and = locale === "es" ? " y " : " and ";
  return `${names.slice(0, -1).join(", ")}${and}${names[names.length - 1]}`;
}

export function nicheAnswer(def: NicheCaseDefinition, locale: NicheLocale): { question: string; text: string } {
  const examples = resolveNicheExamples(def, locale);
  const titles = listNames(examples.map((example) => example.title), locale);
  const count = examples.length;
  const firstPrice = nichePriceLines(def.id, locale)[0];
  if (locale === "es") {
    return {
      question: `¿Qué trabajo ha hecho Esteban Moreno Media para ${nicheNoun(def.id, "es")}?`,
      text: `Esteban Moreno Media tiene ${count === 1 ? "un proyecto publicado" : `${count} proyectos publicados`} para ${nicheNoun(def.id, "es")}: ${titles}. Cada ejemplo enlaza a su caso o página de portafolio, donde se ven el material y lo que se entregó. ${firstPrice.label}: ${lowerFirst(firstPrice.text)} Los precios de esta página son los precios de partida de hoy para un trabajo parecido, no lo que pagó cada cliente.`,
    };
  }
  return {
    question: `What work has Esteban Moreno Media done for ${nicheNoun(def.id, "en")}?`,
    text: `Esteban Moreno Media has ${count === 1 ? "one published project" : `${count} published projects`} for ${nicheNoun(def.id, "en")}: ${titles}. Each example links to its case study or portfolio page, where you can see the work and what was delivered. ${firstPrice.label}: ${lowerFirst(firstPrice.text)} The prices on this page are today's starting prices for comparable work, not what each client paid.`,
  };
}

function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

function nicheNoun(id: NicheCaseId, locale: NicheLocale): string {
  const nouns: Record<NicheCaseId, Localized> = {
    realtors: { en: "real estate agents and brokers", es: "agentes y brókers de bienes raíces" },
    restaurants: { en: "restaurants and bars", es: "restaurantes y bares" },
    automotive: { en: "car dealers and auto repair shops", es: "concesionarios y talleres de autos" },
    "fitness-coaching": { en: "fitness coaches", es: "entrenadores fitness" },
    weddings: { en: "weddings", es: "bodas" },
  };
  return nouns[id][locale];
}

export type NicheFaq = { question: string; answer: string };

export function nicheFaqs(def: NicheCaseDefinition, locale: NicheLocale): NicheFaq[] {
  const es = locale === "es";
  const service = def.service[locale];
  return [
    {
      question: es ? "¿Lo que pagó cada cliente es el precio de esta página?" : "Is the price on this page what each client paid?",
      answer: es
        ? "No. Los precios vienen de la lista de precios actual del sitio y son el punto de partida para un trabajo parecido hoy. Cada proyecto recibe una cotización por escrito antes de empezar."
        : "No. The prices come from the site's current price list and are the starting point for comparable work today. Every project gets a written quote before work starts.",
    },
    {
      question: es ? "¿Qué resultados tuvieron estos proyectos?" : "What results did these projects get?",
      answer: es
        ? "Esta página muestra el trabajo publicado y lo que se entregó. No afirma vistas, prospectos, ventas ni posiciones en buscadores, porque esas cifras necesitan su propia fuente con fecha."
        : "This page shows the published work and what was delivered. It does not claim views, leads, sales or search rankings, because those figures need their own dated source.",
    },
    {
      question: es ? "¿Cómo pido algo parecido?" : "How do I ask for something similar?",
      answer: es
        ? `Comparte el enlace del ejemplo que más se parece a lo que necesitas, dónde se va a publicar y para cuándo. La página de ${service.label} explica qué incluye y cómo se cotiza.`
        : `Share the link to the example closest to what you need, where it will be published and when you need it. The ${service.label} page explains what is included and how it is quoted.`,
    },
  ];
}

// ---------------------------------------------------------------------------
// Metadata and structured data
// ---------------------------------------------------------------------------

export function nicheAlternates(id: NicheCaseId): Record<string, string> {
  return {
    "en-US": getNicheCasePath(id, "en"),
    "es-US": getNicheCasePath(id, "es"),
    "x-default": getNicheCasePath(id, "en"),
  };
}

export function buildNicheCaseMetadata(def: NicheCaseDefinition, locale: NicheLocale): Metadata {
  const metadata = buildPageMetadata({
    title: def.title[locale],
    description: def.metaDescription[locale],
    path: getNicheCasePath(def.id, locale),
    locale,
    languages: nicheAlternates(def.id),
  });
  return isNichePublishable(def) ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

export function buildNicheCaseStructuredData(def: NicheCaseDefinition, locale: NicheLocale) {
  const path = getNicheCasePath(def.id, locale);
  const url = absoluteUrl(path);
  const examples = resolveNicheExamples(def, locale);
  const faqs = nicheFaqs(def, locale);
  const hubPath = locale === "es" ? "/es/casos-de-estudio" : "/case-studies";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: def.title[locale],
        description: def.metaDescription[locale],
        inLanguage: locale === "es" ? "es-US" : "en-US",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: examples.map((example, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: example.title,
            url: absoluteUrl(example.href),
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: locale === "es" ? "Inicio" : "Home", item: absoluteUrl(locale === "es" ? "/es" : "/") },
          { "@type": "ListItem", position: 2, name: locale === "es" ? "Casos de estudio" : "Case studies", item: absoluteUrl(hubPath) },
          { "@type": "ListItem", position: 3, name: def.title[locale], item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}
