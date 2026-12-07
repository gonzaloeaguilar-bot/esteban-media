import { ToolAnswerPage, buildToolMetadata } from "@/components/tool-answer-page";

const path = "/es/plantilla-zona-segura-instagram-tiktok-youtube-shorts";

export const metadata = buildToolMetadata(path);

export default function Page() {
  return <ToolAnswerPage path={path} />;
}
