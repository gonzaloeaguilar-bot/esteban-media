import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cake, Check, Crown, Mail, MessageCircle, Phone, UtensilsCrossed, X } from "lucide-react";
import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";
import { PageUpdated } from "@/components/page-updated";
import {
  ServiceFaqs,
  ServiceInquiryRail,
  ServiceRelated,
  buildServiceFaqSchema,
} from "@/components/service-depth";
import RailBenefits from "@/vendor/rail-kit/RailBenefits";
import { whatsappHref } from "@/lib/packages";
import {
  INSTANT_EVENT_CONTENT,
  instantEventPriceText,
  instantEventTierPriceText,
  type InstantEventTierId,
} from "@/lib/pricing";
import {
  SAME_NIGHT_PATHS,
  sameNightContent,
  type SameNightMarketId,
} from "@/lib/same-night-event-content";
import { absoluteUrl, site } from "@/lib/site";

/**
 * Same-night event content / Contenido instantáneo para eventos (2026-12-13).
 *
 * Server-rendered: the answer, every question section, the seven market blocks
 * (with their <details> examples) and the FAQ are in the raw HTML. Every CTA
 * carries data-cta (cta_click on the shared analytics layer); tel:/mailto: are
 * also counted by the site-wide contact_click listener.
 *
 * Brand-specific compositions kept local, with reason: the "tonight vs weeks
 * later" schedule and the four-step strip are this offer's argument, not
 * reusable parts. Included / not included use RailBenefits; the FAQ uses
 * RailFaq through ServiceFaqs. Copy and price rules: lib/same-night-event-content.ts.
 * Photos are real Esteban work already on the site; markets without a real
 * photo get a typographic panel instead of a generated stand-in.
 */

type Locale = "en" | "es";

const MARKET_MEDIA: Record<
  SameNightMarketId,
  | { kind: "photo"; src: string; focal: string; alt: Record<Locale, string> }
  | { kind: "glyph"; icon: ReactNode }
> = {
  weddings: {
    kind: "photo",
    src: "/portfolio/diana-jack.jpg",
    focal: "50% 30%",
    alt: {
      en: "A couple during an outdoor wedding ceremony, from a wedding Esteban filmed and edited",
      es: "Una pareja durante su ceremonia de boda al aire libre, de una boda que Esteban grabó y editó",
    },
  },
  quinceaneras: { kind: "glyph", icon: <Crown className="size-12" strokeWidth={1.25} /> },
  birthdays: { kind: "glyph", icon: <Cake className="size-12" strokeWidth={1.25} /> },
  corporate: {
    kind: "photo",
    src: "/portfolio/event-conference-filming.jpg",
    focal: "50% 40%",
    alt: {
      en: "Filming a speaker at an indoor company event",
      es: "Grabación de un conferencista en un evento de empresa",
    },
  },
  "open-houses": {
    kind: "photo",
    src: "/real-estate-reels/reel-02.jpg",
    focal: "50% 42%",
    alt: {
      en: "A real estate agent in a primary suite with a pool view, from a Reel Esteban edited",
      es: "Una agente inmobiliaria en una habitación con vista a la piscina, de un Reel que editó Esteban",
    },
  },
  restaurants: { kind: "glyph", icon: <UtensilsCrossed className="size-12" strokeWidth={1.25} /> },
  conferences: {
    kind: "photo",
    src: "/portfolio/local-business-camera-work.jpg",
    focal: "60% 50%",
    alt: {
      en: "Filming guests at the tables of a networking event",
      es: "Grabación de invitados en las mesas de un evento de networking",
    },
  },
};

const TIER_IDS = Object.keys(INSTANT_EVENT_CONTENT.tiers) as InstantEventTierId[];

export function sameNightJsonLd(locale: Locale) {
  const c = sameNightContent(locale);
  const path = SAME_NIGHT_PATHS[locale];
  const pageUrl = absoluteUrl(path);
  const home = locale === "es" ? "/es" : "/";
  const services = locale === "es" ? "/es/servicios" : "/services";
  const inLanguage = locale === "es" ? "es-US" : "en-US";
  const areaServed = ["Fort Lauderdale", "Broward County", "Miami-Dade County", "South Florida"];
  const provider = { "@id": absoluteUrl("/#business") };
  // No `offers` and no price anywhere in this graph: prices are unconfirmed
  // (INSTANT_EVENT_CONTENT.pricesConfirmed). No ratings or reviews either.
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: c.serviceName,
        description: c.answer,
        serviceType: c.serviceType,
        provider,
        areaServed,
        inLanguage,
        url: pageUrl,
      },
      ...c.markets.map((market) => ({
        "@type": "Service",
        "@id": `${pageUrl}#service-${market.anchor}`,
        name: market.serviceName,
        description: market.who,
        serviceType: c.serviceType,
        provider,
        areaServed,
        inLanguage,
        url: `${pageUrl}#${market.anchor}`,
        isRelatedTo: { "@id": `${pageUrl}#service` },
      })),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: c.metaTitle,
        description: c.metaDescription,
        inLanguage,
        isPartOf: { "@id": absoluteUrl("/#website") },
        breadcrumb: { "@id": `${pageUrl}#breadcrumbs` },
        mainEntity: { "@id": `${pageUrl}#service` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: c.breadcrumbHome, item: absoluteUrl(home) },
          { "@type": "ListItem", position: 2, name: c.breadcrumbServices, item: absoluteUrl(services) },
          { "@type": "ListItem", position: 3, name: c.crumb, item: pageUrl },
        ],
      },
      buildServiceFaqSchema(pageUrl, c.faqs),
    ],
  };
}

/**
 * Answer first, depth folded: the opening sentences stay visible and the rest
 * of the section goes into a native <details>. Collapsed is not removed: the
 * folded text is in the served HTML, so crawlers and the GEO word budget still
 * see the whole section (owner taste rule: short optional reading).
 */
export function splitLead(paragraphs: readonly string[], minChars = 60): { lead: string; rest: string[] } {
  const [first = "", ...others] = paragraphs;
  const sentences = first.match(/[^.?!]+[.?!]+(\s+|$)/g) ?? [first];
  let lead = "";
  let used = 0;
  while (used < sentences.length && lead.trim().length < minChars) lead += sentences[used++];
  const remainder = sentences.slice(used).join("").trim();
  return { lead: lead.trim(), rest: [remainder, ...others].filter(Boolean) };
}

function QuestionSection({
  id,
  question,
  paragraphs,
  locale,
  tone = "light",
}: {
  id: string;
  question: string;
  paragraphs: readonly string[];
  locale: Locale;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  const { lead, rest } = splitLead(paragraphs);
  const body = dark ? "text-em-cream/80" : "text-em-body";
  return (
    <div id={id} className="scroll-mt-24" data-section={`same-night-${id}`}>
      <h2 id={`${id}-heading`} className="max-w-3xl font-serif text-3xl leading-tight sm:text-4xl">
        {question}
      </h2>
      <p className={`mt-5 max-w-3xl text-base leading-8 ${body}`}>{lead}</p>
      {rest.length > 0 ? (
        <details className="group mt-3 max-w-3xl">
          <summary
            className={`inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-medium underline underline-offset-4 marker:hidden ${
              dark ? "text-em-on-dark-accent decoration-em-on-dark-accent/60" : "text-em-accent-ink decoration-em-accent-bright"
            }`}
            data-cta={`same_night_read_more_${id}`}
          >
            <ArrowRight className="size-4 transition-transform group-open:rotate-90" aria-hidden="true" />
            {locale === "es" ? "Leer más" : "Read more"}
          </summary>
          {rest.map((paragraph) => (
            <p key={paragraph} className={`mt-4 text-base leading-8 ${body}`}>
              {paragraph}
            </p>
          ))}
        </details>
      ) : null}
    </div>
  );
}

export function SameNightEventPage({ locale, jsonLd }: { locale: Locale; jsonLd: object }) {
  const c = sameNightContent(locale);
  const path = SAME_NIGHT_PATHS[locale];
  const home = locale === "es" ? "/es" : "/";
  const services = locale === "es" ? "/es/servicios" : "/services";
  const howId = locale === "es" ? "como-funciona" : "how-it-works";
  const marketsId = locale === "es" ? "tipos-de-evento" : "event-types";
  const tiersId = locale === "es" ? "opciones" : "options";
  const [whatItIs, photographer, cost] = c.sections;
  const tl = c.timeline;

  return (
    <main className="bg-em-cream text-em-ink">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero: what it is, what you get tonight and the action, inside the first phone screen. */}
      <section className="em-hero-short-sec border-b border-em-line pb-12 pt-6 sm:pb-14 sm:pt-10 lg:pb-14" data-section="same-night-hero">
        <Container size="xl">
          <nav aria-label={locale === "es" ? "Migas de pan" : "Breadcrumbs"} className="mb-5 text-xs text-em-muted sm:mb-8 sm:text-sm">
            <Link href={home}>{c.breadcrumbHome}</Link> / <Link href={services}>{c.breadcrumbServices}</Link> /{" "}
            <span aria-current="page">{c.crumb}</span>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
            <div className="em-hero-short">
              <p className="text-sm font-medium text-em-accent-ink">{c.eyebrow}</p>
              <h1 className="mt-3 max-w-4xl font-serif em-display">{c.h1}</h1>
              <p className="mt-4 max-w-2xl text-lg leading-7 text-em-body sm:mt-6 sm:leading-8" data-answer-first>
                {c.answer}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mt-6">
                <span className="text-sm font-medium text-em-muted">{c.tonightLabel}</span>
                <ul className="flex flex-wrap gap-x-4 gap-y-1" aria-label={c.tonightLabel}>
                  {c.tonightItems.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-1.5 text-sm text-em-body"
                    >
                      <Check className="size-4 text-em-accent-ink" aria-hidden="true" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="em-hero-short__actions mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={whatsappHref(site.phone.e164, c.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="same_night_hero_whatsapp"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-em-accent-ink px-6 text-sm font-medium text-white hover:bg-em-accent-ink-hover"
                >
                  <MessageCircle className="size-4" aria-hidden="true" /> {c.whatsappLabel}
                </a>
                <a
                  href={`#${howId}`}
                  data-cta="same_night_hero_how"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-em-accent-ink underline decoration-em-accent-bright underline-offset-4"
                >
                  {c.howLabel} <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-3 text-sm text-em-muted" data-section="same-night-price-line">
                {instantEventPriceText(locale)}
              </p>
              <PageUpdated path={path} locale={locale} className="mt-3 text-xs text-em-muted" />
            </div>

            {/* The deliverable, drawn as what lands on the client's phone tonight. */}
            <div className="relative mx-auto w-full max-w-[280px] lg:max-w-[320px]">
              <figure className="relative overflow-hidden rounded-[2.4rem] bg-em-ink p-[10px] shadow-[0_30px_60px_-30px_rgba(16,18,20,0.6)]">
                <div className="relative aspect-[9/17] overflow-hidden rounded-[1.8rem]">
                  <Image
                    src="/portfolio/diana-jack.jpg"
                    alt={c.phoneAlt}
                    fill
                    priority
                    quality={90}
                    // The 16:9 source is cropped to a 9:17 screen, so the
                    // rendered image is ~3.4x the frame width: ask for that,
                    // not the frame width, or the faces go soft.
                    sizes="(min-width: 1024px) 1080px, 960px"
                    className="object-cover"
                    // The couple sits at x 450-900 of 1280: centre on them.
                    style={{ objectPosition: "56% 50%" }}
                  />
                  {/* Art pass 5 (2026-12-14): bottom of the screen, not the top.
                      At 390x844 the top-left badge landed exactly under the
                      floating app bar at the bottom of the first screen. */}
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-em-accent-ink px-3 py-1 text-xs font-semibold text-white">
                      <span className="inline-flex size-2 rounded-full bg-white" aria-hidden="true" />
                      {c.phoneBadge}
                    </span>
                  </div>
                </div>
                {/* Below the screen, not over the guests (art direction pass 2).
                    Art pass 4 (2026-12-14): a plain caption, not a fake
                    notification card with a check badge. Nothing arrives on
                    this page, so it should not look like an alert that did. */}
                <figcaption className="mt-3 px-2 pb-1 text-center text-sm text-em-cream/80">
                  {c.phoneCaption}
                </figcaption>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* What it is: the answer-first definition. */}
      <section className="border-b border-em-line py-12 sm:py-16" aria-labelledby={`${whatItIs.id}-heading`}>
        <Container size="lg">
          <QuestionSection {...whatItIs} locale={locale} />
        </Container>
      </section>

      {/* Tonight vs weeks later: the schedule that explains the offer without a paragraph. */}
      <section className="bg-em-ink py-14 text-em-cream sm:py-14" aria-labelledby={`${photographer.id}-heading`} data-section="same-night-timeline">
        <Container size="xl">
          <p className="text-sm font-medium text-em-on-dark-accent">{tl.eyebrow}</p>
          <p className="mt-3 max-w-3xl font-serif text-3xl leading-tight sm:text-5xl">{tl.heading}</p>
          <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
            <div>
              <div className="grid grid-cols-[minmax(5.5rem,.8fr)_1fr_1fr] gap-x-3 sm:gap-x-5">
                <span aria-hidden="true" />
                <div className="pb-4">
                  <p className="font-serif text-lg leading-tight text-white sm:text-2xl">{tl.ours.label}</p>
                  <p className="mt-1 text-xs text-em-on-dark-accent sm:text-sm">{tl.ours.detail}</p>
                </div>
                <div className="pb-4">
                  <p className="font-serif text-lg leading-tight text-em-cream/80 sm:text-2xl">{tl.theirs.label}</p>
                  <p className="mt-1 text-xs text-em-cream/60 sm:text-sm">{tl.theirs.detail}</p>
                </div>
                {tl.axis.map((slot, index) => {
                  const ours = tl.ours.marks.find((m) => m.at === index);
                  const theirs = tl.theirs.marks.find((m) => m.at === index);
                  const oursDone = index > Math.max(...tl.ours.marks.map((m) => m.at));
                  const isTonight = index === 1;
                  return (
                    <div key={slot} className="contents">
                      <p
                        className={`border-t py-4 text-sm font-medium ${
                          isTonight ? "border-em-accent-bright text-em-on-dark-accent" : "border-white/15 text-em-cream/60"
                        }`}
                      >
                        {slot}
                      </p>
                      <div className={`relative border-t py-4 pl-6 ${isTonight ? "border-em-accent-bright" : "border-white/15"}`}>
                        <span
                          className={`absolute left-[5px] top-0 h-full w-0.5 ${oursDone ? "bg-transparent" : "bg-em-accent-bright"}`}
                          aria-hidden="true"
                        />
                        {ours ? (
                          <>
                            <span
                              className={`absolute left-0 top-[1.15rem] size-3 rounded-full bg-em-accent-bright ${
                                isTonight ? "ring-4 ring-em-accent-bright/30" : ""
                              }`}
                              aria-hidden="true"
                            />
                            <p className={`text-sm leading-5 ${isTonight ? "font-semibold text-white sm:text-base" : "text-em-cream"}`}>
                              {ours.label}
                            </p>
                          </>
                        ) : oursDone ? (
                          <p className="text-sm text-em-cream/60" aria-hidden="true">
                            <Check className="inline size-4 text-em-accent-bright" />
                          </p>
                        ) : null}
                      </div>
                      <div className={`relative border-t py-4 pl-6 ${isTonight ? "border-em-accent-bright" : "border-white/15"}`}>
                        <span className="absolute left-[5px] top-0 h-full w-0.5 bg-white/20" aria-hidden="true" />
                        {theirs ? (
                          <>
                            <span className="absolute left-0 top-[1.15rem] size-3 rounded-full border-2 border-em-cream/80 bg-em-ink" aria-hidden="true" />
                            <p className="text-sm leading-5 text-em-cream/80">{theirs.label}</p>
                          </>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-6 max-w-xl text-sm leading-6 text-em-cream/80">{tl.note}</p>
            </div>
            <QuestionSection {...photographer} locale={locale} tone="dark" />
          </div>
        </Container>
      </section>

      {/* How it works: four steps. */}
      <section id={howId} className="scroll-mt-20 border-b border-em-line py-14 sm:py-14" aria-labelledby={`${howId}-heading`} data-section="same-night-steps">
        <Container size="xl">
          <p className="text-sm font-medium text-em-accent-ink">{c.stepsEyebrow}</p>
          <h2 id={`${howId}-heading`} className="mt-3 max-w-3xl font-serif text-3xl leading-tight sm:text-4xl">
            {c.stepsHeading}
          </h2>
          <ol className="mt-10 grid gap-0 md:grid-cols-4 md:gap-6">
            {c.steps.map((step, index) => (
              <li
                key={step.title}
                className="relative border-l-2 border-[#e3c3b5] pb-8 pl-6 last:pb-0 md:border-l-0 md:border-t-2 md:pb-0 md:pl-0 md:pt-6"
              >
                <span
                  className={`absolute -left-[9px] top-0 size-4 rounded-full md:-top-[9px] md:left-0 ${
                    index === c.steps.length - 1 ? "bg-em-accent-bright" : "border-2 border-em-accent-bright bg-em-cream"
                  }`}
                  aria-hidden="true"
                />
                {/* Art pass 5 (2026-12-14): no "Paso 1-4" label; the timeline
                    dots and the <ol> carry the order, the title is the step. */}
                <h3 className="-mt-1 font-serif text-2xl md:mt-0">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-em-body">{step.detail}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Seven markets: each one an anchored block with who, what lands tonight and an example. */}
      <section id={marketsId} className="scroll-mt-20 border-b border-em-line bg-em-card pb-8 pt-10 sm:pb-10 sm:pt-14" aria-labelledby={`${marketsId}-heading`} data-section="same-night-markets">
        <Container size="xl">
          <p className="text-sm font-medium text-em-accent-ink">{c.marketsEyebrow}</p>
          <h2 id={`${marketsId}-heading`} className="mt-3 max-w-3xl font-serif text-3xl leading-tight sm:text-4xl">
            {c.marketsHeading}
          </h2>
          <nav aria-label={c.marketsNavLabel} className="-mx-4 mt-6 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
              {c.markets.map((market) => (
                <li key={market.key}>
                  <a
                    href={`#${market.anchor}`}
                    data-cta={`same_night_market_nav_${market.key}`}
                    className="inline-flex min-h-10 items-center rounded-full border border-em-line bg-em-cream px-4 text-sm text-em-body hover:border-em-accent-bright"
                  >
                    {market.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-3">
            {c.markets.map((market) => {
              const media = MARKET_MEDIA[market.key];
              return (
                <article
                  key={market.key}
                  id={market.anchor}
                  aria-labelledby={`${market.anchor}-heading`}
                  className="em-market-card flex w-[84%] shrink-0 snap-start scroll-ml-4 flex-col overflow-hidden rounded-xl border border-em-line bg-em-cream md:w-auto"
                  data-section={`same-night-market-${market.key}`}
                >
                  <div className="relative aspect-[2/1] overflow-hidden bg-em-ink md:aspect-[16/9]">
                    {media.kind === "photo" ? (
                      <Image
                        src={media.src}
                        alt={media.alt[locale]}
                        fill
                        sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                        style={{ objectPosition: media.focal }}
                      />
                    ) : (
                      <div className="flex h-full items-end justify-end bg-[linear-gradient(135deg,#1b1d20,#101214_55%,#3a1a10)] p-6 text-em-on-dark-accent">
                        <span aria-hidden="true">{media.icon}</span>
                      </div>
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-em-ink/75 px-2.5 py-1 text-[11px] font-medium text-em-cream">
                      {c.phoneBadge}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 id={`${market.anchor}-heading`} className="font-serif text-2xl leading-tight">
                      {market.name}
                    </h3>
                    <p className="mt-4 text-sm font-medium text-em-muted">{c.whoLabel}</p>
                    <p className="mt-1 text-sm leading-6 text-em-body">{market.who}</p>
                    <p className="mt-4 text-sm font-medium text-em-accent-ink">{c.tonightListLabel}</p>
                    <ul className="mt-2 space-y-2">
                      {market.tonight.map((item) => (
                        <li key={item} className="flex gap-2 text-sm leading-6 text-em-body">
                          <Check className="mt-1 size-4 shrink-0 text-em-accent-ink" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <details className="group mt-5 rounded-lg border border-em-line bg-em-card px-4 py-3">
                      <summary className="cursor-pointer list-none text-sm font-medium text-em-ink marker:hidden">
                        <span className="inline-flex items-center gap-2">
                          <ArrowRight className="size-4 text-em-accent-ink transition-transform group-open:rotate-90" aria-hidden="true" />
                          {c.exampleSummary}
                        </span>
                      </summary>
                      <p className="mt-3 text-sm leading-6 text-em-body">{market.example}</p>
                    </details>
                    <Link
                      href={market.href}
                      data-cta={`same_night_market_link_${market.key}`}
                      className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-4 text-sm font-medium text-em-accent-ink underline decoration-em-accent-bright underline-offset-4"
                    >
                      {market.hrefLabel} <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Included vs not included. */}
      <section className="border-b border-em-line pb-8 pt-10 sm:pb-10 sm:pt-12" data-section="same-night-included">
        <Container size="xl">
          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0 md:grid-cols-2 md:gap-6">
            <div className="w-[88%] shrink-0 snap-start scroll-ml-4 rounded-xl border border-em-line bg-em-card md:w-auto p-6 text-em-ink sm:p-8 [--rail-benefits-body-color:#4a5056] [--rail-benefits-glyph-bg:#e7efe9]">
              <h2 className="font-serif text-3xl">{c.includedHeading}</h2>
              <RailBenefits
                className="mt-6"
                label={c.includedHeading}
                source="same-night-included"
                benefits={c.included.map((item) => ({
                  ...item,
                  glyph: <Check className="size-5 text-em-accent-ink" />,
                }))}
              />
            </div>
            <div className="w-[88%] shrink-0 snap-start scroll-ml-4 rounded-xl border border-em-ink bg-em-ink md:w-auto p-6 text-em-cream sm:p-8 [--rail-benefits-body-color:#cfc6ba] [--rail-benefits-glyph-bg:#24272b]">
              <h2 className="font-serif text-3xl">{c.notIncludedHeading}</h2>
              <RailBenefits
                className="mt-6"
                label={c.notIncludedHeading}
                source="same-night-not-included"
                benefits={c.notIncluded.map((item) => ({
                  ...item,
                  glyph: <X className="size-5 text-em-on-dark-accent" />,
                }))}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Three options by hours; prices read from the helper (price on request while unconfirmed). */}
      <section id={tiersId} className="scroll-mt-20 border-b border-em-line pb-10 pt-8 sm:pb-14 sm:pt-10" aria-labelledby={`${tiersId}-heading`} data-section="same-night-tiers">
        <Container size="xl">
          <p className="text-sm font-medium text-em-accent-ink">{c.tiersEyebrow}</p>
          <h2 id={`${tiersId}-heading`} className="mt-3 max-w-3xl font-serif text-3xl leading-tight sm:text-4xl">
            {c.tiersHeading}
          </h2>
          <div className="mt-8 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0 md:grid-cols-3 md:gap-5">
            {TIER_IDS.map((id) => {
              const tier = INSTANT_EVENT_CONTENT.tiers[id];
              const featured = id === "completo";
              return (
                <article
                  key={id}
                  className={`flex w-[80%] shrink-0 snap-start scroll-ml-4 flex-col rounded-xl border p-6 md:w-auto ${
                    featured ? "border-em-accent bg-[#fbf1ea]" : "border-em-line bg-em-card"
                  }`}
                  data-section={`same-night-tier-${id}`}
                >
                  <h3 className="font-serif text-2xl">{c.tierNames[id]}</h3>
                  <p className="mt-4 font-serif text-4xl leading-none sm:text-5xl">
                    {tier.hours}
                    <span className="ml-2 align-middle font-sans text-sm text-em-muted">{c.hoursLabel(tier.hours).replace(/^\d+\s*/, "")}</span>
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm text-em-body">
                    <li>{c.reelsLabel(tier.sameNightReels)}</li>
                  </ul>
                  <p className="mt-3 text-sm leading-6 text-em-muted">{c.tierDetail[id]}</p>
                  <p className="mt-5 text-sm font-medium text-em-ink">{instantEventTierPriceText(id, locale)}</p>
                  <a
                    href={whatsappHref(site.phone.e164, c.tierWhatsapp(c.tierNames[id]))}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta={`same_night_tier_${id}`}
                    className={`mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium ${
                      featured
                        ? "bg-em-accent-ink text-white hover:bg-em-accent-ink-hover"
                        : "border border-em-ink/30 text-em-ink hover:bg-em-ink hover:text-white"
                    }`}
                  >
                    <MessageCircle className="size-4" aria-hidden="true" /> {c.tierCtaLabel}
                  </a>
                </article>
              );
            })}
          </div>
          <div className="mt-10 sm:mt-14" aria-labelledby={`${cost.id}-heading`}>
            <QuestionSection {...cost} locale={locale} />
          </div>
        </Container>
      </section>

      <ServiceFaqs heading={c.faqHeading} faqs={c.faqs} sectionId="same-night-faq" collapsible eyebrow={c.faqEyebrow} />

      {/* Contact: WhatsApp, phone and email, all read from lib/site.ts. */}
      <section className="bg-em-ink py-14 text-em-cream sm:py-16" data-section="same-night-contact">
        <Container size="xl">
          <p className="text-sm font-medium text-em-on-dark-accent">{c.contactEyebrow}</p>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-tight sm:text-4xl">{c.contactHeading}</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-em-cream/80">{c.contactText}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={whatsappHref(site.phone.e164, c.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="same_night_contact_whatsapp"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-em-accent-ink px-6 text-sm font-medium text-white hover:bg-em-accent-ink-hover"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> {c.whatsappLabel}
            </a>
            <a
              href={site.phone.href}
              data-cta="same_night_contact_phone"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              <Phone className="size-4" aria-hidden="true" /> {c.callLabel} {site.phone.display}
            </a>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(c.emailSubject)}`}
              data-cta="same_night_contact_email"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              <Mail className="size-4" aria-hidden="true" /> {c.emailLabel} {site.email}
            </a>
          </div>
        </Container>
      </section>

      {/* One closing block: the contact section above, with the
          copy-this message folded under it (art direction pass 2). */}
      <ServiceInquiryRail
        locale={locale}
        relationship="event"
        folded
        service={{
          serviceId: "same_night_event_content",
          serviceName: c.inquiry.serviceName,
          goalPrompt: c.inquiry.goalPrompt,
          assetPrompt: c.inquiry.assetPrompt,
          proofHref: locale === "es" ? "/es/portafolio" : "/portfolio",
          proofLabel: c.inquiry.proofLabel,
        }}
      />

      <ServiceRelated
        heading={c.relatedHeading}
        services={c.related}
        sectionId="same-night-related"
        linkLabel={c.relatedLinkLabel}
      />
    </main>
  );
}
