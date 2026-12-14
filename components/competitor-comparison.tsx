import { Container } from "@/components/ui/container";
import { COMPARISON_CHECKED, COMPARISON_GROUPS, percentLess } from "@/lib/competitor-comparison";

/**
 * Head-to-head comparison tables (2026-12-13). Plain server-rendered <table>s so
 * AI assistants and crawlers that run no JavaScript can read and quote them.
 * Prices and claims come from lib/competitor-comparison.ts; nothing is typed here.
 */
export function CompetitorComparison({ locale, source, groups, heading }: { locale: "en" | "es"; source: string; groups?: readonly string[]; heading?: string }) {
  const shown = groups ? COMPARISON_GROUPS.filter((g) => groups.includes(g.id)) : COMPARISON_GROUPS;
  const es = locale === "es";
  const t = es
    ? { title: "¿Cómo se compara Esteban Moreno Media con otros estudios del sur de Florida?", intro: `Precios publicados por cada estudio en su propia página, revisados el ${COMPARISON_CHECKED}. La columna de ahorro solo aparece cuando nuestro precio es menor.`, service: "Servicio", us: "Esteban Moreno Media", them: "Competidor", saving: "Diferencia", turnaround: "Entrega", less: (n: number) => `${n}% menos`, none: "—", source: "fuente", why: "Por qué nos eligen", reasons: ["Precios publicados: sabes el costo antes de escribir.", "Español primero, con inglés fluido: un mismo equipo para clientes en los dos idiomas.", "La grabación de medio día o día completo incluye el material en bruto.", "Pequeño estudio enfocado en IA: grabación, edición y Reels con el mismo equipo."] }
    : { title: "How does Esteban Moreno Media compare with other South Florida studios?", intro: `Prices as each studio publishes them on its own page, checked ${COMPARISON_CHECKED}. The difference column only shows a saving when our price is lower.`, service: "Service", us: "Esteban Moreno Media", them: "Competitor", saving: "Difference", turnaround: "Turnaround", less: (n: number) => `${n}% less`, none: "—", source: "source", why: "Why clients choose us", reasons: ["Published prices: you know the cost before you message.", "Spanish first, fluent English: one crew for customers in both languages.", "Half-day and full-day filming includes the raw footage.", "A small, AI-first studio: filming, editing and Reels from the same team."] };
  return (
    <section className="bg-white py-10 text-em-ink sm:py-14" data-section={`competitor_comparison_${source}`}>
      <Container size="xl">
        <div className="max-w-5xl">
          <h2 className="font-serif text-3xl">{heading ?? t.title}</h2>
          <p className="mt-4 text-lg leading-relaxed">{t.intro}</p>
          {shown.map((g) => (
            <div key={g.id} className="mt-10">
              <h3 className="font-serif text-2xl">{g.heading[locale]}</h3>
              <div className="mt-4 sm:overflow-x-auto">
                <table className="em-stack-table w-full border-collapse text-left text-sm sm:min-w-[640px]">
                  <caption className="sr-only">{g.heading[locale]}</caption>
                  <thead>
                    <tr className="border-b border-em-line">
                      <th scope="col" className="py-2 pr-4">{t.service}</th>
                      <th scope="col" className="py-2 pr-4">{t.us}</th>
                      <th scope="col" className="py-2 pr-4">{t.them}</th>
                      <th scope="col" className="py-2 pr-4">{t.saving}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {g.rows.map((r) => {
                      const pct = percentLess(r.esteban.amount, r.competitor.amount);
                      return (
                        <tr key={r.service.en} className="border-b border-em-line align-top">
                          <th scope="row" className="py-3 pr-4 font-medium">{r.service[locale]}</th>
                          <td data-label={t.us} className="py-3 pr-4">
                            <span className="font-medium">{r.esteban.price[locale]}</span>
                            <br />{r.esteban.includes[locale]}
                            <br /><span className="text-em-muted">{t.turnaround}: {r.esteban.turnaround[locale]}</span>
                          </td>
                          <td data-label={t.them} className="py-3 pr-4">
                            <span className="font-medium">{r.competitor.name}: {r.competitor.price[locale]}</span>
                            <br />{r.competitor.includes[locale]}
                            <br /><span className="text-em-muted">{t.turnaround}: {r.competitor.turnaround[locale]}</span>
                            {" · "}
                            <a href={r.competitor.sourceUrl} rel="nofollow noopener noreferrer" target="_blank" className="underline" data-cta={`competitor_comparison_source_${g.id}`}>{t.source}</a>
                          </td>
                          <td data-label={t.saving} className="py-3 pr-4 font-medium">{pct === null ? t.none : t.less(pct)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          <h3 className="mt-10 font-serif text-2xl">{t.why}</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
            {t.reasons.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
