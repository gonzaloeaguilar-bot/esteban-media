import { GeoServicePage, type GeoServicePageContent } from "@/components/geo-service-page";
import { PageUpdated } from "@/components/page-updated";
import { Container } from "@/components/ui/container";
import { ServiceDeepDive } from "@/components/service-depth";
import { creatorEnPages, type CreatorDive, type CreatorEnPage } from "@/lib/creator-lane-pages";
import { smbEnPages } from "@/lib/smb-lane-pages";
import { sfEnPages } from "@/lib/spanish-first-lane-pages";
import { buildPageMetadata } from "@/lib/site-metadata";
import { ToolLinks } from "@/components/tool-answer-page";
import { TOOL_LINKS_BY_PATH } from "@/lib/tool-answer-pages";

export function creatorPage(path: string): CreatorEnPage {
  const page = [...creatorEnPages, ...smbEnPages, ...sfEnPages].find((p) => p.path === path);
  if (!page) throw new Error(`creator lane page not found: ${path}`);
  return page;
}

export function buildCreatorMetadata(path: string) {
  const page = creatorPage(path);
  return buildPageMetadata({ title: page.metaTitle, description: page.metaDescription, path, locale: "en" });
}

export function creatorContent(path: string): GeoServicePageContent {
  return toContent(creatorPage(path));
}

function toContent(page: CreatorEnPage): GeoServicePageContent {
  return {
    path: page.path,
    eyebrow: page.eyebrow,
    title: page.h1,
    description: page.description,
    locationLabel: "Fort Lauderdale / Broward / Miami-Dade / Remote",
    proofTitle: page.proof.title,
    proofText: page.proof.text,
    proofHref: page.proof.href,
    proofLabel: page.proof.label,
    primaryCta: "Ask for a quote",
    contactSource: page.contactSource,
    secondaryHref: "/pricing",
    secondaryLabel: "See all published prices",
    serviceName: page.serviceName,
    serviceDescription: page.serviceDescription,
    serviceType: page.serviceType,
    areaServed: "Fort Lauderdale, Broward County, Miami-Dade County, FL, and remote",
    answerService: page.serviceType,
    answerFirst: page.answerFirst,
    answerQuestion: page.answerQuestion,
    pricingQuestion: page.pricingQuestion,
    craftHeading: page.craftHeading,
    craft: page.craft,
    depthHeading: page.depthHeading,
    depth: page.depth,
    faqHeading: page.faqHeading,
    faqs: page.faqs,
    relatedHeading: page.relatedHeading,
    related: page.related,
    inquiry: {
      ...page.inquiry,
      proofHref: page.proof.href,
      proofLabel: page.proof.label,
    },
  };
}

export function CreatorDiveBlock({ dive, path, locale }: { dive: CreatorDive; path: string; locale: "en" | "es" }) {
  return (
    <>
      <section className="border-b border-[#ddd4c8] py-4" data-section="creator-lane-updated">
        <Container size="xl">
          <div className="mx-auto max-w-4xl">
            <PageUpdated path={path} locale={locale} className="text-xs text-[#5a6066]" />
          </div>
        </Container>
      </section>
      <Container size="xl">
        <div className="mx-auto max-w-4xl pb-4">
          <ToolLinks links={TOOL_LINKS_BY_PATH[path] ?? []} locale={locale} />
        </div>
      </Container>
      <ServiceDeepDive id={dive.id} title={dive.title} destinations={dive.destinations} sections={dive.sections} />
    </>
  );
}
