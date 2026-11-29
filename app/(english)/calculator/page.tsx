import Link from "next/link";
import { Container } from "@/components/ui/container";
import { VideoBudgetEstimator } from "@/components/video-budget-estimator";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl } from "@/lib/site";
import { SHORT_FORM, filmingPriceText, shortFormWeeklyText, usd } from "@/lib/pricing";

export const metadata = buildPageMetadata({
  title: "Video Editing Cost Calculator | South Florida",
  description: "Use this video editing cost calculator to estimate a project range, turnaround and scope for Reels, YouTube, corporate video, real estate and more.",
  path: "/calculator",
  locale: "en",
});

export default function CalculatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": absoluteUrl("/calculator#webpage"),
    url: absoluteUrl("/calculator"),
    name: "Video Production & Editing Budget Calculator",
    description:
      "Estimate your video editing costs and turnaround time for Reels, YouTube, corporate SOPs, and drone projects.",
    isPartOf: { "@id": absoluteUrl("/#website") },
  };

  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="py-12 sm:py-16">
        <Container size="xl">
          <nav aria-label="Breadcrumbs" className="mb-8 text-sm text-[#5a6066]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#9f3c27]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#252a2d]">
                Budget Calculator
              </li>
            </ol>
          </nav>
          {/* Server-rendered H1: the tool below is a client component whose
              headings start at h3 (SEO/GEO audit 2026-10-10, fix 11). */}
          <h1 className="mb-8 max-w-4xl font-serif text-4xl leading-tight sm:text-5xl">
            Video Production &amp; Editing Budget Calculator
          </h1>

          <VideoBudgetEstimator locale="en" />

          {/* 2026-11-29: the estimator is client-rendered, so crawlers that run no
              JavaScript saw 139 words and one price here. This section carries the
              published starting prices in the served HTML, from lib/pricing only. */}
          <section aria-labelledby="calculator-prices" className="mt-12 max-w-3xl">
            <h2 id="calculator-prices" className="font-serif text-2xl leading-snug sm:text-3xl">
              What does video editing cost in South Florida?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3a3f44]">
              Short-form editing for Reels, TikTok and Shorts starts at {usd(SHORT_FORM.perVideoFrom)} per
              video when you already have the clips. Weekly plans run {shortFormWeeklyText("en")}. Editing is
              remote, so you send files by link and nothing needs a visit. When the clips do not exist yet,
              on-location filming in Broward or Miami-Dade is a separate paid service, {filmingPriceText("en")}.
              Every project gets a written quote before work starts.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#3a3f44]">
              See every published rate on the{" "}
              <Link href="/pricing" className="font-semibold text-[#9f3c27] underline underline-offset-4">
                pricing page
              </Link>
              , or compare per-video and weekly Reels costs with the{" "}
              <Link
                href="/reels-editing-cost-calculator"
                className="font-semibold text-[#9f3c27] underline underline-offset-4"
              >
                Reels editing cost calculator
              </Link>
              .
            </p>
          </section>
        </Container>
      </section>
    </main>
  );
}
