import { SameNightEventPage, sameNightJsonLd } from "@/components/same-night-event-page";
import { buildServicePageNodes } from "@/components/service-depth";
import { SAME_NIGHT_EN, SAME_NIGHT_PATHS } from "@/lib/same-night-event-content";
import { buildPageMetadata } from "@/lib/site-metadata";

// New owner-requested offer (2026-12-13): same-night event Reels shot on a phone.
// Same-night social content is a gap in the 2026-12-13 competitor catalog; see
// lib/same-night-event-content.ts for the evidence and the price rule.
export const metadata = buildPageMetadata({
  title: SAME_NIGHT_EN.metaTitle,
  description: SAME_NIGHT_EN.metaDescription,
  path: SAME_NIGHT_PATHS.en,
  locale: "en",
});

const base = sameNightJsonLd("en");
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    ...base["@graph"].filter((node) => node["@type"] !== "WebPage" && node["@type"] !== "BreadcrumbList"),
    ...buildServicePageNodes({
      path: SAME_NIGHT_PATHS.en,
      name: SAME_NIGHT_EN.metaTitle,
      description: SAME_NIGHT_EN.metaDescription,
      crumb: SAME_NIGHT_EN.crumb,
    }),
  ],
};

export default function SameNightEventContentPage() {
  return <SameNightEventPage locale="en" jsonLd={jsonLd} />;
}
