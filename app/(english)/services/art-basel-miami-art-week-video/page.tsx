import Link from "next/link";
import { ArrowRight, Palette, Mail, Phone } from "lucide-react";

import { buyerQuestion } from "@/lib/buyer-question-answers";
import { Container } from "@/components/ui/container";
import { PORTED_SERVICE_FAQS } from "@/lib/service-depth-content";
import {
  ServiceAnswerFirst,
  ServiceDeepDive,
  ServiceFaqs,
  buildServiceFaqSchema,
  buildServicePageNodes,
} from "@/components/service-depth";
import { ART_BASEL_MIAMI_ART_WEEK_DEEP_DIVE } from "@/lib/service-deep-dive-content";
import { RAW_FILMING_RATES, SHORT_FORM, usd } from "@/lib/pricing";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl, site } from "@/lib/site";
import { EventSeasonLinks } from "@/components/event-content-page";
import { NicheAnswers } from "@/components/niche-answers";
import { EventBookingAnswer } from "@/components/event-booking-answer";
import { NeedSomeoneThisWeek } from "@/components/need-someone-this-week";
import { withNicheService } from "@/lib/niche-answers";

// Renders EventBookingAnswer, which hides an edition once it has ended. That check
// runs at render time, so a fully static page would keep a past edition (and its
// booking link) until the next deploy. Re-render daily, like the /events routes.
export const revalidate = 86_400;

export const metadata = buildPageMetadata({
  title: "Art Basel & Miami Art Week Video",
  description:
    `Who films brand content during Art Basel Miami Beach? Esteban Moreno Media: filming from ${usd(RAW_FILMING_RATES.halfDay)} for a half day, editing your footage from ${usd(SHORT_FORM.perVideoFrom)} per video.`,
  path: "/services/art-basel-miami-art-week-video",
  locale: "en",
});

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildServiceFaqSchema(
        absoluteUrl("/services/art-basel-miami-art-week-video"),
        PORTED_SERVICE_FAQS["/services/art-basel-miami-art-week-video"],
      ),
      ...buildServicePageNodes({
        path: "/services/art-basel-miami-art-week-video",
        name: "Art Basel & Miami Art Week Video",
        description:
          "Art Basel and Miami Art Week video coverage: gallery exhibitions, artist profile films, luxury brand activations, and cultural event recap cinematography.",
        crumb: "Art Basel & Art Week Video",
      }),
      {
        "@type": "Service",
        "@id": absoluteUrl("/services/art-basel-miami-art-week-video#service"),
        name: "Art Basel & Miami Art Week Video",
        description:
          "Art Basel and Miami Art Week video coverage: gallery exhibitions, artist profile films, luxury brand activations, and cultural event recap cinematography.",
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: "Miami Beach / Wynwood / Miami Design District",
        serviceType: "Art Basel and Miami Art Week video coverage",
      },
    ],
  };

  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            withNicheService(
              "/services/art-basel-miami-art-week-video",
              jsonLd,
            ),
          ),
        }}
      />
      <section className="border-b border-[#ddd4c8] py-12 sm:py-16 lg:py-20">
        <Container size="xl">
          <nav aria-label="Breadcrumbs" className="mb-8 text-sm text-[#5a6066]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#9f3c27]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/services" className="hover:text-[#9f3c27]">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#252a2d]">
                Art Basel & Art Week Video
              </li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
            <div>
              <p className="text-xs font-medium uppercase text-[#5a6066]">
                Miami Beach & Wynwood / Cultural Event Cinematography
              </p>
              <h1 className="mt-4 max-w-4xl font-serif em-display">
                Art Basel & Miami Art Week Video.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#252a2d]">
                Sophisticated documentary video coverage for Art Basel Miami Beach and Miami Art Week: gallery exhibitions, featured artist profiles, and brand activations.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
                >
                  Schedule Consultation
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6">
              <Palette className="size-8 text-[#e85d3e]" aria-hidden="true" />
              <h2 className="mt-5 font-serif text-3xl">What cultural event cinematography proof is available?</h2>
              <p className="mt-4 text-sm leading-6 text-[#252a2d]">
                Review our verified production work and cinematography pacing. Watch our published <Link href="/portfolio/diana-jack" className="underline decoration-[#e85d3e] underline-offset-4">Watch Published Cultural and Event Cinematography</Link>.
              </p>
              <Link
                href="/portfolio/diana-jack"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27]"
              >
                Watch Published Cultural and Event Cinematography
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <EventBookingAnswer id="art-basel" locale="en" />

      <ServiceAnswerFirst
        service="art basel and miami art week video coverage"
        questionOverride={buyerQuestion("art-basel-brand-content", "en").question}
        answerOverride={buyerQuestion("art-basel-brand-content", "en").answer}
      />

      <ServiceDeepDive
        id={ART_BASEL_MIAMI_ART_WEEK_DEEP_DIVE.id}
        title={ART_BASEL_MIAMI_ART_WEEK_DEEP_DIVE.title}
        destinations={ART_BASEL_MIAMI_ART_WEEK_DEEP_DIVE.destinations}
        sections={ART_BASEL_MIAMI_ART_WEEK_DEEP_DIVE.sections}
      />

      <section className="pb-12 sm:pb-16 pt-12">
        <Container size="xl">
          <div className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-medium uppercase text-[#5a6066]">
                  Get Started
                </p>
                <h2 className="mt-3 font-serif text-4xl">
                  Exhibiting or activating during Art Basel or Miami Art Week?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#252a2d]">
                  Share fair location, gallery booth number, artist interview schedule, and VIP vernissage dates for an accurate production quote.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-5 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Email
                </a>
                <a
                  href={site.phone.href}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#101214] px-5 text-sm font-medium hover:bg-[#101214] hover:text-[#f6f1ea]"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  Call
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <NeedSomeoneThisWeek locale="en" proof={{ href: "/portfolio/bar-door-monkey", label: "Bar Door Monkey Miami, a published restaurant promo (not Art Basel coverage)" }} />

      <ServiceFaqs
        heading="Common questions before you start."
        faqs={PORTED_SERVICE_FAQS["/services/art-basel-miami-art-week-video"]}
        sectionId="ported-faq"
      />
      <EventSeasonLinks locale="en" path="/services/art-basel-miami-art-week-video" />
      <NicheAnswers path="/services/art-basel-miami-art-week-video" fact={String(metadata.description ?? "")} />
    </main>
  );
}
