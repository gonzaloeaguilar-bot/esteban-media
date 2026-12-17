import Link from "next/link";
import { Container } from "@/components/ui/container";
import { AI_CONTENT_PACK, ARRANQUE_WEEKLY_OPTIONS, FILMING_RATES, COMPETITIVE_OFFERS, PODCAST_EPISODE, SHORT_FORM, SOCIAL_RETAINERS, usd } from "@/lib/pricing";

/** Three doors, entry first (2026-12-16 pricing ladder). Every figure reads lib/pricing.ts. */
export function PricingDoors({ locale }: { locale: "en" | "es" }) {
  const es = locale === "es";
  const [w1, w2, w3] = ARRANQUE_WEEKLY_OPTIONS;
  const you = SOCIAL_RETAINERS.youFilm.usd;
  const we = SOCIAL_RETAINERS.weFilm.usd;
  const perPost = (m: number) => `$${Math.round(m / 13)}-$${Math.round(m / 12)}`;
  const doors = es ? [
    { n: "1", title: "Un video editado", price: usd(SHORT_FORM.perVideoFrom), unit: "por video", lines: [`Envías tus clips, recibes un Reel, TikTok o Short terminado.`, `Cada semana: ${usd(w1.pricePerWeek)}/semana por 1, ${usd(w2.pricePerWeek)} por 2, ${usd(w3.pricePerWeek)} por 3.`, `Inicio de 4 semanas: ${usd(w1.pricePerWeek * 4)} total por 1/semana, luego cancelas cuando quieras.`], cta: "Enviar mis clips", href: "/es/contacto" },
    { n: "2", title: "Nosotros grabamos", price: usd(FILMING_RATES.halfDay), unit: "medio día", lines: [`Medio día ${usd(FILMING_RATES.halfDay)}, día completo ${usd(FILMING_RATES.fullDay)}, material en bruto incluido.`, `Edición ${usd(SHORT_FORM.perVideoFrom)} por video, aparte.`, `Sin material propio: pack de contenido con IA, ${AI_CONTENT_PACK.videos} videos por ${usd(AI_CONTENT_PACK.price)}.`], cta: "Cotizar grabación", href: "/es/contacto" },
    { n: "3", title: "Mensual, resuelto", price: usd(you), unit: "al mes", lines: [`Tú grabas con el teléfono: ${usd(you)}/mes. Nosotros grabamos: ${usd(we)}/mes.`, `12-13 publicaciones, 7 plataformas: ${perPost(you)} por publicación tú grabando, ${perPost(we)} nosotros grabando.`, `Inicio de 3 meses: ${usd(you * 3)} total, o ${usd(we * 3)} nosotros grabando.`], cta: "Empezar mensual", href: "/es/contacto" },
  ] : [
    { n: "1", title: "One video edited", price: usd(SHORT_FORM.perVideoFrom), unit: "per video", lines: [`You send clips, you get one finished Reel, TikTok or Short.`, `Every week: ${usd(w1.pricePerWeek)}/week for 1, ${usd(w2.pricePerWeek)} for 2, ${usd(w3.pricePerWeek)} for 3.`, `4-week start: ${usd(w1.pricePerWeek * 4)} total for 1/week, then cancel any week.`], cta: "Send my clips", href: "/contact" },
    { n: "2", title: "We film it", price: usd(FILMING_RATES.halfDay), unit: "half day", lines: [`Half day ${usd(FILMING_RATES.halfDay)}, full day ${usd(FILMING_RATES.fullDay)}, raw footage included.`, `Editing ${usd(SHORT_FORM.perVideoFrom)} per video, added on.`, `No footage of your own: AI content pack, ${AI_CONTENT_PACK.videos} videos for ${usd(AI_CONTENT_PACK.price)}.`], cta: "Quote filming", href: "/contact" },
    { n: "3", title: "Monthly, handled", price: usd(you), unit: "a month", lines: [`You film on your phone: ${usd(you)}/month. We film: ${usd(we)}/month.`, `12-13 posts, 7 platforms: ${perPost(you)} per post you filming, ${perPost(we)} we filming.`, `3-month start: ${usd(you * 3)} total, or ${usd(we * 3)} we filming.`], cta: "Start monthly", href: "/contact" },
  ];
  return (
    <section className="bg-em-paper py-6 text-em-ink sm:py-10" data-section="pricing_doors">
      <Container size="xl">
        <h2 className="font-serif text-2xl sm:text-4xl">{es ? `Tres formas de empezar. La primera cuesta ${usd(SHORT_FORM.perVideoFrom)}.` : `Three ways to start. The first one is ${usd(SHORT_FORM.perVideoFrom)}.`}</h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-em-body">{es ? "Sin contrato mensual para empezar. Eliges una puerta; todo lo demás (bienes raíces, celebraciones, yates, comerciales, podcast) está abajo, con su precio." : "No monthly contract to start. Pick one door; everything else (real estate, celebrations, yachts, commercials, podcast) sits below, with its price."}</p>
        <div className="mt-5 flex snap-x gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible">
          {doors.map((d) => (
            <article key={d.n} className="w-[82%] shrink-0 snap-start rounded-2xl border border-em-line bg-white p-4 sm:p-6 md:w-auto">
              <p className="text-xs font-semibold uppercase tracking-wide text-em-muted">{es ? "Puerta" : "Door"} {d.n}</p>
              <h3 className="mt-2 font-serif text-2xl">{d.title}</h3>
              <p className="mt-4"><span className="text-4xl font-bold">{d.price}</span> <span className="text-em-muted">{d.unit}</span></p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-em-body">{d.lines.map((l) => <li key={l}>{l}</li>)}</ul>
              <Link href={d.href} className="mt-4 inline-flex min-h-11 items-center rounded-full bg-em-accent-ink px-6 text-sm font-medium text-white" data-cta={`pricing_door_${d.n}`}>{d.cta}</Link>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-em-muted">{es ? `También: episodio de podcast grabado y editado con 3 clips desde ${usd(PODCAST_EPISODE.from)}; pack de 10 Reels editados ${usd(COMPETITIVE_OFFERS.reelPackTen)} (${usd(COMPETITIVE_OFFERS.reelPackTen/10)} por Reel). Precios de inicio; cotización escrita antes de empezar.` : `Also: one podcast episode recorded and edited with 3 clips from ${usd(PODCAST_EPISODE.from)}; 10-Reel editing pack ${usd(COMPETITIVE_OFFERS.reelPackTen)} (${usd(COMPETITIVE_OFFERS.reelPackTen/10)} per Reel). Starting prices; written quote before work starts.`}</p>
      </Container>
    </section>
  );
}
