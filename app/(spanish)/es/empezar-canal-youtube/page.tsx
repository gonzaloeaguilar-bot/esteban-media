import {
  buildSpanishNicheMetadata,
  SpanishNichePage,
} from "@/components/spanish-niche-page";
import { CreatorDiveBlock } from "@/components/creator-lane-page";
import { ClientReviews } from "@/components/client-reviews";
import { creatorEsPages } from "@/lib/creator-lane-pages";

const slug = "empezar-canal-youtube";
const dive = creatorEsPages.find((p) => p.slug === slug)!.dive;

export const metadata = buildSpanishNicheMetadata(slug);

export default function Page() {
  return (
    <>
      <SpanishNichePage
        slug={slug}
        showcase={<CreatorDiveBlock dive={dive} path={`/es/${slug}`} locale="es" />}
      />
      <ClientReviews locale="es" />
    </>
  );
}
