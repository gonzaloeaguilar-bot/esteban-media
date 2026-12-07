import Link from "next/link";

import { PageUpdated } from "@/components/page-updated";
import { ThumbnailTool, UploadTool, WordsTool } from "@/components/tool-answer-tools";
import { Container } from "@/components/ui/container";
import { renderFormattedText } from "@/components/formatted-text";
import { entityIds } from "@/lib/entity-schema";
import { pageLastModified } from "@/lib/page-lastmod";
import { absoluteUrl } from "@/lib/site";
import { buildPageMetadata } from "@/lib/site-metadata";
import {
  SAFE_ZONE_FILES,
  TOOL_READ_DATE,
  toolLinksCopy,
  toolPageByPath,
  type ToolCopy,
} from "@/lib/tool-answer-pages";
import { toolApplicationNode } from "@/lib/tool-schema";

function entry(path: string) {
  const found = toolPageByPath(path);
  if (!found) throw new Error(`tool answer page not found: ${path}`);
  return found;
}

export function buildToolMetadata(path: string) {
  const { copy, locale } = entry(path);
  return buildPageMetadata({ title: copy.metaTitle, description: copy.metaDescription, path, locale });
}

function SafeZoneDownloads({ locale }: { locale: "en" | "es" }) {
  const es = locale === "es";
  return (
    <div data-section="tool_safe_zone_downloads" className="grid gap-5 sm:grid-cols-3">
      {SAFE_ZONE_FILES.map((f) => (
        <figure key={f.id} className="rounded-2xl border border-[#ddd4c8] bg-[#fbf6ef] p-4">
          <div className="rounded-xl bg-[#46596e] p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={f.file}
              width={1080}
              height={1920}
              loading="lazy"
              alt={
                es
                  ? `Plantilla de zona segura de ${f.platform} de 1080 x 1920 píxeles: bandas rojas arriba, abajo y a los lados, con el centro libre para subtítulos y caras`
                  : `${f.platform} safe zone overlay, 1080 x 1920 pixels: red bands at the top, bottom and sides with a clear centre for captions and faces`
              }
              className="mx-auto h-auto w-full max-w-[220px]"
            />
          </div>
          <figcaption className="mt-3 text-sm text-[#252a2d]">
            <span className="block font-medium">{f.platform}</span>
            <a
              href={f.file}
              download
              data-cta={`download-safe-zone-${f.id}`}
              className="mt-2 inline-flex min-h-11 items-center font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4"
            >
              {es ? "Descargar PNG (1080 x 1920)" : "Download PNG (1080 x 1920)"}
            </a>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function jsonLd(path: string, copy: ToolCopy, locale: "en" | "es", kind: string) {
  const url = absoluteUrl(path);
  const modified = pageLastModified(path);
  const webPage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: copy.h1,
    description: copy.metaDescription,
    inLanguage: locale === "es" ? "es-US" : "en-US",
    isPartOf: { "@id": absoluteUrl("/#website") },
    publisher: { "@id": entityIds.business },
    ...(kind === "words" || kind === "upload" || kind === "thumbnail"
      ? { mainEntity: toolApplicationNode({ path, name: copy.h1, description: copy.metaDescription, locale }) }
      : {}),
    ...(modified ? { dateModified: modified } : {}),
  };
  const faq = {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: copy.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return { "@context": "https://schema.org", "@graph": [webPage, faq] };
}

export function ToolAnswerPage({ path }: { path: string }) {
  const { page, copy, locale } = entry(path);
  const es = locale === "es";
  const home = es ? "/es" : "/";
  const tool =
    page.kind === "words" ? <WordsTool locale={locale} />
    : page.kind === "upload" ? <UploadTool locale={locale} />
    : page.kind === "thumbnail" ? <ThumbnailTool locale={locale} />
    : <SafeZoneDownloads locale={locale} />;

  return (
    <main className="bg-[#f6f1ea] py-10 text-[#101214] sm:py-16" data-page-type="tool">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(path, copy, locale, page.kind)) }}
      />
      <Container size="lg">
        <div className="mx-auto max-w-3xl">
          <nav aria-label={es ? "Navegación de migas de pan" : "Breadcrumbs"} className="mb-7 text-sm text-[#5a6066]">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href={home} className="hover:text-[#9f3c27]">{es ? "Inicio" : "Home"}</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#252a2d]">{copy.breadcrumb}</li>
            </ol>
          </nav>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9f3c27]">{copy.eyebrow}</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">{copy.h1}</h1>
          <p className="mt-6 text-lg leading-8 text-[#252a2d]" data-answer-first>{copy.answer}</p>
          <PageUpdated path={path} locale={locale} className="mt-4 text-xs text-[#5a6066]" />

          <section className="mt-10" aria-labelledby="tool-heading" data-section="tool">
            <h2 id="tool-heading" className="font-serif text-3xl leading-tight sm:text-4xl">{copy.toolHeading}</h2>
            <div className="mt-5">{tool}</div>
          </section>

          <div className="mt-14 space-y-12">
            {copy.sections.map((s, i) => (
              <section key={s.heading} id={`section-${i + 1}`} aria-labelledby={`section-${i + 1}-h`} data-section={`answer_${i + 1}`}>
                <h2 id={`section-${i + 1}-h`} className="font-serif text-3xl leading-tight sm:text-4xl">{s.heading}</h2>
                <div className="mt-4 space-y-4 text-base leading-8 text-[#252a2d]">
                  {s.paragraphs.map((p) => (<p key={p}>{renderFormattedText(p)}</p>))}
                </div>
                {s.table ? (
                  <div className="mt-6 overflow-x-auto rounded-xl border border-[#ddd4c8] bg-[#fbf6ef]">
                    <table className="w-full min-w-[28rem] border-collapse text-left text-sm leading-6 sm:text-base">
                      <caption className="px-4 pt-4 text-left text-xs font-medium uppercase tracking-[0.14em] text-[#5a6066]">{s.table.caption}</caption>
                      <thead>
                        <tr>{s.table.headers.map((h) => (<th key={h} scope="col" className="border-b border-[#ddd4c8] px-4 py-3 font-medium">{h}</th>))}</tr>
                      </thead>
                      <tbody>
                        {s.table.rows.map((row) => (
                          <tr key={row.join("|")}>
                            {row.map((cell, ci) => ci === 0
                              ? (<th key={cell} scope="row" className="border-b border-[#ddd4c8] px-4 py-3 align-top font-medium">{cell}</th>)
                              : (<td key={`${ci}-${cell}`} className="border-b border-[#ddd4c8] px-4 py-3 align-top">{cell}</td>))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
              </section>
            ))}
          </div>

          <details className="mt-10 rounded-xl border border-[#ddd4c8] bg-[#fbf6ef] p-5" data-section="fold">
            <summary className="min-h-11 cursor-pointer font-medium text-[#9f3c27]">{copy.fold.summary}</summary>
            <div className="mt-4 space-y-4 text-base leading-7 text-[#252a2d]">
              {copy.fold.paragraphs.map((p) => (<p key={p}>{renderFormattedText(p)}</p>))}
            </div>
          </details>

          <section className="mt-12" aria-labelledby="faq-h" data-section="faq">
            <h2 id="faq-h" className="font-serif text-3xl leading-tight sm:text-4xl">{copy.faqHeading}</h2>
            <dl className="mt-5 space-y-5">
              {copy.faqs.map((f) => (
                <div key={f.question}>
                  <dt className="font-medium text-[#101214]">{f.question}</dt>
                  <dd className="mt-1 text-base leading-7 text-[#252a2d]">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          {copy.sources.length ? (
            <section className="mt-12" aria-labelledby="src-h" data-section="sources">
              <h2 id="src-h" className="font-serif text-2xl leading-tight">{copy.sourcesHeading}</h2>
              <ul className="mt-3 space-y-2 text-base">
                {copy.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4">{s.label}</a>
                    <span className="text-[#5a6066]"> ({copy.readLabel} {TOOL_READ_DATE})</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="mt-12" aria-labelledby="rel-h" data-section="related">
            <h2 id="rel-h" className="font-serif text-2xl leading-tight">{copy.relatedHeading}</h2>
            <ul className="mt-3 space-y-2 text-base">
              {copy.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4">{r.label}</Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>
    </main>
  );
}

/** Inbound block: free tools offered from a guide or service page. */
export function ToolLinks({
  links,
  locale,
}: {
  links: readonly { en: { href: string; label: string }; es: { href: string; label: string } }[];
  locale: "en" | "es";
}) {
  if (!links.length) return null;
  const c = toolLinksCopy[locale];
  return (
    <section className="mt-8 max-w-3xl rounded-xl border border-[#ddd4c8] bg-[#fbf6ef] p-5" data-section="free_tools" aria-label={c.heading}>
      <h2 className="font-serif text-2xl leading-tight">{c.heading}</h2>
      <p className="mt-2 text-base text-[#252a2d]">{c.lead}</p>
      <ul className="mt-3 space-y-2 text-base">
        {links.map((l) => (
          <li key={l[locale].href}>
            <Link href={l[locale].href} className="font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4">{l[locale].label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
