import Link from "next/link";
import { ArrowRight, Film, Mail, Phone } from "lucide-react";

import { Container } from "@/components/ui/container";
import { PRICING_BANDS, usd } from "@/lib/pricing";
import { PORTED_SERVICE_FAQS } from "@/lib/service-depth-content";
import {
  ServiceAnswerFirst,
  ServiceDeepDive,
  ServiceFaqs,
  buildServiceFaqSchema,
  buildServicePageNodes,
} from "@/components/service-depth";
import { YOUTUBE_LONG_FORM_DEEP_DIVE } from "@/lib/service-deep-dive-content";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl, site } from "@/lib/site";
import { EventSeasonLinks } from "@/components/event-content-page";
import { NicheAnswers } from "@/components/niche-answers";
import { withNicheService } from "@/lib/niche-answers";
import { RetainerAddOns } from "@/components/retainer-add-ons";

export const metadata = buildPageMetadata({
  title: "YouTube Long-Form Video Editing",
  description:
    "Long-form YouTube video editing: narrative pacing, retention graph optimization, chapter markers, motion graphics, and sound design.",
  path: "/services/youtube-long-form-video-editing",
  locale: "en",
});

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildServiceFaqSchema(
        absoluteUrl("/services/youtube-long-form-video-editing"),
        PORTED_SERVICE_FAQS["/services/youtube-long-form-video-editing"],
      ),
      ...buildServicePageNodes({
        path: "/services/youtube-long-form-video-editing",
        name: "YouTube Long-Form Video Editing",
        description:
          "Long-form YouTube video editing: narrative pacing, retention graph optimization, chapter markers, motion graphics, and sound design.",
        crumb: "YouTube Video Editing",
      }),
      {
        "@type": "Service",
        "@id": absoluteUrl("/services/youtube-long-form-video-editing#service"),
        name: "YouTube Long-Form Video Editing",
        description:
          "Long-form YouTube video editing: narrative pacing, retention graph optimization, chapter markers, motion graphics, and sound design.",
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: "Miami / Fort Lauderdale / South Florida",
        serviceType: "YouTube long-form video editing",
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
              "/services/youtube-long-form-video-editing",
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
                YouTube Video Editing
              </li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
            <div>
              <p className="text-xs font-medium uppercase text-[#5a6066]">
                Miami / Fort Lauderdale / South Florida / YouTube Long-Form Video Editing
              </p>
              <h1 className="mt-4 max-w-4xl font-serif em-display">
                YouTube Long-Form Video Editing Services.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#252a2d]">
                Esteban Moreno Media, based in Fort Lauderdale, edits long-form YouTube videos: narrative pacing, chapter markers, motion graphics and sound design, from {usd(PRICING_BANDS.youtube.baseMin)} to {usd(PRICING_BANDS.youtube.baseMax)} per edit, quoted in writing before work starts.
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
              <Film className="size-8 text-[#e85d3e]" aria-hidden="true" />
              <h2 className="mt-5 font-serif text-3xl">What production proof is available?</h2>
              <p className="mt-4 text-sm leading-6 text-[#252a2d]">
                Examine our multi-track narrative pacing, visual retention graph optimization, and rich sound design. Watch our published <Link href="/portfolio/bar-door-monkey" className="underline decoration-[#e85d3e] underline-offset-4">Watch Verified Narrative and Commercial Video Editing Work</Link>.
              </p>
              <Link
                href="/portfolio/bar-door-monkey"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27]"
              >
                Watch Verified Narrative and Commercial Video Editing Work
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <ServiceAnswerFirst service="YouTube long-form video editing" />

      <ServiceDeepDive
        id={YOUTUBE_LONG_FORM_DEEP_DIVE.id}
        title={YOUTUBE_LONG_FORM_DEEP_DIVE.title}
        destinations={YOUTUBE_LONG_FORM_DEEP_DIVE.destinations}
        sections={YOUTUBE_LONG_FORM_DEEP_DIVE.sections}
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
                  Ready to film your YouTube long-form video editing?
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
        faqs={PORTED_SERVICE_FAQS["/services/youtube-long-form-video-editing"]}
        sectionId="ported-faq"
      />
      <EventSeasonLinks locale="en" path="/services/youtube-long-form-video-editing" />
      <NicheAnswers path="/services/youtube-long-form-video-editing" fact={String(metadata.description ?? "")} />
      <RetainerAddOns locale="en" focus="youtube" source="youtube_long_form_video_editing" />
    </main>
  );
}
