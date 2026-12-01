import { DroneVideographyPage, droneVideographyJsonLd } from "@/components/drone-videography-page";
import { buildServicePageNodes } from "@/components/service-depth";
import { DRONE_VIDEOGRAPHY_EN, DRONE_VIDEOGRAPHY_PATHS } from "@/lib/drone-videography-content";
import { buildPageMetadata } from "@/lib/site-metadata";

// Demand: 2026-11-29 search-term map, "drone videography fort lauderdale"
// uncovered; owner confirmed drone as a partner-flown service 2026-11-30.
export const metadata = buildPageMetadata({
  title: DRONE_VIDEOGRAPHY_EN.metaTitle,
  description: DRONE_VIDEOGRAPHY_EN.metaDescription,
  path: DRONE_VIDEOGRAPHY_PATHS.en,
  locale: "en",
});

const base = droneVideographyJsonLd("en");
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    ...base["@graph"].filter((node) => node["@type"] !== "WebPage" && node["@type"] !== "BreadcrumbList"),
    ...buildServicePageNodes({
      path: DRONE_VIDEOGRAPHY_PATHS.en,
      name: DRONE_VIDEOGRAPHY_EN.metaTitle,
      description: DRONE_VIDEOGRAPHY_EN.metaDescription,
      crumb: DRONE_VIDEOGRAPHY_EN.crumb,
    }),
  ],
};

export default function DroneVideographyFortLauderdalePage() {
  return <DroneVideographyPage locale="en" jsonLd={jsonLd} />;
}
