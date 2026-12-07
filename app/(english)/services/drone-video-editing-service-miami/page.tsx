import Link from "next/link";
import { ArrowRight, Video, Mail, Phone } from "lucide-react";

import { Container } from "@/components/ui/container";
import { PORTED_SERVICE_FAQS } from "@/lib/service-depth-content";
import {
  ServiceAnswerFirst,
  ServiceFaqs,
  buildServiceFaqSchema,
  buildServicePageNodes,
} from "@/components/service-depth";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl, site } from "@/lib/site";
import { NicheAnswers } from "@/components/niche-answers";
import { NearMeAnswer } from "@/components/near-me-answer";
import { DRONE_NEAR_ME } from "@/lib/near-me-answers";
import { SHORT_FORM, usd } from "@/lib/pricing";
import { withNicheService } from "@/lib/niche-answers";

export const metadata = buildPageMetadata({
  // Near-me gap fill 2026-11-26: "drone videographer near me" (3 engines) had
  // no owner page; GSC 90d showed 0 impressions for any drone phrase.
  title: "Drone Video Editing Miami & Aerial Shoots With a Part 107 Pilot",
  description: `Drone video editing in Miami and Fort Lauderdale: your aerial footage edited from ${usd(SHORT_FORM.perVideoFrom)} per video, and aerial shoots flown by a separately verified FAA Part 107 pilot, quoted per project.`,
  path: "/services/drone-video-editing-service-miami",
  locale: "en",
});

export default function DroneVideoEditingServiceMiamiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildServiceFaqSchema(absoluteUrl("/services/drone-video-editing-service-miami"), PORTED_SERVICE_FAQS["/services/drone-video-editing-service-miami"]),
      ...buildServicePageNodes({
        path: "/services/drone-video-editing-service-miami",
        name: "Drone Video Editing Service Miami",
        description:
          "Drone video editing service in Miami: 4K aerial footage post-production, horizon color grading, video stabilization, and speed ramping.",
        crumb: "Drone Video Editing Service",
      }),
      {
        "@type": "Service",
        "@id": absoluteUrl("/services/drone-video-editing-service-miami#service"),
        name: "Drone Video Editing Service Miami",
        description:
          "Aerial drone video post-production service, 4K horizon color correction, aerial footage stabilization, and drone video edits in Miami.",
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: "Miami-Dade / Broward / Palm Beach",
        serviceType: "Drone video editing service",
      },
    ],
  };

  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(withNicheService("/services/drone-video-editing-service-miami", jsonLd)) }}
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
                Drone Video Editing Service
              </li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
            <div>
              <p className="text-xs font-medium uppercase text-[#5a6066]">
                Miami / Aerial Post-Production
              </p>
              <h1 className="mt-4 max-w-4xl font-serif em-display">
                Drone Video Editing Service in Miami.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#252a2d]">
                Stabilize 4K drone shots, correct ocean color tones, and apply smooth speed ramping for real estate, marine, and event operators.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
                >
                  Edit Drone Footage
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6">
              <Video className="size-8 text-[#e85d3e]" aria-hidden="true" />
              <h2 className="mt-5 font-serif text-3xl">Drone video proof</h2>
              <p className="mt-4 text-sm leading-6 text-[#252a2d]">
                On the{" "}
                <Link
                  href="/portfolio/banacol"
                  className="underline underline-offset-4 hover:text-[#9f3c27]"
                >
                  Banacol
                </Link>{" "}
                case study (past agency work in Colombia, 2021) shows three days of aerial footage of export operations in Urabá for the Jungelbox agency. In South Florida, aerial footage is flown by an FAA Part 107 licensed pilot partner (a separately verified FAA Part 107 pilot), while Esteban plans, directs and edits.
              </p>
              <Link
                href="/services/drone-videography-fort-lauderdale"
                data-cta="drone_editing_to_drone_ftl"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27] underline underline-offset-4"
              >
                Need the flight too? Drone videography in Fort Lauderdale
              </Link>
              <Link
                href="/case-studies/banacol"
                data-cta="drone_hero_proof"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27]"
              >
                Read the Banacol drone case study
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
      <NearMeAnswer content={DRONE_NEAR_ME} />
      <ServiceAnswerFirst service="Drone video editing service" />

      <section className="pb-12 sm:pb-16">
        <Container size="xl">
          <div className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-medium uppercase text-[#5a6066]">
                  Get Started
                </p>
                <h2 className="mt-3 font-serif text-4xl">
                  Have 4K drone files ready for post-production?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#252a2d]">
                  Send raw drone files for professional editing.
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
        faqs={PORTED_SERVICE_FAQS["/services/drone-video-editing-service-miami"]}
        sectionId="ported-faq"
      />
      <NicheAnswers path="/services/drone-video-editing-service-miami" fact={String(metadata.description ?? "")} />
    </main>
  );
}
