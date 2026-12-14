import React from "react";
import { PortfolioTeaser } from "@/components/portfolio-teaser";
import { PublishedProjectProof } from "@/components/published-project-proof";
import { KeepReading } from "@/components/keep-reading";
import RailFaq from "@/vendor/rail-kit/RailFaq";
import Link from "next/link";
import { PriorityLinks } from "@/components/priority-links";
import { PageUpdated } from "@/components/page-updated";
import {
  ArrowRight,
  BookOpenText,
  CheckCircle2,
  Languages,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { VideoBudgetEstimator } from "@/components/video-budget-estimator";
import { ScriptAndOverlayKit } from "@/components/script-and-overlay-kit";
import { VideoStrategyAssessment } from "@/components/video-strategy-assessment";
import { FootageHandoffChecklist } from "@/components/footage-handoff-checklist";
import { CaptionGuideOffer } from "@/components/caption-guide-offer";
import { CaptionLineSplitter } from "@/components/caption-line-splitter";
import { CaptionGuideNextStep } from "@/components/caption-guide-next-step";
import { ToolLinks } from "@/components/tool-answer-page";
import { TOOL_LINKS_BY_GUIDE_ID } from "@/lib/tool-answer-pages";
import { GuideNextStep } from "@/components/guide-next-step";
import { CaptionSafeZoneDiagnostic } from "@/components/caption-safe-zone-diagnostic";
import { CaptionTypographyPresets } from "@/components/caption-typography-presets";
import {
  buildGuideStructuredData,
  buildGuidesIndexStructuredData,
  getGuideCompanion,
  getGuidePath,
  getGuides,
  getGuideSupportLinks,
  guidePolicyNotes,
  guidesIndexCopy,
  type Guide,
  type GuideLocale,
} from "@/lib/guides";
import { redditQueryInsights } from "@/lib/reddit-query-insights";
import { isConsolidatedPath } from "@/lib/consolidation";
import { restaurantIgStudyCopy, restaurantIgStudyPaths } from "@/lib/restaurant-ig-study";
import { withPageDate } from "@/lib/page-lastmod";
import { absoluteUrl } from "@/lib/site";
import { estebanPriceRows, marketPriceRows, priceIndexAnswer, REELS_PRICE_INDEX_CHECKED_ON } from "@/lib/reels-price-index";
import RailTable from "@/vendor/rail-kit/RailTable";
import { FortLauderdaleEditorsTable } from "@/components/fort-lauderdale-editors-table";
import {
  FILMING_RATES,
  PACKAGE_PRICES,
  PRICING_BANDS,
  SHORT_FORM,
  usd,
} from "@/lib/pricing";


const RELATED_GUIDE_COUNT = 6;
const detailCopy = {
  en: {
    breadcrumbHome: "Home",
    breadcrumbGuides: "Guides",
    breadcrumbLabel: "Breadcrumb",
    answerLabel: "Quick answer:",
    contentsLabel: "In this guide",
    languageLabel: "Leer en español",
    relatedEyebrow: "Continue preparing",
    relatedTitle: "Which related guides should you read next?",
    relatedFoldSummary: "More guides on this",
    relatedFoldHint: "Formats, pricing, audio, delivery and the rest of the practical guides.",
    relatedLinkLabel: "Read guide",
    supportEyebrow: "Put the guide to work",
    supportTitle: "Which services and published project connect to this guide?",
    proofEyebrow: "Related published example",
    proofLinkLabel: "View the project page",
    faqEyebrow: "Questions before requesting a quote",
    faqTitle: "What do people ask about this before a quote?",
  },
  es: {
    breadcrumbHome: "Inicio",
    breadcrumbGuides: "Guías",
    breadcrumbLabel: "Migas de pan",
    answerLabel: "Respuesta rápida:",
    contentsLabel: "En esta guía",
    languageLabel: "Read in English",
    relatedEyebrow: "Sigue preparando",
    relatedTitle: "¿Qué guías relacionadas conviene leer después?",
    relatedFoldSummary: "Más guías sobre esto",
    relatedFoldHint: "Formatos, precios, audio, entrega y el resto de las guías prácticas.",
    relatedLinkLabel: "Leer la guía",
    supportEyebrow: "Usa la guía en tu proyecto",
    supportTitle: "¿Qué servicios y proyecto publicado se conectan con esta guía?",
    proofEyebrow: "Ejemplo publicado relacionado",
    proofLinkLabel: "Ver la página del proyecto",
    faqEyebrow: "Preguntas antes de pedir cotización",
    faqTitle: "¿Qué se pregunta sobre esto antes de cotizar?",
  },
} as const;

const queryInsightCopy = {
  en: {
    eyebrow: "Questions before hiring",
    title: "Questions people ask before they hire help.",
    intro:
      "These themes come from public Reddit discussions about video editing, reels, AI product images, and real estate photo editing. They are used here as topic research, not as testimonials.",
    sourceLabel: "Source discussion",
    linksLabel: "Related page",
  },
  es: {
    eyebrow: "Preguntas antes de contratar",
    title: "Preguntas que la gente hace antes de contratar ayuda.",
    intro:
      "Estos temas salen de conversaciones públicas en Reddit sobre edición de video, reels, imágenes de producto con IA y edición de fotos inmobiliarias. Se usan como investigación de temas, no como testimonios.",
    sourceLabel: "Conversación fuente",
    linksLabel: "Página relacionada",
  },
} as const;

const quoteIntentCopy = {
  en: {
    eyebrow: "Quote questions",
    title: "Questions buyers ask right before they contact a video editor.",
    intro:
      "Use these if you are comparing cost, remote handoff, or AI visual services before asking for a quote.",
    cards: [
      {
        question: "How much does a video editor cost in Miami or Fort Lauderdale?",
        answer:
          "Start with the pricing guide, then send the project type, source footage, formats, and deadline so the estimate can be scoped.",
        href: "/guides/video-production-cost-fort-lauderdale",
        cta: "Read cost guide",
      },
      {
        question: "Can I hire a remote video editor for reels or YouTube?",
        answer:
          "Yes. Remote editing usually starts with original files, brand assets, references, and one message that explains the publishing goal.",
        href: "/guides/remote-video-editing-handoff",
        cta: "Plan remote handoff",
      },
      {
        question: "Can AI product photos be used for ecommerce?",
        answer:
          "They can help when product references are accurate and the final image does not misrepresent labels, materials, size, or included items.",
        href: "/guides/how-to-use-ai-for-product-photography",
        cta: "Read AI photo guide",
      },
    ],
  },
  es: {
    eyebrow: "Preguntas antes de cotizar",
    title: "Preguntas que hacen los compradores justo antes de contactar a un editor.",
    intro:
      "Úsalas si estás comparando costo, entrega remota o imágenes con IA antes de pedir una cotización.",
    cards: [
      {
        question: "¿Cuánto cuesta contratar un editor de video en Miami o Fort Lauderdale?",
        answer:
          "Empieza con la guía de precios y luego envía el tipo de proyecto, material disponible, formatos y fecha para definir el alcance.",
        href: "/es/guias/cuanto-cuesta-la-produccion-de-video-en-fort-lauderdale",
        cta: "Leer guía de costo",
      },
      {
        question: "¿Puedo contratar edición remota para reels o YouTube?",
        answer:
          "Sí. La edición remota funciona mejor con archivos originales, elementos de marca, referencias y un mensaje que explique la meta de publicación.",
        href: "/es/guias/entrega-para-edicion-remota-de-video",
        cta: "Preparar entrega remota",
      },
      {
        question: "¿Se pueden usar fotos de producto con IA para ecommerce?",
        answer:
          "Pueden ayudar cuando las referencias del producto son precisas y la imagen final no cambia etiquetas, materiales, tamaño o elementos incluidos.",
        href: "/es/guias/como-usar-inteligencia-artificial-para-fotografia-de-producto",
        cta: "Leer guía de fotos con IA",
      },
    ],
  },
} as const;

function renderFormattedText(text: string) {
  const parts: React.ReactNode[] = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2];
    const isExternal = href.startsWith("http");

    if (isExternal) {
      parts.push(
        <a
          key={`link-${match.index}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]"
        >
          {label}
        </a>,
      );
    } else {
      parts.push(
        <Link
          key={`link-${match.index}`}
          href={href}
          className="font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]"
        >
          {label}
        </Link>,
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}

function StructuredData({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function SupportLinks({ locale }: { locale: GuideLocale }) {
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-3">
      {getGuideSupportLinks(locale).map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="group flex min-h-44 flex-col justify-between rounded-xl border border-[#b9aa9a] bg-[#fbf6ef] p-5 transition hover:border-[#e85d3e]"
        >
          <span className="text-sm leading-6 text-[#3f4548]">
            {link.description}
          </span>
          <span className="mt-6 inline-flex items-center gap-2 font-medium text-[#9f3c27]">
            {link.label}
            <ArrowRight
              className="size-4 transition group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </Link>
      ))}
    </div>
  );
}

/**
 * Answer-first sections for the guide hubs (overnight loop row 37): both hubs
 * failed the dual-audience gate with 1 section in the 100-180 word band. Each
 * answer is server-rendered text under a question heading, so a reader and a
 * crawler get the same citable unit.
 */
function HubAnswers({ locale }: { locale: GuideLocale }) {
  const answers = guidesIndexCopy[locale].answers;
  return (
    <section className="border-b border-[#ddd4c8] py-12 sm:py-16" aria-label={locale === "es" ? "Respuestas rápidas" : "Quick answers"}>
      <Container size="xl">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {answers.map((item) => (
            <div key={item.question}>
              <h2 className="max-w-2xl font-serif text-3xl leading-tight text-[#101214]">{item.question}</h2>
              {item.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="mt-4 max-w-2xl leading-7 text-[#3f4548]">
                  {renderFormattedText(paragraph)}
                </p>
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function QueryInsights({ locale }: { locale: GuideLocale }) {
  const copy = queryInsightCopy[locale];

  return (
    <section className="border-b border-[#ddd4c8] bg-[#fbf6ef] py-12 sm:py-16">
      <Container size="xl">
        <p className="em-season-eyebrow text-xs font-medium uppercase tracking-[0.16em] text-[#9f3c27]">
          {copy.eyebrow}
        </p>
        <div className="mt-3 grid gap-5 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <h2 className="max-w-3xl font-serif text-3xl leading-tight text-[#101214] sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#3f4548] sm:text-base">
              {copy.intro}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {redditQueryInsights.map((insight) => (
              <article
                key={insight.id}
                className="rounded-xl border border-[#ddd4c8] bg-white p-5"
              >
                <h3 className="text-base font-semibold leading-6 text-[#101214]">
                  {insight.audienceQuestion[locale]}
                </h3>
                {/* The reader's answer. contentAngle and keywordTargets are
                    research notes, not copy: they were printed here as
                    "Keyword targets" chips until loop round 3. */}
                <p className="mt-3 text-sm leading-6 text-[#41474d]">
                  {insight.answer[locale]}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                  <a
                    href={insight.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4"
                  >
                    {copy.sourceLabel}
                  </a>
                  {insight.internalLinks
                    // Keep both language hubs focused on indexable destinations.
                    .filter((link) => !isConsolidatedPath(link[locale]))
                    .slice(0, 2)
                    .map((link) => (
                    <Link
                      key={link[locale]}
                      href={link[locale]}
                      className="font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4"
                    >
                      {copy.linksLabel}
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function QuoteIntentQuestions({ locale }: { locale: GuideLocale }) {
  const copy = quoteIntentCopy[locale];

  return (
    <section className="border-b border-[#ddd4c8] py-12 sm:py-16" data-section="quote-intent-questions">
      <Container size="xl">
        <p className="em-season-eyebrow text-xs font-medium uppercase tracking-[0.16em] text-[#9f3c27]">
          {copy.eyebrow}
        </p>
        <div className="mt-3 grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div>
            <p className="max-w-3xl font-serif text-3xl leading-tight text-[#101214] sm:text-4xl">
              {copy.title}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#3f4548] sm:text-base">
              {copy.intro}
            </p>
          </div>
          <div className="grid gap-4">
            {copy.cards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                data-cta={`quote_intent_${card.href.split("/").pop()}`}
                className="group rounded-xl border border-[#ddd4c8] bg-[#fbf6ef] p-5 hover:border-[#e85d3e]"
              >
                <p className="font-serif text-2xl leading-tight">{card.question}</p>
                <p className="mt-3 text-sm leading-6 text-[#3f4548]">{card.answer}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27]">
                  {card.cta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * The original-data study is the site's most citable page, and on 2026-10-14
 * nothing linked to it but its own language twin (it lives outside lib/guides.ts,
 * so the hub list never showed it). One server-rendered link from each hub.
 */
function OriginalResearch({ locale }: { locale: GuideLocale }) {
  const study = restaurantIgStudyCopy[locale];
  const es = locale === "es";
  return (
    <section className="border-b border-[#ddd4c8] py-10 sm:py-12" data-section="original_research" aria-labelledby="original-research-heading">
      <Container size="xl">
        <h2 id="original-research-heading" className="font-serif text-2xl sm:text-3xl">
          {es ? "¿Hay datos propios sobre lo que publican los restaurantes de Miami?" : "Is there original data on what Miami restaurants post?"}
        </h2>
        <Link
          href={restaurantIgStudyPaths[locale]}
          data-cta="original_research_study"
          className="mt-6 block max-w-3xl rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-5 hover:border-[#9f3c27]"
        >
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#5a6066]">{study.eyebrow}</span>
          <span className="mt-2 block font-medium text-[#9f3c27]">{study.h1}</span>
          <span className="mt-2 block text-sm leading-6 text-[#3f4548]">{study.description}</span>
        </Link>
      </Container>
    </section>
  );
}

export function GuidesIndexPage({ locale }: { locale: GuideLocale }) {
  const copy = guidesIndexCopy[locale];
  const guides = getGuides(locale);
  // Eight is what fits a phone before a directory stops reading as a list of
  // choices and starts reading as a wall. The rest is one click away and never
  // leaves the DOM.
  const shown = guides.slice(0, 8);
  const folded = guides.slice(8);
  const homePath = locale === "es" ? "/es" : "/";
  const companionPath =
    locale === "es" ? guidesIndexCopy.en.path : guidesIndexCopy.es.path;
  const publishedProof =
    locale === "es"
      ? {
          href: "/es/portafolio/gains-from-geebs-shorts",
          eyebrow: "Ejemplo publicado",
          title: "Videos cortos de Gains From Geebs",
          description:
            "Dos videos cortos publicados que muestran un ejemplo de edición para redes.",
          linkLabel: "Ver el proyecto",
        }
      : {
          href: "/portfolio/gains-from-geebs-shorts",
          eyebrow: "Published example",
          title: "Gains From Geebs Short-Form Videos",
          description:
            "Two published short-form videos that show one example of social editing.",
          linkLabel: "View the project",
        };

  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <StructuredData
        data={withPageDate(copy.path, buildGuidesIndexStructuredData(locale) as Record<string, unknown>, absoluteUrl(copy.path))}
      />

      <section className="border-b border-[#ddd4c8] py-12 sm:py-16 lg:py-20">
        <Container size="xl">
          <nav aria-label={copy.breadcrumbLabel} className="text-sm text-[#5a6066]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={homePath} className="hover:text-[#9f3c27]">
                  {copy.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{copy.breadcrumbCurrent}</li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_.72fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9f3c27]">
                {copy.eyebrow}
              </p>
              <h1 className="mt-4 max-w-4xl font-serif em-display">
                {copy.title}
              </h1>
              <div className="mt-6 max-w-3xl">
                <PublishedProjectProof proof={publishedProof} compact />
              </div>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-[#252a2d]">
                <strong>{copy.answerLabel}</strong> {copy.answer}
              </p>
              <p className="mt-4 max-w-3xl leading-7 text-[#3f4548]">
                {renderFormattedText(copy.intro)}
              </p>
              <PageUpdated path={copy.path} locale={locale} className="mt-4 text-xs text-[#5a6066]" />
            </div>

            <div className="rounded-xl border border-[#ddd4c8] bg-[#fbf6ef] p-6">
              <BookOpenText className="size-6 text-[#e85d3e]" aria-hidden="true" />
              <p className="mt-5 font-serif text-5xl text-[#9f3c27]">
                {guides.length.toString().padStart(2, "0")}
              </p>
              <p className="mt-2 text-sm leading-6 text-[#5a6066]">
                {locale === "es"
                  ? "Temas concretos para preparar, definir y revisar una edición."
                  : "Focused topics for preparing, defining, and reviewing an edit."}
              </p>
              <Link
                href={companionPath}
                className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4"
              >
                <Languages className="size-4" aria-hidden="true" />
                {copy.languageLabel}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <HubAnswers locale={locale} />
      <OriginalResearch locale={locale} />
      <QueryInsights locale={locale} />
      <QuoteIntentQuestions locale={locale} />

      <section className="py-12 sm:py-16 lg:py-20" aria-labelledby="guide-list-heading">
        <Container size="xl">
          <h2 id="guide-list-heading" className="sr-only">
            {copy.breadcrumbCurrent}
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {shown.map((guide, index) => (
              <article
                key={guide.id}
                className="flex min-h-80 flex-col rounded-2xl border border-[#d6ccc0] bg-[#fbf6ef] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-serif text-4xl text-[#9f3c27]">
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#5a6066]">
                    {guide.eyebrow}
                  </span>
                </div>
                <h3 className="mt-8 max-w-xl font-serif text-3xl leading-tight sm:text-4xl">
                  {guide.title}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[#3f4548] sm:text-base">
                  {guide.answer}
                </p>
                <Link
                  href={getGuidePath(guide)}
                  className="mt-auto inline-flex min-h-12 items-end gap-2 pt-8 font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4"
                >
                  {copy.readLabel}
                  <ArrowRight className="mb-1 size-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          {/* THE DIRECTORY IS NOT THE ARTICLE (2026-09-30).
              Measured on production: /guides was 21,326px on a phone, the
              second-longest page on the site — and 39 identical 320px cards
              were essentially all of it. Somebody opening a directory is
              looking for ONE guide, and thirty-one cards past the eighth are
              not helping them find it.

              The first eight stay as cards. The other thirty-one sit inside
              one fold-out whose summary names where it leads. Collapsed is NOT
              removed: all 39 links, titles and answers stay in the served
              HTML, so the internal linking a crawler follows and everything an
              answer engine reads is byte-for-byte what it was. Only the
              scrolling changed. */}
          {folded.length > 0 ? (
            <KeepReading
              id="all-guides"
              title={copy.listFoldSummary}
              destinations={copy.listFoldHint.replace(
                "{count}",
                folded.length.toString(),
              )}
            >
              <div className="grid gap-5 pb-4 md:grid-cols-2">
                {folded.map((guide, offset) => {
                  const index = shown.length + offset;
                  return (
                    <article
                      key={guide.id}
                      className="flex min-h-80 flex-col rounded-2xl border border-[#d6ccc0] bg-[#fbf6ef] p-6 sm:p-8"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-serif text-4xl text-[#9f3c27]">
                          {(index + 1).toString().padStart(2, "0")}
                        </span>
                        <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#5a6066]">
                          {guide.eyebrow}
                        </span>
                      </div>
                      <h3 className="mt-8 max-w-xl font-serif text-3xl leading-tight sm:text-4xl">
                        {guide.title}
                      </h3>
                      <p className="mt-4 max-w-xl text-sm leading-7 text-[#3f4548] sm:text-base">
                        {guide.answer}
                      </p>
                      <Link
                        href={getGuidePath(guide)}
                        className="mt-auto inline-flex min-h-12 items-end gap-2 pt-8 font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4"
                      >
                        {copy.readLabel}
                        <ArrowRight className="mb-1 size-4" aria-hidden="true" />
                      </Link>
                    </article>
                  );
                })}
              </div>
            </KeepReading>
          ) : null}
        </Container>
      </section>

      <section className="border-t border-[#d6ccc0] bg-[#e7ded2] py-12 sm:py-16">
        <Container size="xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9f3c27]">
            {copy.relatedEyebrow}
          </p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">
            {copy.relatedTitle}
          </h2>
          <SupportLinks locale={locale} />
          {/* Row 94 (2026-10-14): /lens and /desk-recommendations had 0
              inbound links. English-only pages, so the link is too. */}
          {locale === "en" ? (
            <p className="mt-8 max-w-3xl text-sm leading-7 text-[#3f4548]">
              Two more pages for people planning their own shoots:{" "}
              <Link href="/lens" className="font-medium text-[#9f3c27] underline underline-offset-4">
                how a shoot is planned
              </Link>
              , the questions settled before filming, from the message to the size of the crew, and the{" "}
              <Link href="/desk-recommendations" className="font-medium text-[#9f3c27] underline underline-offset-4">
                desk recommendations
              </Link>
              , a short list of desk gear with Amazon links.
            </p>
          ) : null}
        </Container>
      </section>
    </main>
  );
}

export function GuideDetailPage({ guide }: { guide: Guide }) {
  const locale = guide.locale;
  const copy = detailCopy[locale];
  const indexCopy = guidesIndexCopy[locale];
  const homePath = locale === "es" ? "/es" : "/";
  const companion = getGuideCompanion(guide);
  // Six neighbours, rotating through the list, instead of every other guide.
  // Listing all 40 made a wall of cards for readers and, with no heading per
  // card, one ~600-word "section" that failed the dual-audience gate on every
  // guide. Rotation keeps inbound links spread evenly: each guide is linked from
  // the six guides before it, and the /guides index still lists them all.
  const allGuides = getGuides(locale);
  const guideIndex = allGuides.findIndex((candidate) => candidate.id === guide.id);
  const relatedGuides = Array.from(
    { length: Math.min(RELATED_GUIDE_COUNT, allGuides.length - 1) },
    (_, offset) => allGuides[(guideIndex + 1 + offset) % allGuides.length],
  );

  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <StructuredData data={buildGuideStructuredData(guide)} />

      <section className="border-b border-[#ddd4c8] py-12 sm:py-16 lg:py-20">
        <Container size="xl">
          <nav aria-label={copy.breadcrumbLabel} className="text-sm text-[#5a6066]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={homePath} className="hover:text-[#9f3c27]">
                  {copy.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={indexCopy.path} className="hover:text-[#9f3c27]">
                  {copy.breadcrumbGuides}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="max-w-72 truncate sm:max-w-none">
                {guide.title}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_.56fr] lg:items-start lg:gap-16">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9f3c27]">
                {guide.eyebrow}
              </p>
              <h1 className="mt-4 max-w-4xl font-serif em-display em-display--xl">
                {guide.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-[#252a2d]">
                <strong>{copy.answerLabel}</strong> {guide.priceIndex ? priceIndexAnswer(locale) : guide.answer}
              </p>
              {guide.id === "caption-styles-reels-guide" && locale === "en" ? (
                <p className="mt-4 max-w-3xl text-base leading-7 text-[#252a2d]">
                  When caption choices are part of a wider content, website, and local-visibility plan, review the{" "}
                  <Link href="/pricing/all-in" className="font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]">
                    All-In package
                  </Link>
                  .
                </p>
              ) : null}
              {guide.id === "caption-styles-reels-guide" ? (
                <CaptionGuideNextStep locale={locale} />
              ) : (
                <GuideNextStep
                  locale={locale}
                  guideTitle={guide.title}
                  briefSource={guide.id === "transfer-large-video-files-guide" ? "large-files-guide" : undefined}
                />
              )}
              <ToolLinks links={TOOL_LINKS_BY_GUIDE_ID[guide.id] ?? []} locale={locale} />
              {guide.heroProof ? (
                <div className="mt-8 max-w-2xl">
                  <PublishedProjectProof
                    proof={{
                      ...guide.heroProof,
                      eyebrow: copy.proofEyebrow,
                      linkLabel: copy.proofLinkLabel,
                    }}
                  />
                </div>
              ) : (
                <Link href={guide.proof.href} className="group mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4">
                  {copy.proofLinkLabel}: {guide.proof.title}
                  <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              )}
              <details className="mt-5 max-w-3xl border-l-2 border-[#c84a2c] pl-4 text-sm leading-6 text-[#3f4548]">
                <summary className="cursor-pointer font-medium text-[#252a2d]">{locale === "es" ? "Antes de empezar un proyecto" : "Before starting a project"}</summary>
                <p className="mt-3">{guidePolicyNotes[locale]}</p>
              </details>
              {companion || guide.companionPath ? (
                <Link
                  href={guide.companionPath ?? getGuidePath(companion!)}
                  className="mt-7 inline-flex min-h-11 items-center gap-2 font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4"
                >
                  <Languages className="size-4" aria-hidden="true" />
                  {copy.languageLabel}
                </Link>
              ) : null}
            </div>

            <nav
              aria-label={copy.contentsLabel}
              className="rounded-xl border border-[#ddd4c8] bg-[#fbf6ef] p-6 lg:sticky lg:top-24"
            >
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5a6066]">
                {copy.contentsLabel}
              </p>
              <ol className="mt-5 space-y-4">
                {guide.sections.map((section, index) => (
                  <li key={section.heading}>
                    <a
                      href={`#section-${index + 1}`}
                      className="group flex gap-3 leading-6 hover:text-[#9f3c27]"
                    >
                      <span className="font-serif text-[#9f3c27]">
                        {(index + 1).toString().padStart(2, "0")}
                      </span>
                      <span className="underline decoration-[#d6ccc0] underline-offset-4 group-hover:decoration-[#e85d3e]">
                        {section.heading}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </Container>
      </section>

      <article className="py-12 sm:py-16 lg:py-20">
        <Container size="lg">
          <div className="mx-auto max-w-3xl space-y-14">
            {guide.sections.map((section, index) => (
              <section
                key={section.heading}
                id={`section-${index + 1}`}
                aria-labelledby={`section-${index + 1}-heading`}
                className="scroll-mt-24"
              >
                <p className="font-serif text-2xl text-[#9f3c27]">
                  {(index + 1).toString().padStart(2, "0")}
                </p>
                <h2
                  id={`section-${index + 1}-heading`}
                  className="mt-3 font-serif text-4xl leading-tight sm:text-5xl"
                >
                  {section.heading}
                </h2>
                <div className="mt-6 space-y-4 text-base leading-8 text-[#252a2d] sm:text-lg">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{renderFormattedText(paragraph)}</p>
                  ))}
                </div>
                {section.table ? (
                  <div className="mt-6 overflow-x-auto rounded-xl border border-[#ddd4c8] bg-[#fbf6ef]">
                    <table className="w-full min-w-[32rem] border-collapse text-left text-sm leading-6 text-[#252a2d] sm:text-base">
                      <caption className="px-4 pt-4 text-left text-xs font-medium uppercase tracking-[0.14em] text-[#5a6066]">
                        {section.table.caption}
                      </caption>
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header} scope="col" className="border-b border-[#ddd4c8] px-4 py-3 font-medium">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row.join("|")}>
                            {row.map((cell, cellIndex) => (
                              cellIndex === 0 ? (
                                <th key={cell} scope="row" className="border-b border-[#ddd4c8] px-4 py-3 align-top font-medium">{cell}</th>
                              ) : (
                                <td key={cell} className="border-b border-[#ddd4c8] px-4 py-3 align-top">{renderFormattedText(cell)}</td>
                              )
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
                {section.bullets ? (
                  <ul className="mt-6 space-y-3 rounded-xl border border-[#ddd4c8] bg-[#fbf6ef] p-5 sm:p-6">
                    {section.bullets.map((item) => (
                      <li key={item} className="flex gap-3 leading-7 text-[#252a2d]">
                        <CheckCircle2
                          className="mt-1 size-4 shrink-0 text-[#1a7f82]"
                          aria-hidden="true"
                        />
                        <span>{renderFormattedText(item)}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.fold ? (
                  <details className="mt-6 rounded-xl border border-[#ddd4c8] bg-[#fbf6ef] p-5">
                    <summary className="cursor-pointer font-medium text-[#252a2d]">{section.fold.summary}</summary>
                    <div className="mt-4 space-y-4 text-base leading-7 text-[#252a2d]">
                      {section.fold.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{renderFormattedText(paragraph)}</p>
                      ))}
                    </div>
                  </details>
                ) : null}
              </section>
            ))}

            {guide.priceIndex ? <ReelsPriceIndex locale={locale} /> : null}
            {guide.editorsComparison ? <FortLauderdaleEditorsTable locale={locale} /> : null}
            {guide.id === "corporate-video-cost-guide" ? <MiamiCorporateCostTable locale={locale} /> : null}

            {guide.faqs?.length ? (
              <section id="faq" className="scroll-mt-24" aria-labelledby="faq-heading">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9f3c27]">{copy.faqEyebrow}</p>
                <h2 id="faq-heading" className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">{copy.faqTitle}</h2>
                {/* `RailFaq` del kit, no un acordeon propio.
                    El que habia aqui era `<details>` + `<summary>` con clases
                    sueltas: funcionaba, pero cada sitio que lo reescribe se
                    queda sin lo que el kit ya trae —el marcador que gira, el
                    foco visible, el objetivo tactil de 24 px y el respeto a
                    `prefers-reduced-motion`— y sin los arreglos que lleguen
                    despues.

                    EL ASPECTO NO CAMBIA, y esta medido: fondo #fbf6ef, borde
                    #ddd4c8 de 1px y radio de 12px, los mismos que tenian las
                    clases de aqui. Salen de los tokens de `globals.css` — y
                    los mandos que hacian falta para eso no existian en el kit
                    hasta que se intento este cambio. */}
                <div className="mt-6">
                  <RailFaq
                    source="guide-faq"
                    items={guide.faqs.map((faq) => ({
                      id: faq.question,
                      question: faq.question,
                      answer: renderFormattedText(faq.answer),
                    }))}
                  />
                </div>
              </section>
            ) : null}

            {/* INTERACTIVE LEAD MAGNET EMBEDS BASED ON GUIDE SUBJECT */}
            {guide.id === "remote-editing-handoff" && (
              <div className="my-10">
                <FootageHandoffChecklist locale={locale} />
              </div>
            )}

            {(guide.id === "fort-lauderdale-video-cost-guide" || guide.id.includes("cost") || guide.id.includes("cuesta")) && (
              <div className="my-10">
                <VideoBudgetEstimator locale={locale} />
              </div>
            )}

            {(guide.id === "formats-and-safe-zones" || guide.id.includes("vertical")) && (
              <div className="my-10">
                <ScriptAndOverlayKit locale={locale} />
              </div>
            )}

            {(guide.id === "bilingual-video-strategy-guide" || guide.id.includes("bilingue")) && (
              <div className="my-10">
                <VideoStrategyAssessment locale={locale} />
              </div>
            )}

            {guide.id === "caption-styles-reels-guide" && (
              <div className="my-10">
                <CaptionTypographyPresets locale={locale} />
              </div>
            )}

            {guide.id === "caption-styles-reels-guide" && (
              <div className="my-10">
                <CaptionLineSplitter locale={locale} />
              </div>
            )}

            {guide.id === "caption-styles-reels-guide" && (
              <div className="my-10">
                <CaptionSafeZoneDiagnostic locale={locale} />
              </div>
            )}

            {guide.id === "caption-styles-reels-guide" && (
              <div className="my-10">
                <CaptionGuideOffer locale={locale} />
              </div>
            )}
            <PageUpdated path={getGuidePath(guide)} locale={locale} />
          </div>
        </Container>
      </article>
      {/* A guide can explain the approach, but the next question is naturally
          whether Esteban's finished work holds up. Reuse the homepage shelf
          instead of a second, static proof-card pattern: it keeps approved
          portfolio media, real project links, keyboard controls and reduced-
          motion behaviour in one maintained component. */}
      <PortfolioTeaser locale={locale} source="guide_work" />
      <PriorityLinks path={getGuidePath(guide)} locale={locale} />
      {guide.id === "caption-styles-reels-guide" && <CaptionGuideStickyCta locale={locale} />}

      <section className="border-y border-[#d6ccc0] bg-[#e7ded2] py-12 sm:py-16">
        <Container size="xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9f3c27]">
            {copy.supportEyebrow}
          </p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">
            {copy.supportTitle}
          </h2>
          <Link
            href={guide.proof.href}
            className="group mt-8 grid gap-4 rounded-xl border border-[#b9aa9a] bg-[#fbf6ef] p-6 transition hover:border-[#c84a2c] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end"
          >
            <span>
              <span className="block text-xs font-medium uppercase tracking-[0.14em] text-[#5a6066]">
                {copy.proofEyebrow}
              </span>
              <span className="mt-3 block font-serif text-3xl leading-tight">
                {guide.proof.title}
              </span>
              <span className="mt-3 block max-w-3xl text-sm leading-6 text-[#3f4548]">
                {guide.proof.description}
              </span>
            </span>
            <span className="inline-flex items-center gap-2 font-medium text-[#9f3c27]">
              {copy.proofLinkLabel}
              <ArrowRight
                className="size-4 transition group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </Link>
          <SupportLinks locale={locale} />
        </Container>
      </section>

      {/* 8,810px of the 24,217px this page measured on a phone — more than a
          third of it, and every pixel of it is NAVIGATION, not the article
          somebody came to read. The kit's own rule for the split puts exactly
          this inside: "photo galleries, explainers, service lists, regional
          pages". Collapsed is not removed: every link stays in the DOM, so the
          internal linking a crawler follows is untouched. */}
      <KeepReading
        id="related-guides"
        className="em-fold"
        title={copy.relatedFoldSummary}
        destinations={copy.relatedFoldHint}
      >
      <section className="py-12 sm:py-16" aria-labelledby="related-guides-heading">
        <Container size="xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9f3c27]">
            {copy.relatedEyebrow}
          </p>
          <h2
            id="related-guides-heading"
            className="mt-4 font-serif text-4xl leading-tight sm:text-5xl"
          >
            {copy.relatedTitle}
          </h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {relatedGuides.map((relatedGuide) => (
              <Link
                key={relatedGuide.id}
                href={getGuidePath(relatedGuide)}
                className="group flex min-h-52 flex-col rounded-xl border border-[#d6ccc0] bg-[#fbf6ef] p-5 transition hover:border-[#e85d3e]"
              >
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#5a6066]">
                  {relatedGuide.eyebrow}
                </span>
                {/* A real heading per card, not a span: without one, the dual-audience
                    gate (and any passage splitter) reads the whole related-guides grid as
                    a single ~600-word section, which failed every guide page. */}
                <h3 className="mt-4 font-serif text-2xl font-normal leading-tight">
                  {relatedGuide.title}
                </h3>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 font-medium text-[#9f3c27]">
                  {copy.relatedLinkLabel}
                  <ArrowRight
                    className="size-4 transition group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      </KeepReading>
    </main>
  );
}

function ReelsPriceIndex({ locale }: { locale: GuideLocale }) {
  const es = locale === "es";
  const label = es ? "Precios de Reels y edición de video corto consultados el 3 de noviembre de 2026" : "Reels and short-form editing prices checked November 3, 2026";
  return (
    <section id="price-index" data-section="reels_price_index" className="scroll-mt-24">
      <h2 className="font-serif text-4xl leading-tight sm:text-5xl">{es ? "Tabla de precios publicados" : "Published price table"}</h2>
      <p className="mt-4 text-base leading-8 text-[#252a2d] sm:text-lg">{es ? "Cada fila conserva el enlace consultado, su clasificación y la fecha de consulta. VERIFIED indica un precio en la página del proveedor; UNVERIFIED indica un marketplace o directorio. Las dos filas de ZipIn se mantienen porque la misma página publica cifras distintas." : "Every row keeps the checked link, its classification, and the date checked. VERIFIED means the provider page printed a price; UNVERIFIED means a marketplace or directory. Both ZipIn rows remain because the same provider page prints conflicting figures."}</p>
      <div className="mt-6 overflow-x-auto">
        <RailTable source="reels_price_index_market" label={label} nameLabel={es ? "Proveedor" : "Provider"} className="[--rail-table-cell-padding:10px_8px] [&_td]:align-top [&_td]:whitespace-nowrap [&_tbody_th]:align-top [&_thead_th]:whitespace-normal" columns={[
          { id: "service", label: es ? "Servicio" : "Service" }, { id: "price", label: es ? "Precio" : "Price" }, { id: "unit", label: es ? "Unidad" : "Unit" }, { id: "tier", label: "Tier" }, { id: "source", label: es ? "Fuente" : "Source" }, { id: "checked", label: es ? "Consultado" : "Checked" },
        ]} rows={marketPriceRows.map((row, index) => ({ id: `${row.provider}-${index}`, name: row.provider, cells: { service: row.service, price: row.price, unit: row.unit, tier: row.tier, source: <a href={row.href} rel="nofollow noopener" target="_blank" className="font-medium text-[#9f3c27] underline underline-offset-4">{es ? "Abrir fuente" : "Open source"}</a>, checked: <time dateTime={row.checkedOn}>{row.checkedOn}</time> } }))} />
      </div>
      <details className="mt-6 rounded-xl border border-[#ddd4c8] bg-[#fbf6ef] p-5">
        <summary className="cursor-pointer font-medium text-[#252a2d]">{es ? "Cómo leer esta comparación" : "How to read this comparison"}</summary>
        <p className="mt-3 text-sm leading-7 text-[#3f4548]">{es ? "Los servicios tienen alcances distintos: una edición remota, un paquete mensual, software y producción con grabación no son equivalentes. La tabla sirve para ver lo que cada página publicó, no para calcular un promedio local ni prometer un precio." : "These services have different scopes: remote editing, monthly packages, software, and production with filming are not like-for-like. The table shows what each page published; it does not calculate a local average or promise a price."}</p>
      </details>
      <h2 className="mt-12 font-serif text-4xl leading-tight sm:text-5xl">{es ? "Escalera publicada de Esteban" : "Esteban’s published ladder"}</h2>
      <p className="mt-4 text-base leading-8 text-[#252a2d] sm:text-lg">{es ? "Estas cifras se leen directamente de la lista de precios publicada de Esteban y una cotización escrita confirma el alcance final." : "These figures are read directly from Esteban’s published pricing constants; a written quote confirms the final scope."}</p>
      <div className="mt-6 overflow-x-auto">
        <RailTable source="reels_price_index_esteban" label={es ? "Precios publicados de Esteban" : "Esteban published prices"} nameLabel={es ? "Servicio" : "Service"} className="[--rail-table-cell-padding:10px_8px] [&_td]:whitespace-nowrap" columns={[{ id: "price", label: es ? "Precio" : "Price" }, { id: "unit", label: es ? "Unidad" : "Unit" }]} rows={estebanPriceRows(locale).map((row) => ({ id: row.item, name: row.item, cells: { price: row.price, unit: row.unit } }))} />
      </div>
      <p className="mt-4 text-xs text-[#5a6066]"><time dateTime={REELS_PRICE_INDEX_CHECKED_ON}>{es ? `Actualizado ${REELS_PRICE_INDEX_CHECKED_ON}` : `Updated ${REELS_PRICE_INDEX_CHECKED_ON}`}</time></p>
    </section>
  );
}


function MiamiCorporateCostTable({ locale }: { locale: GuideLocale }) {
  const es = locale === "es";
  const localPresence = PACKAGE_PRICES["presencia-local"];
  const localPresencePrice =
    localPresence.kind === "from" ? usd(localPresence.amount) : "";
  const corporateBand = `${usd(PRICING_BANDS.corporate.baseMin)}–${usd(PRICING_BANDS.corporate.baseMax)}`;
  const corporateMarket = `${usd(PRICING_BANDS.corporate.marketMin)}–${usd(PRICING_BANDS.corporate.marketMax)}`;

  const rows = es
    ? [
        {
          id: "short-form",
          name: "Edición de video corto (Arranque)",
          cells: {
            price: `Desde ${usd(SHORT_FORM.perVideoFrom)} / video`,
            included: "Edición de clips entregados por el cliente para Reels, TikTok o Shorts",
            fit: "Equipos que ya graban con teléfono o cámara",
          },
        },
        {
          id: "corporate-edit",
          name: "Edición corporativa o explicativa",
          cells: {
            price: corporateBand,
            included: "Narrativa, limpieza de audio, color y subtítulos sobre material existente",
            fit: "Entrevistas, presentaciones de empresa y videos de servicio",
          },
        },
        {
          id: "half-day-filming",
          name: "Grabación en locación (media jornada)",
          cells: {
            price: `${usd(FILMING_RATES.halfDay)} (hasta ${FILMING_RATES.halfDayHours} h)`,
            included: "Captura de video y sonido en locación; la edición se cotiza aparte",
            fit: "Entrevistas o B-roll en una sola locación en Miami-Dade o Broward",
          },
        },
        {
          id: "full-day-filming",
          name: "Grabación en locación (jornada completa)",
          cells: {
            price: `${usd(FILMING_RATES.fullDay)} (hasta ${FILMING_RATES.fullDayHours} h; +${usd(FILMING_RATES.extraHour)}/h extra)`,
            included: "Cobertura extendida en locación; la edición se cotiza aparte",
            fit: "Jornadas con varias personas, recorridos o cobertura de todo el día",
          },
        },
        {
          id: "local-presence",
          name: "Paquete mensual Presencia Local",
          cells: {
            price: localPresencePrice ? `Desde ${localPresencePrice} / mes` : "Cotización escrita",
            included: "Planificación, grabación en locación y edición mensual para un negocio",
            fit: "Negocios en Miami o Fort Lauderdale con contenido constante",
          },
        },
      ]
    : [
        {
          id: "short-form",
          name: "Short-form social edit (Starter)",
          cells: {
            price: `From ${usd(SHORT_FORM.perVideoFrom)} / video`,
            included: "Editing of client-supplied clips for Reels, TikTok, or Shorts",
            fit: "Teams that already have usable phone or camera footage",
          },
        },
        {
          id: "corporate-edit",
          name: "Corporate or explainer edit",
          cells: {
            price: corporateBand,
            included: "Story edit, audio cleanup, color, and captions from supplied footage",
            fit: "Interviews, company overviews, and service explainers",
          },
        },
        {
          id: "half-day-filming",
          name: "Half-day on-location filming",
          cells: {
            price: `${usd(FILMING_RATES.halfDay)} (up to ${FILMING_RATES.halfDayHours} hrs)`,
            included: "On-location camera and audio capture; editing priced separately",
            fit: "Single-location interviews or B-roll in Miami-Dade or Broward",
          },
        },
        {
          id: "full-day-filming",
          name: "Full-day on-location filming",
          cells: {
            price: `${usd(FILMING_RATES.fullDay)} (up to ${FILMING_RATES.fullDayHours} hrs; +${usd(FILMING_RATES.extraHour)}/extra hr)`,
            included: "Extended on-location capture; editing priced separately",
            fit: "Multi-person shoots, office tours, or full-day coverage",
          },
        },
        {
          id: "local-presence",
          name: "Local Presence monthly package",
          cells: {
            price: localPresencePrice ? `From ${localPresencePrice} / month` : "Written quote",
            included: "Monthly planning, on-location filming, and editing for one business",
            fit: "Miami or Fort Lauderdale businesses publishing recurring video",
          },
        },
      ];

  return (
    <section
      id="miami-corporate-cost-breakdown"
      data-section="miami_corporate_cost_breakdown"
      className="scroll-mt-24"
    >
      <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
        {es
          ? "Desglose de costos de producción de video corporativo en Miami"
          : "Miami corporate video production cost breakdown"}
      </h2>
      <p className="mt-4 text-base leading-8 text-[#252a2d] sm:text-lg">
        {es
          ? "Compara las tarifas iniciales publicadas y los rangos indicativos de Esteban Moreno Media antes de pedir una cotización por escrito línea por línea. La grabación y la edición se separan para que pagues solo por el alcance que tu proyecto necesita."
          : "Compare published starting rates and indicative bands from Esteban Moreno Media before requesting a line-by-line written quote. Filming and editing are separated so you only pay for the scope your project needs."}
      </p>
      <div className="mt-6 overflow-x-auto">
        <RailTable
          source="miami_corporate_cost_breakdown"
          label={
            es
              ? "Tabla de costos de producción de video corporativo en Miami"
              : "Miami corporate video production cost breakdown table"
          }
          nameLabel={es ? "Alcance" : "Scope"}
          className="[--rail-table-cell-padding:10px_8px] [&_td]:align-top [&_tbody_th]:align-top [&_thead_th]:whitespace-normal"
          columns={[
            { id: "price", label: es ? "Tarifa publicada" : "Published rate" },
            { id: "included", label: es ? "Qué incluye" : "What it covers" },
            { id: "fit", label: es ? "Cuándo conviene" : "Best fit" },
          ]}
          rows={rows}
        />
      </div>
      <details className="mt-6 rounded-xl border border-[#ddd4c8] bg-[#fbf6ef] p-5">
        <summary className="cursor-pointer font-medium text-[#252a2d]">
          {es
            ? "Cómo comparar esta tabla con una productora de equipo completo en Miami"
            : "How to compare this table with a full-crew Miami production agency"}
        </summary>
        <p className="mt-3 text-sm leading-7 text-[#3f4548]">
          {es
            ? `El rango corporativo de Esteban (${corporateBand}) refleja un modelo independiente enfocado en edición, comparado frente a un rango de mercado de ${corporateMarket} para un proyecto mediano o explicativo. Las productoras con director, productor y varios operadores cotizan otra estructura; separa siempre horas de grabación, piezas finales y rondas de cambios para comparar en igualdad de condiciones.`
            : `Esteban's corporate band (${corporateBand}) reflects an editing-led freelancer model checked against a published market range of ${corporateMarket} for a medium or explainer project. Full-crew agencies with a director, producer, and multiple operators price a different structure; always separate filming hours, finished deliverables, and revision rounds to compare quotes fairly.`}
        </p>
      </details>
      <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
        <Link
          href={es ? "/es/precios" : "/pricing"}
          data-cta="miami_cost_table_pricing"
          className="text-[#9f3c27] underline underline-offset-4"
        >
          {es ? "Ver todos los precios publicados" : "See all published pricing"}
        </Link>
        <Link
          href={es ? "/es/contacto" : "/contact"}
          data-cta="miami_cost_table_quote"
          className="text-[#9f3c27] underline underline-offset-4"
        >
          {es ? "Pedir una cotización por escrito" : "Request a written quote"}
        </Link>
      </div>
    </section>
  );
}

function CaptionGuideStickyCta({ locale }: { locale: GuideLocale }) {
  const isEs = locale === "es";
  return (
    <div data-em-sticky-cta className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#ddd4c8] bg-[#f6f1ea]/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] backdrop-blur sm:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-2">
        <Link
          href={isEs ? "/es/contacto?source=caption-guide#video-brief" : "/contact?source=caption-guide#video-brief"}
          data-cta="caption_guide_sticky_brief"
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-[var(--em-accent-ink)] px-4 text-sm font-semibold text-white"
        >
          {isEs ? "Preparar mi brief de video" : "Build my video brief"}
        </Link>
      </div>
    </div>
  );
}
