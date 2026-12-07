import { GuideDetailPage } from "@/components/guide-pages";
import { buildPlatformGuideMetadataEs, getPlatformGuideEs } from "@/lib/platform-hub-es";

export const metadata = buildPlatformGuideMetadataEs("tiktok-reach-what-tiktok-says");

export default function PlatformGuidePageEs() {
  return <GuideDetailPage guide={getPlatformGuideEs("tiktok-reach-what-tiktok-says")} />;
}
