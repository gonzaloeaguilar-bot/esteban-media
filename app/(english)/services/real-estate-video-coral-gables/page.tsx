import Link from "next/link";
import { ArrowRight, Building2, Mail, Phone } from "lucide-react";

import { Container } from "@/components/ui/container";
import { PORTED_SERVICE_FAQS, serviceSiblings } from "@/lib/service-depth-content";
import {
  ServiceAnswerFirst,
  ServiceFaqs,
  ServiceRelated,
  buildServiceFaqSchema,
  buildServicePageNodes,
} from "@/components/service-depth";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl, site } from "@/lib/site";
import { NicheAnswers } from "@/components/niche-answers";
import { withNicheService } from "@/lib/niche-answers";
import { RetainerAddOns } from "@/components/retainer-add-ons";

export const metadata = buildPageMetadata({
  title: "Real Estate Video Coral Gables",
  description:
    "Luxury real estate video editing and tour formatting for realtors and properties in Coral Gables and South Miami.",
  path: "/services/real-estate-video-coral-gables",
  locale: "en",
});

export default function RealEstateVideoCoralGablesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildServiceFaqSchema(absoluteUrl("/services/real-estate-video-coral-gables"), PORTED_SERVICE_FAQS["/services/real-estate-video-coral-gables"]),
      ...buildServicePageNodes({
        path: "/services/real-estate-video-coral-gables",
        name: "Real Estate Video Coral Gables",
        description:
          "Luxury real estate video editing and tour formatting for realtors and properties in Coral Gables and South Miami.",
        crumb: "Coral Gables Real Estate",
      }),
      {
        "@type": "Service",
        "@id": absoluteUrl("/services/real-estate-video-coral-gables#service"),
        name: "Real Estate Video Coral Gables",
        description:
          "Luxury property video editing, walkthrough formatting, and social Reels for Coral Gables realtors.",
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: "Coral Gables / Miami-Dade",
        serviceType: "Real estate video production",
      },
    ],
  };

  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(withNicheService("/services/real-estate-video-coral-gables", jsonLd)) }}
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
                Coral Gables Real Estate
              </li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
            <div>
              <p className="text-xs font-medium uppercase text-[#5a6066]">
                Coral Gables / Luxury Real Estate
              </p>
              <h1 className="mt-4 max-w-4xl font-serif em-display">
                Luxury Real Estate Video Editing in Coral Gables.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#252a2d]">
                High-end property walkthrough editing, color grading, and vertical Reel formatting for agents in Coral Gables.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
                >
                  Edit Property Video
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6">
              <Building2 className="size-8 text-[#e85d3e]" aria-hidden="true" />
              <h2 className="mt-5 font-serif text-3xl">Luxury property proof</h2>
              <p className="mt-4 text-sm leading-6 text-[#252a2d]">
                Our portfolio project <strong>Homeowners</strong> proves published real estate video editing and scripting.
              </p>
              <Link
                href="/portfolio/homeowners"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27]"
              >
                Review Homeowners Real Estate Video Proof
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
      <ServiceAnswerFirst service="real estate video in Coral Gables" />

      <section className="pb-12 sm:pb-16">
        <Container size="xl">
          <div className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-medium uppercase text-[#5a6066]">
                  Get Started
                </p>
                <h2 className="mt-3 font-serif text-4xl">
                  Listing a luxury property in Coral Gables?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#252a2d]">
                  Send raw walkthrough clips for editing.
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
      <ServiceFaqs
        heading="Common questions before you start."
        faqs={PORTED_SERVICE_FAQS["/services/real-estate-video-coral-gables"]}
        sectionId="ported-faq"
      />
      <ServiceRelated
        heading="Related services nearby."
        services={serviceSiblings("/services/real-estate-video-coral-gables")}
        sectionId="sibling-services"
      />
      <NicheAnswers path="/services/real-estate-video-coral-gables" fact={String(metadata.description ?? "")} />
      <RetainerAddOns locale="en" focus="real-estate" source="real_estate_video_coral_gables" />
    </main>
  );
}
