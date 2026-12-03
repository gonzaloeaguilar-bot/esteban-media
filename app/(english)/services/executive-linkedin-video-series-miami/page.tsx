import Link from "next/link";
import { ArrowRight, UserCheck, Mail, Phone } from "lucide-react";

import { Container } from "@/components/ui/container";
import { PORTED_SERVICE_FAQS } from "@/lib/service-depth-content";
import {
  ServiceAnswerFirst,
  ServiceDeepDive,
  ServiceFaqs,
  buildServiceFaqSchema,
  buildServicePageNodes,
} from "@/components/service-depth";
import { EXECUTIVE_LINKEDIN_DEEP_DIVE } from "@/lib/service-deep-dive-content";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl, site } from "@/lib/site";
import { EventSeasonLinks } from "@/components/event-content-page";
import { NicheAnswers } from "@/components/niche-answers";
import { withNicheService } from "@/lib/niche-answers";
import { RetainerAddOns } from "@/components/retainer-add-ons";

export const metadata = buildPageMetadata({
  title: "Executive LinkedIn Video Series Miami",
  description:
    "Executive thought leadership video series in Miami: quarterly filming sessions, conversational thought-leadership clips, and LinkedIn optimization.",
  path: "/services/executive-linkedin-video-series-miami",
  locale: "en",
});

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildServiceFaqSchema(
        absoluteUrl("/services/executive-linkedin-video-series-miami"),
        PORTED_SERVICE_FAQS["/services/executive-linkedin-video-series-miami"],
      ),
      ...buildServicePageNodes({
        path: "/services/executive-linkedin-video-series-miami",
        name: "Executive LinkedIn Video Series Miami",
        description:
          "Executive thought leadership video series in Miami: quarterly filming sessions, conversational thought-leadership clips, and LinkedIn optimization.",
        crumb: "LinkedIn Video Series",
      }),
      {
        "@type": "Service",
        "@id": absoluteUrl("/services/executive-linkedin-video-series-miami#service"),
        name: "Executive LinkedIn Video Series Miami",
        description:
          "Executive thought leadership video series in Miami: quarterly filming sessions, conversational thought-leadership clips, and LinkedIn optimization.",
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: "Miami / Fort Lauderdale / Coral Gables",
        serviceType: "Executive LinkedIn video series production",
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
              "/services/executive-linkedin-video-series-miami",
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
                LinkedIn Video Series
              </li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
            <div>
              <p className="text-xs font-medium uppercase text-[#5a6066]">
                Miami / Fort Lauderdale / Coral Gables / Executive LinkedIn Video Series Miami
              </p>
              <h1 className="mt-4 max-w-4xl font-serif em-display">
                Executive LinkedIn Video Series in Miami.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#252a2d]">
                Executive thought leadership video series in Miami: quarterly filming sessions, conversational thought-leadership clips, and LinkedIn optimization.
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
              <UserCheck className="size-8 text-[#e85d3e]" aria-hidden="true" />
              <h2 className="mt-5 font-serif text-3xl">What production proof is available?</h2>
              <p className="mt-4 text-sm leading-6 text-[#252a2d]">
                Inspect our sophisticated executive lighting, conversational interview pacing, and high-retention vertical presentation. Watch our published <Link href="/portfolio/healthy-smile" className="underline decoration-[#e85d3e] underline-offset-4">Watch Verified Executive Profile and Leadership Video Production</Link>.
              </p>
              <Link
                href="/portfolio/healthy-smile"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27]"
              >
                Watch Verified Executive Profile and Leadership Video Production
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <ServiceAnswerFirst service="Executive LinkedIn video series production" />

      <ServiceDeepDive
        id={EXECUTIVE_LINKEDIN_DEEP_DIVE.id}
        title={EXECUTIVE_LINKEDIN_DEEP_DIVE.title}
        destinations={EXECUTIVE_LINKEDIN_DEEP_DIVE.destinations}
        sections={EXECUTIVE_LINKEDIN_DEEP_DIVE.sections}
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
                  Ready to film your Executive LinkedIn video series production?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#252a2d]">
                  Share your production timeline, location details, and commercial distribution goals for a transparent proposal.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={"mailto:" + site.email}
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

      <ServiceFaqs
        heading="Common questions before you start."
        faqs={PORTED_SERVICE_FAQS["/services/executive-linkedin-video-series-miami"]}
        sectionId="ported-faq"
      />
      <EventSeasonLinks locale="en" path="/services/executive-linkedin-video-series-miami" />
      <NicheAnswers path="/services/executive-linkedin-video-series-miami" fact={String(metadata.description ?? "")} />
      <RetainerAddOns locale="en" focus="social" source="executive_linkedin_video_series_miami" />
    </main>
  );
}
