import { LatamUsEntryPage } from "@/components/latam-us-entry-page";
import { LATAM_US_ENTRY_ES, LATAM_US_ENTRY_PATH } from "@/lib/latam-us-entry-content";
import { buildPageMetadata } from "@/lib/site-metadata";

// Spanish page for Latin American brands entering the US market (2026-12-07).
export const metadata = buildPageMetadata({
  title: LATAM_US_ENTRY_ES.metaTitle,
  description: LATAM_US_ENTRY_ES.metaDescription,
  path: LATAM_US_ENTRY_PATH,
  locale: "es",
});

export default function VideoParaMarcasColombianasQueEntranAEstadosUnidosPage() {
  return <LatamUsEntryPage />;
}
