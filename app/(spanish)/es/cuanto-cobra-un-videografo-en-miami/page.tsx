import { CompetitorComparison } from "@/components/competitor-comparison";
import {
  buildSpanishNicheMetadata,
  SpanishNichePage,
} from "@/components/spanish-niche-page";
import { VIDEOGRAPHER_COST_CHECK_HEADING } from "@/lib/videographer-cost-guide";

const slug = "cuanto-cobra-un-videografo-en-miami";

export const metadata = buildSpanishNicheMetadata(slug);

// 2026-12-13 (gap #17): dated price check from the verified comparison rows.
export default function Page() {
  return (
    <SpanishNichePage
      slug={slug}
      showcase={<CompetitorComparison locale="es" source="videographer_cost_guide_es" groups={["events", "editing"]} heading={VIDEOGRAPHER_COST_CHECK_HEADING.es} />}
    />
  );
}
