import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, MapPin } from "lucide-react";

import { PriceSheet } from "@/components/price-sheet";
import { NearMeAnswer } from "@/components/near-me-answer";
import type { NearMeAnswerContent } from "@/lib/near-me-answers";
import {
  ServiceCraft,
  ServiceFaqs,
  ServiceAnswerFirst,
  ServiceInquiryRail,
  ServiceRelated,
  buildServiceFaqSchema,
  buildServicePageNodes,
  type CraftCard,
  type RelatedService,
  type ServiceFaq,
  type ServiceInquiry,
} from "@/components/service-depth";
import { Container } from "@/components/ui/container";
import { ContactCta } from "@/components/contact-cta";
import { KeepReading } from "@/components/keep-reading";
import { absoluteUrl } from "@/lib/site";
import { PACKAGE_PRICES, REAL_ESTATE_PLANS, usd } from "@/lib/pricing";
import { NicheAnswers } from "@/components/niche-answers";
import { OwnerFactAnswers } from "@/components/owner-fact-answers";
import { PriorityLinks } from "@/components/priority-links";
import { PublishedProjectProof, resolvePublishedProjectProof } from "@/components/published-project-proof";
import { ServiceDecisionRail, type ServiceDecisionRailContent } from "@/components/service-decision-rail";
import { ServiceProofRail, type ServiceProofRailContent } from "@/components/service-proof-rail";
import { withNicheService } from "@/lib/niche-answers";
import { ClientReviews } from "@/components/client-reviews";
import { renderFormattedText } from "@/components/formatted-text";

export type GeoServicePageContent = {
  path: string;
  eyebrow: string;
  title: string;
  description: string;
  /** Optional answer-first hero paragraph (2026-12-13); falls back to description. */
  lead?: string;
  locationLabel: string;
  proofTitle: string;
  proofText: string;
  proofHref: string;
  proofLabel: string;
  primaryCta: string;
  /** An allowlisted contact-form source, kept out of public claims and URLs beyond the owned contact path. */
  contactSource?: string;
  secondaryHref: string;
  secondaryLabel: string;
  /**
   * Optional link to the Spanish twin, shown under the hero buttons. 2026-12-12:
   * the Spanish query "editor de reels fort lauderdale" (66 impr, pos 9.3) lands on
   * the English Fort Lauderdale page while its Spanish twin sits at pos 63, so the
   * person who searched in Spanish gets a one-tap way to the page in their language.
   */
  spanishVersion?: { href: string; label: string };
  /**
   * Optional source-linked local proof at the first decision point. The page
   * can surface a public profile without asserting a rating or review count
   * that may change between site releases.
   */
  localProof?: {
    href: string;
    label: string;
  };
  serviceName: string;
  serviceDescription: string;
  serviceType: string;
  areaServed: string;
  craftHeading: string;
  /** H2 over the depth section; must differ from craftHeading (no duplicate H2s). */
  depthHeading?: string;
  /** Noun phrase for the answer-first question; defaults to serviceType. */
  answerService?: string;
  /**
   * Page-specific "In short" answer. The generic answer is the same
   * paragraph on every service page; a page whose work differs in kind
   * states its own answer here instead.
   */
  answerFirst?: string;
  /** Fold the answer after its first two sentences into a native "Read more" (art pass 4). */
  answerFold?: boolean;
  /** Question-shaped H2 for the answer-first block; defaults to the generated one. */
  answerQuestion?: string;
  /**
   * H2 over the price sheet. Round 6 (2026-10-14): the old default lower-cased
   * the SEO name into "How much does reels editor fort lauderdale cost?" on all
   * five pages, the flagship included. Write the buyer's sentence instead.
   */
  pricingQuestion: string;
  craft: readonly CraftCard[];
  /**
   * Citable depth: 100-180 words under a question-shaped heading.
   *
   * The craft cards above are ~50 words each, which reads fine and is too thin
   * to be a citable unit — measured 2026-10-06 with scripts/dual-audience-gate.mjs,
   * every English service page scored ZERO sections in the 100-180 band while
   * the Spanish equivalents scored three. Optional, so a page without published
   * source material stays honest rather than padded.
   */
  depth?: readonly { question: string; body: string }[];
  faqHeading: string;
  faqs: readonly ServiceFaq[];
  relatedHeading: string;
  related: readonly RelatedService[];
  inquiry: ServiceInquiry;
  /** A specific choice comes before explanatory depth for AI/search arrivals. */
  decisionRail?: ServiceDecisionRailContent;
  /** Relevant published work, deliberately capped to keep the page decisive. */
  proofRail?: ServiceProofRailContent;
  /** Short "Where Esteban has filmed or edited for" line naming real places from portfolio/case studies */
  venueLine?: string;
  /** Optional "… near me" answer (lib/near-me-answers.ts), rendered right after the answer-first block. */
  nearMe?: NearMeAnswerContent;
};

export function buildGeoServiceSchema(content: GeoServicePageContent) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildServiceFaqSchema(absoluteUrl(content.path), content.faqs),
      ...buildServicePageNodes({
        path: content.path,
        name: content.serviceName,
        description: content.serviceDescription,
        crumb: content.serviceName,
      }),
      {
        "@type": "Service",
        "@id": absoluteUrl(`${content.path}#service`),
        name: content.serviceName,
        description: content.serviceDescription,
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: content.areaServed,
        serviceType: content.serviceType,
      },
    ],
  };
}

export function GeoServicePage({
  content,
  showcase,
  foldDetail = false,
}: {
  content: GeoServicePageContent;
  /**
   * Opt-in (2026-12-13): fold the answer sections between the reviews and the
   * contact block behind one native <details>. The text stays in the served
   * HTML for crawlers; only the phone scroll gets shorter. Pages that do not
   * pass it render exactly as before.
   */
  foldDetail?: boolean;
  /**
   * Optional proof strip rendered under the scope section, above the FAQ.
   *
   * Additive and opt-in: a page that does not pass a showcase renders exactly
   * what it rendered before. Used here for the real-estate reel shelf, which
   * belongs beside the craft copy it demonstrates rather than as a bolt-on
   * after the page has already asked the visitor to leave.
   */
  showcase?: ReactNode;
}) {
  const isRealEstate = content.path.includes("real-estate");
  const video = PACKAGE_PRICES.arranque;
  const startingVideo = video.kind === "from" ? video.amount : 0;
  const startingPlan = Math.min(...REAL_ESTATE_PLANS.map((plan) => plan.price));
  const jsonLd = withNicheService(content.path, buildGeoServiceSchema(content), content.serviceName);
  const publishedProof = resolvePublishedProjectProof({
    href: content.proofHref,
    title: content.proofTitle,
    description: content.proofText,
    eyebrow: "Published project",
    linkLabel: content.proofLabel,
  });

  const detail = (
    <>
      <OwnerFactAnswers path={content.path} />

      <ServiceCraft
        heading={content.craftHeading}
        cards={content.craft}
        sectionId={`${content.path.split("/").pop()}-craft`}
      />
      {content.depth && content.depth.length > 0 ? (
        <section
          className="border-b border-em-line py-12 sm:py-16 lg:py-20"
          data-section="service-depth"
        >
          <Container size="xl">
            <div className="mx-auto max-w-4xl space-y-10">
              <div className="border-b border-em-line pb-6">
                <p className="text-sm font-medium text-em-accent-ink">
                  Scope and technical criteria
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
                  {content.depthHeading ?? `${content.serviceName}: questions to settle first.`}
                </h2>
              </div>
              {content.depth.map((entry) => (
                <article key={entry.question} className="space-y-4">
                  <h3 className="font-serif text-2xl sm:text-3xl">{entry.question}</h3>
                  <p className="text-base leading-8 text-em-body">{entry.body}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {showcase}

      <ServiceFaqs heading={content.faqHeading} faqs={content.faqs} />
      <ServiceRelated heading={content.relatedHeading} services={content.related} />
      <NicheAnswers path={content.path} fact={content.description} />
      <PriorityLinks path={content.path} locale="en" />
    </>
  );

  return (
    <main className="bg-em-cream text-em-ink">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="em-hero-short-sec border-b border-em-line py-8 sm:py-16 lg:py-20">
        <Container size="xl">
          <nav aria-label="Breadcrumbs" className="mb-5 sm:mb-8 text-sm text-em-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-em-accent-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/services" className="hover:text-em-accent-ink">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-em-body">
                {content.serviceName}
              </li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1fr_.76fr] lg:items-center">
            <div className="em-hero-short">
              <p className="em-season-eyebrow text-sm font-medium text-em-accent-ink">
                {content.eyebrow}
              </p>
              <h1 className="mt-4 max-w-4xl font-serif em-display">
                {content.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-em-body">
                {content.lead ?? content.description}
              </p>
              <div className="em-hero-short__actions mt-8 flex flex-wrap gap-3">
                <Link
                  href={content.contactSource ? `/contact?source=${encodeURIComponent(content.contactSource)}` : "/contact"}
                  data-cta={`geo_service_contact_${content.path.split("/").pop()}`}
                  // Art pass 5 (2026-12-14): the sticky bar carries this same
                  // label, so it stays down while this button is on screen.
                  data-em-sticky-twin=""
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-em-accent-ink px-6 text-sm font-medium text-white hover:bg-em-accent-ink-hover"
                >
                  {content.primaryCta}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href={content.secondaryHref}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-em-ink px-6 text-sm font-medium hover:bg-em-ink hover:text-em-cream"
                >
                  {content.secondaryLabel}
                </Link>
              </div>
              {content.spanishVersion ? (
                <p className="mt-4 text-sm text-em-body" lang="es">
                  <Link
                    href={content.spanishVersion.href}
                    hrefLang="es-US"
                    data-cta={`geo_service_spanish_version_${content.path.split("/").pop()}`}
                    className="inline-flex min-h-11 items-center gap-2 font-medium text-em-accent-ink underline decoration-em-accent-bright underline-offset-4 hover:text-em-accent-ink"
                  >
                    {content.spanishVersion.label}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </p>
              ) : null}
              {content.localProof ? (
                <a
                  href={content.localProof.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta={`geo_service_local_proof_${content.path.split("/").pop()}`}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-em-accent-ink underline decoration-em-accent-bright underline-offset-4 hover:text-em-accent-ink"
                >
                  {content.localProof.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              ) : null}
              <p className="mt-5 text-sm leading-6 text-em-body" data-section="service-price-line">
                <span className="font-medium">
                  From {usd(startingVideo)} per video
                  {isRealEstate ? `, monthly plans from ${usd(startingPlan)}` : ""}.
                </span>{" "}
                <a
                  href="#service-pricing"
                  className="inline-flex min-h-11 items-center font-medium text-em-accent-ink underline decoration-em-accent-bright underline-offset-4"
                >
                  All starting prices
                </a>
              </p>
            </div>

            {publishedProof ? (
              <PublishedProjectProof proof={publishedProof} />
            ) : (
              <aside className="rounded-lg border border-em-line bg-em-card p-6">
                <MapPin className="size-8 text-em-accent-bright" aria-hidden="true" />
                <h2 className="mt-5 font-serif text-3xl">{content.proofTitle}</h2>
                <p className="mt-4 text-sm leading-6 text-em-body">
                  {content.proofText}
                </p>
                <Link
                  href={content.proofHref}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-em-accent-ink underline decoration-em-accent-bright underline-offset-4 hover:text-em-accent-ink"
                >
                  {content.proofLabel}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </aside>
            )}
          </div>
        </Container>
      </section>

      {content.decisionRail ? <ServiceDecisionRail content={content.decisionRail} /> : null}
      {content.proofRail ? <ServiceProofRail content={content.proofRail} /> : null}

      <section className="scroll-mt-24 border-b border-em-line py-8" id="service-pricing" data-section="service-pricing">
        <Container size="xl">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-serif text-2xl sm:text-3xl">
              {content.pricingQuestion}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-em-body">
              Starting prices for every package, read from the same figures
              published on the pricing page. Final cost is always a scoped
              quote.
            </p>
            <div className="mt-4">
              <PriceSheet
                locale="en"
                showPlans={content.path.includes("real-estate")}
                section="geo_service_page"
              />
            </div>
          </div>
        </Container>
      </section>

      <ServiceAnswerFirst service={content.answerService ?? content.serviceType} answerOverride={content.answerFirst} questionOverride={content.answerQuestion} foldAfterLead={content.answerFold} />
      {content.nearMe ? <NearMeAnswer content={content.nearMe} /> : null}
      <ClientReviews locale="en" compact />
      {content.venueLine ? (
        <section className="border-b border-em-line bg-em-card py-6" data-section="service-venues">
          <Container size="xl">
            <p className="mx-auto max-w-4xl text-sm leading-6 text-em-body">
              <span className="font-semibold text-em-ink">Where Esteban has filmed or edited for:</span>{" "}
              {renderFormattedText(content.venueLine)}
            </p>
          </Container>
        </section>
      ) : null}
      {foldDetail ? (
        <KeepReading id="service-detail" className="em-fold" title="How it works, questions and related services" destinations="Scope, examples, comparisons, common questions and related services.">
          {detail}
        </KeepReading>
      ) : detail}
      <ContactCta locale="en" />
      {/* The page ends on the human close: the quote rail renders last, so
          no answer block, directory or second contact pitch follows it. */}
      <ServiceInquiryRail service={content.inquiry} narrow folded />
      <GeoServiceStickyCta content={content} />
    </main>
  );
}


function GeoServiceStickyCta({ content }: { content: GeoServicePageContent }) {
  return (
    // Art pass 5 (2026-12-14): one bottom bar, shown only once the hero's own
    // button (same label, data-em-sticky-twin) has left the screen, so the
    // first screen never shows the action twice. It starts hidden in the
    // served HTML; components/app-nav.tsx reveals it. Bottom padding clears
    // the home indicator and Safari's floating toolbar.
    <div data-em-sticky-cta data-em-sticky-hidden="" className="fixed bottom-0 left-0 right-0 z-40 border-t border-em-line bg-em-cream/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] backdrop-blur sm:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-2">
        <Link
          href="/contact"
          data-cta={`geo_service_sticky_${content.path.split("/").pop()}`}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-em-accent-ink px-4 text-sm font-semibold text-white"
        >
          {content.primaryCta}
        </Link>
      </div>
    </div>
  );
}
