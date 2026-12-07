import { ToolAnswerPage, buildToolMetadata } from "@/components/tool-answer-page";

const path = "/es/cuantas-palabras-son-10-minutos-de-video";

export const metadata = buildToolMetadata(path);

export default function Page() {
  return <ToolAnswerPage path={path} />;
}
