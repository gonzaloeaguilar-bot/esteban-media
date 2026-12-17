import { TravelFeeTable } from "@/components/travel-fee";
import { RetainerAddOns } from "@/components/retainer-add-ons";
import { FilmingAddOns } from "@/components/filming-add-ons";
import { OfferPacks } from "@/components/offer-packs";
import { CompetitorComparison } from "@/components/competitor-comparison";
import { FILMING_RATES, SHORT_FORM, filmingPriceText, usd } from "@/lib/pricing";
import Link from "next/link";

import { ClientReviews } from "@/components/client-reviews";
import { ContactCta } from "@/components/contact-cta";
import { PackagesSection } from "@/components/packages-section";
import { PricingDoors } from "@/components/pricing-doors";
import { PageUpdated } from "@/components/page-updated";
import { PricingAnswer, pricingHubExtraFaq } from "@/components/pricing-answer";
import { Container } from "@/components/ui/container";
import { entityIds } from "@/lib/entity-schema";
import { packagesJsonLd, priceSentence } from "@/lib/packages";
import { pageLastModified } from "@/lib/page-lastmod";
import { absoluteUrl } from "@/lib/site";
import { buildPageMetadata } from "@/lib/site-metadata";
import { SubQuestions } from "@/components/sub-questions";
import { KeepReading } from "@/components/keep-reading";
import { AssistantsSection } from "@/components/assistants-section";

const PATH = "/pricing";

export const metadata = buildPageMetadata({
  // 2026-12-13 (gap #6, vault esteban-50-gaps-2026-12-13): GSC 90 days, 23 impr at
  // pos 5.7 and 1 click. The old title named no price, so a searcher comparing
  // costs had no reason to pick this result. Both figures read from lib/pricing.ts.
  title: `Video Prices: Reels Editing from ${usd(SHORT_FORM.perVideoFrom)}, Filming from ${usd(FILMING_RATES.halfDay)}`,
  description:
    `Esteban Moreno Media publishes its prices: Reels editing from ${usd(SHORT_FORM.perVideoFrom)} a video, filming from ${usd(FILMING_RATES.halfDay)} a half day with raw footage included, and four packages. Bilingual EN/ES.`,
  path: PATH,
  locale: "en",
});

export default function PricingPage() {
  const url = absoluteUrl(PATH);
  const [catalog, packageFaqLd] = packagesJsonLd("en", url, entityIds.business);
  // The hub's own per-hour (and, in Spanish, Latin America) answers render in
  // PricingAnswer; the same strings join the one FAQPage here.
  const faq = {
    ...packageFaqLd,
    mainEntity: [
      ...packageFaqLd.mainEntity,
      ...pricingHubExtraFaq("en").map((q) => ({
        "@type": "Question",
        name: q.question,
        acceptedAnswer: { "@type": "Answer", text: q.answer },
      })),
    ],
  };

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: "Pricing & Packages",
    description:
      "Starting prices for Esteban Moreno Media packages and individual services, plus the three-step quote process.",
    isPartOf: { "@id": absoluteUrl("/#website") },
    ...(pageLastModified(PATH) ? { dateModified: pageLastModified(PATH) } : {}),
    breadcrumb: { "@id": `${url}#breadcrumbs` },
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumbs`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Pricing", item: url },
    ],
  };

  return (
    <main className="bg-em-cream text-em-ink">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([webPage, breadcrumbs, catalog, faq]),
        }}
      />

      <section className="em-hero-short-sec pt-12 pb-2 sm:pt-16">
        <Container size="xl">
          <nav aria-label="Breadcrumbs" className="mb-8 text-sm text-em-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-em-accent-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-em-body">
                Pricing
              </li>
            </ol>
          </nav>

          <h1 className="max-w-3xl text-balance font-serif em-display">
            What it costs to work together
          </h1>
          {/* Short landscape only (pass 3, 2026-12-14): with the phone on its
              side the packages start below the first screen, so the page's
              one action is a jump to them. Hidden at every other size. */}
          <a href="#packages" className="em-hero-short__jump hidden min-h-12 items-center rounded-full bg-em-accent-ink px-6 text-sm font-medium text-white hover:bg-em-accent-ink-hover">
            See the packages
          </a>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-em-body sm:text-lg">
            Editing one video starts {priceSentence("en", "arranque").toLowerCase()}, and a production day at
            your business {priceSentence("en", "presencia-local").toLowerCase()}. Every project gets a written quote.
          </p>
          <PageUpdated path={PATH} locale="en" className="mt-3 text-xs text-em-muted" />
        </Container>
      </section>

      <PricingDoors locale="en" />
      <PackagesSection locale="en" />
      {/* Everything below the packages folds behind one native <details>
          (art direction 2026-12-13: the page was 31.5 phone screens). The
          text stays in the served HTML, so crawlers and answer engines read
          it exactly as before; collapsed is not removed. */}
      <KeepReading id="pricing-detail" className="em-fold" title="Price details, comparisons and answers" destinations="Filming rates, add-ons, travel fees, how we compare and common questions.">
        <Container size="xl">
          <p className="max-w-2xl pt-6 text-base leading-relaxed text-em-body">Filming only, without editing, is {filmingPriceText("en")}. Every package shows a starting price so you know the ballpark before you write to me. The final number depends on how much video you need, whether I film on location, and how fast you need it.</p>
            <p className="mt-3 max-w-2xl text-sm text-em-muted">
              Want a number for your specific project right now? Use the{" "}
              <Link href="/calculator" className="underline hover:text-em-accent-ink">
                budget calculator
              </Link>
              , see{" "}
              <Link href="/services" className="underline hover:text-em-accent-ink">
                every service
              </Link>
              , compare the{" "}
              <Link href="/guides/reels-video-editing-prices-south-florida" className="underline hover:text-em-accent-ink">
                South Florida Reels editing price index
              </Link>
              , or review the{" "}
              <Link
                href="/services/white-label-video-editing-for-agencies"
                className="underline hover:text-em-accent-ink"
              >
                white-label editing terms for agencies
              </Link>
              .
            </p>
        </Container>
        <PricingAnswer locale="en" />
        <SubQuestions page="pricing" locale="en" />
        <FilmingAddOns locale="en" source="pricing_hub" />
        <OfferPacks locale="en" source="pricing_hub" />
        <TravelFeeTable locale="en" />
        <CompetitorComparison locale="en" source="pricing_hub" />
        <RetainerAddOns locale="en" focus="all" source="pricing_hub" />
        <AssistantsSection locale="en" source="pricing_hub" />
      </KeepReading>
      <ClientReviews locale="en" compact />
      {/* One closing (art direction pass 2, 2026-12-13): the contact form
          above already offers WhatsApp, call and email, so the second
          "Ready to start?" block that followed it is gone. */}
      <ContactCta locale="en" />
    </main>
  );
}
