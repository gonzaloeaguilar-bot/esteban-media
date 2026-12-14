import { AiContentCoursePage } from "@/components/ai-content-course-page";
import { COURSE_ES, COURSE_PATHS } from "@/lib/ai-content-course";
import { buildPageMetadata } from "@/lib/site-metadata";

// Página de lista de espera pedida por el dueño (nota de voz de Esteban del
// 2026-12-13, aprobada): curso de contenido con IA de ~US$10 que todavía no
// existe. Gemela en inglés: /ai-content-course. Nota de demanda en lib/ai-content-course.ts.
export const metadata = buildPageMetadata({
  title: COURSE_ES.metaTitle,
  description: COURSE_ES.metaDescription,
  path: COURSE_PATHS.es,
  locale: "es",
});

export default function CursoDeContenidoConIaPage() {
  return <AiContentCoursePage locale="es" />;
}
