import {
  buildSpanishNicheMetadata,
  SpanishNichePage,
} from "@/components/spanish-niche-page";
import { SubQuestions } from "@/components/sub-questions";

const slug = "videografo-para-eventos-en-yates-miami";

export const metadata = buildSpanishNicheMetadata(slug);

export default function Page() {
  return <SpanishNichePage slug={slug} showcase={<SubQuestions page="yacht-party" locale="es" />} />;
}
