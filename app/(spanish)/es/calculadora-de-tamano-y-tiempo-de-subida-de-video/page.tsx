import { ToolAnswerPage, buildToolMetadata } from "@/components/tool-answer-page";

const path = "/es/calculadora-de-tamano-y-tiempo-de-subida-de-video";

export const metadata = buildToolMetadata(path);

export default function Page() {
  return <ToolAnswerPage path={path} />;
}
