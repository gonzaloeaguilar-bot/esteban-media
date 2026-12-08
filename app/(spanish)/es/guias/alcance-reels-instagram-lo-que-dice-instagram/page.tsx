import { GuideDetailPage } from "@/components/guide-pages";
import { buildPlatformGuideMetadataEs, getPlatformGuideEs } from "@/lib/platform-hub-es";

export const metadata = buildPlatformGuideMetadataEs("instagram-reels-reach-what-instagram-says");

export default function PlatformGuidePageEs() {
  return <GuideDetailPage guide={getPlatformGuideEs("instagram-reels-reach-what-instagram-says")} />;
}
