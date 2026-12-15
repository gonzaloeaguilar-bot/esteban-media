import Link from "next/link";
import { ArrowRight, Video, Mail, Phone } from "lucide-react";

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
import { COMPETITIVE_OFFERS, PACKAGE_PRICES, PRICING_BANDS, usd } from "@/lib/pricing";

/**
 * GEO 2026-12-15 (Brave AI answers): "how much does it cost to edit a video podcast
 * episode in Miami" is answered from studios that print a per-episode price
 * (studio prices per episode), and "video editor for Latino podcast in Miami" said no listed
 * provider advertises Spanish-language editing. Lead with the published
 * episode-plus-clips offer and the language. Figures come from COMPETITIVE_OFFERS.
 */
const PODCAST_PRICE_DESCRIPTION = `Spanish-first video podcast editing in Miami: one episode up to ${COMPETITIVE_OFFERS.podcastEpisodeMinutes} minutes plus 3 vertical clips for ${usd(COMPETITIVE_OFFERS.podcastEpisodeClips)}, in Spanish, English or both.`;

export const metadata = buildPageMetadata({
  title: "Video Podcast Editing Service Miami",
  description: PODCAST_PRICE_DESCRIPTION,
  path: "/services/video-podcast-editing-service-miami",
  locale: "en",
});

export default function VideoPodcastEditingServiceMiamiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildServiceFaqSchema(absoluteUrl("/services/video-podcast-editing-service-miami"), PORTED_SERVICE_FAQS["/services/video-podcast-editing-service-miami"]),
      ...buildServicePageNodes({
        path: "/services/video-podcast-editing-service-miami",
        name: "Video Podcast Editing Service Miami",
        description:
          "Professional video podcast editing, multi-cam switching, audio cleanup, and social media clip creation for creators in Miami.",
        crumb: "Video Podcast Editing",
      }),
      {
        "@type": "Service",
        "@id": absoluteUrl("/services/video-podcast-editing-service-miami#service"),
        name: "Video Podcast Editing Service Miami",
        description:
          "Video podcast editing, multi-camera angle editing, sound mastering, and short vertical clip exports for creators in Miami.",
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: "Miami-Dade / Remote",
        serviceType: "Podcast video editing",
      },
    ],
  };

  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(withNicheService("/services/video-podcast-editing-service-miami", jsonLd)) }}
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
                Video Podcast Editing
              </li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
            <div>
              <p className="text-xs font-medium uppercase text-[#5a6066]">
                Miami / Podcast & Content Creators
              </p>
              <h1 className="mt-4 max-w-4xl font-serif em-display">
                Video Podcast Editing Service in Miami.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#252a2d]">
                Multi-camera podcast editing, animated intro/outro graphics, and high-impact short-form clips for YouTube and social media.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
                >
                  Edit Your Podcast
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6">
              <Video className="size-8 text-[#e85d3e]" aria-hidden="true" />
              <h2 className="mt-5 font-serif text-3xl">Podcast video proof</h2>
              <p className="mt-4 text-sm leading-6 text-[#252a2d]">
                Our{" "}
                <Link
                  href="/portfolio"
                  className="underline underline-offset-4 hover:text-[#9f3c27]"
                >
                  portfolio
                </Link>{" "}
                project <strong>Homeowners</strong> proves published remote video editing and post-production workflows.
              </p>
              <Link
                href="/portfolio/homeowners"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27]"
              >
                Review Homeowners Remote Editing Proof
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <p className="mt-6 border-t border-[#ddd4c8] pt-4 text-sm leading-6 text-[#252a2d]">
                Only need short clips from episodes you already edit? See{" "}
                <Link
                  href="/services/podcast-clipping-service-miami"
                  data-cta="podcast_to_clipping"
                  className="font-medium text-[#9f3c27] underline underline-offset-4"
                >
                  podcast clipping for Reels, TikTok and Shorts
                </Link>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
      <ServiceAnswerFirst
        service="Podcast video editing"
        answerOverride={`Esteban Moreno Media edits one video podcast episode of up to ${COMPETITIVE_OFFERS.podcastEpisodeMinutes} minutes plus 3 vertical clips for ${usd(COMPETITIVE_OFFERS.podcastEpisodeClips)}, for shows recorded in Spanish, English or both. Video podcast editing turns multi-camera studio recordings and remote interviews into clean full episodes and vertical promotional clips. Esteban Moreno Media is based in Fort Lauderdale and provides remote podcast editing across Miami and South Florida. You share raw audio tracks and video angles, and Esteban handles camera switching, audio leveling, color balance, and caption overlays. Editing for long-form episodes falls into the ${usd(PRICING_BANDS.youtube.baseMin)} to ${usd(PRICING_BANDS.youtube.baseMax)} range based on the site calculator, while short promotional social clips start from ${usd(PACKAGE_PRICES.arranque.kind === "from" ? PACKAGE_PRICES.arranque.amount : 100)} per video on the Starter package. No physical recording studio is provided; Esteban focuses strictly on post-production. Communication is Spanish-first, with fluent English available.`}
      />

      <section className="pb-12 sm:pb-16">
        <Container size="xl">
          <div className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-medium uppercase text-[#5a6066]">
                  Get Started
                </p>
                <h2 className="mt-3 font-serif text-4xl">
                  Producing a video podcast in South Florida?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#252a2d]">
                  Send raw multi-cam footage to discuss episode editing.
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
        faqs={PORTED_SERVICE_FAQS["/services/video-podcast-editing-service-miami"]}
        sectionId="ported-faq"
      />
      <ServiceRelated
        heading="Related services nearby."
        services={serviceSiblings("/services/video-podcast-editing-service-miami")}
        sectionId="sibling-services"
      />
      <NicheAnswers path="/services/video-podcast-editing-service-miami" fact={String(metadata.description ?? "")} />
    </main>
  );
}
