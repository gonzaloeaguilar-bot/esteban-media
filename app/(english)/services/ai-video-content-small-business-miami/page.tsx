import { GeoServicePage } from "@/components/geo-service-page";
import {
  CreatorDiveBlock,
  buildCreatorMetadata,
  creatorContent,
  creatorPage,
} from "@/components/creator-lane-page";

const path = "/services/ai-video-content-small-business-miami";

export const metadata = buildCreatorMetadata(path);

export default function Page() {
  return (
    <GeoServicePage
      content={creatorContent(path)}
      showcase={<CreatorDiveBlock dive={creatorPage(path).dive} path={path} locale="en" />}
    />
  );
}
