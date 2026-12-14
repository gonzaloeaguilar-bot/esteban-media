import { CaseStudyCardRail } from "@/components/em-rails";

/**
 * Three featured case studies on the homepage (EN and ES).
 *
 * Why here: GA4 (60 days to 2026-11-26) shows every lead starts on the home
 * page, the portfolio, About or a case study, yet the homepage only had a nav
 * link to them. Owner request, 2026-12-08.
 *
 * Wording rule: each card states the job and, only where the case study page
 * itself states one, a result copied from that page. Two of the three pages
 * say outright that no client result is claimed, so those cards state the job
 * only. Nothing here is rounded or invented; the posters are the stills each
 * case study already uses. The DuPont AI commercial is not repeated: it is
 * already featured in the AI section above.
 *
 * Source pages (lib/case-studies-reels.ts, lib/case-studies.ts):
 *   real-estate-reels-davie: deliverables "52 seconds ... 23 and 22 seconds"
 *   ai-edit-prep-reel:       "1,202 Instagram views ... Metricool, November 26, 2026"
 *   homeowners:              "23 seconds", "supplied footage ... He did no filming" (300 Bees); replaced Healthy Smile whose poster frame shows an on-screen typo
 */
type Locale = "en" | "es";

const copy = {
  en: {
    id: "home-case-studies-en",
    eyebrow: "Case studies",
    heading: "Work you can read about.",
    lead: "Three jobs, what was done on each, and what the page can honestly say about it.",
    cta: "Read the case study",
    cards: [
      {
        id: "real_estate_reels_davie",
        href: "/case-studies/real-estate-reels-davie",
        title: "Real-estate Reels for South Florida agents",
        detail:
          "Three Reels edited for agents: a 52-second Spanish home tour in Davie and two seller explainers of 23 and 22 seconds.",
        image: {
          src: "/real-estate-reels/reel-08.jpg",
          alt: "Frame from the Davie home tour Reel: the agent at the front door of a two-story house",
        },
      },
      {
        id: "ai_edit_prep_reel",
        href: "/case-studies/ai-edit-prep-reel",
        title: "Before CapCut: how Esteban plans an edit with AI",
        detail:
          "His own 33-second Spanish Reel on the method reached 1,202 Instagram views (read in Metricool on November 26, 2026).",
        image: {
          src: "/case-studies/ai-edit-prep-reel.jpg",
          alt: "Frame from Esteban's own Reel about planning an edit with an AI assistant",
        },
      },
      {
        id: "homeowners",
        href: "/case-studies/homeowners",
        title: "Homeowners: a real-estate promo edit",
        detail:
          "Remote editing of a 23-second 16:9 real-estate promo, built only from footage the 300 Bees agency supplied. No filming.",
        image: {
          src: "/portfolio/homeowners.jpg",
          alt: "Frame from the Homeowners real-estate promo: a presenter smiling in a modern kitchen",
        },
      },
    ],
  },
  es: {
    id: "home-case-studies-es",
    eyebrow: "Casos de estudio",
    heading: "Trabajo del que puedes leer.",
    lead: "Tres trabajos, qué se hizo en cada uno y lo que cada página puede decir con honestidad.",
    cta: "Leer el caso",
    cards: [
      {
        id: "real_estate_reels_davie",
        href: "/es/casos-de-estudio/real-estate-reels-davie",
        title: "Reels inmobiliarios para agentes del sur de Florida",
        detail:
          "Tres Reels editados para agentes: un recorrido en español de 52 segundos por una casa en Davie y dos explicaciones para vendedores de 23 y 22 segundos.",
        image: {
          src: "/real-estate-reels/reel-08.jpg",
          alt: "Fotograma del Reel del recorrido en Davie: la agente en la puerta de una casa de dos pisos",
        },
      },
      {
        id: "ai_edit_prep_reel",
        href: "/es/casos-de-estudio/ai-edit-prep-reel",
        title: "Antes de CapCut: cómo Esteban planea una edición con IA",
        detail:
          "Su propio Reel en español de 33 segundos sobre el método alcanzó 1,202 vistas en Instagram (leídas en Metricool el 26 de noviembre de 2026).",
        image: {
          src: "/case-studies/ai-edit-prep-reel.jpg",
          alt: "Fotograma del Reel propio de Esteban sobre cómo planear una edición con un asistente de IA",
        },
      },
      {
        id: "homeowners",
        href: "/es/casos-de-estudio/homeowners",
        title: "Homeowners: edición de un promo inmobiliario",
        detail:
          "Edición remota de un promo inmobiliario de 23 segundos en 16:9, armado solo con material entregado por la agencia 300 Bees. Sin filmación.",
        image: {
          src: "/portfolio/homeowners.jpg",
          alt: "Fotograma del promo de Homeowners: una presentadora sonriendo en una cocina moderna",
        },
      },
    ],
  },
} as const;

export function HomeCaseStudies({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <section
      className="border-b border-em-line bg-em-card pb-8 pt-10 text-em-ink sm:pb-12 sm:pt-16"
      aria-labelledby={c.id}
      data-section="home_case_studies"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="em-eyebrow">{c.eyebrow}</p>
          <h2 id={c.id} className="mt-3 em-h2">
            {c.heading}
          </h2>
          <p className="mt-4 text-base leading-7 text-em-body">{c.lead}</p>
        </div>
        {/* The poster rail pads the description a second time inside the card
            body, so it sat 18px right of its own title; pulling it back to the
            title edge keeps one left edge per card. */}
        {/* Art pass 4 (2026-12-14): home and /es were 12.6-12.7 phone screens
            against a 12-screen target. The chooser above already shows the
            work, so the case-study cards open on tap. Native <details>: the
            card titles, summaries and links stay in the served HTML. */}
        <details className="em-home-cases-fold group mt-5">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-medium text-em-accent-ink underline decoration-em-accent-bright underline-offset-4 marker:hidden">
            {locale === "es" ? `Ver los ${c.cards.length} casos` : `See the ${c.cards.length} case studies`}
            <span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
          </summary>
          <div className="em-home-cases mt-6">
            <CaseStudyCardRail
              cards={c.cards.map((card) => ({ ...card, image: { ...card.image } }))}
              source="home_case_studies"
              locale={locale}
              cta={c.cta}
              controls={false}
            />
          </div>
        </details>
      </div>
    </section>
  );
}
