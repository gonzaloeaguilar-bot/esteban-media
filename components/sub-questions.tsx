import { Container } from "@/components/ui/container";
import { subQuestionsFor, type SubQuestionLocale, type SubQuestionPageId } from "@/lib/geo-subquestions";

/**
 * Follow-up buyer questions, one question-shaped H2 each, answered in the first
 * sentence and server-rendered. Depth sits in a native details element, never a
 * client-mounted accordion. Copy and sources: lib/geo-subquestions.ts.
 */
export function SubQuestions({
  page,
  locale,
  heading,
}: {
  page: SubQuestionPageId;
  locale: SubQuestionLocale;
  heading?: string;
}) {
  const items = subQuestionsFor(page, locale);
  const sourceLabel = locale === "es" ? "Fuente" : "Source";
  return (
    <section
      className="border-b border-[#ddd4c8] bg-[#fbf6ef] py-10 text-[#101214] sm:py-12"
      data-section={`sub-questions-${page}`}
      aria-label={heading ?? (locale === "es" ? "Preguntas frecuentes de compra" : "Questions buyers ask next")}
    >
      <Container size="xl">
        <div className="mx-auto max-w-3xl space-y-10">
          {items.map((item) => (
            <div key={item.id} data-sub-question={item.id}>
              <h2 className="font-serif text-2xl leading-tight sm:text-3xl">{item.question}</h2>
              <p className="mt-3 text-base leading-8 text-[#252a2d]">{item.answer}</p>
              {item.source ? (
                <p className="mt-2 text-sm text-[#5a6066]">
                  {sourceLabel}:{" "}
                  <a
                    href={item.source.href}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="font-medium text-[#9f3c27] underline underline-offset-4 hover:text-[#101214]"
                  >
                    {item.source.label}
                  </a>
                </p>
              ) : null}
              {item.more ? (
                <details className="mt-3 text-sm leading-7 text-[#252a2d]">
                  <summary className="cursor-pointer font-medium">
                    {locale === "es" ? "Más detalle" : "More detail"}
                  </summary>
                  <p className="mt-2">{item.more}</p>
                </details>
              ) : null}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
