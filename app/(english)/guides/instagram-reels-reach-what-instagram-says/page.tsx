import { GuideDetailPage } from "@/components/guide-pages";
import { buildPlatformGuideMetadata, getPlatformGuide } from "@/lib/platform-hub";

export const metadata = buildPlatformGuideMetadata("instagram-reels-reach-what-instagram-says");

export default function PlatformGuidePage() {
  return <GuideDetailPage guide={getPlatformGuide("instagram-reels-reach-what-instagram-says")} />;
}
