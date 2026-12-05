import Link from "next/link";
import { ArrowRight, Video, Mail, Phone } from "lucide-react";

import { Container } from "@/components/ui/container";
import {
  ServiceAnswerFirst,
  ServiceCraft,
  ServiceFaqs,
  ServiceInquiryRail,
  ServiceRelated,
  buildServiceFaqSchema,
  buildServicePageNodes,
} from "@/components/service-depth";
import { YOUTUBE_EDITING_DEPTH } from "@/lib/service-depth-content";
import { PRICING_BANDS, usd } from "@/lib/pricing";
import { miamiEditorAnswer } from "@/lib/miami-editor-answers";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl, site } from "@/lib/site";
import { RetainerAddOns } from "@/components/retainer-add-ons";

export const metadata = buildPageMetadata({
  title: `YouTube Editor Miami | Long-Form Editing from ${usd(PRICING_BANDS.youtube.baseMin)}`,
  description:
    `YouTube editor in Miami for long-form episodes: pacing, chapters, graphics and clean sound, ${usd(PRICING_BANDS.youtube.baseMin)} to ${usd(PRICING_BANDS.youtube.baseMax)} per edit, quoted in writing. Remote, Spanish-first.`,
  path: "/services/youtube-video-editing-service-miami",
  locale: "en",
});

export default function YoutubeVideoEditingServiceMiamiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...buildServicePageNodes({
        path: "/services/youtube-video-editing-service-miami",
        name: "YouTube Video Editing Service Miami",
        description:
          "YouTube video editing service in Miami: long-form video pacing, chaptering, explanatory graphic overlays, audio mastering, and thumbnail visuals.",
        crumb: "YouTube Video Editing Service",
      }),
      buildServiceFaqSchema(absoluteUrl("/services/youtube-video-editing-service-miami"), YOUTUBE_EDITING_DEPTH.faqs),
      {
        "@type": "Service",
        "@id": absoluteUrl("/services/youtube-video-editing-service-miami#service"),
        name: "YouTube Video Editing Service Miami",
        description:
          "YouTube channel video editing in Miami, long-form audience retention pacing, chapter markers, motion graphics overlays, and audio mastering.",
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: "Miami-Dade / Broward",
        serviceType: "YouTube video editing",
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
                YouTube Video Editing Service
              </li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
            <div>
              <p className="text-xs font-medium uppercase text-[#5a6066]">
                Miami / YouTube & Long-Form Video
              </p>
              <h1 className="mt-4 max-w-4xl font-serif em-display">
                YouTube Editor in Miami: Long-Form Video Editing Service.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#252a2d]">
                If you need a YouTube editor in Miami, send raw long-form footage for a scoped YouTube edit with pacing, chapter markers, explanatory graphics, and audio post-production. Long-form YouTube video editing falls in the published range of ${usd(PRICING_BANDS.youtube.baseMin)} to ${usd(PRICING_BANDS.youtube.baseMax)} per edit, with every project quoted in writing before work begins. This page is for a full YouTube episode, not vertical social cuts.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-[#252a2d]">
                Need Instagram Reels instead? The{" "}
                <Link href="/services/reels-editor-miami" className="font-semibold text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]">
                  reel editor in Miami
                </Link>{" "}
                page covers that. In Spanish, see{" "}
                <Link href="/es/servicio-de-edicion-de-video-para-youtube-miami" className="font-semibold text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]">
                  editor de YouTube en Miami
                </Link>
                . For supplied footage that needs vertical versions for TikTok or YouTube Shorts, use the{" "}
                <Link href="/services/short-form-video-editor-miami" className="font-semibold text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]">
                  Miami short-form editing page
                </Link>.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
                >
                  Edit YouTube Videos
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6">
              <Video className="size-8 text-[#e85d3e]" aria-hidden="true" />
              <h2 className="mt-5 font-serif text-3xl">YouTube video proof</h2>
              <p className="mt-4 text-sm leading-6 text-[#252a2d]">
                Our portfolio project <strong>My D&apos;ler</strong> proves published long-form channel video editing and post-production.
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
                  Building a long-form YouTube channel in South Florida?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#252a2d]">
                  Send raw video files for editing.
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
      <ServiceAnswerFirst
        service="YouTube video editing"
        answerOverride={miamiEditorAnswer("youtube-editor-miami").answer}
        questionOverride={miamiEditorAnswer("youtube-editor-miami").question}
      />
      <ServiceCraft
        heading={YOUTUBE_EDITING_DEPTH.craftHeading}
        cards={YOUTUBE_EDITING_DEPTH.craft}
        sectionId="youtube-editing-craft"
      />
      <ServiceFaqs heading={YOUTUBE_EDITING_DEPTH.faqHeading} faqs={YOUTUBE_EDITING_DEPTH.faqs} />
      <ServiceInquiryRail
        service={{
          serviceId: "youtube_video_editing",
          serviceName: "YouTube video editing",
          goalPrompt: "edit long-form footage for a clearer YouTube episode",
          assetPrompt: "raw camera files, audio, channel style references, chapter needs, and the publish plan",
          proofHref: "/portfolio/my-dler",
          proofLabel: "Review long-form editing proof",
        }}
      />
      <ServiceRelated heading={YOUTUBE_EDITING_DEPTH.relatedHeading} services={YOUTUBE_EDITING_DEPTH.related} />
      <RetainerAddOns locale="en" focus="youtube" source="youtube_video_editing_service_miami" />
    </main>
  );
}
