import Link from "next/link";

import { CompetitorComparison } from "@/components/competitor-comparison";
import { Container } from "@/components/ui/container";
import { PageUpdated } from "@/components/page-updated";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl } from "@/lib/site";
import {
  VIDEOGRAPHER_COST_CHECK_HEADING,
  VIDEOGRAPHER_COST_DESCRIPTION,
  VIDEOGRAPHER_COST_LEAD,
  VIDEOGRAPHER_COST_MARKET_TABLE,
  VIDEOGRAPHER_COST_PATH,
  VIDEOGRAPHER_COST_SECTIONS,
  VIDEOGRAPHER_COST_SOURCES,
  VIDEOGRAPHER_COST_TABLE,
  VIDEOGRAPHER_COST_TITLE,
} from "@/lib/videographer-cost-guide";

export const metadata = buildPageMetadata({
  title: VIDEOGRAPHER_COST_TITLE,
  description: VIDEOGRAPHER_COST_DESCRIPTION,
  path: VIDEOGRAPHER_COST_PATH,
  locale: "en",
});

function Table({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  return (
    <div className="mt-5 overflow-x-auto">
      <table className="w-full min-w-[30rem] border-collapse text-left text-sm">
        <caption className="mb-2 text-left text-xs font-medium uppercase tracking-[0.14em] text-[#5a6066]">{caption}</caption>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={`${h}-${i}`} scope="col" className="border-b border-[#ddd4c8] p-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) =>
                i === 0 ? (
                  <th key={`${r[0]}-${i}`} scope="row" className="border-b border-[#ddd4c8] p-3 font-medium">
                    {c}
                  </th>
                ) : (
                  <td key={`${r[0]}-${i}`} className="border-b border-[#ddd4c8] p-3 align-top text-[#252a2d]">
                    {c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function VideographerCostGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": absoluteUrl(`${VIDEOGRAPHER_COST_PATH}#webpage`),
        url: absoluteUrl(VIDEOGRAPHER_COST_PATH),
        name: VIDEOGRAPHER_COST_TITLE,
        description: VIDEOGRAPHER_COST_DESCRIPTION,
        inLanguage: "en-US",
        isPartOf: { "@id": absoluteUrl("/#website") },
        breadcrumb: { "@id": absoluteUrl(`${VIDEOGRAPHER_COST_PATH}#breadcrumbs`) },
      },
      {
        "@type": "BreadcrumbList",
        "@id": absoluteUrl(`${VIDEOGRAPHER_COST_PATH}#breadcrumbs`),
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Guides", item: absoluteUrl("/guides") },
          { "@type": "ListItem", position: 3, name: VIDEOGRAPHER_COST_TITLE, item: absoluteUrl(VIDEOGRAPHER_COST_PATH) },
        ],
      },
    ],
  };

  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="border-b border-[#ddd4c8] py-12 sm:py-16 lg:py-20">
        <Container size="xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9f3c27]">Videographer prices / Miami and South Florida</p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">How much does a videographer cost in Miami and South Florida?</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#252a2d]">{VIDEOGRAPHER_COST_LEAD}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              data-cta="videographer_cost_guide_quote"
              data-section="videographer_cost_guide"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
            >
              Ask for a written quote
            </Link>
            <Link
              href="/services/videographer-miami"
              className="inline-flex min-h-12 items-center rounded-full border border-[#101214] px-6 text-sm font-medium"
            >
              Videographer in Miami
            </Link>
          </div>
          <PageUpdated path={VIDEOGRAPHER_COST_PATH} locale="en" />
        </Container>
      </section>

      <section className="py-10 sm:py-12" data-section="videographer-cost-sections">
        <Container size="xl">
          <div className="mx-auto max-w-3xl space-y-12">
            {VIDEOGRAPHER_COST_SECTIONS.map((s) => (
              <div key={s.id} data-sub-question={s.id}>
                <h2 className="font-serif text-2xl leading-tight sm:text-3xl">{s.question}</h2>
                <p className="mt-3 text-base leading-8 text-[#252a2d]">{s.answer}</p>
                {s.table === "day-rate" ? <Table {...VIDEOGRAPHER_COST_TABLE} head={VIDEOGRAPHER_COST_TABLE.head} rows={VIDEOGRAPHER_COST_TABLE.rows} /> : null}
                {s.table === "price-check" ? (
                  <div className="-mx-4 mt-5 sm:mx-0">
                    <CompetitorComparison locale="en" source="videographer_cost_guide" groups={["events", "editing"]} heading={VIDEOGRAPHER_COST_CHECK_HEADING.en} />
                  </div>
                ) : null}
                {s.table === "market" ? (
                  <>
                    <Table {...VIDEOGRAPHER_COST_MARKET_TABLE} head={VIDEOGRAPHER_COST_MARKET_TABLE.head} rows={VIDEOGRAPHER_COST_MARKET_TABLE.rows} />
                    <p className="mt-3 text-sm text-[#5a6066]">
                      Sources, read 2026-12-09:{" "}
                      {Object.values(VIDEOGRAPHER_COST_SOURCES).map((src, i) => (
                        <span key={src.href}>
                          {i > 0 ? "; " : ""}
                          <a
                            href={src.href}
                            rel="noopener noreferrer"
                            target="_blank"
                            className="font-medium text-[#9f3c27] underline underline-offset-4 hover:text-[#101214]"
                          >
                            {src.label}
                          </a>
                        </span>
                      ))}
                      .
                    </p>
                  </>
                ) : null}
              </div>
            ))}
          </div>
          <p className="mx-auto mt-12 max-w-3xl text-sm leading-7 text-[#3f4548]">
            Full price list: <Link className="underline underline-offset-4" href="/pricing">pricing</Link>. Spanish version of this guide:{" "}
            <Link className="underline underline-offset-4" href="/es/cuanto-cobra-un-videografo-en-miami" hrefLang="es">
              Cuánto cobra un videógrafo en Miami
            </Link>
            .
          </p>
        </Container>
      </section>
    </main>
  );
}
