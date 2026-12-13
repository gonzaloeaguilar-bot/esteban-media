import { CityVideoPage, buildCityVideoMetadata } from "@/components/city-video-page";
import { HIALEAH_ES_PATH } from "@/lib/city-video-pages";

export const metadata = buildCityVideoMetadata(HIALEAH_ES_PATH);

export default function Page() {
  return <CityVideoPage path={HIALEAH_ES_PATH} />;
}
