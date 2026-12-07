import { GeoServicePage } from "@/components/geo-service-page";
import {
  CreatorDiveBlock,
  buildCreatorMetadata,
  creatorContent,
  creatorPage,
} from "@/components/creator-lane-page";

const path = "/services/start-on-youtube-instagram-tiktok-spanish-speaking-south-florida";

export const metadata = buildCreatorMetadata(path);

export default function Page() {
  return (
    <GeoServicePage
      content={creatorContent(path)}
      showcase={<CreatorDiveBlock dive={creatorPage(path).dive} path={path} locale="en" />}
    />
  );
}
