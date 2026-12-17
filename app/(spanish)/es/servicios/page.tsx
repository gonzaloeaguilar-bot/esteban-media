import Image from "next/image";
import Link from "next/link";
import { EventSeasonLinks } from "@/components/event-content-page";
import { ArrowRight, Bot, CheckCircle2, ChartLine, ClipboardCheck, Laptop, MapPin, Workflow } from "lucide-react";

import { KeepReading } from "@/components/keep-reading";
import { isConsolidatedPath } from "@/lib/consolidation";
import { spanishServiceImages } from "@/lib/service-images";
import { ServicesScene } from "@/components/services-scene";
import { PricingDoors } from "@/components/pricing-doors";
import { Container } from "@/components/ui/container";
import { VideoBriefBuilder } from "@/components/video-brief-builder";
import { entityIds } from "@/lib/entity-schema";
import {
  spanishAreas,
  spanishNichePages,
  spanishServices,
} from "@/lib/spanish-site";
import { buildPageMetadata } from "@/lib/site-metadata";
import { absoluteUrl } from "@/lib/site";
import { PACKAGE_PRICES, usd } from "@/lib/pricing";

export const metadata = buildPageMetadata({
  title: "Sitios web, chatbots y producción creativa",
  description:
    "Sitios web que convierten visitas en consultas, chatbots con IA, presencia local, automatización y producción de video desde Fort Lauderdale.",
  path: "/es/servicios",
  locale: "es",
});

const pilaresGrowth = [
  { titulo: "Sitios web que venden", detalle: "Sitios pensados para el celular y páginas enfocadas en una oferta, una forma clara de consultar y contenido listo para publicar.", icono: Laptop, href: "/es/sitios-web-de-conversion" },
  { titulo: "Captura y seguimiento con IA", detalle: "Chatbots y flujos de mensajes, correo y SMS que llevan cada consulta al siguiente paso. El consentimiento y los accesos se confirman antes de lanzar.", icono: Bot, href: "/es/captura-y-automatizacion-de-clientes-con-ia" },
  { titulo: "Presencia local", detalle: "Un plan para Google Business Profile, Maps, Apple, Yelp, marketplaces de industria y páginas que explican claramente un servicio local.", icono: MapPin, href: "/es/presencia-local-seo" },
  { titulo: "Producción creativa", detalle: "Video, fotografía, edición y contenido para redes que le dan a tu web, tus campañas y tu seguimiento algo valioso que mostrar.", icono: ClipboardCheck, href: "/es/produccion-creativa" },
];

const serviceProof: Record<
  string,
  { href: string; label: string; detail: string }
> = {
  edicion: {
    href: "/es/portafolio/homeowners",
    label: "Homeowners",
    detail: "Trabajo publicado de edición de video.",
  },
  "contenido-ia": {
    href: "/es/portafolio/my-dler",
    label: "My D'ler",
    detail: "Trabajo visual relacionado: diseños sociales, video 3D y mockups de producto.",
  },
  "planificacion-social": {
    href: "/es/portafolio/ml-colombia",
    label: "ML Colombia",
    detail: "Un video para redes sociales publicado en el portafolio de Esteban.",
  },
  videografia: {
    href: "/es/portafolio/bar-door-monkey",
    label: "Bar Door Monkey Miami",
    detail: "Preproducción, locación, videografía y edición en un solo proyecto.",
  },
  "diseno-web": {
    href: "/es/portafolio/flas-concierge",
    label: "FLAS AI Concierge y Sistema Web",
    detail: "Plataforma web personalizada y concierge de IA 24/7 para concesionario de autos.",
  },
};

const spanishScopingQuestions = [
  {
    name: "¿Qué debe comunicar?",
    detail: "¿Cuál es la meta y dónde se publicaría el contenido?",
  },
  {
    name: "¿Qué material existe?",
    detail: "¿Hay archivos para editar o la idea requeriría una captura nueva?",
  },
  {
    name: "¿Importa la locación?",
    detail: "Para una idea local, ¿qué condado y tipo de lugar estarían involucrados?",
  },
  {
    name: "¿Qué falta confirmar?",
    detail: "Pregunta por disponibilidad, alcance, tiempo y necesidades de formato para el proyecto individual.",
  },
];

export default function SpanishServicesPage() {
  const video = PACKAGE_PRICES.arranque;
  const startingVideo = video.kind === "from" ? video.amount : 0;
  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": absoluteUrl("/es/servicios#servicios"),
    name: "Sistemas de growth y producción creativa de Esteban Moreno Media",
    inLanguage: "es-US",
    itemListElement: spanishServices.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.name,
        description: service.description,
        url: absoluteUrl(`/es/servicios#${service.id}`),
        provider: {
          "@id": entityIds.business,
        },
        areaServed: spanishAreas.map((area) => area.name),
        availableLanguage: ["Spanish", "English"],
      },
    })),
  };

  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <PricingDoors locale="es" />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <section className="py-8 sm:py-16">
        <Container size="xl">
          <p className="text-xs font-medium uppercase text-[#5a6066]">
            Servicios en español
          </p>
          <h1 className="mt-4 max-w-4xl font-serif em-display">
            ¿Necesitas video, un sitio web o más consultas para tu negocio?
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#252a2d]">
            Cuéntale a Esteban qué quieres lograr. Puede editar el material que
            ya tienes, planificar una grabación en el sur de Florida o crear un
            sitio web con una forma clara de atender nuevas consultas. Si
            prefieres empezar por una vista general, vuelve al{" "}
            <Link
              href="/es"
              className="font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[#7f2f20]"
            >
              inicio en español
            </Link>
            .
          </p>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#252a2d]">
            ¿Necesitas grabar en Broward? La{" "}
            <Link
              href="/es/produccion-de-video-fort-lauderdale"
              className="font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[#7f2f20]"
            >
              producción de video en Fort Lauderdale
            </Link>{" "}
            explica cómo se separan la grabación y la edición.
          </p>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#252a2d]" data-section="reels-ftl-owner-link">
            ¿Ya tienes los clips? El{" "}
            <Link
              href="/es/editor-de-reels-fort-lauderdale"
              data-cta="servicios_reels_ftl"
              className="font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[#7f2f20]"
            >
              editor de video y de Reels en Fort Lauderdale
            </Link>{" "}
            los convierte en videos cortos con subtítulos, sin necesidad de una visita.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/es/contacto" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]">Contar mi proyecto <ArrowRight className="size-4" aria-hidden="true" /></Link>
            <Link href="/es/precios" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#101214]/30 px-6 text-sm font-medium text-[#101214] hover:bg-[#101214] hover:text-white">Ver precios iniciales</Link>
          </div>
          <p className="mt-5 text-sm leading-6 text-[#252a2d]" data-section="service-price-line">
            <span className="font-medium">Desde {usd(startingVideo)} por video.</span>{" "}
            <a href="#edicion" className="inline-flex min-h-11 items-center font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4">Ver el precio de cada servicio</a>
          </p>

          <nav className="mt-10 grid gap-3 md:grid-cols-3" aria-label="Elige lo que necesitas">
            {[
              { href: "#edicion", title: "Tengo videos para editar", detail: "Transforma tus clips en videos listos para publicar." },
              { href: "#videografia", title: "Necesito una grabación", detail: "Planea una sesión local para una propiedad, negocio o evento." },
              { href: "/es/diseno-web-fort-lauderdale", title: "Necesito un sitio web", detail: "Explora una web y una forma más clara de atender consultas." },
            ].map((choice) => (
              <Link key={choice.title} href={choice.href} className="group flex min-h-36 flex-col justify-between rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-5 hover:border-[#e85d3e]">
                <span className="font-serif text-2xl leading-tight">{choice.title}</span>
                <span className="mt-3 text-sm leading-6 text-[#252a2d]">{choice.detail}</span>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27]">Ver cómo funciona <ArrowRight className="size-4" aria-hidden="true" /></span>
              </Link>
            ))}
          </nav>

          <p className="mt-5 text-sm leading-6 text-[#252a2d]" data-section="same-night-hub-link">
            ¿Quieres publicar tu evento esa misma noche? Grabamos con el celular, editamos los Reels ahí mismo y te los entregamos antes de que termine la noche:{" "}
            <Link href="/es/contenido-instantaneo-para-eventos" data-cta="servicios_same_night" className="font-medium text-[#9f3c27] underline underline-offset-4">contenido instantáneo para eventos</Link>.
          </p>

          <p className="mt-3 text-sm leading-6 text-[#252a2d]" data-section="drone-ftl-hub-link">
            ¿Necesitas tomas aéreas? El material de dron es volado por un piloto aliado con licencia FAA Part 107 y Esteban lo planifica, lo combina con tomas de tierra y lo edita:{" "}
            <Link href="/es/videografia-con-dron-fort-lauderdale" data-cta="servicios_drone_ftl" className="font-medium text-[#9f3c27] underline underline-offset-4">videografía con dron en Fort Lauderdale</Link>.
          </p>

          <p className="mt-3 text-sm leading-6 text-[#252a2d]" data-section="smb-lane-hub-link">
            ¿Tienes un negocio pequeño?{" "}
            <Link href="/es/contenido-de-video-mensual-para-negocios-sur-de-florida" data-cta="servicios_smb_monthly" className="font-medium text-[#9f3c27] underline underline-offset-4">Contenido de video mensual</Link>,{" "}
            <Link href="/es/contenido-de-video-con-ia-para-negocios-miami" data-cta="servicios_smb_ai" className="font-medium text-[#9f3c27] underline underline-offset-4">video hecho con IA</Link>,{" "}
            <Link href="/es/video-real-y-con-ia-precios" data-cta="servicios_smb_mix" className="font-medium text-[#9f3c27] underline underline-offset-4">video real y con IA: precios</Link> y{" "}
            <Link href="/es/editar-mis-videos-del-celular-que-grabar" data-cta="servicios_smb_phone" className="font-medium text-[#9f3c27] underline underline-offset-4">editar tus videos del celular</Link>.
          </p>

          <p className="mt-3 text-sm leading-6 text-[#252a2d]" data-section="spanish-first-lane-hub-link">
            ¿Hablas español y quieres empezar en redes?{" "}
            <Link href="/es/empezar-en-youtube-instagram-tiktok-en-espanol-sur-de-florida" data-cta="servicios_sf_start" className="font-medium text-[#9f3c27] underline underline-offset-4">Empezar en YouTube, Instagram o TikTok en español</Link>,{" "}
            <Link href="/es/por-que-el-contenido-en-video-y-redes-ayuda-a-que-te-encuentren" data-cta="servicios_sf_why" className="font-medium text-[#9f3c27] underline underline-offset-4">por qué el video y las redes ayudan a que te encuentren</Link> y{" "}
            <Link href="/es/editor-de-video-para-creadores-en-colombia-pago-en-dolares" data-cta="servicios_sf_colombia" className="font-medium text-[#9f3c27] underline underline-offset-4">editor para creadores en Colombia, con pago en dólares</Link>.
          </p>

          <p className="mt-3 text-sm leading-6 text-[#252a2d]" data-section="creator-lane-hub-link">
            ¿Eres creador, tienes un podcast o una iglesia?{" "}
            <Link href="/es/cuanto-cuesta-un-editor-de-youtube" data-cta="servicios_creator_cost" className="font-medium text-[#9f3c27] underline underline-offset-4">Cuánto cuesta un editor de YouTube</Link>,{" "}
            <Link href="/es/empezar-canal-youtube" data-cta="servicios_creator_start" className="font-medium text-[#9f3c27] underline underline-offset-4">cómo empezar un canal</Link>,{" "}
            <Link href="/es/edicion-podcast-video" data-cta="servicios_creator_podcast" className="font-medium text-[#9f3c27] underline underline-offset-4">edición de podcast con video</Link>,{" "}
            <Link href="/es/edicion-video-iglesias" data-cta="servicios_creator_church" className="font-medium text-[#9f3c27] underline underline-offset-4">edición de video para iglesias</Link> y{" "}
            <Link href="/es/video-resumen-de-conferencias" data-cta="servicios_creator_conference" className="font-medium text-[#9f3c27] underline underline-offset-4">video resumen de conferencias</Link>, con precios.
          </p>
          <p className="mt-3 text-sm leading-6 text-[#252a2d]" data-section="social-media-hub-link">
            ¿Quieres que alguien maneje tus redes cada mes?{" "}
            <Link href="/es/manejo-de-redes-sociales-fort-lauderdale-miami" data-cta="servicios_social_media" className="font-medium text-[#9f3c27] underline underline-offset-4">Manejo de redes sociales en Fort Lauderdale y Miami</Link>{" "}
            planea, escribe, edita y publica en 7 plataformas, grabes tú o grabemos nosotros.
          </p>
          <p className="mt-3 text-sm leading-6 text-[#252a2d]" data-section="monthly-partner-hub-link">
            ¿Tu empresa publica video cada mes?{" "}
            <Link href="/es/socio-de-video-mensual-sur-de-florida" data-cta="servicios_monthly_partner" className="font-medium text-[#9f3c27] underline underline-offset-4">Un socio de video mensual para empresas</Link>{" "}
            graba, edita y entrega con un acuerdo por escrito que se fija en tu cotización.
          </p>

          <details id="sistemas-para-negocios" className="mt-8 rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-5">
            <summary className="cursor-pointer font-serif text-2xl">¿Qué otros sistemas puede crear Esteban?</summary>
            <p className="mt-2 text-sm leading-6 text-[#252a2d]">Sitios web, atención de consultas, presencia local, medición y automatización.</p>
          <section className="mt-12" aria-labelledby="sistemas-growth-heading">
            <p className="text-xs font-medium uppercase text-[#5a6066]">Sitios web, chatbots y sistemas</p>
            <h2 id="sistemas-growth-heading" className="mt-4 max-w-3xl font-serif text-4xl leading-tight">
              ¿Qué más puede construir Esteban para tu negocio?
            </h2>
            <p className="mt-4 max-w-3xl leading-7 text-[#252a2d]">
              Empieza por lo que necesitas que el trabajo logre: más consultas que sí puedas atender, una presencia local más clara, menos seguimiento manual o una forma simple de ver qué está funcionando. Cada bloque se define por su propio alcance: la mayoría de los negocios necesita uno o dos, no todos, y los tiempos dependen del alcance que confirmemos por escrito, del material que ya tienes y de tus rondas de revisión.
            </p>
            <p className="mt-3 max-w-3xl leading-7 text-[#252a2d]" data-section="web-line-proof">
              Los sitios web, las landing pages y los chatbots con IA son parte publicada del trabajo:{" "}
              <Link href="/es/portafolio/titanforge" className="font-medium text-[#9f3c27] underline underline-offset-4 hover:text-[#7f2f20]">TitanForge</Link>, <Link href="/es/portafolio/gains-from-geebs" className="font-medium text-[#9f3c27] underline underline-offset-4 hover:text-[#7f2f20]">Gains From Geebs</Link>, <Link href="/es/portafolio/front-line-auto" className="font-medium text-[#9f3c27] underline underline-offset-4 hover:text-[#7f2f20]">Frontline Auto</Link>, <Link href="/es/portafolio/flas-concierge" className="font-medium text-[#9f3c27] underline underline-offset-4 hover:text-[#7f2f20]">Fort Lauderdale Auto Sales</Link> y los{" "}
              <Link href="/es/portafolio/ai-lead-automation" className="font-medium text-[#9f3c27] underline underline-offset-4 hover:text-[#7f2f20]">dos chatbots de captación con IA</Link>. La{" "}
              <Link href="/es/diseno-web-fort-lauderdale" data-cta="servicios_web_line" className="font-medium text-[#9f3c27] underline underline-offset-4 hover:text-[#7f2f20]">página de diseño web y chatbots</Link>{" "}
              explica qué incluye cada proyecto. Para una sola pieza, mira el{" "}
              <Link href="/es/chatbot-con-ia-para-negocios" data-cta="servicios_web_chatbot" className="font-medium text-[#9f3c27] underline underline-offset-4 hover:text-[#7f2f20]">chatbot con IA para negocios</Link>{" "}
              o la{" "}
              <Link href="/es/landing-page-para-negocios" data-cta="servicios_web_landing" className="font-medium text-[#9f3c27] underline underline-offset-4 hover:text-[#7f2f20]">landing page para negocios</Link>.
            </p>
            <p className="mt-3 max-w-3xl leading-7 text-[#252a2d]">
              Si todavía estás definiendo qué pedir, empieza con la{" "}
              <Link
                href="/es/evaluacion"
                className="font-medium text-[#9f3c27] underline underline-offset-4 hover:text-[#7f2f20]"
              >
                evaluación de estrategia de video
              </Link>{" "}
              antes de enviar los detalles del proyecto.
            </p>
            <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {pilaresGrowth.map((pilar) => {
                const Icono = pilar.icono;
                return <Link href={pilar.href} key={pilar.titulo} className="rounded-lg border border-[#ddd4c8] bg-white/50 p-5 transition hover:-translate-y-0.5 hover:border-[#e85d3e] hover:shadow-sm"><Icono className="size-6 text-[var(--em-accent-ink)]" aria-hidden="true" /><h3 className="mt-4 font-serif text-2xl">{pilar.titulo}</h3><p className="mt-3 text-sm leading-6 text-[#252a2d]">{pilar.detalle}</p></Link>;
              })}
            </div>
            <Link href="/es/diseno-web-fort-lauderdale" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27] underline underline-offset-4">
              Explorar el trabajo actual de sitios web y captura con IA <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </section>
          </details>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {spanishServices.map((service) => {
              const Icon = service.icon;
              const proof = serviceProof[service.id];
              return (
                <article
                  id={service.id}
                  key={service.id}
                  className="scroll-mt-24 rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6"
                >
                  <Icon className="size-6 text-[#e85d3e]" aria-hidden="true" />
                  <h2 className="mt-5 font-serif text-3xl">{service.name}</h2>
                  <p className="mt-3 leading-7 text-[#252a2d]">
                    {service.description}
                  </p>
                  {service.startingPrice ? (
                    <p className="em-price">
                      {service.startingPrice} — cada proyecto recibe una
                      cotización a la medida.
                    </p>
                  ) : null}
                  {spanishServiceImages[service.id] ? (
                    /* Un fotograma real de su propio trabajo. Los servicios sin
                       una foto honesta no llevan ninguna: una imagen decorativa
                       que no corresponde cuesta más que la ausencia. */
                    <Image
                      src={spanishServiceImages[service.id].src}
                      alt={spanishServiceImages[service.id].alt}
                      width={1200}
                      height={675}
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="mt-5 h-44 w-full rounded-lg object-cover"
                      style={{ objectPosition: spanishServiceImages[service.id].focal }}
                    />
                  ) : null}
                  <p className="mt-4 text-sm leading-6 text-[#5a6066]">
                    <CheckCircle2
                      className="mr-2 inline size-4 text-[#1a9fa3]"
                      aria-hidden="true"
                    />
                    {service.detail}
                  </p>
                  {service.id === "fotografia" ? (
                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-[#9f3c27]">
                      <Link href="/es/fotografia-de-producto-miami" className="inline-flex min-h-11 items-center underline underline-offset-4">
                        Ver fotografía de producto en Miami
                      </Link>
                      <Link href="/es/fotografo-en-fort-lauderdale" className="inline-flex min-h-11 items-center underline underline-offset-4">
                        Consultar fotografía en Fort Lauderdale
                      </Link>
                    </div>
                  ) : null}
                  {service.id === "diseno-web" || service.id === "website-design" ? (
                    <Link
                      href="/es/diseno-web-fort-lauderdale"
                      className="group mt-6 block rounded-md border border-[#ddd4c8] bg-white/50 p-4 hover:border-[#e85d3e]"
                    >
                      <span className="text-xs font-medium uppercase text-[#5a6066]">
                        Servicios web
                      </span>
                      <span className="mt-2 flex items-center justify-between gap-3 font-serif text-xl">
                        Ver sitios web y chatbots
                        <ArrowRight
                          className="size-4 shrink-0 text-[#9f3c27] transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  ) : proof ? (
                    <Link
                      href={proof.href}
                      className="group mt-6 block rounded-md border border-[#ddd4c8] bg-white/50 p-4 hover:border-[#e85d3e]"
                    >
                      <span className="text-xs font-medium uppercase text-[#5a6066]">
                        Trabajo publicado relacionado
                      </span>
                      <span className="mt-2 flex items-center justify-between gap-3 font-serif text-xl">
                        {proof.label}
                        <ArrowRight
                          className="size-4 shrink-0 text-[#9f3c27] transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="mt-2 block text-sm leading-6 text-[#5a6066]">
                        {proof.detail}
                      </span>
                    </Link>
                  ) : null}
                </article>
              );
            })}
          </div>

          {/* Un respiro entre dos tramos largos de texto. */}
          <ServicesScene locale="es" />

          <details id="como-trabajamos" className="mt-12 rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-5">
            <summary className="cursor-pointer font-serif text-2xl">¿Cómo funciona el trabajo remoto o en locación?</summary>
            <p className="mt-2 text-sm leading-6 text-[#252a2d]">Compara ambas formas de trabajar y las preguntas que definen cada proyecto.</p>
          <section className="mt-14" aria-labelledby="modalidad-heading">
            <p className="text-xs font-medium uppercase text-[#5a6066]">
              Remoto o en locación
            </p>
            <h2
              id="modalidad-heading"
              className="mt-4 max-w-3xl font-serif text-4xl leading-tight"
            >
              El flujo depende del material que ya tienes.
            </h2>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <article className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6">
                <Laptop className="size-7 text-[#1a9fa3]" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-3xl">Trabajo remoto</h3>
                <p className="mt-3 leading-7 text-[#252a2d]">
                  La edición, el contenido asistido por IA y la planificación
                  pueden empezar con videos, referencias y una meta de
                  publicación, aunque el cliente no esté en South Florida.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <Link className="text-[#9f3c27] underline underline-offset-4" href="#edicion">
                    Edición de video
                  </Link>
                  <Link className="text-[#9f3c27] underline underline-offset-4" href="#contenido-ia">
                    Contenido con IA
                  </Link>
                  <Link className="text-[#9f3c27] underline underline-offset-4" href="#planificacion-social">
                    Planificación
                  </Link>
                  <Link className="text-[#9f3c27] underline underline-offset-4" href="/es/reels-para-negocios-miami">
                    Reels para negocios
                  </Link>
                  {/* DM-4 / DM-7 (2026-10-14): Spanish anchors for queries GSC sent to the EN hub. */}
                  <Link className="text-[#9f3c27] underline underline-offset-4" href="/es/editor-de-video-corto-para-redes-miami">
                    Editor de videos cortos en Miami
                  </Link>
                  <Link className="text-[#9f3c27] underline underline-offset-4" href="/es/editor-de-reels-miami">
                    Editor de Reels Miami
                  </Link>
                  <Link className="text-[#9f3c27] underline underline-offset-4" href="/es/editor-de-video-ugc-para-ecommerce">
                    Editor de videos UGC en Miami
                  </Link>
                </div>
              </article>
              <article className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-6">
                <MapPin className="size-7 text-[#e85d3e]" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-3xl">Captura en South Florida</h3>
                <p className="mt-3 leading-7 text-[#252a2d]">
                  Revisa{" "}
                  <Link
                    href="/es/areas"
                    className="underline underline-offset-4 hover:text-[#9f3c27]"
                  >
                    Fort Lauderdale como base y tres condados como área de servicio
                  </Link>{" "}
                  antes de planificar una captura local. Broward es la base
                  local; hay proyectos seleccionados en Miami-Dade, mientras
                  Palm Beach County sigue siendo un área de expansión considerada
                  por proyecto.
                </p>
                <Link
                  href="/es/areas"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#9f3c27]"
                >
                  Comparar áreas de servicio
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            </div>
          </section>

          <section className="mt-14" aria-labelledby="proceso-heading">
            <p className="text-xs font-medium uppercase text-[#5a6066]">
              Preguntas de alcance
            </p>
            <h2
              id="proceso-heading"
              className="mt-4 max-w-3xl font-serif text-4xl leading-tight"
            >
              Preguntas que ayudan a definir un proyecto individual.
            </h2>
            <ul className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {spanishScopingQuestions.map((question, index) => (
                <li
                  key={question.name}
                  className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-5"
                >
                  <span className="text-xs font-medium uppercase text-[#9f3c27]">
                    Pregunta {index + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl">{question.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#252a2d]">
                    {question.detail}
                  </p>
                </li>
              ))}
            </ul>
          </section>
          </details>

          <details id="guia-para-mi-video" className="mt-12 rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-5">
            <summary className="cursor-pointer font-serif text-2xl">¿Prefieres definir tu video paso a paso?</summary>
            <p className="mt-2 text-sm leading-6 text-[#252a2d]">Responde cuatro preguntas sobre material, formato y datos de contacto.</p>
          <div className="mt-6">
            <VideoBriefBuilder locale="es" />
          </div>
          </details>

          <div className="mt-14 rounded-lg bg-[#101214] p-6 text-[#f6f1ea] sm:p-8">
            <h2 className="font-serif text-4xl">¿No sabes cuál servicio encaja?</h2>
            <p className="mt-4 max-w-2xl leading-7 text-[#d8d0c7]">
              Envía la meta, la ciudad o los archivos disponibles, y dónde se
              publicará la pieza. Esteban puede orientar el siguiente paso sin
              convertir la conversación en un paquete genérico.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/es/contacto"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
              >
                Hablar del proyecto
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/es/evaluacion"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 text-sm font-medium text-white hover:bg-white hover:text-[#101214]"
              >
                Probar la evaluación
              </Link>
              <Link
                href="/es/portafolio"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 text-sm font-medium text-white hover:bg-white hover:text-[#101214]"
              >
                Ver trabajos publicados
              </Link>
              <Link
                href="/es/guias"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 text-sm font-medium text-white hover:bg-white hover:text-[#101214]"
              >
                Leer guías prácticas de video
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <KeepReading
        id="paginas-por-tipo-de-proyecto"
        title="Ver todas las páginas por tipo de proyecto y zona"
        destinations="Edición, dron e inmobiliaria, restaurantes, clínicas, eventos, e-commerce y más, por ciudad y condado del sur de Florida."
      >
      <section className="border-t border-[#ddd4c8] py-12 sm:py-16">
        <Container size="xl">
          <p className="text-xs font-medium uppercase text-[#5a6066]">
            Páginas por tipo de proyecto
          </p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight">
            Revisa servicios confirmados y rutas heredadas con su estado visible.
          </h2>
          <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {spanishNichePages.filter((page) => !isConsolidatedPath(`/es/${page.slug}`)).map((page) => (
              <Link
                key={page.slug}
                href={`/es/${page.slug}`}
                className="flex min-h-24 items-center justify-between gap-4 rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-4 hover:border-[#e85d3e]"
              >
                <span>
                  <span className="block font-serif text-xl">{page.title}</span>
                  <span className="mt-1 block text-xs uppercase text-[#5a6066]">
                    {page.location}
                  </span>
                </span>
                <ArrowRight
                  className="size-4 shrink-0 text-[#e85d3e]"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </Container>
      </section>
      </KeepReading>

      <EventSeasonLinks locale="es" path="/es/servicios" />
    </main>
  );
}
