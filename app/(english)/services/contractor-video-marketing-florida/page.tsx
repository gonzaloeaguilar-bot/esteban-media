import Link from "next/link";
import { ArrowRight, Hammer, Mail, Phone } from "lucide-react";

import { Container } from "@/components/ui/container";
import { PORTED_SERVICE_FAQS } from "@/lib/service-depth-content";
import {
  ServiceAnswerFirst,
  ServiceDeepDive,
  ServiceFaqs,
  buildServiceFaqSchema,
  buildServicePageNodes,
} from "@/components/service-depth";
import { ClientReviews } from "@/components/client-reviews";
import { CONTRACTOR_VIDEO_MARKETING_DEEP_DIVE } from "@/lib/service-deep-dive-content";
import { SHORT_FORM, usd } from "@/lib/pricing";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl, site } from "@/lib/site";
import { EventSeasonLinks } from "@/components/event-content-page";
import { NicheAnswers } from "@/components/niche-answers";
import { withNicheService } from "@/lib/niche-answers";

export const metadata = buildPageMetadata({
  title: "HVAC & Contractor Video Production Florida | Esteban Moreno Media",
  description:
    "HVAC and contractor video production in Florida: jobsite video for roofing, HVAC, and solar companies with crew features and storm-season reviews.",
  path: "/services/contractor-video-marketing-florida",
  locale: "en",
});

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildServiceFaqSchema(
        absoluteUrl("/services/contractor-video-marketing-florida"),
        PORTED_SERVICE_FAQS["/services/contractor-video-marketing-florida"],
      ),
      ...buildServicePageNodes({
        path: "/services/contractor-video-marketing-florida",
        name: "HVAC & Contractor Video Production Florida",
        description:
          "HVAC and contractor video production in Florida: jobsite video for roofing, HVAC, and solar companies with crew features and storm-season reviews.",
        crumb: "Contractor Video Marketing Florida",
      }),
      {
        "@type": "Service",
        "@id": absoluteUrl("/services/contractor-video-marketing-florida#service"),
        name: "HVAC & Contractor Video Production Florida",
        description:
          "HVAC and contractor video production in Florida: jobsite video for roofing, HVAC, and solar companies with crew features and storm-season reviews.",
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: "Miami / Fort Lauderdale / West Palm Beach / Orlando / Tampa",
        serviceType: "Contractor video marketing",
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
              "/services/contractor-video-marketing-florida",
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
                Contractor Video Marketing Florida
              </li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
            <div>
              <p className="text-xs font-medium uppercase text-[#5a6066]">
                Florida Statewide / Trade Contractor Video Marketing
              </p>
              <h1 className="mt-4 max-w-4xl font-serif em-display">
                Contractor Video Marketing in Florida.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#252a2d]">
                Jobsite video production for roofing, HVAC, and solar contractors across Florida: crew craftsmanship, equipment installations, and customer reviews.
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
              <Hammer className="size-8 text-[#e85d3e]" aria-hidden="true" />
              <h2 className="mt-5 font-serif text-3xl">What contractor commercial proof is available?</h2>
              <p className="mt-4 text-sm leading-6 text-[#252a2d]">
                Review our verified production work and cinematography pacing. Watch our published <Link href="/portfolio/bar-door-monkey" className="underline decoration-[#e85d3e] underline-offset-4">Watch Published Commercial Production Work</Link>.
              </p>
              <Link
                href="/portfolio/bar-door-monkey"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27]"
              >
                Watch Published Commercial Production Work
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <ServiceAnswerFirst
        service="contractor video marketing"
        answerOverride="Esteban Moreno Media provides jobsite video production and marketing for Florida HVAC, roofing, and specialty trade contractors. From compressor changeouts and duct installations to emergency storm repairs, filming captures real field craftsmanship, jobsite safety rules, and homeowner reviews across South and Central Florida. Production starts with existing jobsite footage or scheduled on-location filming, with written quotes and scope confirmed before work begins."
      />

      <section
        className="border-b border-[#ddd4c8] py-10 sm:py-12"
        aria-labelledby="home-service-heading"
        data-section="contractor_home_service_edit"
      >
        <Container size="xl">
          <div className="max-w-3xl">
            <h2 id="home-service-heading" className="font-serif text-3xl leading-tight sm:text-4xl">
              Can an HVAC or home-service company get its jobsite clips edited into Reels?
            </h2>
            <p className="mt-4 text-base leading-7 text-[#252a2d]">
              Yes. If your technicians or office already film the work on a phone, Esteban Moreno Media edits those clips remotely into captioned Reels, TikToks and Shorts. Send the original files, one idea per video, such as a before and after, an install or a maintenance tip, and the platform it will run on. You get a vertical cut with captions inside the safe zones and one closing action, like a call or a message. Editing starts from {usd(SHORT_FORM.perVideoFrom)} a video, and every project gets a written quote first. Filming on site is scoped separately, only when the footage does not exist yet. Ask the homeowner before you show a face, a street number or the inside of a home.
            </p>
            <p className="mt-4 text-sm leading-6 text-[#252a2d]">
              <Link href="/resources/remote-editing-handoff-checklist" className="underline decoration-[#e85d3e] underline-offset-4">
                What to send with your clips
              </Link>
              {" · "}
              <Link href="/services/reels-editor-fort-lauderdale" className="underline decoration-[#e85d3e] underline-offset-4">
                How Reels editing works in Fort Lauderdale
              </Link>
            </p>
          </div>
        </Container>
      </section>

      <ClientReviews locale="en" compact />

      <ServiceDeepDive
        id={CONTRACTOR_VIDEO_MARKETING_DEEP_DIVE.id}
        title={CONTRACTOR_VIDEO_MARKETING_DEEP_DIVE.title}
        destinations={CONTRACTOR_VIDEO_MARKETING_DEEP_DIVE.destinations}
        sections={CONTRACTOR_VIDEO_MARKETING_DEEP_DIVE.sections}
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
                  Growing a roofing, HVAC, or solar contracting firm in Florida?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#252a2d]">
                  Share your primary trades, service territories, active jobsites, and target marketing channels for a fast quote.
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
        faqs={PORTED_SERVICE_FAQS["/services/contractor-video-marketing-florida"]}
        sectionId="ported-faq"
      />
      <EventSeasonLinks locale="en" path="/services/contractor-video-marketing-florida" />
      <NicheAnswers path="/services/contractor-video-marketing-florida" fact={String(metadata.description ?? "")} />
    </main>
  );
}
