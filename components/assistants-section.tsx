import { Container } from "@/components/ui/container";
import { whatsappHref } from "@/lib/packages";
import { site } from "@/lib/site";
import { aiCoachingAnswer, aiCoachingLines, aiCoachingTerms, assistantRows, assistantsAnswer, assistantTermsLines } from "@/lib/assistants-copy";
import type { RetainerLocale } from "@/lib/retainer-copy";

/** AI assistants for a business. Prices come from lib/pricing.ts; server-rendered HTML. */
export function AssistantsSection({ locale, source }: { locale: RetainerLocale; source: string }) {
  const es = locale === "es";
  const rows = assistantRows(locale);
  const terms = assistantTermsLines(locale);
  const coaching = aiCoachingLines(locale);
  const coachingTerms = aiCoachingTerms(locale);
  return (
    <>
    <section className="bg-[#f6f1ea] py-10 text-[#101214] sm:py-14" data-section={`assistants_${source}`}>
      <Container size="xl">
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl">{es ? "¿Cuánto cuesta un asistente de IA para mi negocio?" : "What does an AI assistant for my business cost?"}</h2>
          <p className="mt-4 text-lg leading-relaxed">{assistantsAnswer(locale)}</p>
          <ul className="mt-6 divide-y divide-[#ddd4c8]">
            {rows.map((a) => (
              <li key={a.id} className="py-3">
                <p className="flex flex-wrap items-baseline justify-between gap-x-4 font-medium">
                  <span>{a.name}</span>
                  <span>{a.price}</span>
                </p>
                <p className="mt-1 leading-relaxed text-[#40474d]">{a.what}</p>
              </li>
            ))}
          </ul>
          <details className="mt-6 py-2">
            <summary className="cursor-pointer font-medium">{es ? "Planes mensuales, descuento y condiciones" : "Monthly plans, discount and terms"}</summary>
            <ul className="mt-3 list-disc space-y-3 pl-5 leading-relaxed text-[#40474d]">
              {terms.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </details>
          <a
            className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[var(--em-accent-ink)] px-5 py-3 text-white"
            href={whatsappHref(site.phone.e164, es ? "Hola Esteban, quiero cotizar un asistente de IA para mi negocio." : "Hi Esteban, I'd like a quote for an AI assistant for my business.")}
            target="_blank"
            rel="noopener noreferrer"
            data-cta={`assistants_${source}_whatsapp`}
          >
            {es ? "Cotizar un asistente de IA" : "Get an assistant quote"}
          </a>
        </div>
      </Container>
    </section>
    <section className="bg-[#f6f1ea] pb-10 text-[#101214] sm:pb-14" data-section={`ai_coaching_${source}`}>
      <Container size="xl">
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl">{es ? "¿Cuánto cuesta aprender a usar IA con ayuda?" : "What does help getting started with AI cost?"}</h2>
          <p className="mt-4 text-lg leading-relaxed">{aiCoachingAnswer(locale)}</p>
          <ul className="mt-6 divide-y divide-[#ddd4c8]">
            {coaching.map((c) => (
              <li key={c.name} className="py-3">
                <p className="font-medium">{c.name}</p>
                <p className="mt-1 leading-relaxed text-[#40474d]">{c.what}</p>
              </li>
            ))}
          </ul>
          <a href={es ? "/es/coaching-de-ia" : "/services/ai-coaching"} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4" data-cta={`ai_coaching_${source}_page`}>{es ? "Cómo funcionan las sesiones" : "How the sessions work"}</a>
          <details className="mt-6 py-2">
            <summary className="cursor-pointer font-medium">{es ? "Condiciones" : "Terms"}</summary>
            <ul className="mt-3 list-disc space-y-3 pl-5 leading-relaxed text-[#40474d]">
              {coachingTerms.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </details>
          <a
            className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[var(--em-accent-ink)] px-5 py-3 text-white"
            href={whatsappHref(site.phone.e164, es ? "Hola Esteban, quiero ayuda para empezar con IA." : "Hi Esteban, I'd like help getting started with AI.")}
            target="_blank"
            rel="noopener noreferrer"
            data-cta={`ai_coaching_${source}_whatsapp`}
          >
            {es ? "Reservar una sesión de IA" : "Book an AI session"}
          </a>
        </div>
      </Container>
    </section>
    </>
  );
}
