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
import { LATAM_US_ENTRY_ES as c, LATAM_US_ENTRY_PATH } from "@/lib/latam-us-entry-content";
import { whatsappHref } from "@/lib/packages";
import { absoluteUrl, site } from "@/lib/site";

/**
 * Spanish page for Latin American brands entering the US (2026-12-07).
 * Server-rendered: answer, every section and the <details> depth are in the
 * raw HTML. Wording and number rules: lib/latam-us-entry-content.ts.
 */
export function latamUsEntryJsonLd() {
  const pageUrl = absoluteUrl(LATAM_US_ENTRY_PATH);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: c.serviceName,
        description: c.metaDescription,
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: ["Fort Lauderdale", "Broward County", "Miami", "Miami-Dade County"],
        serviceType: "Producción y edición de video para marcas",
        inLanguage: "es-US",
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: c.metaTitle,
        description: c.metaDescription,
        inLanguage: "es-US",
        isPartOf: { "@id": absoluteUrl("/#website") },
        breadcrumb: { "@id": `${pageUrl}#breadcrumbs` },
        mainEntity: { "@id": `${pageUrl}#service` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: c.breadcrumbHome, item: absoluteUrl("/es") },
          { "@type": "ListItem", position: 2, name: c.breadcrumbServices, item: absoluteUrl("/es/servicios") },
          { "@type": "ListItem", position: 3, name: c.crumb, item: pageUrl },
        ],
      },
      buildServiceFaqSchema(pageUrl, c.faqs),
    ],
  };
}

export function LatamUsEntryPage() {
  const jsonLd = latamUsEntryJsonLd();
  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="border-b border-[#ddd4c8] py-12 sm:py-16 lg:py-20" data-section="latam-entry-hero">
        <Container size="xl">
          <nav aria-label="Migas de pan" className="mb-8 text-sm text-[#5a6066]">
            <Link href="/es">{c.breadcrumbHome}</Link> / <Link href="/es/servicios">{c.breadcrumbServices}</Link> /{" "}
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
                  data-cta="latam_entry_whatsapp"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
                >
                  <MessageCircle className="size-4" aria-hidden="true" /> {c.whatsappLabel}
                </a>
                <Link
                  href="#service-inquiry"
                  data-cta="latam_entry_send_first"
                  className="inline-flex min-h-12 items-center rounded-full border border-[#101214] px-6 text-sm font-medium"
                >
                  {c.sendFirstLabel}
                </Link>
              </div>
              <PageUpdated path={LATAM_US_ENTRY_PATH} locale="es" />
            </div>
            <aside className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#9f3c27]">{c.proofEyebrow}</p>
              <h2 className="mt-3 font-serif text-3xl">{c.proofHeading}</h2>
              <p className="mt-4 text-sm leading-6 text-[#252a2d]">{c.proofText}</p>
              <Link
                href={c.proofHref}
                data-cta="latam_entry_proof"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27] underline underline-offset-4"
              >
                {c.proofLabel} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </Container>
      </section>

      <ServiceAnswerFirst service={c.serviceName} locale="es" questionOverride={c.question} answerOverride={c.answer} />

      <ServiceCraft heading={c.needsHeading} cards={c.needs} sectionId="latam-entry-needs" />

      {c.sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="border-b border-[#ddd4c8] py-12 sm:py-16"
          aria-labelledby={`${section.id}-heading`}
          data-section={`latam-entry-${section.id}`}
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
      ))}

      <section
        className="border-b border-[#ddd4c8] py-12 sm:py-16"
        aria-labelledby="latam-entry-plans-heading"
        data-section="latam-entry-plans"
      >
        <Container size="xl">
          <h2 id="latam-entry-plans-heading" className="max-w-3xl font-serif text-3xl sm:text-4xl">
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

      <ServiceDeepDive
        id="latam-entry-depth"
        title={c.deepDiveTitle}
        destinations={c.deepDiveDestinations}
        sections={c.deepDive}
      />

      <ServiceFaqs
        heading={c.faqHeading}
        faqs={c.faqs}
        sectionId="latam-entry-faq"
        collapsible
        eyebrow={c.faqEyebrow}
      />

      <ServiceInquiryRail
        locale="es"
        service={{
          serviceId: "latam_us_entry",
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
        sectionId="latam-entry-related"
        linkLabel={c.relatedLinkLabel}
      />
    </main>
  );
}
