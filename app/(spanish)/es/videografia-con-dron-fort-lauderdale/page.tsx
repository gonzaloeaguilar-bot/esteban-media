import { DroneVideographyPage, droneVideographyJsonLd } from "@/components/drone-videography-page";
import { DRONE_VIDEOGRAPHY_ES, DRONE_VIDEOGRAPHY_PATHS } from "@/lib/drone-videography-content";
import { buildPageMetadata } from "@/lib/site-metadata";

// Spanish twin of /services/drone-videography-fort-lauderdale (2026-11-30).
export const metadata = buildPageMetadata({
  title: DRONE_VIDEOGRAPHY_ES.metaTitle,
  description: DRONE_VIDEOGRAPHY_ES.metaDescription,
  path: DRONE_VIDEOGRAPHY_PATHS.es,
  locale: "es",
});

export default function VideografiaConDronFortLauderdalePage() {
  return <DroneVideographyPage locale="es" jsonLd={droneVideographyJsonLd("es")} />;
}
