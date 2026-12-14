import { TRAVEL_FEE_SCHEDULE as T, usd } from "@/lib/pricing";

type Locale = "en" | "es";

const COPY = {
  en: {
    heading: "What does travel cost outside Broward and Miami-Dade?",
    lead: "Travel is priced by estimated one-way drive miles from Fort Lauderdale; the first 40 miles are included. Fees are per shoot and confirmed in your written quote before you book.",
    cols: ["Estimated drive miles", "Travel fee", "Examples"],
    included: "Included",
    upTo: (n: number) => `Up to ${n} miles`,
    over: (a: number, b: number) => `Over ${a} up to ${b} miles`,
    overOnly: (a: number) => `Over ${a} miles`,
    quoted: (city: string, fee: string) => `${city}: quoted per project, from ${fee}.`,
    estimate: "Distances are estimated drive miles from Fort Lauderdale (straight-line distance plus 25 percent), not a measured route, and the written quote sets the final fee.",
    note: (first: string, mid: string, far: string) =>
      `Travel from Fort Lauderdale: ${first} is included; ${mid} adds ${usd(T.tiers[1].fee)}; farther adds ${far} per shoot, confirmed in your written quote before you book. Distances are estimated drive miles.`,
  },
  es: {
    heading: "¿Cuánto cuesta el traslado fuera de Broward y Miami-Dade?",
    lead: "El traslado se cobra según las millas de manejo estimadas desde Fort Lauderdale en un solo sentido; las primeras 40 millas están incluidas. La tarifa es por sesión y se confirma en tu cotización por escrito antes de reservar.",
    cols: ["Millas de manejo estimadas", "Tarifa de traslado", "Ejemplos"],
    included: "Incluido",
    upTo: (n: number) => `Hasta ${n} millas`,
    over: (a: number, b: number) => `Más de ${a} hasta ${b} millas`,
    overOnly: (a: number) => `Más de ${a} millas`,
    quoted: (city: string, fee: string) => `${city}: se cotiza por proyecto, desde ${fee}.`,
    estimate: "Las distancias son millas de manejo estimadas desde Fort Lauderdale (distancia en línea recta más 25 por ciento), no una ruta medida, y la cotización por escrito fija la tarifa final.",
    note: (first: string, mid: string, far: string) =>
      `Traslado desde Fort Lauderdale: ${first} está incluido; ${mid} suma ${usd(T.tiers[1].fee)}; más lejos suma ${far} por sesión, confirmado en tu cotización por escrito antes de reservar. Las distancias son millas de manejo estimadas.`,
  },
} as const;

function rows(locale: Locale) {
  const c = COPY[locale];
  return T.tiers.map((t, i) => {
    const prev = i === 0 ? 0 : (T.tiers[i - 1].maxMiles as number);
    const miles = t.maxMiles === null ? c.overOnly(prev) : i === 0 ? c.upTo(t.maxMiles) : c.over(prev, t.maxMiles);
    return { id: t.id, miles, fee: t.fee === 0 ? c.included : usd(t.fee), cities: t.cities.join(", ") };
  });
}

/** Full schedule, shown once on the pricing pages. Server-rendered. */
export function TravelFeeTable({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <section data-section="travel-fee" className="border-t border-em-line py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="em-h2">{c.heading}</h2>
        <p className="mt-3 max-w-3xl text-base leading-7 text-em-body">{c.lead}</p>
        <div className="mt-5 overflow-x-auto">
          <table className="em-row-cards w-full border-collapse text-left text-sm sm:min-w-[32rem]">
            <caption className="sr-only">{c.heading}</caption>
            <thead>
              <tr>{c.cols.map((h) => <th key={h} scope="col" className="border-b border-em-line p-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows(locale).map((r) => (
                <tr key={r.id}>
                  <th scope="row" className="border-b border-em-line p-3 font-medium">{r.miles}</th>
                  <td data-label={c.cols[1]} className="border-b border-em-line p-3">{r.fee}</td>
                  <td data-label={c.cols[2]} className="border-b border-em-line p-3">{r.cities}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-6 text-em-body">{c.quoted(T.quotedFrom.city, usd(T.quotedFrom.fee))}</p>
        <p className="mt-2 text-sm leading-6 text-em-muted">{c.estimate}</p>
      </div>
    </section>
  );
}

/** One-line note for area and service pages. */
export function TravelFeeNote({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const far = `${usd(T.tiers[2].fee)} to ${usd(T.tiers[3].fee)}`;
  const first = locale === "es" ? `hasta ${T.tiers[0].maxMiles} millas` : `up to ${T.tiers[0].maxMiles} miles`;
  const mid = locale === "es" ? `${T.tiers[0].maxMiles} a ${T.tiers[1].maxMiles} millas` : `${T.tiers[0].maxMiles} to ${T.tiers[1].maxMiles} miles`;
  return (
    <div data-section="travel-fee-note" className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <p className="text-sm leading-6 text-em-body">{c.note(first, mid, far)}</p>
    </div>
  );
}
