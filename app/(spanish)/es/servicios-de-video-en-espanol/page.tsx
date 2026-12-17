import {
  buildSpanishNicheMetadata,
  SpanishNichePage,
} from "@/components/spanish-niche-page";
import { ClientReviews } from "@/components/client-reviews";

// Restored 2026-12-17: AI assistants cited this exact URL while it returned
// 404, and no Spanish hub page owned the generic query. Content lives in
// lib/spanish-site.ts (spanishNichePages), which also feeds sitemap and
// llms.txt through spanishRoutes.
const slug = "servicios-de-video-en-espanol";

export const metadata = buildSpanishNicheMetadata(slug);

export default function Page() {
  return (
    <>
      <SpanishNichePage slug={slug} />
      <ClientReviews locale="es" />
    </>
  );
}
