import { CityVideoPage, buildCityVideoMetadata } from "@/components/city-video-page";
import { buildServicePageNodes } from "@/components/service-depth";
import { CORAL_SPRINGS_PATH, getCityVideoPage } from "@/lib/city-video-pages";

export const metadata = buildCityVideoMetadata(CORAL_SPRINGS_PATH);

const page = getCityVideoPage(CORAL_SPRINGS_PATH);

export default function Page() {
  return (
    <CityVideoPage
      path={CORAL_SPRINGS_PATH}
      pageNodes={buildServicePageNodes({ path: CORAL_SPRINGS_PATH, name: page.title, description: page.description, crumb: page.crumb })}
    />
  );
}
