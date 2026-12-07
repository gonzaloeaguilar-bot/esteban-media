import Link from "next/link";
import { ArrowRight, WandSparkles, Mail, Phone } from "lucide-react";

import { Container } from "@/components/ui/container";
import {
  ServiceCraft,
  ServiceFaqs,
  ServiceInquiryRail,
  ServiceRelated,
  buildServiceFaqSchema,
  buildServicePageNodes,
} from "@/components/service-depth";
import { SOCIAL_BATCHING_DEPTH } from "@/lib/service-depth-content";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl, site } from "@/lib/site";
import { RetainerAddOns } from "@/components/retainer-add-ons";

export const metadata = buildPageMetadata({
  title: "Social Media Video Batching Miami",
  description:
    "Social media video batching service in Miami: edit 15-30+ vertical reels from concentrated shoot days for monthly content calendars.",
  path: "/services/social-media-video-batching-miami",
  locale: "en",
});

export default function SocialMediaVideoBatchingMiamiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...buildServicePageNodes({
        path: "/services/social-media-video-batching-miami",
        name: "Social Media Video Batching Miami",
        description:
          "Social media video batching service in Miami: edit 15-30+ vertical reels from concentrated shoot days for monthly content calendars.",
        crumb: "Social Media Video Batching",
      }),
      buildServiceFaqSchema(absoluteUrl("/services/social-media-video-batching-miami"), SOCIAL_BATCHING_DEPTH.faqs),
      {
        "@type": "Service",
        "@id": absoluteUrl("/services/social-media-video-batching-miami#service"),
        name: "Social Media Video Batching Miami",
        description:
          "Social media video batch editing in Miami, monthly content calendar video editing, batch Reels/Shorts post-production, and brand video retainer.",
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: "Miami-Dade / Broward / Palm Beach",
        serviceType: "Social media video batching",
      },
    ],
  };

  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
                Social Media Video Batching
              </li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
            <div>
              <p className="text-xs font-medium uppercase text-[#5a6066]">
                Miami / Monthly Content Retainers
              </p>
              <h1 className="mt-4 max-w-4xl font-serif em-display">
                Social Media Video Batching in Miami.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#252a2d]">
                Turn single filming sessions into a full month of scheduled, brand-consistent vertical video reels and shorts.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
                >
                  Batch Your Video Content
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6">
              <WandSparkles className="size-8 text-[#e85d3e]" aria-hidden="true" />
              <h2 className="mt-5 font-serif text-3xl">Batching video proof</h2>
              <p className="mt-4 text-sm leading-6 text-[#252a2d]">
                Our portfolio project <strong>Bar Door Monkey Miami</strong> proves published recurring social video batch post-production.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-12 sm:pb-16">
        <Container size="xl">
          <div className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-medium uppercase text-[#5a6066]">
                  Get Started
                </p>
                <h2 className="mt-3 font-serif text-4xl">
                  Need a monthly batch of 15 to 30 vertical video reels?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#252a2d]">
                  Send raw monthly footage for batch editing.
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
      <ServiceCraft
        heading={SOCIAL_BATCHING_DEPTH.craftHeading}
        cards={SOCIAL_BATCHING_DEPTH.craft}
        sectionId="social-batching-craft"
      />
      <ServiceFaqs heading={SOCIAL_BATCHING_DEPTH.faqHeading} faqs={SOCIAL_BATCHING_DEPTH.faqs} />
      <ServiceInquiryRail
        service={{
          serviceId: "social_media_batching",
          serviceName: "social media video batching",
          goalPrompt: "turn one footage batch into a monthly set of vertical videos",
          assetPrompt: "raw monthly footage, posting cadence, brand notes, and the platforms where the batch will run",
          proofHref: "/portfolio/ml-colombia",
          proofLabel: "Review social video proof",
        }}
      />
      <ServiceRelated heading={SOCIAL_BATCHING_DEPTH.relatedHeading} services={SOCIAL_BATCHING_DEPTH.related} />
      <RetainerAddOns locale="en" focus="social" source="social_media_video_batching_miami" />
    </main>
  );
}
