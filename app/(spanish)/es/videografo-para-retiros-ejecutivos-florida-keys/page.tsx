import { TravelFeeNote } from "@/components/travel-fee";
import {
  buildSpanishNicheMetadata,
  SpanishNichePage,
} from "@/components/spanish-niche-page";

const slug = "videografo-para-retiros-ejecutivos-florida-keys";

export const metadata = buildSpanishNicheMetadata(slug);

export default function Page() {
  return <SpanishNichePage slug={slug} showcase={<TravelFeeNote locale="es" />} />;
}
