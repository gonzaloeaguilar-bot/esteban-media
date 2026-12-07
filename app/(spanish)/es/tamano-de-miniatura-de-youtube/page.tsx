import { ToolAnswerPage, buildToolMetadata } from "@/components/tool-answer-page";

const path = "/es/tamano-de-miniatura-de-youtube";

export const metadata = buildToolMetadata(path);

export default function Page() {
  return <ToolAnswerPage path={path} />;
}
