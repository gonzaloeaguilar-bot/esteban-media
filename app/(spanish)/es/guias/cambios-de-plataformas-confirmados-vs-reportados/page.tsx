import { GuideDetailPage } from "@/components/guide-pages";
import { buildPlatformGuideMetadataEs, getPlatformGuideEs } from "@/lib/platform-hub-es";

export const metadata = buildPlatformGuideMetadataEs("platform-changes-confirmed-vs-reported");

export default function PlatformGuidePageEs() {
  return <GuideDetailPage guide={getPlatformGuideEs("platform-changes-confirmed-vs-reported")} />;
}
