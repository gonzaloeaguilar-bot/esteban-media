import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { Container } from "@/components/ui/container";
import { PageUpdated } from "@/components/page-updated";
import { renderFormattedText } from "@/components/formatted-text";
import { ServiceFaqs, ServiceRelated, buildServiceFaqSchema } from "@/components/service-depth";
import { getCityVideoPage } from "@/lib/city-video-pages";
import { whatsappHref } from "@/lib/packages";
import { withPageDate } from "@/lib/page-lastmod";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl, site } from "@/lib/site";

/**
 * Shared renderer for the city pages in lib/city-video-pages.ts (Hialeah ES/EN,
 * Coral Springs, Kendall). Same page grammar as the other city service pages:
 * breadcrumb, answer-first hero with the published price, price table,
 * question-headed sections, FAQs, related services. Copy and prices live in
 * the data file; this file only lays them out.
 */
export function buildCityVideoMetadata(path: string) {
  const page = getCityVideoPage(path);
  const languages = page.twinPath
    ? {
        "en-US": page.locale === "en" ? page.path : page.twinPath,
        "es-US": page.locale === "es" ? page.path : page.twinPath,
        "x-default": page.locale === "en" ? page.path : page.twinPath,
      }
    : undefined;
  return buildPageMetadata({
    title: page.title,
    description: page.description,
    path: page.path,
    locale: page.locale,
    ...(languages ? { languages } : {}),
  });
}

export function CityVideoPage({
  path,
  pageNodes,
}: {
  path: string;
  /** English service pages pass buildServicePageNodes() so their WebPage and BreadcrumbList match every other /services page. */
  pageNodes?: readonly object[];
}) {
  const page = getCityVideoPage(path);
  const es = page.locale === "es";
  const home = es ? "/es" : "/";
  const pageUrl = absoluteUrl(page.path);
  const slug = page.path.split("/").pop() ?? "city";
  const prefix = `city_${slug.replace(/-/g, "_")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...(pageNodes ?? [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: page.h1,
        description: page.description,
        inLanguage: es ? "es-US" : "en-US",
        isPartOf: { "@id": absoluteUrl("/#website") },
        breadcrumb: { "@id": `${pageUrl}#breadcrumbs` },
        mainEntity: { "@id": `${pageUrl}#service` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: es ? "Inicio" : "Home", item: absoluteUrl(home) },
          { "@type": "ListItem", position: 2, name: page.crumbParent.label, item: absoluteUrl(page.crumbParent.href) },
          { "@type": "ListItem", position: 3, name: page.crumb, item: pageUrl },
        ],
      },
      ]),
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: page.title,
        description: page.description,
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: page.areaServed,
        serviceType: page.serviceType,
      },
      buildServiceFaqSchema(pageUrl, page.faqs),
    ],
  };

  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(withPageDate(page.path, jsonLd, pageUrl)) }}
      />
      <section className="border-b border-[#ddd4c8] py-12 sm:py-16 lg:py-20" data-section={`${prefix}_hero`}>
        <Container size="xl">
          <nav aria-label={es ? "Migas de pan" : "Breadcrumbs"} className="mb-8 text-sm text-[#5a6066]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={home} className="hover:text-[#9f3c27]">
                  {es ? "Inicio" : "Home"}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={page.crumbParent.href} className="hover:text-[#9f3c27]">
                  {page.crumbParent.label}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#252a2d]">
                {page.crumb}
              </li>
            </ol>
          </nav>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#5a6066]">{page.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl font-serif em-display">{page.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#252a2d]">{page.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappHref(site.phone.e164, page.whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              data-cta={`${prefix}_whatsapp`}
              data-section={`${prefix}_hero`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              {page.ctaLabel}
            </a>
            <Link
              href={es ? "/es/precios" : "/pricing"}
              data-cta={`${prefix}_pricing`}
              data-section={`${prefix}_hero`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#101214] px-6 text-sm font-medium"
            >
              {es ? "Todos los precios" : "All prices"}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <PageUpdated path={page.path} locale={page.locale} />
        </Container>
      </section>

      <section className="border-b border-[#ddd4c8] py-10 sm:py-12" data-section={`${prefix}_prices`}>
        <Container size="xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[30rem] border-collapse text-left text-sm">
              <caption className="mb-2 text-left text-xs font-medium uppercase tracking-[0.14em] text-[#5a6066]">
                {page.priceTable.caption}
              </caption>
              <thead>
                <tr>
                  {page.priceTable.head.map((h) => (
                    <th key={h} scope="col" className="border-b border-[#ddd4c8] p-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {page.priceTable.rows.map(([name, price, includes]) => (
                  <tr key={name}>
                    <th scope="row" className="border-b border-[#ddd4c8] p-3 font-medium">
                      {name}
                    </th>
                    <td className="border-b border-[#ddd4c8] p-3 align-top whitespace-nowrap">{price}</td>
                    <td className="border-b border-[#ddd4c8] p-3 align-top text-[#252a2d]">{includes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#ddd4c8] py-10 sm:py-12" data-section={`${prefix}_answers`}>
        <Container size="lg">
          <div className="max-w-3xl space-y-12">
            {page.sections.map((s) => (
              <div key={s.id} id={s.id} data-sub-question={s.id}>
                <h2 className="font-serif text-2xl leading-tight sm:text-3xl">{s.question}</h2>
                <p className="mt-3 text-base leading-8 text-[#252a2d]">{renderFormattedText(s.answer)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ServiceFaqs
        heading={es ? "Preguntas rápidas." : "Quick questions."}
        faqs={page.faqs}
        sectionId={`${prefix}_faq`}
        eyebrow={es ? "Antes de escribir" : "Before you message"}
      />
      <ServiceRelated
        heading={page.relatedHeading}
        services={page.related}
        sectionId={`${prefix}_related`}
        linkLabel={es ? "Ver más" : "Read more"}
      />
    </main>
  );
}
