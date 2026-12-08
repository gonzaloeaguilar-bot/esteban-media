import { GuideDetailPage } from "@/components/guide-pages";
import { buildPlatformGuideMetadata, getPlatformGuide } from "@/lib/platform-hub";

export const metadata = buildPlatformGuideMetadata("platform-changes-confirmed-vs-reported");

export default function PlatformGuidePage() {
  return <GuideDetailPage guide={getPlatformGuide("platform-changes-confirmed-vs-reported")} />;
}
