import { SubQuestions } from "@/components/sub-questions";
import {
  buildSpanishNicheMetadata,
  SpanishNichePage,
} from "@/components/spanish-niche-page";
import { RealEstateReels } from "@/components/real-estate-reels";
import { CaseStudyRail } from "@/components/case-study-rail";

const slug = "editor-de-video-real-estate-miami";

export const metadata = buildSpanishNicheMetadata(slug);

export default function Page() {
  return (
    <SpanishNichePage
      slug={slug}
      showcase={
        <>
          <RealEstateReels locale="es" />
          <CaseStudyRail ids={["real-estate-reels-davie"]} locale="es" source="real_estate_service_case_es" />
          <SubQuestions page="real-estate-listing-south-florida" locale="es" />
        </>
      }
    />
  );
}
