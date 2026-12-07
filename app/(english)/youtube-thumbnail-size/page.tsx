import { ToolAnswerPage, buildToolMetadata } from "@/components/tool-answer-page";

const path = "/youtube-thumbnail-size";

export const metadata = buildToolMetadata(path);

export default function Page() {
  return <ToolAnswerPage path={path} />;
}
