import { SameNightEventPage, sameNightJsonLd } from "@/components/same-night-event-page";
import { SAME_NIGHT_ES, SAME_NIGHT_PATHS } from "@/lib/same-night-event-content";
import { buildPageMetadata } from "@/lib/site-metadata";

// Spanish twin of /services/same-night-event-content (2026-12-13, owner-requested offer).
export const metadata = buildPageMetadata({
  title: SAME_NIGHT_ES.metaTitle,
  description: SAME_NIGHT_ES.metaDescription,
  path: SAME_NIGHT_PATHS.es,
  locale: "es",
});

export default function ContenidoInstantaneoParaEventosPage() {
  return <SameNightEventPage locale="es" jsonLd={sameNightJsonLd("es")} />;
}
