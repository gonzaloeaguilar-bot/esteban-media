import {
  buildSpanishNicheMetadata,
  SpanishNichePage,
} from "@/components/spanish-niche-page";
import { ClientReviews } from "@/components/client-reviews";
import { CaseStudyRail } from "@/components/case-study-rail";

// Spanish twin of /services/social-media-management-fort-lauderdale-miami (2026-12-06).
const slug = "manejo-de-redes-sociales-fort-lauderdale-miami";

export const metadata = buildSpanishNicheMetadata(slug);

export default function Page() {
  return (
    <>
      <SpanishNichePage
        slug={slug}
        showcase={<CaseStudyRail ids={["dupont-ai-commercial"]} locale="es" source="social_media_management_case_es" />}
      />
      <ClientReviews locale="es" />
    </>
  );
}
