import { SubQuestions } from "@/components/sub-questions";
import {
  buildSpanishNicheMetadata,
  SpanishNichePage,
} from "@/components/spanish-niche-page";

const slug = "produccion-de-video-fort-lauderdale";

export const metadata = buildSpanishNicheMetadata(slug);

export default function Page() {
  return <SpanishNichePage slug={slug} showcase={<SubQuestions page="video-production-fort-lauderdale" locale="es" />} />;
}
