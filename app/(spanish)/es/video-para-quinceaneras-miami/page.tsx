import {
  buildSpanishNicheMetadata,
  SpanishNichePage,
} from "@/components/spanish-niche-page";
import { ClientReviews } from "@/components/client-reviews";

const slug = "video-para-quinceaneras-miami";

export const metadata = buildSpanishNicheMetadata(slug);

export default function Page() {
  return (
    <>
      <SpanishNichePage slug={slug} />
      <ClientReviews locale="es" />
    </>
  );
}
