import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Cartel } from "@/components/em-surface";
import { RETAINER_TERMS, SOCIAL_RETAINERS, usd } from "@/lib/pricing";
import { PricingDoors } from "@/components/pricing-doors";

/**
 * The monthly content plan as the home page's one flagship offer.
 *
 * Owner ask (2026-12-14), from the 2026-12-06 gap plan
 * against a done-for-you short-form agency: lead with ONE offer (film once a
 * month, then edit, publish and review all month) instead of only a chooser of
 * many services, and say who it is for. Adapted, not copied: no view
 * guarantee, no client or view counts, no "crew" wording. Esteban works alone
 * with partners, and the site has no audited view totals to stand on.
 *
 * Every figure is read from lib/pricing.ts (SOCIAL_RETAINERS, RETAINER_TERMS).
 * The only price shown is the "we film" plan, which is also a home JSON-LD
 * Offer (presencia-local), so the home's visible prices and Offers stay one
 * set (see home-price-parity.test.ts). The phone-filmed plan stays on the
 * social media management pages;
 * the wording of each step is the one already published on the social media
 * management pages. Each "who it is for" line names only work already
 * published as a case study, in the words that case study uses.
 */
type Locale = "en" | "es";

const WE_FILM = usd(SOCIAL_RETAINERS.weFilm.usd);
const PLATFORMS = SOCIAL_RETAINERS.weFilm.platforms;
const SESSION_HOURS = SOCIAL_RETAINERS.weFilm.filmingSessionHours;
const T = RETAINER_TERMS;
const postsIn = (joiner: string) => SOCIAL_RETAINERS.weFilm.postsPerMonth.replace("-", joiner);

const copy = {
  en: {
    id: "home-monthly-plan-en",
    eyebrow: "Monthly content plan",
    heading: "One filming day a month. A month of posts, handled.",
    lead: `From ${WE_FILM} a month, Esteban films at your business once a month, then edits and publishes ${postsIn(" to ")} posts a month on ${PLATFORMS} platforms.`,
    stepsLabel: "How a month works",
    steps: [
      {
        id: "film",
        title: "Film",
        line: `One session at your business, up to ${SESSION_HOURS} hours and up to 2 locations in Broward or Miami-Dade.`,
      },
      {
        id: "edit",
        title: "Edit",
        line: "Vertical cuts with subtitles and music, captions inside the safe zones and one clear action at the end.",
      },
      {
        id: "publish",
        title: "Publish",
        line: `${postsIn(" to ")} posts a month on ${PLATFORMS} platforms, also on your Google Business Profile.`,
      },
      {
        id: "review",
        title: "Review",
        line: `A monthly report and a ${T.monthlyCallMinutes}-minute call to choose what to film next.`,
      },
    ],
    forLabel: "Who it is for, and the terms",
    segments: [
      {
        id: "realtors",
        title: "Real estate agents",
        line: "DuPont International Realty is a client whose social media Esteban runs.",
        href: "/case-studies/dupont-ai-commercial",
      },
      {
        id: "restaurants",
        title: "Restaurants",
        line: "Social media campaigns published with Juanchis Burguer and Portosole in Miami.",
        href: "/case-studies/juanchis-burguer",
      },
      {
        id: "clinics",
        title: "Clinics and local services",
        line: "On-location filming and sound for a Miami dental clinic, on assignment with 300 Bees.",
        href: "/case-studies/healthy-smile",
      },
      {
        id: "bilingual",
        title: "Businesses that sell in Spanish too",
        line: "The same plan, written and published in Spanish first.",
        href: "/es/manejo-de-redes-sociales-fort-lauderdale-miami",
      },
    ],
    terms: `${T.depositPercentOfFirstMonth}% of the first month up front, a ${T.startMonths}-month start, then month to month with ${T.cancelNoticeDays} days' notice.`,
    cta: "See what a month includes",
    ctaHref: "/services/social-media-management-fort-lauderdale-miami",
  },
  es: {
    id: "home-monthly-plan-es",
    eyebrow: "Plan mensual de contenido",
    heading: "Un día de grabación al mes. Un mes de publicaciones, resuelto.",
    lead: `Desde ${WE_FILM} al mes, Esteban graba en tu negocio una vez al mes y luego edita y publica ${postsIn(" a ")} publicaciones al mes en ${PLATFORMS} plataformas.`,
    stepsLabel: "Cómo funciona un mes",
    steps: [
      {
        id: "film",
        title: "Grabamos",
        line: `Una sesión en tu negocio, de hasta ${SESSION_HOURS} horas y hasta 2 ubicaciones en Broward o Miami-Dade.`,
      },
      {
        id: "edit",
        title: "Editamos",
        line: "Cortes verticales con subtítulos y música, textos dentro de las zonas seguras y una acción clara al final.",
      },
      {
        id: "publish",
        title: "Publicamos",
        line: `${postsIn(" a ")} publicaciones al mes en ${PLATFORMS} plataformas, también en tu perfil de Google.`,
      },
      {
        id: "review",
        title: "Revisamos",
        line: `Un reporte mensual y una llamada de ${T.monthlyCallMinutes} minutos para elegir qué grabar después.`,
      },
    ],
    forLabel: "Para quién es y condiciones",
    segments: [
      {
        id: "realtors",
        title: "Agentes inmobiliarios",
        line: "DuPont International Realty es un cliente cuyas redes maneja Esteban.",
        href: "/es/casos-de-estudio/dupont-ai-commercial",
      },
      {
        id: "restaurants",
        title: "Restaurantes",
        line: "Campañas de redes publicadas con Juanchis Burguer y Portosole en Miami.",
        href: "/es/casos-de-estudio/juanchis-burguer",
      },
      {
        id: "clinics",
        title: "Clínicas y servicios locales",
        line: "Grabación y sonido en locación para una clínica dental de Miami, por encargo de 300 Bees.",
        href: "/es/casos-de-estudio/healthy-smile",
      },
      {
        id: "latam-brands",
        title: "Marcas latinas que entran a EE. UU.",
        line: "Video en español e inglés para marcas que llegan al mercado de Estados Unidos.",
        href: "/es/video-para-marcas-colombianas-que-entran-a-estados-unidos",
      },
    ],
    terms: `${T.depositPercentOfFirstMonth}% del primer mes por adelantado, un inicio de ${T.startMonths} meses y luego mes a mes con ${T.cancelNoticeDays} días de aviso.`,
    cta: "Ver qué incluye un mes",
    ctaHref: "/es/manejo-de-redes-sociales-fort-lauderdale-miami",
  },
} as const;

export function HomeMonthlyPlan({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <>
    <PricingDoors locale={locale} />
    <section
      className="border-b border-em-line bg-em-paper py-10 text-em-ink sm:py-16"
      aria-labelledby={c.id}
      data-section="home_monthly_plan"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="em-eyebrow">{c.eyebrow}</p>
          <h2 id={c.id} className="mt-3 em-h2">
            {c.heading}
          </h2>
          <p className="mt-4 text-base leading-7 text-em-body">{c.lead}</p>
        </div>

        {/* Phone: one swipe row with the next step peeking (the home page
            stays inside the 11.5-screen page-height gate). A grid from sm up. */}
        <ol
          aria-label={c.stepsLabel}
          className="-mx-4 mt-6 grid snap-x snap-mandatory auto-cols-[72%] grid-flow-col gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid-flow-row sm:auto-cols-auto sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
          role="list"
        >
          {c.steps.map((step) => (
            <Cartel key={step.id} as="li" className="h-full snap-start p-4 sm:p-5">
              <p className="font-serif text-lg leading-snug sm:text-xl">{step.title}</p>
              <p className="mt-1 text-sm leading-6 text-em-body">{step.line}</p>
            </Cartel>
          ))}
        </ol>

        {/* Who it is for and the terms: a native <details>, still in the
            served HTML, so the home page stays inside the page-height gate. */}
        <details className="group mt-6 border-y border-em-line">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-em-ink [&::-webkit-details-marker]:hidden">
            <span>{c.forLabel}</span>
            <span aria-hidden="true" className="text-lg leading-none text-em-accent-ink transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
          </summary>
          <ul className="mb-4 grid gap-3 sm:grid-cols-2" role="list">
            {c.segments.map((segment) => (
              <li key={segment.id}>
                <Link
                  href={segment.href}
                  data-cta={`home_monthly_plan_${segment.id}`}
                  data-section="home_monthly_plan"
                  className="flex min-h-12 items-center justify-between gap-4 rounded-[4px] border border-em-line bg-em-card px-5 py-4 transition-colors hover:border-em-accent-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-em-accent-bright"
                >
                  <span>
                    <span className="block font-semibold">{segment.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-em-body">{segment.line}</span>
                  </span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mb-4 max-w-3xl text-sm leading-6 text-em-body">{c.terms}</p>
        </details>

        <Link
          href={c.ctaHref}
          data-cta="home_monthly_plan_details"
          data-section="home_monthly_plan"
          className="mt-3 inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-em-ink underline underline-offset-4 hover:text-em-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-em-accent-bright"
        >
          {c.cta}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
    </>
  );
}
