import {
  buildSpanishNicheMetadata,
  SpanishNichePage,
} from "@/components/spanish-niche-page";
import { CreatorDiveBlock } from "@/components/creator-lane-page";
import { smbEsPages } from "@/lib/smb-lane-pages";

const slug = "contenido-de-video-con-ia-para-negocios-miami";
const dive = smbEsPages.find((p) => p.slug === slug)!.dive;

export const metadata = buildSpanishNicheMetadata(slug);

export default function Page() {
  return <SpanishNichePage slug={slug} showcase={<CreatorDiveBlock dive={dive} path={`/es/${slug}`} locale="es" />} />;
}
