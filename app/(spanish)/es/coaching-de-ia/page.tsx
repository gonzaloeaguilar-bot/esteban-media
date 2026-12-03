import { buildServicePageNodes } from "@/components/service-depth";
import { WebAiServicePageView, buildWebAiMetadata } from "@/components/web-ai-service-page";
import { getWebAiPage } from "@/lib/web-ai-services";

const page = getWebAiPage("ai-coaching", "es");

export const metadata = buildWebAiMetadata("ai-coaching", "es");

export default function Page() {
  return (
    <WebAiServicePageView
      id="ai-coaching"
      locale="es"
      pageNodes={buildServicePageNodes({
        path: page.path,
        name: page.metaTitle,
        description: page.metaDescription,
        crumb: page.crumb,
      })}
    />
  );
}
