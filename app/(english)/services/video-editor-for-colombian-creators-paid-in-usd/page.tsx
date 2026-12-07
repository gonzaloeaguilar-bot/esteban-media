import { GeoServicePage } from "@/components/geo-service-page";
import {
  CreatorDiveBlock,
  buildCreatorMetadata,
  creatorContent,
  creatorPage,
} from "@/components/creator-lane-page";

const path = "/services/video-editor-for-colombian-creators-paid-in-usd";

export const metadata = buildCreatorMetadata(path);

export default function Page() {
  return (
    <GeoServicePage
      content={creatorContent(path)}
      showcase={<CreatorDiveBlock dive={creatorPage(path).dive} path={path} locale="en" />}
    />
  );
}
