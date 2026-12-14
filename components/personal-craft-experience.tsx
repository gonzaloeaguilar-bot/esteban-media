import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/container";

type Locale = "en" | "es";

const copy = {
  en: {
    eyebrow: "One project, one creative partner",
    heading: "Work directly with Esteban, from idea to final cut.",
    lead: "No account managers or handoffs—you talk straight to the person planning, filming, and editing your project.",
    photoAlt: "Esteban Moreno directing a commercial shoot on location with camera in hand",
    roleTag: "Director & Video Editor",
    roleNote: "Direct collaboration on every cut, shoot, and delivery.",
    steps: [
      {
        title: "Tell me your goal",
        detail: "Share the footage you already have, or tell me what you want to film.",
      },
      {
        title: "Get a clear plan",
        detail: "We pick what fits—Reels, video editing, an on-location shoot, or a website.",
      },
      {
        title: "I handle the delivery",
        detail: "Same person on the shoot, the edit, and the final files you publish.",
      },
    ],
    howLabel: "How we work together",
    action: "Pick what you need",
    detail: "More about services & work",
    detailText: "Need more than one piece—like filming, editing, and a site that works together? Browse all services or watch recent client projects.",
    services: "Explore services",
    portfolio: "See the portfolio",
  },
  es: {
    eyebrow: "Un proyecto, un socio creativo",
    heading: "Trabaja directo con Esteban, de la idea al corte final.",
    lead: "Sin intermediarios ni cambios de mano: hablas directo con quien planea, graba y edita tu proyecto.",
    photoAlt: "Esteban Moreno dirigiendo un rodaje comercial en locación con cámara en mano",
    roleTag: "Director y Editor de Video",
    roleNote: "Atención directa en cada corte, rodaje y entrega.",
    steps: [
      {
        title: "Cuéntame tu meta",
        detail: "Comparte el material que ya tienes o dime qué necesitas grabar.",
      },
      {
        title: "Definimos un plan claro",
        detail: "Elegimos lo que sirve: Reels, edición de video, rodaje o sitio web.",
      },
      {
        title: "Me encargo de la entrega",
        detail: "La misma persona en el rodaje, la edición y los archivos listos para publicar.",
      },
    ],
    howLabel: "Cómo trabajamos juntos",
    action: "Elegir lo que necesitas",
    detail: "Ver servicios y portafolio",
    detailText: "¿Necesitas varias piezas a la vez—grabación, edición y un sitio conectado? Explora todos los servicios o mira proyectos recientes.",
    services: "Explorar servicios",
    portfolio: "Ver el portafolio",
  },
} as const;

export function PersonalCraftExperience({ locale }: { locale: Locale }) {
  const c = copy[locale];

  return (
    <section
      aria-labelledby={`personal-craft-heading-${locale}`}
      className="border-t border-em-line bg-em-paper py-12 sm:py-14 lg:py-16 text-em-ink"
      data-section="personal-craft-experience"
    >
      <Container size="xl">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:items-center lg:gap-14 xl:gap-16">
          {/* Visual column: Authentic on-set production video */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="group relative aspect-[16/10] sm:aspect-[4/5] overflow-hidden rounded-2xl bg-[#141618] shadow-2xl shadow-black/15 ring-1 ring-black/10">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/about/esteban-on-set-frame.jpg"
                className="size-full object-cover object-[center_35%]"
                aria-label={c.photoAlt}
              >
                <source src="/about/esteban-on-set.mp4" type="video/mp4" />
              </video>

              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15"
                aria-hidden="true"
              />

              <span className="pointer-events-none absolute top-3.5 left-3.5 size-3.5 border-t-2 border-l-2 border-white/60 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              <span className="pointer-events-none absolute top-3.5 right-3.5 size-3.5 border-t-2 border-r-2 border-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-3.5 left-3.5 size-3.5 border-b-2 border-l-2 border-white/60 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-3.5 right-3.5 size-3.5 border-b-2 border-r-2 border-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />

              <div className="absolute top-4 inset-x-4 flex items-center justify-between" aria-hidden="true">
                <span className="rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[10px] font-mono font-medium text-white/90 backdrop-blur-md">
                  SONY 4K · 60P
                </span>

                <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-mono text-white backdrop-blur-md shadow-xs">
                  <span className="size-2 rounded-full bg-[#e62b26]" />
                  <span className="font-bold">REC</span>
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 px-7 pt-6 pb-8 text-em-cream">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#ff8c73]">
                  {c.roleTag}
                </p>
                <p className="mt-1 font-serif text-2xl text-white">
                  Esteban Moreno
                </p>
                <p className="mt-1.5 text-xs text-em-line leading-relaxed max-w-xs">
                  {c.roleNote}
                </p>
              </div>
            </div>
          </div>

          {/* Simplified narrative & 3-step column */}
          <div className="max-w-xl">
            <p className="em-eyebrow text-em-accent-ink">{c.eyebrow}</p>
            <h2
              id={`personal-craft-heading-${locale}`}
              className="mt-3 em-h2 text-balance"
            >
              {c.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-em-muted sm:text-lg sm:leading-8">
              {c.lead}
            </p>

            {/* Art pass 5 (2026-12-14): folded. The contact block two sections
                down lists the same three moments, and the open list cost ~300px
                of a phone page held to 11.5 screens (scripts/page-height-gate.mjs).
                Native <details>: the steps stay in the served HTML. */}
            <details className="group mt-6 border-y border-em-line">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-2 text-base font-semibold text-em-ink [&::-webkit-details-marker]:hidden">
                {c.howLabel}
                <span className="text-xl font-normal leading-none text-em-accent-ink transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
            <ol
              className="divide-y divide-em-line border-t border-em-line"
              aria-label={c.eyebrow}
            >
              {c.steps.map((step) => (
                <li
                  key={step.title}
                  className="flex items-start gap-4 py-4 sm:py-5"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-em-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-em-muted sm:text-[15px] sm:leading-6">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            </details>

            {/* Actions & voluntary depth */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#start"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-em-ink px-6 py-2.5 text-sm font-medium text-em-cream transition hover:bg-[#25282c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-em-accent-ink"
                data-cta="personal_craft_choose_path"
              >
                <span>{c.action}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>

              <details className="group text-left">
                <summary className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-em-accent-ink transition hover:text-em-accent-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-em-accent-ink list-none [&::-webkit-details-marker]:hidden">
                  <span
                    className="flex size-5 items-center justify-center rounded-full border border-[#d16a55]/40 text-xs font-mono font-bold leading-none text-em-accent-ink transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                  <span className="underline decoration-[#d16a55]/60 underline-offset-4">
                    {c.detail}
                  </span>
                </summary>
                <div className="mt-3 max-w-xl rounded-xl border border-em-line bg-white p-4 text-sm leading-relaxed text-em-muted shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-5">
                  <p className="m-0">{c.detailText}</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                    <Link
                      href={locale === "es" ? "/es/servicios" : "/services"}
                      className="inline-flex items-center gap-1 font-medium text-em-accent-ink underline decoration-[#d16a55] underline-offset-4 transition hover:text-em-accent-ink-hover"
                    >
                      {c.services} →
                    </Link>
                    <Link
                      href={locale === "es" ? "/es/portafolio" : "/portfolio"}
                      className="inline-flex items-center gap-1 font-medium text-em-accent-ink underline decoration-[#d16a55] underline-offset-4 transition hover:text-em-accent-ink-hover"
                    >
                      {c.portfolio} →
                    </Link>
                  </div>
                </div>
              </details>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
