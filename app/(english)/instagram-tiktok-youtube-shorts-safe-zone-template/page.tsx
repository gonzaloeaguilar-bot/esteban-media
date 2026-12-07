import { ToolAnswerPage, buildToolMetadata } from "@/components/tool-answer-page";

const path = "/instagram-tiktok-youtube-shorts-safe-zone-template";

export const metadata = buildToolMetadata(path);

export default function Page() {
  return <ToolAnswerPage path={path} />;
}
