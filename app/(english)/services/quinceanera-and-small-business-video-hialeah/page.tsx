import { CityVideoPage, buildCityVideoMetadata } from "@/components/city-video-page";
import { buildServicePageNodes } from "@/components/service-depth";
import { HIALEAH_EN_PATH, getCityVideoPage } from "@/lib/city-video-pages";

export const metadata = buildCityVideoMetadata(HIALEAH_EN_PATH);

const page = getCityVideoPage(HIALEAH_EN_PATH);

export default function Page() {
  return (
    <CityVideoPage
      path={HIALEAH_EN_PATH}
      pageNodes={buildServicePageNodes({ path: HIALEAH_EN_PATH, name: page.title, description: page.description, crumb: page.crumb })}
    />
  );
}
