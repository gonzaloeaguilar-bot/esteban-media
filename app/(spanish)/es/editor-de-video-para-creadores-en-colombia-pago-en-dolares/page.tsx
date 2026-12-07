import {
  buildSpanishNicheMetadata,
  SpanishNichePage,
} from "@/components/spanish-niche-page";
import { CreatorDiveBlock } from "@/components/creator-lane-page";
import { sfEsPages } from "@/lib/spanish-first-lane-pages";

const slug = "editor-de-video-para-creadores-en-colombia-pago-en-dolares";
const dive = sfEsPages.find((p) => p.slug === slug)!.dive;

export const metadata = buildSpanishNicheMetadata(slug);

export default function Page() {
  return <SpanishNichePage slug={slug} showcase={<CreatorDiveBlock dive={dive} path={`/es/${slug}`} locale="es" />} />;
}
