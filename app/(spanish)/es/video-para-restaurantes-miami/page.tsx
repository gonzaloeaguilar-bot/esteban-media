import { SubQuestions } from "@/components/sub-questions";
import {
  buildSpanishNicheMetadata,
  SpanishNichePage,
} from "@/components/spanish-niche-page";

const slug = "video-para-restaurantes-miami";

export const metadata = buildSpanishNicheMetadata(slug);

export default function Page() {
  return <SpanishNichePage slug={slug} showcase={<SubQuestions page="restaurant-video-miami" locale="es" />} />;
}
