import { SubQuestions } from "@/components/sub-questions";
import {
  buildSpanishNicheMetadata,
  SpanishNichePage,
} from "@/components/spanish-niche-page";

const slug = "edicion-de-video-para-creadores-de-contenido-miami";

export const metadata = buildSpanishNicheMetadata(slug);

export default function Page() {
  return <SpanishNichePage slug={slug} showcase={<SubQuestions page="creator-editing-miami" locale="es" />} />;
}
