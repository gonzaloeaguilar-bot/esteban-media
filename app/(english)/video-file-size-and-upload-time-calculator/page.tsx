import { ToolAnswerPage, buildToolMetadata } from "@/components/tool-answer-page";

const path = "/video-file-size-and-upload-time-calculator";

export const metadata = buildToolMetadata(path);

export default function Page() {
  return <ToolAnswerPage path={path} />;
}
