import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Cartel } from "@/components/em-surface";

/**
 * AI-made work, kept apart from the real-footage shelf above it.
 *
 * Owner request, 2026-12-08: the homepage showed no AI work at all (0 mentions
 * of the DuPont AI commercial). It is a separate section on purpose: a buyer
 * must be able to tell footage Esteban filmed from work made with AI, which is
 * also this site's honesty rule. Every card says so in words.
 *
 * Images: only real frames already on the site (the DuPont commercial's own
 * poster, a screenshot of the live FLAS site that hosts the chatbot). The two
 * photo services have no client frame to show, and the site's illustrations
 * for them are generated plates, so they are text links, never pictures.
 */
type Locale = "en" | "es";

const copy = {
  en: {
    id: "home-ai-work-en",
    eyebrow: "Made with AI",
    heading: "AI-made work, labelled.",
    lead: "These pieces are different from the footage above: they were made with AI, and each one says so.",
    cards: [
      {
        id: "dupont_ai_commercial",
        href: "/case-studies/dupont-ai-commercial",
        image: "/case-studies/dupont-ai-commercial.jpg",
        alt: "Frame from an AI-made commercial for DuPont International Realty: a couple at a window in a snowed-in home",
        tag: "AI-made video",
        title: "AI commercial for a South Florida realtor",
        line: "An 18-second commercial for DuPont International Realty, made with no film shoot. Every image is AI-generated.",
        cta: "See the case study",
      },
      {
        id: "ai_lead_chatbot",
        href: "/portfolio/ai-lead-automation",
        image: "/portfolio/ai-lead-automation.jpg",
        alt: "Screenshot of the Fort Lauderdale Auto Sales website, where the AI chat assistant answers visitors",
        tag: "AI chatbot, live",
        title: "AI chat assistants that answer customers",
        line: "Chatbots built for Gains From Geebs (Instagram messages) and Fort Lauderdale Auto Sales (website). They answer and collect the next step.",
        cta: "See how it works",
      },
    ],
    photosLabel: "AI-edited photos",
    photos: [
      {
        id: "ai_product_photos",
        href: "/services/ai-product-photography-miami",
        title: "AI product photography",
        line: "Product pictures and brand visuals made with AI.",
      },
      {
        id: "ai_property_photos",
        href: "/services/ai-real-estate-photo-enhancement",
        title: "AI property photo enhancement",
        line: "Listing photos retouched with AI for realtors.",
      },
    ],
  },
  es: {
    id: "home-ai-work-es",
    eyebrow: "Hecho con IA",
    heading: "Trabajo hecho con IA, con etiqueta clara.",
    lead: "Estas piezas son distintas al material de arriba: se hicieron con IA y cada una lo dice.",
    cards: [
      {
        id: "dupont_ai_commercial",
        href: "/es/casos-de-estudio/dupont-ai-commercial",
        image: "/case-studies/dupont-ai-commercial.jpg",
        alt: "Fotograma de un comercial hecho con IA para DuPont International Realty: una pareja junto a una ventana en una casa cubierta de nieve",
        tag: "Video hecho con IA",
        title: "Comercial con IA para una inmobiliaria del sur de Florida",
        line: "Un comercial de 18 segundos para DuPont International Realty, hecho sin rodaje. Cada imagen está generada con IA.",
        cta: "Ver el caso",
      },
      {
        id: "ai_lead_chatbot",
        href: "/es/portafolio/ai-lead-automation",
        image: "/portfolio/ai-lead-automation.jpg",
        alt: "Captura del sitio web de Fort Lauderdale Auto Sales, donde el asistente de chat con IA atiende a los visitantes",
        tag: "Chatbot con IA, en vivo",
        title: "Asistentes de chat con IA que atienden clientes",
        line: "Chatbots hechos para Gains From Geebs (mensajes de Instagram) y Fort Lauderdale Auto Sales (sitio web). Responden y recogen el siguiente paso.",
        cta: "Ver cómo funciona",
      },
    ],
    photosLabel: "Fotos editadas con IA",
    photos: [
      {
        id: "ai_product_photos",
        href: "/es/fotografia-de-producto-con-ia-miami",
        title: "Fotografía de producto con IA",
        line: "Imágenes de producto y de marca hechas con IA.",
      },
      {
        id: "ai_property_photos",
        href: "/es/fotos-con-ia-para-bienes-raices-miami",
        title: "Fotos de propiedades mejoradas con IA",
        line: "Fotos de listados retocadas con IA para agentes.",
      },
    ],
  },
} as const;

export function HomeAiWork({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <section
      className="border-b border-em-line bg-em-paper py-12 text-em-ink sm:py-16"
      aria-labelledby={c.id}
      data-section="home_ai_work"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="em-eyebrow">{c.eyebrow}</p>
          <h2 id={c.id} className="mt-3 em-h2">
            {c.heading}
          </h2>
          <p className="mt-4 text-base leading-7 text-em-body">{c.lead}</p>
        </div>

        {/* Phone: one swipe row with the next card peeking, instead of two
            full cards stacked (art direction pass 3, 2026-12-14: home under
            13 screens at 390). Two columns from sm up, as before. */}
        <div className="-mx-4 mt-6 grid snap-x snap-mandatory auto-cols-[84%] grid-flow-col gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid-flow-row sm:auto-cols-auto sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0">
          {c.cards.map((card) => (
            <Cartel key={card.id} as="article" interactive className="snap-start overflow-hidden">
              <div className="relative aspect-video w-full bg-em-ink">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-em-ink/85 px-3 py-1 text-xs font-semibold text-em-cream">
                  {card.tag}
                </span>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-serif text-xl leading-snug">{card.title}</h3>
                <p className="mt-2 text-base leading-7 text-em-body">{card.line}</p>
                <Link
                  href={card.href}
                  data-cta={`home_ai_work_${card.id}`}
                  data-section="home_ai_work"
                  className="mt-4 inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-em-ink underline-offset-4 hover:underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-em-accent-bright"
                >
                  {card.cta}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </Cartel>
          ))}
        </div>

        {/* The two photo services open from one row (pass 3, 2026-12-14);
            still in the served HTML. */}
        <details className="group mt-6 border-y border-em-line">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-em-ink [&::-webkit-details-marker]:hidden">
            <span>{c.photosLabel}</span>
            <span aria-hidden="true" className="text-lg leading-none text-em-accent-ink transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
          </summary>
        <ul className="mb-4 grid gap-3 sm:grid-cols-2">
          {c.photos.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                data-cta={`home_ai_work_${item.id}`}
                data-section="home_ai_work"
                className="flex min-h-12 items-center justify-between gap-4 rounded-[4px] border border-em-line bg-em-card px-5 py-4 transition-colors hover:border-em-accent-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-em-accent-bright"
              >
                <span>
                  <span className="block font-semibold">{item.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-em-body">{item.line}</span>
                </span>
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        </details>
      </div>
    </section>
  );
}
