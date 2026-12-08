import { GuideDetailPage } from "@/components/guide-pages";
import { buildPlatformGuideMetadata, getPlatformGuide } from "@/lib/platform-hub";

export const metadata = buildPlatformGuideMetadata("youtube-shorts-reach-what-youtube-says");

export default function PlatformGuidePage() {
  return <GuideDetailPage guide={getPlatformGuide("youtube-shorts-reach-what-youtube-says")} />;
}
