import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { Container } from "@/components/ui/container";
import { PageUpdated } from "@/components/page-updated";
import {
  ServiceAnswerFirst,
  ServiceCraft,
  ServiceDeepDive,
  ServiceFaqs,
  ServiceInquiryRail,
  ServiceRelated,
  buildServiceFaqSchema,
} from "@/components/service-depth";
import {
  MONTHLY_PARTNER_EN,
  MONTHLY_PARTNER_ES,
  MONTHLY_PARTNER_PATHS,
} from "@/lib/monthly-video-partner-content";
import { whatsappHref } from "@/lib/packages";
import { absoluteUrl, site } from "@/lib/site";

/**
 * Monthly video partner for companies, EN + ES twin (2026-12-03).
 * Server-rendered: the answer, every section and the <details> depth are in the
 * raw HTML. Wording and number rules: lib/monthly-video-partner-content.ts.
 */
export function monthlyPartnerJsonLd(locale: "en" | "es") {
  const c = locale === "es" ? MONTHLY_PARTNER_ES : MONTHLY_PARTNER_EN;
  const path = MONTHLY_PARTNER_PATHS[locale];
  const pageUrl = absoluteUrl(path);
  const home = locale === "es" ? "/es" : "/";
  const services = locale === "es" ? "/es/servicios" : "/services";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: c.serviceName,
        description: c.metaDescription,
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: ["Fort Lauderdale", "Broward County", "Miami", "South Florida"],
        serviceType: locale === "es" ? "Producción de video mensual para empresas" : "Monthly video production for companies",
        inLanguage: locale === "es" ? "es-US" : "en-US",
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: c.metaTitle,
        description: c.metaDescription,
        inLanguage: locale === "es" ? "es-US" : "en-US",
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

export function MonthlyPartnerPage({ locale, jsonLd }: { locale: "en" | "es"; jsonLd: object }) {
  const c = locale === "es" ? MONTHLY_PARTNER_ES : MONTHLY_PARTNER_EN;
  const path = MONTHLY_PARTNER_PATHS[locale];
  const home = locale === "es" ? "/es" : "/";
  const services = locale === "es" ? "/es/servicios" : "/services";
  const [agreement, start] = c.sections;

  const renderSection = (section: (typeof c.sections)[number]) => (
    <section
      key={section.id}
      id={section.id}
      className="border-b border-[#ddd4c8] py-12 sm:py-16"
      aria-labelledby={`${section.id}-heading`}
      data-section={`monthly-partner-${section.id}`}
    >
      <Container size="lg">
        <h2 id={`${section.id}-heading`} className="max-w-3xl font-serif text-3xl sm:text-4xl">
          {section.question}
        </h2>
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mt-5 max-w-3xl text-base leading-8 text-[#252a2d]">
            {paragraph}
          </p>
        ))}
      </Container>
    </section>
  );

  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="border-b border-[#ddd4c8] py-12 sm:py-16 lg:py-20" data-section="monthly-partner-hero">
        <Container size="xl">
          <nav aria-label={locale === "es" ? "Migas de pan" : "Breadcrumbs"} className="mb-8 text-sm text-[#5a6066]">
            <Link href={home}>{c.breadcrumbHome}</Link> / <Link href={services}>{c.breadcrumbServices}</Link> /{" "}
            <span aria-current="page">{c.crumb}</span>
          </nav>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-start">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#5a6066]">{c.eyebrow}</p>
              <h1 className="mt-4 max-w-4xl font-serif em-display">{c.h1}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#252a2d]" data-answer-first>
                {c.lead}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappHref(site.phone.e164, c.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="monthly_partner_whatsapp"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
                >
                  <MessageCircle className="size-4" aria-hidden="true" /> {c.whatsappLabel}
                </a>
                <Link
                  href="#service-inquiry"
                  data-cta="monthly_partner_send_first"
                  className="inline-flex min-h-12 items-center rounded-full border border-[#101214] px-6 text-sm font-medium"
                >
                  {c.sendFirstLabel}
                </Link>
              </div>
              <PageUpdated path={path} locale={locale} />
            </div>
            <aside className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#9f3c27]">{c.proofEyebrow}</p>
              <h2 className="mt-3 font-serif text-3xl">{c.proofHeading}</h2>
              <p className="mt-4 text-sm leading-6 text-[#252a2d]">{c.proofText}</p>
              <Link
                href={c.proofHref}
                data-cta="monthly_partner_proof"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27] underline underline-offset-4"
              >
                {c.proofLabel} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </Container>
      </section>

      <ServiceAnswerFirst service={c.serviceName} locale={locale} questionOverride={c.question} answerOverride={c.answer} />

      <section
        className="border-b border-[#ddd4c8] py-12 sm:py-16"
        aria-labelledby="monthly-partner-audience-heading"
        data-section="monthly-partner-audience"
      >
        <Container size="xl">
          <h2 id="monthly-partner-audience-heading" className="max-w-3xl font-serif text-3xl sm:text-4xl">
            {c.audienceHeading}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-[#252a2d]">{c.audienceIntro}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {c.audience.map((item) => (
              <li key={item.href} className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-5">
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#252a2d]">{item.detail}</p>
                <Link
                  href={item.href}
                  data-cta="monthly_partner_audience_link"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#9f3c27] underline underline-offset-4"
                >
                  {item.linkLabel} <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ServiceCraft heading={c.monthHeading} cards={c.monthCards} sectionId="monthly-partner-month" />

      <section
        className="border-b border-[#ddd4c8] py-12 sm:py-16"
        aria-labelledby="monthly-partner-plans-heading"
        data-section="monthly-partner-plans"
      >
        <Container size="xl">
          <h2 id="monthly-partner-plans-heading" className="max-w-3xl font-serif text-3xl sm:text-4xl">
            {c.plansHeading}
          </h2>
          <dl className="mt-8 divide-y divide-[#ddd4c8] rounded-lg border border-[#ddd4c8] bg-[#fbf6ef]">
            {c.plans.map((plan) => (
              <div key={plan.label} className="grid gap-1 p-5 md:grid-cols-[1fr_1.2fr] md:gap-6">
                <div>
                  <dt className="font-serif text-xl">{plan.label}</dt>
                  <dd className="mt-1 text-base font-medium text-[#9f3c27]">{plan.price}</dd>
                </div>
                <dd className="text-sm leading-7 text-[#252a2d]">{plan.detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-[#3f4548]">{c.plansNote}</p>
        </Container>
      </section>

      {renderSection(agreement)}
      {renderSection(start)}

      <ServiceDeepDive
        id="monthly-partner-depth"
        title={c.deepDiveTitle}
        destinations={c.deepDiveDestinations}
        sections={c.deepDive}
      />

      <ServiceFaqs
        heading={c.faqHeading}
        faqs={c.faqs}
        sectionId="monthly-partner-faq"
        collapsible
        eyebrow={c.faqEyebrow}
      />

      <ServiceInquiryRail
        locale={locale}
        service={{
          serviceId: "monthly_video_partner",
          serviceName: c.inquiry.serviceName,
          goalPrompt: c.inquiry.goalPrompt,
          assetPrompt: c.inquiry.assetPrompt,
          proofHref: c.proofHref,
          proofLabel: c.inquiry.proofLabel,
        }}
      />

      <ServiceRelated
        heading={c.relatedHeading}
        services={c.related}
        sectionId="monthly-partner-related"
        linkLabel={c.relatedLinkLabel}
      />
    </main>
  );
}
