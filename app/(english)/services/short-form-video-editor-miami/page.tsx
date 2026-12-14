import { CompetitorComparison } from "@/components/competitor-comparison";
import Link from "next/link";
import { ArrowRight, MessageCircle, Scissors, Mail, Phone } from "lucide-react";

import { Container } from "@/components/ui/container";
import { PriceSheet } from "@/components/price-sheet";
import { PriorityLinks } from "@/components/priority-links";
import { ClientReviews } from "@/components/client-reviews";
import { DefinitionAnswer } from "@/components/definition-answer";
import { FoodCreatorChoice } from "@/components/food-creator-choice";
import { SubQuestions } from "@/components/sub-questions";
import { PageUpdated } from "@/components/page-updated";
import {
  ServiceAnswerFirst,
  ServiceCraft,
  ServiceDeepDive,
  ServiceFaqs,
  ServiceInquiryRail,
  ServiceRelated,
  buildServiceFaqSchema,
  buildServicePageNodes,
} from "@/components/service-depth";
import { SHORT_FORM_DEPTH } from "@/lib/service-depth-content";
import { SHORT_FORM_DEEP_DIVE_EN, shortFormServiceJsonLd, shortFormWhatsappHref } from "@/lib/short-form-recs";
import { ON_LOCATION_CAPTURE, RAW_FILMING_RATES, SHORT_FORM, usd } from "@/lib/pricing";
import { withPageDate } from "@/lib/page-lastmod";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl, site } from "@/lib/site";

export const metadata = buildPageMetadata({
  // 2026-12-07 (wave 3): answer-first outcome wording (raw clips in, finished Shorts out).
  title: "Short-Form Video Editor Miami: Clips to Finished Shorts",
  description: `Send raw clips to a Miami short-form video editor and get finished Reels, TikToks and Shorts with readable captions. Remote, Spanish-first, from ${usd(SHORT_FORM.perVideoFrom)} per video.`,
  path: "/services/short-form-video-editor-miami",
  locale: "en",
});

export default function ShortFormVideoEditorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildServiceFaqSchema(absoluteUrl("/services/short-form-video-editor-miami"), SHORT_FORM_DEPTH.faqs),
      shortFormServiceJsonLd("en"),
      ...buildServicePageNodes({
        path: "/services/short-form-video-editor-miami",
        name: "Short Form Video Editor Miami",
        description: String(metadata.description),
        crumb: "Short-Form Editor",
      }),
    ],
  };

  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(withPageDate("/services/short-form-video-editor-miami", jsonLd, absoluteUrl("/services/short-form-video-editor-miami"))) }}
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
                Short-Form Editor
              </li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
            <div>
              <p className="text-xs font-medium uppercase text-[#5a6066]">
                Reels / Shorts / TikTok
              </p>
              <h1 className="mt-4 max-w-4xl font-serif em-display">
                Short-Form Video Editor in Miami for TikToks, Shorts & Reels.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#252a2d]">
                Send your raw vertical clips and the platform you plan to use; Esteban Moreno Media turns them into clear Reels, TikToks, and YouTube Shorts for creators and businesses in Miami. Editing is remote when your footage is ready to use—use the{" "}
                <Link href="/guides/remote-video-editing-handoff" className="font-semibold text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]">
                  remote editing handoff guide
                </Link>{" "}
                to prepare it—or scope{" "}
                <Link href="/services/video-production-fort-lauderdale" className="font-semibold text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]">
                  local video production
                </Link>{" "}
                separately when the footage still needs to be filmed.
              </p>
              {/* 2026-12-13 (gap #3, vault esteban-50-gaps-2026-12-13): "short form video
                  editor fort lauderdale" sent 30 of 30 impressions (pos 14.8) to this Miami
                  page. One short, visible line hands Fort Lauderdale searchers to the owner. */}
              <p className="mt-4 max-w-2xl text-base leading-7 text-[#252a2d]" data-section="fort-lauderdale-owner">
                In Fort Lauderdale or elsewhere in Broward? See the{" "}
                <Link href="/services/reels-editor-fort-lauderdale" data-cta="fort-lauderdale-owner" className="font-semibold text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]">
                  short-form video editor in Fort Lauderdale
                </Link>
                : the same remote editing, from {usd(SHORT_FORM.perVideoFrom)} a video.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-[#252a2d]">
                If recurring clips need a publishing rhythm as well as editing, the{" "}
                <Link href="/pricing/growth" className="font-semibold text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]">
                  Growth monthly social plan
                </Link>{" "}
                explains the content plan, publishing calendar, editing, and monthly report.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-[#252a2d]">
                Need an edit specifically for Instagram Reels in Miami? Start with the{" "}
                <Link href="/services/reels-editor-miami" className="font-semibold text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]">
                  reel editor in Miami
                </Link>{" "}
                page or the Spanish{" "}
                <Link href="/es/editor-de-reels-miami" className="font-semibold text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]">
                  editor de reels Miami
                </Link>{" "}
                route instead. For Broward businesses, see the{" "}
                <Link href="/services/reels-editor-fort-lauderdale" className="font-semibold text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]">
                  short-form video editor in Fort Lauderdale
                </Link>{" "}
                page (in Spanish, the{" "}
                <Link href="/es/editor-de-reels-fort-lauderdale" className="font-semibold text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]">
                  editor de videos cortos en Fort Lauderdale
                </Link>
                ), or visit{" "}
                <Link href="/services/youtube-video-editing-service-miami" className="font-semibold text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]">
                  YouTube editor in Miami
                </Link>{" "}
                (and{" "}
                <Link href="/es/servicio-de-edicion-de-video-para-youtube-miami" className="font-semibold text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]">
                  editor de YouTube en Miami
                </Link>
                ) for full horizontal episodes. This page is the broader route when the same supplied footage needs versions for Reels, TikTok, or YouTube Shorts.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact?source=short-form-editor-miami"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
                >
                  {`Get Reels Edited — From ${usd(SHORT_FORM.perVideoFrom)}/Video`}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/portfolio/ml-colombia"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#101214] px-6 text-sm font-medium hover:bg-[#101214] hover:text-[#f6f1ea]"
                >
                  View ML Colombia Reel Proof
                </Link>
              </div>
            </div>

            <div className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6">
              <Scissors className="size-8 text-[#e85d3e]" aria-hidden="true" />
              <h2 className="mt-5 font-serif text-3xl">Reel proof</h2>
              <p className="mt-4 text-sm leading-6 text-[#252a2d]">
                Our portfolio project <strong>ML Colombia</strong> proves published short-form social video editing. For food & beverage concepts, see our dedicated{" "}
                <Link
                  href="/services/restaurant-promo-video-editing-miami"
                  className="font-semibold text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]"
                >
                  restaurant promo video editing in Miami
                </Link>.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <DefinitionAnswer path="/services/short-form-video-editor-miami" />
      <p className="sr-only">
        For Instagram Reels only, the <Link href="/services/reels-editor-miami">reel editor in Miami</Link> page is the focused route.
      </p>
      <FoodCreatorChoice locale="en" sourcePage="miami-short-form" />
      <section className="border-b border-[#ddd4c8] py-10" aria-labelledby="published-short-form-work">
        <Container size="xl">
          <div className="mx-auto max-w-4xl rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6 sm:p-8">
            <p className="text-xs font-medium uppercase text-[#5a6066]">Published work you can inspect</p>
            <h2 id="published-short-form-work" className="mt-3 font-serif text-3xl">Look at the work before you ask for a quote.</h2>
            <p className="mt-4 text-sm leading-6 text-[#252a2d]">
              These public sources show finished short-form work. They show the edit itself, not views, sales, campaign results, or a promise that a new project will perform the same way.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/case-studies/gains-from-geebs-shorts" className="inline-flex min-h-11 items-center rounded-full border border-[#101214] px-5 text-sm font-medium hover:bg-[#101214] hover:text-[#f6f1ea]">View published short-form videos</Link>
              <Link href="/case-studies/juanchis-burguer" className="inline-flex min-h-11 items-center rounded-full border border-[#101214] px-5 text-sm font-medium hover:bg-[#101214] hover:text-[#f6f1ea]">View a Miami restaurant campaign</Link>
            </div>
          </div>
        </Container>
      </section>
      <ClientReviews locale="en" compact />
      <section className="border-b border-[#ddd4c8] bg-[#fbf6ef] py-6" data-section="service-venues">
        <Container size="xl">
          <p className="mx-auto max-w-4xl text-sm leading-6 text-[#252a2d]">
            <span className="font-semibold text-[#101214]">Where Esteban has filmed or edited for:</span>{" "}
            Healthy Smile Miami in Miami (on-location dental clinic video), Bar Door Monkey in Miami (restaurant video promo), and Caro Sells Miami in Miami / Broward (bilingual real estate web discovery).
          </p>
        </Container>
      </section>

      <section className="border-b border-[#ddd4c8] py-8" data-section="service-pricing">
        <Container size="xl">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-serif text-2xl sm:text-3xl">
              How much does short-form video editing cost?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#252a2d]">
              Starting prices for every package, read from the same figures
              published on the pricing page. Final cost is always a scoped
              quote.
            </p>
            <div className="mt-4">
              <PriceSheet locale="en" showPlans={false} section="short_form_service_page" />
            </div>
          </div>
        </Container>
      </section>

      <ServiceAnswerFirst service="short-form video editing" />
      <SubQuestions page="short-form-miami" locale="en" />

      <section className="border-b border-[#ddd4c8] py-10" data-section="phone_footage_decision_boundary" aria-labelledby="phone-footage-boundary-heading">
        <Container size="xl">
          <div className="mx-auto max-w-4xl rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6 sm:p-8">
            <h2 id="phone-footage-boundary-heading" className="font-serif text-2xl sm:text-3xl">
              Can your phone clips be edited remotely, or should you book a local shoot first?
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#252a2d] sm:text-base">
              Start with remote editing from {usd(SHORT_FORM.perVideoFrom)} per video when your existing phone or camera files show the subject in clear light, the spoken audio is understandable without heavy room echo, and you have the original vertical files rather than compressed social downloads. Under those conditions, spending on a shoot is unnecessary: send the folder on WhatsApp or through the brief with no discovery call required, and Esteban will return a written quote before cutting. Do not pay for editing yet if the audio is drowned out by background noise, the speaker stands with a bright window behind them, or the key product step was never filmed. Either re-record that single take on your phone facing a window in a quiet room at no cost, or scope a local South Florida capture session starting from {usd(ON_LOCATION_CAPTURE.from)} for a half-day ({usd(RAW_FILMING_RATES.fullDay)} full-day) when you need lighting, wireless microphones, and camera direction on site.
            </p>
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
                  Scale your short-form content output.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#252a2d]">
                  Send raw video files to start short-form editing packages. Call, text or WhatsApp{" "}
                  <strong>{site.phone.display}</strong>, or email <strong>{site.email}</strong>.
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
                <a
                  href={shortFormWhatsappHref("en")}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="short_form_video_whatsapp"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#101214] px-5 text-sm font-medium hover:bg-[#101214] hover:text-[#f6f1ea]"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <ServiceCraft
        heading={SHORT_FORM_DEPTH.craftHeading}
        cards={SHORT_FORM_DEPTH.craft}
        sectionId="short-form-craft"
      />
      <ServiceDeepDive
        id={SHORT_FORM_DEEP_DIVE_EN.id}
        title={SHORT_FORM_DEEP_DIVE_EN.title}
        destinations={SHORT_FORM_DEEP_DIVE_EN.destinations}
        sections={SHORT_FORM_DEEP_DIVE_EN.sections}
      />
      <ServiceFaqs heading={SHORT_FORM_DEPTH.faqHeading} faqs={SHORT_FORM_DEPTH.faqs} />
      <FoodCreatorChoice locale="en" sourcePage="miami-short-form" />
      <ServiceInquiryRail
        service={{
          serviceId: "short_form_video",
          serviceName: "short-form video editing",
          goalPrompt: "turn supplied footage into Reels, TikTok, or Shorts",
          assetPrompt: "raw clips, references, brand notes, and the platforms where the videos will run",
          proofHref: "/portfolio/ml-colombia",
          proofLabel: "Review short-form portfolio proof",
        }}
      />
      <ServiceRelated heading={SHORT_FORM_DEPTH.relatedHeading} services={SHORT_FORM_DEPTH.related} />
      <PriorityLinks path="/services/short-form-video-editor-miami" locale="en" />
      <ShortFormStickyCta />
      <Container size="xl">
        <PageUpdated path="/services/short-form-video-editor-miami" locale="en" className="pb-10 text-xs text-[#5a6066]" />
      </Container>
      <CompetitorComparison locale="en" source="short_form_miami" groups={["editing"]} />
    </main>
  );
}

function ShortFormStickyCta() {
  return (
    <div data-em-sticky-cta className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#ddd4c8] bg-[#f6f1ea]/95 px-3 py-2 backdrop-blur sm:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-2">
        <Link
          href="/contact"
          data-cta="short_form_sticky_cta"
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-[var(--em-accent-ink)] px-4 text-sm font-semibold text-white"
        >
          {`Get Reels Edited — From ${usd(SHORT_FORM.perVideoFrom)}/Video`}
        </Link>
      </div>
    </div>
  );
}
