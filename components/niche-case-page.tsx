import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";

import { ServiceFaqs } from "@/components/service-depth";
import { Container } from "@/components/ui/container";
import { whatsappHref } from "@/lib/packages";
import {
  buildNicheCaseStructuredData,
  getNicheCasePath,
  isNichePublishable,
  NICHE_CASES,
  nicheAnswer,
  nicheFaqs,
  nichePriceLines,
  resolveNicheExamples,
  type NicheCaseDefinition,
  type NicheCaseId,
  type NicheLocale,
  type ResolvedNicheExample,
} from "@/lib/niche-cases";
import { site } from "@/lib/site";

const copy = {
  en: {
    home: "Home",
    hub: "Case studies",
    hubPath: "/case-studies",
    homePath: "/",
    examplesHeading: "Published examples",
    made: "What was made",
    role: "Role",
    pricesEyebrow: "Today's starting prices",
    pricesHeading: "What comparable work costs now",
    pricesNote: "Read from the current price list. These are starting prices for new work, not what the clients above paid.",
    faqEyebrow: "Questions about these examples",
    faqHeading: "Before you compare",
    contactHeading: "Want something like this?",
    contactLead: "Send the example that is closest to what you need, where it will be published and your date.",
    whatsapp: "Send on WhatsApp",
    email: "Send an email",
    whatsappText: (title: string) => `Hi Esteban, I saw "${title}" on your site and want something similar.`,
    draftTitle: "Draft, not published",
    draftLead: "This page is hidden from search until Esteban confirms the details below for each example.",
    result: "Result",
    pricePaid: "Price paid",
    naming: "OK to name the client here",
    pending: "Pending: Esteban confirms",
    notShared: "Not shared",
    yes: "Yes",
    readIn: "Leer en español",
  },
  es: {
    home: "Inicio",
    hub: "Casos de estudio",
    hubPath: "/es/casos-de-estudio",
    homePath: "/es",
    examplesHeading: "Ejemplos publicados",
    made: "Qué se hizo",
    role: "Rol",
    pricesEyebrow: "Precios de partida de hoy",
    pricesHeading: "Lo que cuesta hoy un trabajo parecido",
    pricesNote: "Tomados de la lista de precios actual. Son precios de partida para trabajos nuevos, no lo que pagaron los clientes de arriba.",
    faqEyebrow: "Preguntas sobre estos ejemplos",
    faqHeading: "Antes de comparar",
    contactHeading: "¿Quieres algo parecido?",
    contactLead: "Envía el ejemplo que más se parece a lo que necesitas, dónde se va a publicar y tu fecha.",
    whatsapp: "Enviar por WhatsApp",
    email: "Enviar un correo",
    whatsappText: (title: string) => `Hola Esteban, vi "${title}" en tu sitio y quiero algo parecido.`,
    draftTitle: "Borrador, no publicado",
    draftLead: "Esta página no aparece en buscadores hasta que Esteban confirme estos datos de cada ejemplo.",
    result: "Resultado",
    pricePaid: "Precio pagado",
    naming: "Permiso para nombrar al cliente aquí",
    pending: "Pendiente: Esteban confirma",
    notShared: "No se comparte",
    yes: "Sí",
    readIn: "Read in English",
  },
} as const;

function StructuredData({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function pendingValue(value: string | boolean, locale: NicheLocale): string {
  const c = copy[locale];
  if (value === "pending") return c.pending;
  if (value === "not-shared") return c.notShared;
  if (value === true) return c.yes;
  return String(value);
}

function ExampleCard({
  example,
  locale,
  showPending,
}: {
  example: ResolvedNicheExample;
  locale: NicheLocale;
  showPending: boolean;
}) {
  const c = copy[locale];
  const confirmedResult =
    example.result !== "pending" && example.result !== "not-shared" ? example.result : null;
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-[#ddd4c8] bg-[#fbf6ef]" data-niche-example={example.key}>
      {example.image ? (
        <div className="relative aspect-video bg-[#101214]">
          <Image src={example.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#9f3c27]">
          {example.client}
          {example.year ? ` · ${example.year}` : ""}
        </p>
        <h3 className="mt-3 font-serif text-2xl leading-tight">{example.title}</h3>
        <dl className="mt-4 space-y-3 text-sm leading-6 text-[#252a2d]">
          <div>
            <dt className="font-medium">{c.made}</dt>
            <dd>{example.made}</dd>
          </div>
          {example.role ? (
            <div>
              <dt className="font-medium">{c.role}</dt>
              <dd>{example.role}</dd>
            </div>
          ) : null}
          {confirmedResult ? (
            <div>
              <dt className="font-medium">{c.result}</dt>
              <dd>{confirmedResult}</dd>
            </div>
          ) : null}
        </dl>
        {showPending ? (
          <dl className="mt-4 space-y-1 rounded-md border border-dashed border-[#9f3c27] p-3 text-xs leading-5 text-[#5a6066]" data-niche-pending>
            <div>
              <dt className="inline font-medium">{c.result}: </dt>
              <dd className="inline">{pendingValue(example.result, locale)}</dd>
            </div>
            <div>
              <dt className="inline font-medium">{c.pricePaid}: </dt>
              <dd className="inline">{pendingValue(example.pricePaid, locale)}</dd>
            </div>
            <div>
              <dt className="inline font-medium">{c.naming}: </dt>
              <dd className="inline">{pendingValue(example.namePermission, locale)}</dd>
            </div>
          </dl>
        ) : null}
        <Link
          href={example.href}
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27] underline underline-offset-4"
          data-cta="niche-case-example"
        >
          {example.linkLabel} <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function NicheCasePage({ niche, locale }: { niche: NicheCaseDefinition; locale: NicheLocale }) {
  const c = copy[locale];
  const publishable = isNichePublishable(niche);
  const examples = resolveNicheExamples(niche, locale);
  const answer = nicheAnswer(niche, locale);
  const prices = nichePriceLines(niche.id, locale);
  const faqs = nicheFaqs(niche, locale);
  const service = niche.service[locale];
  const companion = getNicheCasePath(niche.id, locale === "es" ? "en" : "es");
  const firstExample = examples[0]?.title ?? niche.title[locale];

  return (
    <main className="bg-[#f6f1ea] text-[#101214]" data-niche={niche.id}>
      <StructuredData data={buildNicheCaseStructuredData(niche, locale)} />

      <section className="border-b border-[#ddd4c8] py-12 sm:py-16" data-section="niche-case-hero">
        <Container size="xl">
          <nav aria-label={locale === "es" ? "Migas de pan" : "Breadcrumb"} className="text-sm text-[#5a6066]">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href={c.homePath} className="hover:text-[#9f3c27]">{c.home}</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href={c.hubPath} className="hover:text-[#9f3c27]">{c.hub}</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{niche.title[locale]}</li>
            </ol>
          </nav>
          <p className="mt-8 text-xs font-medium uppercase tracking-[0.16em] text-[#9f3c27]">{niche.eyebrow[locale]}</p>
          <h1 className="mt-4 max-w-4xl font-serif em-display">{niche.title[locale]}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#252a2d]">{niche.audience[locale]}</p>
          <div className="mt-8 max-w-3xl" data-section="niche-case-answer">
            <h2 className="font-serif text-2xl">{answer.question}</h2>
            <p className="mt-3 text-base leading-7 text-[#252a2d]">{answer.text}</p>
          </div>
          <Link href={companion} hrefLang={locale === "es" ? "en-US" : "es-US"} className="mt-6 inline-block text-sm text-[#5a6066] underline underline-offset-4">
            {c.readIn}
          </Link>
        </Container>
      </section>

      {!publishable ? (
        <section className="border-b border-[#ddd4c8] py-6" data-section="niche-case-draft">
          <Container size="xl">
            <p className="text-sm font-medium text-[#9f3c27]">{c.draftTitle}</p>
            <p className="mt-1 text-sm text-[#252a2d]">{c.draftLead}</p>
          </Container>
        </section>
      ) : null}

      <section className="border-b border-[#ddd4c8] py-12 sm:py-16" aria-labelledby="niche-examples-heading" data-section="niche-case-examples">
        <Container size="xl">
          <h2 id="niche-examples-heading" className="font-serif text-4xl leading-tight">{c.examplesHeading}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {examples.map((example) => (
              <ExampleCard key={example.key} example={example} locale={locale} showPending={!publishable} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-[#ddd4c8] py-12 sm:py-16" aria-labelledby="niche-prices-heading" data-section="niche-case-prices">
        <Container size="xl">
          <p className="text-sm font-medium text-[#9f3c27]">{c.pricesEyebrow}</p>
          <h2 id="niche-prices-heading" className="mt-4 max-w-3xl font-serif text-4xl leading-tight">{c.pricesHeading}</h2>
          <dl className="mt-8 grid gap-5 md:grid-cols-2">
            {prices.map((line) => (
              <div key={line.label}>
                <dt className="font-medium">{line.label}</dt>
                <dd className="mt-1 text-sm leading-6 text-[#252a2d]">{line.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-3xl text-sm text-[#5a6066]">{c.pricesNote}</p>
          <Link href={service.href} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27] underline underline-offset-4" data-cta="niche-case-service">
            {service.label} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Container>
      </section>

      <ServiceFaqs heading={c.faqHeading} eyebrow={c.faqEyebrow} faqs={faqs} sectionId="niche-case-faq" />

      <section className="py-12 sm:py-16" data-section="niche-case-contact">
        <Container size="xl">
          <h2 className="font-serif text-4xl leading-tight">{c.contactHeading}</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#252a2d]">{c.contactLead}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={whatsappHref(site.phone.e164, c.whatsappText(firstExample))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
              data-cta="niche-case-whatsapp"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> {c.whatsapp}
            </a>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(niche.title[locale])}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#101214] px-6 text-sm font-medium"
              data-cta="niche-case-email"
            >
              <Mail className="size-4" aria-hidden="true" /> {c.email}
            </a>
          </div>
        </Container>
      </section>
    </main>
  );
}

/**
 * The link a service page shows to its niche case page. Renders nothing until
 * that niche is confirmed, so an unconfirmed draft is never linked from a live page.
 */
export function NicheCaseLink({ niche, locale }: { niche: NicheCaseId; locale: NicheLocale }) {
  const def = NICHE_CASES[niche];
  if (!isNichePublishable(def)) return null;
  const label = locale === "es" ? "Ver ejemplos publicados y precios" : "See published examples and prices";
  return (
    <Container size="xl" className="py-6" data-section="niche-case-link">
      <Link href={getNicheCasePath(niche, locale)} className="inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27] underline underline-offset-4" data-cta="niche-case-link">
        {label}: {def.title[locale]} <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </Container>
  );
}
