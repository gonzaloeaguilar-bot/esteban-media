import { GuideDetailPage } from "@/components/guide-pages";
import { buildPlatformGuideMetadataEs, getPlatformGuideEs } from "@/lib/platform-hub-es";

export const metadata = buildPlatformGuideMetadataEs("youtube-shorts-reach-what-youtube-says");

export default function PlatformGuidePageEs() {
  return <GuideDetailPage guide={getPlatformGuideEs("youtube-shorts-reach-what-youtube-says")} />;
}
