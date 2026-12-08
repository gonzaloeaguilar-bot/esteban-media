import Link from "next/link";

import { renderFormattedText } from "@/components/formatted-text";
import { PageUpdated } from "@/components/page-updated";
import { Container } from "@/components/ui/container";
import { pageLastModified } from "@/lib/page-lastmod";
import {
  PT_FREELANCE_GUIDE_EN_PATH,
  PT_FREELANCE_GUIDE_ES_PATH,
  PT_FREELANCE_GUIDE_PATH,
  ptFreelanceGuide as c,
} from "@/lib/pt-freelance-guide";
import { absoluteUrl, site, socialImage } from "@/lib/site";
import { buildPageMetadata } from "@/lib/site-metadata";

export function buildPtFreelanceGuideMetadata() {
  return buildPageMetadata({
    title: c.metaTitle,
    description: c.metaDescription,
    path: PT_FREELANCE_GUIDE_PATH,
    locale: "pt",
    // Reciprocal with the English and Spanish twins (lib/guides.ts
    // getGuideAlternates adds the same pt-BR entry on their side).
    languages: {
      "en-US": PT_FREELANCE_GUIDE_EN_PATH,
      "es-US": PT_FREELANCE_GUIDE_ES_PATH,
      "pt-BR": PT_FREELANCE_GUIDE_PATH,
      "x-default": PT_FREELANCE_GUIDE_EN_PATH,
    },
  });
}

function structuredData() {
  const pageUrl = absoluteUrl(PT_FREELANCE_GUIDE_PATH);
  const modified = pageLastModified(PT_FREELANCE_GUIDE_PATH);
  const breadcrumbsId = `${pageUrl}#breadcrumbs`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: c.h1,
        description: c.metaDescription,
        inLanguage: "pt-BR",
        isPartOf: { "@id": absoluteUrl("/#website") },
        breadcrumb: { "@id": breadcrumbsId },
        ...(modified ? { dateModified: modified } : {}),
      },
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        url: pageUrl,
        headline: c.h1,
        description: c.metaDescription,
        inLanguage: "pt-BR",
        mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
        ...(modified ? { dateModified: modified } : {}),
        author: { "@id": absoluteUrl("/#business") },
        publisher: { "@id": absoluteUrl("/#business") },
        image: socialImage.url,
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbsId,
        itemListElement: [
          { name: c.breadcrumbHome, item: absoluteUrl("/") },
          { name: c.breadcrumbGuides, item: absoluteUrl("/guides") },
          { name: c.h1, item: pageUrl },
        ].map((entry, index) => ({ "@type": "ListItem", position: index + 1, ...entry })),
      },
    ],
  };
}

const link =
  "font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4";

export function PtFreelanceGuidePage() {
  return (
    <main className="bg-[#f6f1ea] py-10 text-[#101214] sm:py-16" data-page-type="guide">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }}
      />
      <Container size="lg">
        <div className="mx-auto max-w-3xl">
          <nav aria-label={c.breadcrumbLabel} className="mb-7 text-sm text-[#5a6066]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#9f3c27]">{c.breadcrumbHome}</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/guides" className="hover:text-[#9f3c27]">{c.breadcrumbGuides}</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="max-w-72 truncate text-[#252a2d] sm:max-w-none">
                {c.metaTitle}
              </li>
            </ol>
          </nav>

          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9f3c27]">{c.eyebrow}</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">{c.h1}</h1>
          <p className="mt-6 text-lg leading-8 text-[#252a2d]" data-answer-first>
            <strong>{c.answerLabel}</strong> {c.answer}
          </p>
          <PageUpdated path={PT_FREELANCE_GUIDE_PATH} locale="pt" className="mt-4 text-xs text-[#5a6066]" />
          <p className="mt-4 text-sm leading-6 text-[#3f4548]">{c.languageNote}</p>

          <nav aria-label={c.contentsLabel} className="mt-8 rounded-xl border border-[#ddd4c8] bg-[#fbf6ef] p-5">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5a6066]">{c.contentsLabel}</p>
            <ol className="mt-3 space-y-2 text-base">
              {c.sections.map((section, index) => (
                <li key={section.heading}>
                  <a href={`#section-${index + 1}`} className={link}>{section.heading}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-12 space-y-12">
            {c.sections.map((section, index) => (
              <section
                key={section.heading}
                id={`section-${index + 1}`}
                aria-labelledby={`section-${index + 1}-heading`}
                data-section={`pt_freelance_answer_${index + 1}`}
                className="scroll-mt-24"
              >
                <h2 id={`section-${index + 1}-heading`} className="font-serif text-3xl leading-tight sm:text-4xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-8 text-[#252a2d]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{renderFormattedText(paragraph)}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <details className="mt-10 rounded-xl border border-[#ddd4c8] bg-[#fbf6ef] p-5" data-section="pt_freelance_fold">
            <summary className="min-h-11 cursor-pointer font-medium text-[#9f3c27]">{c.fold.summary}</summary>
            <div className="mt-4 space-y-4 text-base leading-7 text-[#252a2d]">
              {c.fold.paragraphs.map((paragraph) => (
                <p key={paragraph}>{renderFormattedText(paragraph)}</p>
              ))}
            </div>
          </details>

          <section className="mt-12" aria-labelledby="pt-next-heading" data-section="pt_freelance_next">
            <h2 id="pt-next-heading" className="font-serif text-3xl leading-tight sm:text-4xl">{c.nextHeading}</h2>
            <p className="mt-4 text-base leading-8 text-[#252a2d]">{c.nextText}</p>
            <ul className="mt-4 space-y-2 text-base">
              <li>
                <a href={`mailto:${site.email}`} data-cta="pt_freelance_email" className={link}>{c.nextEmailLabel}</a>
              </li>
              <li>
                <a href={site.phone.href} data-cta="pt_freelance_phone" className={link}>{c.nextPhoneLabel} {site.phone.display}</a>
              </li>
              <li>
                <Link href="/contact" data-cta="pt_freelance_form" className={link}>{c.nextFormLabel}</Link>
              </li>
            </ul>
            <p className="mt-5 text-base leading-7 text-[#252a2d]">
              <Link href={c.proof.href} data-cta="pt_freelance_proof" className={link}>{c.proof.label}: {c.proof.title}</Link>
              <span className="block text-sm text-[#5a6066]">{c.proof.description}</span>
            </p>
          </section>

          <section className="mt-12" aria-labelledby="pt-versions-heading" data-section="pt_freelance_versions">
            <h2 id="pt-versions-heading" className="font-serif text-2xl leading-tight">{c.versionsHeading}</h2>
            <ul className="mt-3 space-y-2 text-base">
              {c.versions.map((version) => (
                <li key={version.href}>
                  <Link href={version.href} hrefLang={version.lang} data-cta={`pt_freelance_version_${version.lang}`} className={link}>
                    {version.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>
    </main>
  );
}
