import Link from "next/link";

import { Container } from "@/components/ui/container";
import { cheapestRealEstatePlan, packagesFor, priceSentence, type Locale } from "@/lib/packages";
import { packageRoutes } from "@/lib/package-routes";
import { latamAnswer, onSiteProductionAnswer, perHourAnswer } from "@/lib/owner-fact-answers";
import { goingRateAnswer } from "@/lib/demand-map-answers";
import { FILMING_RATES, PACKAGE_PRICES, REAL_ESTATE_PLAN_TERMS, shortFormWeeklyText, turnaroundFor, usd, type PackageId } from "@/lib/pricing";

/**
 * Owner facts & verified rate card: editing is priced per video, not per hour;
 * on-site recording, multi-camera, and yacht rates; Latin American remote clients.
 * Exported so the hub's FAQPage JSON-LD carries the same strings that render.
 */
const pkgAmount = (id: PackageId): string => {
  const entry = PACKAGE_PRICES[id];
  return entry.kind === "custom" ? "" : usd(entry.amount);
};

export function pricingHubExtraFaq(locale: Locale): { question: string; answer: string }[] {
  return locale === "es"
    ? [goingRateAnswer("es"), perHourAnswer("es"), onSiteProductionAnswer("es"), latamAnswer()]
    : [
        goingRateAnswer("en"),
        perHourAnswer("en"),
        onSiteProductionAnswer("en"),
        {
          question: "How much does social media management cost for a small business?",
          answer: `At Esteban Moreno Media, social media management starts at ${pkgAmount("crecimiento")} a month on the Growth plan when you film the footage yourself, and the managed plan with filming included starts at ${pkgAmount("presencia-local")} a month: 12 to 13 posts a month published across 7 platforms. Growth covers the content plan, the calendar, the editing and a monthly report, and you post the finished pieces yourself. The managed plan also writes the captions, posts for you and replies to comments on our posts Monday to Friday. Both plans include a 30-minute kickoff call and a 20-minute call each month. To start, you pay 50% of the first month up front, as part of month one, for a 3-month start, then month to month with 30 days' notice. Every engagement starts with a written quote, so the number you approve is the number you pay.`,
        },
        {
          question: "Has anyone hired a social media manager? What was the cost and is it worth it?",
          answer: `What makes it worth it is published work, not promises: a content plan, a calendar you can see, edited videos delivered on schedule and a monthly report of what was posted and what it did. The Growth plan is ${pkgAmount("crecimiento")} a month and includes the content plan, the calendar, the editing and the report; you film on your phone, in 1 to 2 hours a month, and post the finished pieces. If you want filming too, on-location filming is ${usd(FILMING_RATES.halfDay)} for a half day of up to ${FILMING_RATES.halfDayHours} hours and ${usd(FILMING_RATES.fullDay)} for a full day of up to ${FILMING_RATES.fullDayHours} hours, and the managed plan with filming starts at ${pkgAmount("presencia-local")} a month. Every package shows its starting price on this page before you write, anything not listed is quoted before it starts, and every project gets a written quote after a free 20-minute discovery call.`,
        },
      ];
}

export function PricingAnswer({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const pk = packagesFor(locale);
  const name = (id: PackageId) => pk.find((p) => p.id === id)!.name;
  const price = (id: PackageId) => priceSentence(locale, id).toLowerCase();
  const link = (id: PackageId) => (
    <Link href={packageRoutes[id][locale]} className="underline underline-offset-4 hover:text-em-accent-ink">
      {name(id)}
    </Link>
  );
  const realEstate = usd(cheapestRealEstatePlan().price);
  const weekly = shortFormWeeklyText(locale);
  const days = turnaroundFor("arranque").minimumDays;

  return (
    <section className="py-8 sm:py-10" data-section="pricing_answer">
      <Container size="xl">
        <div className="max-w-3xl space-y-8 text-base leading-7 text-em-body">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl">
              {es ? "¿Cuánto cuesta trabajar con Esteban Moreno Media?" : "How much does it cost to work with Esteban Moreno Media?"}
            </h2>
            {es ? (
              <p className="mt-3">
                Editar un video cuesta {price("arranque")} con el paquete {link("arranque")}: tú envías el material
                que ya grabaste y lo recibes editado para Reels, TikTok, YouTube o web, con una ronda de revisión. El
                plan mensual de redes, {link("crecimiento")}, es {price("crecimiento")} e incluye plan de contenido,
                calendario, edición y reporte. Un día de producción en tu negocio, {link("presencia-local")}, es{" "}
                {price("presencia-local")}. {link("todo-incluido")} reúne web, captura de clientes, perfil local y
                contenido, y se cotiza a medida. Para agentes inmobiliarios hay planes mensuales desde {realEstate}{" "}
                al mes, con un mínimo de {REAL_ESTATE_PLAN_TERMS.minimumMonths} meses. Todos son precios de partida:
                cada proyecto recibe una cotización por escrito.
              </p>
            ) : (
              <p className="mt-3">
                Editing one video costs {price("arranque")} on the {link("arranque")} package: you send the footage
                you already shot and get it back edited for Reels, TikTok, YouTube or the web, with one revision
                round. The monthly social plan, {link("crecimiento")}, is {price("crecimiento")} and includes the
                content plan, the calendar, the editing and a report. A production day at your business,{" "}
                {link("presencia-local")}, is {price("presencia-local")}. {link("todo-incluido")} brings the
                website, lead capture, local profile and content together and is quoted per project. Real estate
                agents have monthly plans from {realEstate} a month, with a {REAL_ESTATE_PLAN_TERMS.minimumMonths}
                -month minimum. All of these are starting prices: every project gets a written quote.
              </p>
            )}
          </div>
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl">
              {es ? "¿Qué cambia el precio final de un proyecto?" : "What changes the final price of a project?"}
            </h2>
            {es ? (
              <p className="mt-3">
                Tres cosas: cuánto video necesitas, si hay que grabar en locación y qué tan rápido lo necesitas. Si ya
                tienes el material, pagas solo la edición. Si publicas cada semana, {name("arranque")} también se vende
                por semana: {weekly}. Si falta grabar, se suma un día de producción. La edición de un video toma como
                mínimo {days} días desde que llega el material completo, así que conviene pedirla con tiempo. Antes de
                escribir, puedes estimar tu número con la{" "}
                <Link href="/es/calculadora" className="underline underline-offset-4 hover:text-em-accent-ink">
                  calculadora de presupuesto
                </Link>
                . Después, la cotización por escrito fija el alcance, los entregables, las revisiones y la fecha de
                entrega antes de empezar.
              </p>
            ) : (
              <p className="mt-3">
                Three things: how much video you need, whether anything has to be filmed on location, and how fast you
                need it. If you already have the footage, you pay for editing only. If you post every week, {name("arranque")}{" "}
                is also sold weekly: {weekly}. If footage still has to be shot, a production day is added. Editing one
                video takes at least {days} days from the moment the full footage arrives, so it pays to ask early.
                Before you write, you can estimate your number with the{" "}
                <Link href="/calculator" className="underline underline-offset-4 hover:text-em-accent-ink">
                  budget calculator
                </Link>
                . After that, the written quote fixes the scope, deliverables, revisions and delivery date before work
                starts.
              </p>
            )}
          </div>
          {pricingHubExtraFaq(locale).map((q) => (
            <div key={q.question}>
              <h2 className="font-serif text-2xl sm:text-3xl">{q.question}</h2>
              <p className="mt-3">{q.answer}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
