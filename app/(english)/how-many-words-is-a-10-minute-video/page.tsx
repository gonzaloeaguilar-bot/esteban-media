import { ToolAnswerPage, buildToolMetadata } from "@/components/tool-answer-page";

const path = "/how-many-words-is-a-10-minute-video";

export const metadata = buildToolMetadata(path);

export default function Page() {
  return <ToolAnswerPage path={path} />;
}
