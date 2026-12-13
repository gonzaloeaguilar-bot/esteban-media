import { CityVideoPage, buildCityVideoMetadata } from "@/components/city-video-page";
import { buildServicePageNodes } from "@/components/service-depth";
import { KENDALL_PATH, getCityVideoPage } from "@/lib/city-video-pages";

export const metadata = buildCityVideoMetadata(KENDALL_PATH);

const page = getCityVideoPage(KENDALL_PATH);

export default function Page() {
  return (
    <CityVideoPage
      path={KENDALL_PATH}
      pageNodes={buildServicePageNodes({ path: KENDALL_PATH, name: page.title, description: page.description, crumb: page.crumb })}
    />
  );
}
