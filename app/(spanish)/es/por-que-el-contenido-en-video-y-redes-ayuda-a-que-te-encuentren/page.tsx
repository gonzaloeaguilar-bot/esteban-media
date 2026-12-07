import {
  buildSpanishNicheMetadata,
  SpanishNichePage,
} from "@/components/spanish-niche-page";
import { CreatorDiveBlock } from "@/components/creator-lane-page";
import { sfEsPages } from "@/lib/spanish-first-lane-pages";

const slug = "por-que-el-contenido-en-video-y-redes-ayuda-a-que-te-encuentren";
const dive = sfEsPages.find((p) => p.slug === slug)!.dive;

export const metadata = buildSpanishNicheMetadata(slug);

export default function Page() {
  return <SpanishNichePage slug={slug} showcase={<CreatorDiveBlock dive={dive} path={`/es/${slug}`} locale="es" />} />;
}
