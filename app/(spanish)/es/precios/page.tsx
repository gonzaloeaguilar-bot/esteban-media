import { TravelFeeTable } from "@/components/travel-fee";
import { RetainerAddOns } from "@/components/retainer-add-ons";
import { FilmingAddOns } from "@/components/filming-add-ons";
import { OfferPacks } from "@/components/offer-packs";
import { CompetitorComparison } from "@/components/competitor-comparison";
import { filmingPriceText } from "@/lib/pricing";
import Link from "next/link";

import { ClosingCredits, PackagesSection } from "@/components/packages-section";
import { PricingDoors } from "@/components/pricing-doors";
import { PageUpdated } from "@/components/page-updated";
import { PricingAnswer, pricingHubExtraFaq } from "@/components/pricing-answer";
import { Container } from "@/components/ui/container";
import { entityIds } from "@/lib/entity-schema";
import { packagesJsonLd, priceSentence } from "@/lib/packages";
import { pageLastModified } from "@/lib/page-lastmod";
import { absoluteUrl } from "@/lib/site";
import { buildPageMetadata } from "@/lib/site-metadata";
import { SubQuestions } from "@/components/sub-questions";
import { KeepReading } from "@/components/keep-reading";
import { AssistantsSection } from "@/components/assistants-section";

const PATH = "/es/precios";

export const metadata = buildPageMetadata({
  title: "Precios y Paquetes — Video, Foto y Contenido",
  description:
    "Cuánto cuesta trabajar con Esteban Moreno Media: cuatro paquetes con precio de partida, servicios sueltos y cómo se arma tu cotización por escrito.",
  path: PATH,
  locale: "es",
});

export default function SpanishPricingPage() {
  const url = absoluteUrl(PATH);
  const [catalog, packageFaqLd] = packagesJsonLd("es", url, entityIds.business);
  // The hub's own per-hour (and, in Spanish, Latin America) answers render in
  // PricingAnswer; the same strings join the one FAQPage here.
  const faq = {
    ...packageFaqLd,
    mainEntity: [
      ...packageFaqLd.mainEntity,
      ...pricingHubExtraFaq("es").map((q) => ({
        "@type": "Question",
        name: q.question,
        acceptedAnswer: { "@type": "Answer", text: q.answer },
      })),
    ],
  };

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: "Precios y Paquetes",
    description:
      "Precios de partida de los paquetes y servicios de Esteban Moreno Media, y el proceso de cotización en tres pasos.",
    isPartOf: { "@id": absoluteUrl("/#website") },
    ...(pageLastModified(PATH) ? { dateModified: pageLastModified(PATH) } : {}),
    breadcrumb: { "@id": `${url}#breadcrumbs` },
    inLanguage: "es-US",
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumbs`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/es") },
      { "@type": "ListItem", position: 2, name: "Precios", item: url },
    ],
  };

  return (
    <main className="bg-em-cream text-em-ink">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([webPage, breadcrumbs, catalog, faq]),
        }}
      />

      <section className="em-hero-short-sec pt-12 pb-2 sm:pt-16">
        <Container size="xl">
          <nav aria-label="Breadcrumbs" className="mb-8 text-sm text-em-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/es" className="hover:text-em-accent-ink">
                  Inicio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-em-body">
                Precios
              </li>
            </ol>
          </nav>

          <h1 className="max-w-3xl text-balance font-serif em-display">
            Cuánto cuesta trabajar juntos
          </h1>
          {/* Short landscape only (pass 3, 2026-12-14): with the phone on its
              side the packages start below the first screen, so the page's
              one action is a jump to them. Hidden at every other size. */}
          <a href="#paquetes" className="em-hero-short__jump hidden min-h-12 items-center rounded-full bg-em-accent-ink px-6 text-sm font-medium text-white hover:bg-em-accent-ink-hover">
            Ver los paquetes
          </a>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-em-body sm:text-lg">
            Editar un video cuesta {priceSentence("es", "arranque").toLowerCase()}, y un día de producción en tu
            negocio, {priceSentence("es", "presencia-local").toLowerCase()}. Cada proyecto recibe una cotización por escrito.
          </p>
          <PageUpdated path={PATH} locale="es" className="mt-3 text-xs text-em-muted" />
        </Container>
      </section>

      <PricingDoors locale="es" />
      <PackagesSection locale="es" />
      {/* Todo lo que sigue a los paquetes se pliega en un <details> nativo
          (dirección de arte 2026-12-13). El texto sigue en el HTML servido. */}
      <KeepReading id="detalle-de-precios" className="em-fold" title="Detalle de precios, comparaciones y respuestas" destinations="Tarifas de grabación, extras, costo de traslado, cómo nos comparamos y preguntas frecuentes.">
        <Container size="xl">
          <p className="max-w-2xl pt-6 text-base leading-relaxed text-em-body">La grabación sola, sin edición, va {filmingPriceText("es")}. Cada paquete muestra su precio de partida para que sepas el orden de magnitud antes de escribirme. La cifra final depende de cuánto video necesitas, de si hay grabación presencial en nuestras{" "}<Link href="/es/areas" className="underline underline-offset-4 hover:text-em-accent-ink">áreas de servicio de Fort Lauderdale, Broward y Miami-Dade</Link>{" "}y de qué tan rápido lo necesitas.</p>
            <p className="mt-3 max-w-2xl text-sm text-em-muted">
              ¿Quieres un número para tu proyecto ahora mismo? Usa la{" "}
              <Link href="/es/calculadora" className="underline hover:text-em-accent-ink">
                calculadora de presupuesto
              </Link>
              , o mira{" "}
              <Link href="/es/servicios" className="underline hover:text-em-accent-ink">
                todos los servicios
              </Link>
              , consulta{" "}
              <Link href="/es/cuanto-cobra-un-videografo-en-miami" className="underline hover:text-em-accent-ink">
                cuánto cobra un videógrafo en Miami
              </Link>
              {" "}o compara el{" "}
              <Link href="/es/guias/precios-edicion-de-reels-y-video-sur-de-florida" className="underline hover:text-em-accent-ink">
                índice de precios de edición de Reels en South Florida
              </Link>
              .
            </p>
        </Container>
        <PricingAnswer locale="es" />
        <SubQuestions page="pricing" locale="es" />
        <FilmingAddOns locale="es" source="pricing_hub" />
        <OfferPacks locale="es" source="pricing_hub" />
        <TravelFeeTable locale="es" />
        <CompetitorComparison locale="es" source="pricing_hub" />
        <RetainerAddOns locale="es" focus="all" source="pricing_hub" />
        <AssistantsSection locale="es" source="pricing_hub" />
      </KeepReading>
      <ClosingCredits locale="es" />
    </main>
  );
}
