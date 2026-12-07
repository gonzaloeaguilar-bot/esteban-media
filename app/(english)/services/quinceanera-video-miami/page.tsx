import Link from "next/link";
import { NeedSomeoneThisWeek } from "@/components/need-someone-this-week";
import { ArrowRight, MessageCircle } from "lucide-react";

import { buyerQuestion } from "@/lib/buyer-question-answers";
import { Container } from "@/components/ui/container";
import {
  ServiceAnswerFirst,
  ServiceCraft,
  ServiceDeepDive,
  ServiceFaqs,
  ServiceInquiryRail,
  ServiceRelated,
  buildServiceFaqSchema,
} from "@/components/service-depth";
import { QUINCEANERA_DEPTH as depth } from "@/lib/service-depth-content";
import { QUINCEANERA_DEEP_DIVE as dive } from "@/lib/service-deep-dive-content";
import { priceSentence, whatsappHref } from "@/lib/packages";
import { RAW_FILMING_RATES, SHORT_FORM, usd } from "@/lib/pricing";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl, site } from "@/lib/site";
import { NicheAnswers } from "@/components/niche-answers";
import { withNicheService } from "@/lib/niche-answers";

const path = "/services/quinceanera-video-miami";

export const metadata = buildPageMetadata({
  title: "Quinceañera Videographer & Video in Miami",
  description: `Quinceañera highlight film and Instagram clips in Hialeah, Miami and Fort Lauderdale, edited from your footage from ${usd(SHORT_FORM.perVideoFrom)} per video; on-location filming is a paid add-on.`,
  path,
  locale: "en",
});

const inquiry = {
  serviceId: "quinceanera_video",
  serviceName: "a quinceañera video",
  goalPrompt: "get a highlight film of the party and clips to share",
  assetPrompt: "the date, the venue, who is filming and the moments that matter most",
  proofHref: "/portfolio/diana-jack",
  proofLabel: "Watch a published celebration film",
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildServiceFaqSchema(absoluteUrl(path), depth.faqs),
      {
        "@type": "Service",
        "@id": absoluteUrl(`${path}#service`),
        name: "Quinceañera Video Miami",
        description: "Highlight films and social edits for quinceañeras in Miami-Dade and Broward, edited from the family's, photographer's or guests' footage, with on-location filming as a paid add-on scoped per project.",
        provider: { "@id": absoluteUrl("/#business") },
        areaServed: "Miami-Dade / Broward / Remote",
        availableLanguage: ["Spanish", "English"],
        serviceType: "Quinceañera video editing",
      },
      {
        "@type": "BreadcrumbList",
        "@id": absoluteUrl(`${path}#breadcrumbs`),
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Services", item: absoluteUrl("/services") },
          { "@type": "ListItem", position: 3, name: "Quinceañera Video", item: absoluteUrl(path) },
        ],
      },
    ],
  };

  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(withNicheService("/services/quinceanera-video-miami", jsonLd)) }}
      />
      <section className="border-b border-[#ddd4c8] py-12 sm:py-16 lg:py-20" data-section="quinceanera-hero">
        <Container size="xl">
          <nav aria-label="Breadcrumbs" className="em-crumbs mb-8 text-sm text-[#5a6066]">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-[#9f3c27]">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/services" className="hover:text-[#9f3c27]">Services</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#252a2d]">{"Quinceañera Video"}</li>
            </ol>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1fr_.9fr] lg:items-start">
            <div>
              <p className="text-xs font-medium uppercase text-[#5a6066]">{"Quinceañeras / Families / Celebrations"}</p>
              <h1 className="mt-4 max-w-4xl font-serif em-display">{"Quinceañera video: the film of the night and the clips to share."}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#252a2d]">{"Esteban edits footage from the videographer, the photographer or the guests into a highlight film and vertical social clips the family approves. He can also film the celebration in person."}</p>
              <div className="mt-8 flex flex-wrap gap-3" data-em-hero-actions>
                <a
                  href={whatsappHref(site.phone.e164, "Hi Esteban, I'd like a quote for a quinceañera video.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="quinceanera_hero_whatsapp"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Ask for a quote on WhatsApp
                </a>
                <Link
                  href="#quinceanera-inquiry"
                  data-cta="quinceanera_hero_quote"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#101214] px-6 text-sm font-medium hover:bg-[#101214] hover:text-[#f6f1ea]"
                >
                  Send the project details
                </Link>
              </div>
              <p className="mt-5 max-w-2xl text-sm leading-6 text-[#5a6066]">
                Based in Fort Lauderdale, working across Miami-Dade and Broward. Remote editing: {priceSentence("en", "arranque").toLowerCase()}. On-location filming is a paid add-on scoped per project; the Local Presence package is {priceSentence("en", "presencia-local").toLowerCase()}.
              </p>
            </div>
            <aside className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6" data-section="quinceanera-answer">
              <h2 className="font-serif text-3xl">{depth.answer.question}</h2>
              <p className="mt-4 text-base leading-7 text-[#252a2d]">{depth.answer.answer}</p>
              <p className="mt-4 text-sm leading-6 text-[#5a6066]">{depth.proof.note}</p>
              <Link
                href={depth.proof.href}
                data-cta="quinceanera_hero_proof"
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4"
              >
                {depth.proof.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </Container>
      </section>

      <ServiceAnswerFirst
        service="quinceañera video in Hialeah and Miami"
        sectionId="quinceanera-answer"
        questionOverride={buyerQuestion("quinceanera-hialeah-instagram", "en").question}
        answerOverride={buyerQuestion("quinceanera-hialeah-instagram", "en").answer}
      />

      <ServiceCraft heading={depth.craftHeading} cards={depth.craft} sectionId="quinceanera-craft" />
      <ServiceDeepDive id={dive.id} title={dive.title} destinations={dive.destinations} sections={dive.sections} />
      <NeedSomeoneThisWeek locale="en" proof={{ href: "/portfolio/diana-jack", label: "Diana & Jack, a published wedding film (a wedding, not a quinceañera)" }} />
      <ServiceFaqs heading={depth.faqHeading} faqs={depth.faqs} sectionId="quinceanera-faq" />
      <ServiceInquiryRail service={inquiry} sectionId="quinceanera-inquiry" />
      <ServiceRelated heading={depth.relatedHeading} services={depth.related} sectionId="quinceanera-related" />
      <NicheAnswers path="/services/quinceanera-video-miami" fact={String(metadata.description ?? "")} />
    </main>
  );
}
