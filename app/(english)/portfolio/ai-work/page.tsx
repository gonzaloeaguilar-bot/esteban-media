import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { PageUpdated } from "@/components/page-updated";
import { AI_WORK_ITEMS, type AiWorkItem } from "@/lib/ai-work";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl } from "@/lib/site";

// AI work portfolio (2026-12-24): the nine examples Esteban approved for
// public use on 2026-12-23. This is the page he sends clients who ask for
// AI work references. Copy is limited to the approved titles/descriptions
// in lib/ai-work.ts; no results, reviews, prices, or turnaround are claimed.
// Design follows the existing /portfolio system: warm paper #f6f1ea, ink
// #101214, serif display type, one rust accent (#9f3c27 / #f0b384 on dark).

const title = "AI Work Portfolio | Esteban Moreno Media";
const description =
  "AI commercials, listing videos, explainer reels, and product imagery by Esteban Moreno Media: examples for real estate, home services, wellness, and automotive brands.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/portfolio/ai-work",
  locale: "en",
  images: [
    {
      url: absoluteUrl("/portfolio/ai-work/dupont-commercial.jpg"),
      width: 1280,
      height: 720,
      alt: "Frame from the DuPont International Realty AI commercial",
    },
  ],
});

function durationIso(seconds: number) {
  return `PT${seconds}S`;
}

const pageJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": absoluteUrl("/portfolio/ai-work"),
  name: title,
  description,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: AI_WORK_ITEMS.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item:
        item.kind === "video"
          ? {
              "@type": "VideoObject",
              name: item.title,
              description: item.description,
              contentUrl: absoluteUrl(item.src),
              thumbnailUrl: absoluteUrl(item.poster),
              duration: durationIso(item.durationSeconds),
            }
          : {
              "@type": "ImageObject",
              name: item.title,
              description: item.description,
              contentUrl: absoluteUrl(item.src),
            },
    })),
  },
};

function WorkVideo({ item }: { item: Extract<AiWorkItem, { kind: "video" }> }) {
  return (
    <video
      className={
        item.aspect === "16:9"
          ? "aspect-video w-full bg-[#101214] object-cover"
          : "aspect-[9/16] w-full bg-[#101214] object-cover"
      }
      controls
      preload="none"
      poster={item.poster}
      playsInline
      aria-label={item.title}
    >
      <source src={item.src} type="video/mp4" />
    </video>
  );
}

export default function AiWorkPortfolioPage() {
  const [featured, ...rest] = AI_WORK_ITEMS;

  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />

      <section className="bg-[#101214] py-8 text-[#f6f1ea] sm:py-12" data-section="ai-work-hero">
        <Container size="xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#f0b384]">
            AI work portfolio
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">
            AI work, shown not described.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#d8d0c7]">
            AI commercials, listing videos, explainer reels, and product
            imagery made by Esteban Moreno Media. Press play: every piece
            below is a finished example a client can judge in seconds.
          </p>
          <PageUpdated
            path="/portfolio/ai-work"
            locale="en"
            className="mt-3 text-xs text-[#b9b2aa]"
          />
        </Container>
      </section>

      {featured && featured.kind === "video" ? (
        <section
          className="border-b border-[#d6ccc0] py-6 sm:py-10"
          aria-labelledby="featured-ai-work-heading"
          data-section="ai-work-featured"
        >
          <Container size="xl">
            <div className="grid gap-5 lg:grid-cols-[1.25fr_.75fr] lg:items-center">
              <WorkVideo item={featured} />
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9f3c27]">
                  Featured example
                </p>
                <h2
                  id="featured-ai-work-heading"
                  className="mt-2 font-serif text-3xl leading-tight sm:text-4xl"
                >
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#3f4548]">
                  {featured.description}
                </p>
                <Link
                  href="/ai-video-services"
                  className="mt-4 inline-flex min-h-11 items-center gap-2 font-medium text-[#9f3c27] underline underline-offset-4"
                  data-cta="ai-work-to-ai-video-services"
                >
                  How AI video is scoped and ordered
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      <section className="py-10 sm:py-14" aria-label="AI work examples" data-section="ai-work-grid">
        <Container size="xl">
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((item) => (
              <article key={item.id}>
                {item.kind === "video" ? (
                  <WorkVideo item={item} />
                ) : (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={896}
                    height={1200}
                    className="aspect-[3/4] w-full bg-[#efe7db] object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                )}
                <h2 className="mt-3 font-serif text-2xl leading-tight">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-[#3f4548]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-[#d6ccc0] py-10 sm:py-14" data-section="ai-work-cta">
        <Container size="xl">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl leading-tight sm:text-4xl">
              Want a piece like one of these?
            </h2>
            <p className="mt-3 text-base leading-7 text-[#3f4548]">
              Send the offer, logo, and photos you already have. The AI scope
              is quoted in writing before work begins.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex min-h-11 items-center gap-2 font-medium text-[#9f3c27] underline underline-offset-4"
              data-cta="ai-work-contact"
            >
              Ask about AI work
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
