import { SubQuestions } from "@/components/sub-questions";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Compass,
  FileText,
  Mail,
  Phone,
  Scissors,
  Sparkles,
  UtensilsCrossed,
  Video,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { ServiceInquiryRail, buildServicePageNodes } from "@/components/service-depth";
import { buildPageMetadata } from "@/lib/site-metadata";
import { RESTAURANT_PROMO, SHORT_FORM, usd } from "@/lib/pricing";

const restaurantFrom = usd(RESTAURANT_PROMO.from);
const singleReelFrom = usd(SHORT_FORM.perVideoFrom);
import { absoluteUrl, site } from "@/lib/site";
import { EventSeasonLinks } from "@/components/event-content-page";
import { NicheAnswers } from "@/components/niche-answers";
import { OwnerFactAnswers } from "@/components/owner-fact-answers";
import { SeasonalAnswer } from "@/components/seasonal-answer";
import { PriorityLinks } from "@/components/priority-links";
import { ServiceDecisionRail } from "@/components/service-decision-rail";
import { withNicheService } from "@/lib/niche-answers";
import { whatsappHref } from "@/lib/packages";

const faqs = [
  {
    question: "What footage can a restaurant provide for promo video editing?",
    answer:
      "Restaurant owners can provide client-supplied footage from a phone or camera: dish preparation, plating, beverage pours, dining-room atmosphere, staff moments, menu details, or a chef speaking to camera. A short note about the featured dish, promotion, audience, and where the video will appear gives the edit useful context.",
  },
  {
    question: "How are restaurant reels structured for short-form viewing?",
    answer:
      "A short restaurant reel can open on the most visually immediate moment, then move through preparation, texture, plating, or the room before ending with a clear menu, location, reservation, or ordering prompt supplied by the restaurant. The sequence depends on the available footage and the restaurant's message.",
  },
  {
    question: "Can restaurant videos be prepared in vertical and square formats?",
    answer:
      "Yes. A project can be scoped for 9:16 vertical versions for Instagram Reels and TikTok, plus 1:1 square versions where that placement is useful. Framing, text placement, and crops are reviewed for each requested format so important food details and on-screen information remain visible.",
  },
  {
    question: "Are captions included for sound-off restaurant video viewing?",
    answer:
      "Captions or subtitles can be added for spoken lines, menu context, or calls to action supplied by the restaurant. This helps a viewer follow the message when audio is muted, while keeping text clear of platform interface areas and the featured dish.",
  },
  {
    question: "Can I ask for still photographs as well as restaurant video?",
    answer:
      "Yes. Esteban offers photography, and a still-photo session should be scoped separately from editing footage or filming new video. Share what needs to be photographed, the location, intended use, and dates so he can confirm the session scope and availability. The published Bar Door Monkey project demonstrates video work, not a food photography portfolio.",
  },
  {
    question: "How does feedback and revision work on a restaurant video edit?",
    answer:
      "After a draft is shared, the restaurant can consolidate time-stamped feedback on pacing, selected shots, text, and supplied calls to action. Revision scope is discussed with the project so feedback can be handled in an organized review cycle without assuming a fixed number of rounds.",
  },
] as const;

const restaurantStartingPoints = {
  eyebrow: "Choose your starting point",
  heading: "What do you already have for the next restaurant video?",
  intro:
    "Choose the closest situation. The first message gives Esteban the useful detail before anyone assumes a filming day or a larger package.",
  decisions: [
    {
      id: "restaurant_existing_clips",
      title: "I already have food or venue clips",
      detail:
        "Send the strongest original clips, the dish or offer to feature, and where the Reel will be published.",
      href: whatsappHref(
        site.phone.e164,
        "Hi Esteban, I already have restaurant footage and want to turn it into a clear promo Reel. The dish or offer is ____."
      ),
      action: "Ask about an edit",
    },
    {
      id: "restaurant_new_shoot",
      title: "I need new restaurant footage",
      detail:
        "Share the venue, the dishes or scenes that matter, and the target date. A shoot is scoped separately from editing.",
      href: whatsappHref(
        site.phone.e164,
        "Hi Esteban, I need a restaurant shoot plus promo editing. The venue is ____ and the target date is ____."
      ),
      action: "Ask about a shoot",
    },
    {
      id: "restaurant_photos",
      title: "I need food or venue photos too",
      detail:
        "Describe the dishes, space, and intended use. Photography is quoted separately from video editing or filming.",
      href: whatsappHref(
        site.phone.e164,
        "Hi Esteban, I need restaurant photography as well as video. I want to photograph ____ for ____."
      ),
      action: "Ask about photos and video",
    },
  ],
} as const;

export const metadata = buildPageMetadata({
  title: `Restaurant Videographer & Promo Video Editing Miami | From ${restaurantFrom}`,
  description:
    `Miami restaurant videographer and promo edits from ${restaurantFrom}. Send food or dining-room footage for scoped reels, captions, and social cuts. See published work.`,
  path: "/services/restaurant-promo-video-editing-miami",
  locale: "en",
});

export default function RestaurantPromoVideoEditingMiamiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...buildServicePageNodes({
        path: "/services/restaurant-promo-video-editing-miami",
        name: `Restaurant Videographer & Promo Video Editing Miami | From ${restaurantFrom}`,
        description:
          `Miami restaurant videographer and promo video editing from ${restaurantFrom}. Food reels, dish spotlight cuts, captions, and social promo edits for South Florida restaurants.`,
        crumb: "Restaurant Promo Video",
      }),
      {
        "@type": "Service",
        "@id": absoluteUrl("/services/restaurant-promo-video-editing-miami#service"),
        name: "Restaurant Videographer & Promo Video Editing Miami",
        description:
          "Miami restaurant videographer and promo video editing for food reels, dish spotlight cuts, captions, and social promo edits tailored to South Florida dining.",
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: "Miami / Wynwood",
        serviceType: "Restaurant video marketing",
      },
      {
        "@type": "FAQPage",
        "@id": absoluteUrl("/services/restaurant-promo-video-editing-miami#faq"),
        inLanguage: "en-US",
        isPartOf: { "@id": absoluteUrl("/#website") },
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(withNicheService("/services/restaurant-promo-video-editing-miami", jsonLd)) }}
      />
      <section className="border-b border-[#ddd4c8] py-5 sm:py-16 lg:py-20">
        <Container size="xl">
          <nav aria-label="Breadcrumbs" className="mb-3 text-sm text-[#5a6066] sm:mb-8">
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
                Restaurant Promo Video
              </li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
            <div>
              <p className="text-xs font-medium uppercase text-[#5a6066]">
                Miami / Culinary & Hospitality
              </p>
              <h1 className="mt-2 max-w-4xl font-serif em-display sm:mt-4">
                Restaurant Videographer &amp; Promo Video Editing in Miami.
              </h1>
              <p className="mt-3 max-w-2xl text-lg leading-7 text-[#252a2d] sm:mt-6 sm:leading-8">
                A Miami restaurant videographer for promo edits from your restaurant footage, with new filming scoped separately.
              </p>
              <p className="mt-3 text-base font-medium text-[#9f3c27] sm:mt-4">
                A restaurant promo project, scoped and quoted for your venue from your
                footage, starts at {restaurantFrom}. Just one Reel edited from your own
                clips? That is {singleReelFrom} per video (Starter).
              </p>
              <div className="mt-3 flex flex-wrap gap-3 sm:mt-8">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
                >
                  Edit Restaurant Video
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/portfolio/bar-door-monkey"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#101214] px-6 text-sm font-medium hover:bg-[#101214] hover:text-[#f6f1ea]"
                >
                  See Published Restaurant Work
                </Link>
              </div>
            </div>

            <div className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6">
              <Video className="size-8 text-[#e85d3e]" aria-hidden="true" />
              <h2 className="mt-5 font-serif text-3xl">Restaurant video proof</h2>
              <p className="mt-4 text-sm leading-6 text-[#252a2d]">
                The{" "}
                <Link
                  href="/portfolio"
                  className="underline underline-offset-4 hover:text-[#9f3c27]"
                >
                  portfolio
                </Link>{" "}
                project <strong>Bar Door Monkey Miami</strong> is a published 55-second restaurant promo from 2020. Esteban filmed and edited it for the venue. Watch the piece to judge the work; it does not establish a booking or sales result.
              </p>
              <div className="mt-5 border-t border-[#ddd4c8] pt-4">
                <Link
                  href="/portfolio/bar-door-monkey"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#9f3c27] hover:text-[var(--em-accent-ink)]"
                >
                  Explore Bar Door Monkey Case Study
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <ServiceDecisionRail content={restaurantStartingPoints} />
      <OwnerFactAnswers path="/services/restaurant-promo-video-editing-miami" />

      <section className="border-b border-[#ddd4c8] py-12 sm:py-16 lg:py-20" data-section="restaurant-editing-or-shoot">
        <Container size="xl">
          <div className="mx-auto max-w-4xl">
            <p className="text-xs font-medium uppercase text-[#5a6066]">Choose the right starting point</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl">Should a Miami restaurant edit existing footage or plan a shoot?</h2>
            <div className="mt-6 space-y-5 text-base leading-8 text-[#252a2d]">
              <p>
                Start with editing when your team already has original clips that clearly show the dish, drink, room, or person behind the message. Send the strongest takes, the correct menu names, the first channel for the post, and one action the viewer should take. That gives the edit enough material to make one focused social video without assuming a filming day.
              </p>
              <p>
                Plan a shoot only when an essential scene is missing: the preparation, the dining room, the owner explanation, or the product detail that makes the offer understandable. New filming is scoped separately around the venue and the content goal. Before either route, use the <Link href="/guides/video-content-ideas-for-restaurants" className="underline underline-offset-4 hover:text-[#9f3c27]">restaurant video content guide</Link> to make a short shot list, then compare the finished work in <Link href="/portfolio/juanchis-burguer" className="underline underline-offset-4 hover:text-[#9f3c27]">Juanchis Burguer</Link>, <Link href="/portfolio/portosole" className="underline underline-offset-4 hover:text-[#9f3c27]">Portosole</Link>, and <Link href="/portfolio/bar-door-monkey" className="underline underline-offset-4 hover:text-[#9f3c27]">Bar Door Monkey Miami</Link>.
              </p>
              <p>
                This page is for a restaurant&apos;s own promotion. If you run a food-and-places account and have your own visit footage to turn into posts, use the <Link href="/services/food-and-places-creator-video-editing-miami" className="underline underline-offset-4 hover:text-[#9f3c27]">food and places creator editing page</Link> instead. The footage, account, and final publishing decision stay with the person who is asking for the edit.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#ddd4c8] py-12 sm:py-16 lg:py-20">
        <Container size="xl">
          <div className="mx-auto max-w-4xl">
            <p className="text-xs font-medium uppercase text-[#5a6066]">Editing approach</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
              Build a food reel around the moments people can see.
            </h2>
            <div className="mt-8 space-y-6 text-base leading-8 text-[#252a2d]">
              {/* Split into two question-shaped subsections on 2026-10-06: the
                  block measured 271 words, over the citable ceiling. The prose
                  is untouched — only headings were added, so no claim moved. */}
              <h3 className="font-serif text-2xl">What should the reel be built around?</h3>
              <p>
                A useful restaurant promo starts with a clear subject: a signature dish, a new menu item, a beverage ritual, a dining moment, or a short message from the team. For short-form viewing, the edit leads with the strongest moment that subject offers, then gives the viewer enough context to understand what is being served and what the restaurant wants them to do next.
              </p>
              <p>
                Pacing is shaped by the footage rather than a fixed formula. Close shots of hands, ingredients, texture, and service can sit beside wider shots that establish the room. The result can move quickly without making the food hard to read: each clip earns its place by showing preparation, atmosphere, or the menu message. For ideas that help plan those shots before filming, see the <Link href="/guides/video-content-ideas-for-restaurants" className="underline underline-offset-4 hover:text-[#9f3c27]">restaurant video content guide</Link>.
              </p>
              <h3 className="mt-8 font-serif text-2xl">How do colour and a local brief affect the edit?</h3>
              <p>
                Food color treatment should support appetite and natural texture, not turn a dish into an artificial color claim; the full colour criteria are set out in the craft notes below. The available source material sets the boundary: this service edits <strong>client-supplied footage</strong>, and any capture needs are scoped separately rather than assumed.
              </p>
              <p>
                For Miami restaurants, the most useful brief usually names the local setting, dish, offer, and channel before the edit begins. A bar promo, a lunch special, and a dining-room reel may all need different pacing, captions, and opening shots. The edit can keep that local intent clear without claiming a guaranteed reservation result.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#ddd4c8] bg-[#fbf6ef] py-12 sm:py-16">
        <Container size="xl">
          <div className="mx-auto max-w-4xl">
            <p className="text-xs font-medium uppercase text-[#5a6066]">Platform-ready delivery</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
              Plan crops, captions, and handoff for the placements you use.
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              <article className="rounded-xl border border-[#ddd4c8] bg-[#f6f1ea] p-6">
                <h3 className="font-serif text-2xl">9:16 and 1:1</h3>
                <p className="mt-3 text-sm leading-6 text-[#252a2d]">Vertical 9:16 versions can be prepared for Reels and TikTok; 1:1 square versions can be requested for feeds or other placements. Each version is framed for its intended crop.</p>
              </article>
              <article className="rounded-xl border border-[#ddd4c8] bg-[#f6f1ea] p-6">
                <h3 className="font-serif text-2xl">Sound-off clarity</h3>
                <p className="mt-3 text-sm leading-6 text-[#252a2d]">Captions and subtitles can carry spoken context, menu details, or a supplied call to action when viewers are watching without sound. Text is placed to avoid obscuring the food and common interface areas.</p>
              </article>
              <article className="rounded-xl border border-[#ddd4c8] bg-[#f6f1ea] p-6">
                <h3 className="font-serif text-2xl">Organized feedback</h3>
                <p className="mt-3 text-sm leading-6 text-[#252a2d]">Share footage with the dish names, brand assets, preferred message, and intended placements. A draft gives the restaurant a point to provide consolidated, time-stamped notes for the agreed revision scope.</p>
              </article>
            </div>
            <p className="mt-8 text-base leading-8 text-[#252a2d]">
              The handoff is simpler when folders identify the dish, date, camera orientation, and any must-use clips. Include menu spelling, logo files, and approved wording with the <strong>client-supplied footage</strong>. The <Link href="/guides/remote-video-editing-handoff" className="underline underline-offset-4 hover:text-[#9f3c27]">remote editing handoff guide</Link> explains a practical way to organize that material before it is shared.
            </p>
          </div>
        </Container>
      </section>

      <ServiceInquiryRail
        service={{
          serviceId: "restaurant_promo_video",
          serviceName: "restaurant promo video editing",
          goalPrompt: "turn food, dining-room, or staff footage into a promo reel",
          assetPrompt: "dish names, raw clips, menu wording, logo files, and the offer or booking action",
          proofHref: "/portfolio/bar-door-monkey",
          proofLabel: "Review restaurant video proof",
        }}
      />

      <section className="border-b border-[#ddd4c8] py-12 sm:py-16">
        <Container size="xl">
          <p className="text-xs font-medium uppercase text-[#5a6066]">
            Connected Services & Solutions
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
            Complete visual production for hospitality & dining.
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/contact"
              className="group rounded-xl border border-[#ddd4c8] bg-[#fbf6ef] p-6 transition hover:border-[#e85d3e]"
            >
              <h3 className="font-serif text-2xl">Real Still Photography</h3>
              <p className="mt-2 text-sm leading-6 text-[#5a6066]">Ask about a separately scoped session for dishes, drinks, or the restaurant space. Share location, intended use, and dates; availability and deliverables are confirmed before booking.</p>
              <span className="mt-4 inline-flex text-sm font-medium text-[#9f3c27] group-hover:underline">Describe the photo brief</span>
            </Link>
            <Link
              href="/services/food-and-places-creator-video-editing-miami"
              data-cta="restaurant_food_creator_related"
              className="group rounded-xl border border-[#ddd4c8] bg-[#fbf6ef] p-6 transition hover:border-[#e85d3e]"
            >
              <h3 className="font-serif text-2xl">Food &amp; Places Creator Editing</h3>
              <p className="mt-2 text-sm leading-6 text-[#5a6066]">Editing restaurant visits and local recommendations for your own creator account.</p>
              <span className="mt-4 inline-flex text-sm font-medium text-[#9f3c27] group-hover:underline">Explore creator editing</span>
            </Link>

            <Link
              href="/services/ai-food-photography-restaurants"
              className="group rounded-xl border border-[#ddd4c8] bg-[#fbf6ef] p-6 transition hover:border-[#e85d3e]"
            >
              <UtensilsCrossed className="size-6 text-[#e85d3e]" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl">AI Food Photography</h3>
              <p className="mt-2 text-sm leading-6 text-[#5a6066]">
                AI-assisted dish rendering and dining atmosphere staging for digital menus and delivery platforms.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase text-[#9f3c27] group-hover:underline">
                Explore AI Food Photos
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/services/short-form-video-editor-miami"
              className="group rounded-xl border border-[#ddd4c8] bg-[#fbf6ef] p-6 transition hover:border-[#e85d3e]"
            >
              <Scissors className="size-6 text-[#e85d3e]" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl">Short-Form Video Editing</h3>
              <p className="mt-2 text-sm leading-6 text-[#5a6066]">
                High-retention 9:16 vertical reels with sound design and animated captions for Instagram and TikTok.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase text-[#9f3c27] group-hover:underline">
                Explore Short-Form Editing
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/services/brand-video-production-miami"
              className="group rounded-xl border border-[#ddd4c8] bg-[#fbf6ef] p-6 transition hover:border-[#e85d3e]"
            >
              <Sparkles className="size-6 text-[#e85d3e]" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl">Brand Video in Miami</h3>
              <p className="mt-2 text-sm leading-6 text-[#5a6066]">
                Brand films for venues and hospitality groups that want more than a menu promo.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase text-[#9f3c27] group-hover:underline">
                Explore Brand Video
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </Container>
      </section>


      {/*
        Craft depth, at parity with the Spanish page.
        Measured 2026-10-06 with scripts/dual-audience-gate.mjs: the Spanish
        restaurant page PASSED with three sections in the 100-180 word citable
        band; this English page FAILED with zero, because every section was
        46-90 words — thin, not long.
        Every claim below is a translation of copy already published in Spanish
        at /es/edicion-de-video-promocional-para-restaurantes-miami. Nothing new
        is asserted, and the Spanish hedges are carried over deliberately: no
        promised turnaround, no fixed revision count, and colour work is not
        offered as a substitute for a good shot.
      */}
      <section className="border-b border-[#ddd4c8] py-12 sm:py-16 lg:py-20" data-section="restaurant-craft">
        <Container size="xl">
          <div className="mx-auto max-w-4xl space-y-10">
            <div className="border-b border-[#ddd4c8] pb-6">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9f3c27]">
                Scope and technical criteria
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
                How a restaurant promo edit is actually put together
              </h2>
            </div>

            <article className="space-y-4">
              <h3 className="font-serif text-2xl sm:text-3xl">How is a dish or menu reel structured?</h3>
              <p className="text-base leading-8 text-[#252a2d]">
                A food reel can start from a single clear idea: a signature dish, a drink, a
                preparation step, the atmosphere of the room, or a short message from the team.
                The edit can open on the most immediate visual detail — steam, a knife cut, a
                sauce, plating, or a pour — and then order the shots so the viewer understands
                what is on offer and what the restaurant wants them to do next. There is no
                single sequence that suits every venue. Close-ups of ingredients, hands and
                texture can alternate with wider shots of service or the dining room. Pace is
                set by the available footage and by the message, and a shot is never cut short
                of the point where the dish stops reading on screen.
              </p>
            </article>

            <article className="space-y-4">
              <h3 className="font-serif text-2xl sm:text-3xl">How is colour handled so food keeps its natural texture?</h3>
              <p className="text-base leading-8 text-[#252a2d]">
                Colour work aims to keep food looking appetising while holding on to its natural
                texture. Exposure, white balance, contrast and saturation are reviewed between
                clips so that kitchen light, table light, sauces and ingredients feel coherent
                inside one piece. Colour correction is not presented as a substitute for a good
                shot, and it is not offered as a promise about how the food will perform. The
                working basis is footage supplied by the client: phone or camera clips of
                preparation, plating, drinks, atmosphere and pieces to camera, together with the
                correct menu spellings and the intention behind each post. Filming needs are a
                separate conversation and are never assumed to sit inside a remote edit.
              </p>
            </article>

            <article className="space-y-4">
              <h3 className="font-serif text-2xl sm:text-3xl">Which versions and on-screen text come with the edit?</h3>
              <p className="text-base leading-8 text-[#252a2d]">
                Scope can include a vertical 9:16 version for Instagram Reels and TikTok, plus a
                square 1:1 version where a placement needs one. Crops are checked so the dish,
                the product and any important text stay visible in every format. Captions or
                short on-screen text can carry a spoken line, a menu detail, or a call to action
                supplied by the restaurant, so the message still lands when the audio is off.
                Text is placed to avoid covering the plate and the areas platform controls
                usually occupy. It does not replace information the business needs to confirm
                before publishing — prices, hours and offers stay the restaurant&rsquo;s to verify.
              </p>
            </article>

            <article className="space-y-4">
              <h3 className="font-serif text-2xl sm:text-3xl">How should footage be delivered, and how does review work?</h3>
              <p className="text-base leading-8 text-[#252a2d]">
                Delivery is clearest when folders name the dish, the date, the camera orientation
                and the shots that cannot be dropped. Alongside the footage, a restaurant can
                share its logo, typefaces, menu spelling, references, and the channels where the
                piece will run. Once a draft is shared, notes work best gathered with timestamps,
                covering shot selection, pace, on-screen text or calls to action. The number of
                revision rounds is agreed per project rather than assumed, and no delivery
                deadline is implied here. That order keeps feedback specific and keeps the
                conversation on the footage and the goals that were set at the start.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#ddd4c8] py-12 sm:py-16">
        <Container size="xl">
          <div className="grid gap-8 lg:grid-cols-[.8fr_1fr]">
            <div>
              <p className="text-xs font-medium uppercase text-[#5a6066]">Frequently asked questions</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight">Practical details before you share restaurant footage.</h2>
            </div>
            <div className="grid gap-3">
              {faqs.map((faq) => (
                <article key={faq.question} className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-5">
                  <h3 className="font-serif text-2xl">{faq.question}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#252a2d]">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#ddd4c8] bg-[#fbf6ef] py-12 sm:py-16">
        <Container size="xl">
          <p className="text-xs font-medium uppercase text-[#5a6066]">
            Practical Production Guidance
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
            Guides to plan and scale your restaurant video content.
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <Link
              href="/guides/video-content-ideas-for-restaurants"
              className="group rounded-xl border border-[#ddd4c8] bg-[#f6f1ea] p-6 transition hover:border-[#e85d3e]"
            >
              <FileText className="size-6 text-[#1a9fa3]" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl">
                Video Content Ideas That Bring Customers to Your Restaurant
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#5a6066]">
                Simple, high-impact video concepts for restaurants and bars to showcase signature dishes, kitchen action, and dining energy.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase text-[#9f3c27] group-hover:underline">
                Read Restaurant Video Guide
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/guides/how-to-use-instagram-reels-for-business"
              className="group rounded-xl border border-[#ddd4c8] bg-[#f6f1ea] p-6 transition hover:border-[#e85d3e]"
            >
              <Compass className="size-6 text-[#1a9fa3]" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl">
                How to Use Instagram Reels for Business
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#5a6066]">
                A practical guide to structuring 15-to-30 second reels with strong opening hooks and direct calls to action.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase text-[#9f3c27] group-hover:underline">
                Read Reels Strategy Guide
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </Container>
      </section>

      <EventSeasonLinks locale="en" path="/services/restaurant-promo-video-editing-miami" />
      <SeasonalAnswer path="/services/restaurant-promo-video-editing-miami" />
      <NicheAnswers path="/services/restaurant-promo-video-editing-miami" fact={String(metadata.description ?? "")} />
      <PriorityLinks path="/services/restaurant-promo-video-editing-miami" locale="en" />
      <section className="pb-12 sm:pb-16 pt-12">
        <Container size="xl">
          <div className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-medium uppercase text-[#5a6066]">
                  Get Started
                </p>
                <h2 className="mt-3 font-serif text-4xl">
                  Promoting a restaurant or bar in Miami?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#252a2d]">
                  Send raw food footage or kitchen clips to start post-production, or calculate your custom project scope online.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/calculator"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#101214] px-5 text-sm font-medium hover:bg-[#101214] hover:text-[#f6f1ea]"
                >
                  <Calculator className="size-4" aria-hidden="true" />
                  Budget Calculator
                </Link>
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
      <SubQuestions page="restaurant-video-miami" locale="en" />
    </main>
  );
}
