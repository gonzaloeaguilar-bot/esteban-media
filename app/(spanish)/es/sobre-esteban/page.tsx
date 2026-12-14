import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  PlaySquare,
  Send,
  ShieldCheck,
} from "lucide-react";

import { AboutPriceStrip } from "@/components/about-price-strip";
import { AboutStudioProof } from "@/components/about-studio-proof";
import { AboutWhoIs } from "@/components/about-who-is";
import { OnSetMedia } from "@/components/on-set-media";
import { Container } from "@/components/ui/container";
import { buildProfilePageJsonLd } from "@/lib/entity-schema";
import { spanishProofPrinciples, spanishTrustQuestions } from "@/lib/spanish-site";
import { buildPageMetadata } from "@/lib/site-metadata";
import { site } from "@/lib/site";

const aboutDescription =
  "Conoce a Esteban Moreno, editor de video y creador de contenido en Fort Lauderdale, con atención en español y trabajo publicado en su portafolio.";

export const metadata = buildPageMetadata({
  title: "Sobre Esteban Moreno",
  description: aboutDescription,
  path: "/es/sobre-esteban",
  locale: "es",
  type: "profile",
});

const profilePageJsonLd = buildProfilePageJsonLd({
  path: "/es/sobre-esteban",
  name: "Sobre Esteban Moreno",
  description: aboutDescription,
  language: "es-US",
});

export default function SpanishAboutPage() {
  return (
    <main className="bg-[#f6f1ea] text-[#101214]">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profilePageJsonLd),
        }}
      />
      <section className="py-12 sm:py-16">
        <Container size="xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_.85fr] lg:items-center">
            <div>
              <p className="text-xs font-medium uppercase text-[#5a6066]">
                Sobre Esteban
              </p>
              <h1 className="mt-4 max-w-3xl font-serif em-display">
                Esteban Moreno: atención directa en español, con mirada creativa y de negocio.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#252a2d]">
                Esteban Moreno López es editor de video en Fort Lauderdale y
                fundador de Esteban Moreno Media. Edita Reels, TikToks, Shorts
                y videos más largos para negocios y creadores del sur de
                Florida, planifica el contenido y graba en locación cuando el
                proyecto lo necesita. Casi todo el trabajo es remoto y
                directo: hablas con la persona que edita tu video.
              </p>
              <div className="mt-8 grid gap-3">
                {spanishProofPrinciples.map((principle) => (
                  <div
                    key={principle}
                    className="flex gap-3 rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-4"
                  >
                    <ShieldCheck
                      className="mt-0.5 size-5 shrink-0 text-[#1a9fa3]"
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-6 text-[#252a2d]">
                      {principle}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/es/contacto"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--em-accent-ink)] px-6 text-sm font-medium text-white hover:bg-[var(--em-accent-ink-hover)]"
                >
                  Hablar del proyecto
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <a
                  href={site.instagram}
                  rel="me"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#101214] px-5 text-sm font-medium hover:bg-[#101214] hover:text-[#f6f1ea]"
                >
                  <Send className="size-4" aria-hidden="true" />
                  Instagram
                </a>
                <a
                  href={site.youtube}
                  rel="me"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#101214] px-5 text-sm font-medium hover:bg-[#101214] hover:text-[#f6f1ea]"
                >
                  <PlaySquare className="size-4" aria-hidden="true" />
                  YouTube
                </a>
                <a
                  href={site.linkedin}
                  rel="me"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#101214] px-5 text-sm font-medium hover:bg-[#101214] hover:text-[#f6f1ea]"
                >
                  <BriefcaseBusiness className="size-4" aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
            </div>
            <OnSetMedia
              primaryAlt="Esteban Moreno grabando con una cámara Canon en un set con iluminación"
              primaryCaption="Detrás de cámara · Fort Lauderdale"
              secondaryAlt="Esteban Moreno trabajando con el equipo en un set de producción de video"
              secondaryCaption="En el set"
            />
          </div>
        </Container>
      </section>

      <section className="border-t border-[#ddd4c8] py-12 sm:py-16">
        <Container size="xl">
          <div className="grid gap-8 lg:grid-cols-[.8fr_1fr]">
            <div>
              <p className="text-xs font-medium uppercase text-[#5a6066]">
                Confianza
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight">
                Prueba real, publicada.
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#252a2d]">
                La credibilidad empieza con hechos verificables: el portafolio
                publica proyectos reales con sus créditos y esta página solo
                afirma lo que se puede comprobar. Nada de prueba inventada.
              </p>
            </div>
            <div className="grid gap-3">
              {spanishTrustQuestions.map((item) => (
                <article
                  key={item.question}
                  className="rounded-lg border border-[#ddd4c8] bg-[#fbf6ef] p-5"
                >
                  <h3 className="flex gap-3 font-serif text-2xl">
                    <CheckCircle2
                      className="mt-1 size-5 shrink-0 text-[#e85d3e]"
                      aria-hidden="true"
                    />
                    {item.question}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#252a2d]">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>
      <AboutPriceStrip locale="es" />
      <AboutWhoIs locale="es" path="/es/sobre-esteban" />
      <AboutStudioProof locale="es" />
      {/* Los enlaces de directorio que antes abrían esta página, conservados
          para el grafo de enlaces internos, en la zona de cierre. */}
      <section className="border-t border-[#ddd4c8] py-10">
        <Container size="xl">
          <h2 className="font-serif text-2xl">Áreas de servicio y portafolio</h2>
          <div className="mt-4 max-w-3xl space-y-4 text-sm leading-6 text-[#3f4548]">
            <p>
              La cobertura local cubre{" "}
              <Link href="/es/areas" className="underline underline-offset-4 hover:text-[#9f3c27]">
                tres condados como área de servicio
              </Link>{" "}
              en South Florida. Su{" "}
              <Link href="/es/portafolio" className="underline underline-offset-4 hover:text-[#9f3c27]">
                portafolio público
              </Link>{" "}
              conecta cada proyecto seleccionado con los créditos disponibles y la fuente original del video. Para planificar contenido en fechas destacadas del sur de Florida, consulta el centro de{" "}
              <Link href="/es/eventos" className="underline underline-offset-4 hover:text-[#9f3c27]">
                eventos del año
              </Link>
              .
            </p>
            <p>
              Quienes se graban con su propio celular pueden usar el servicio de{" "}
              <Link href="/es/edicion-de-video-hablando-a-camara" className="underline underline-offset-4 hover:text-[#9f3c27]">
                edición de video hablando a cámara
              </Link>
              , donde Esteban corta silencios, limpia el audio y prepara Shorts verticales desde enlaces de Drive. Para marcas interesadas en herramientas generativas, también se cotizan Reels comerciales con asistencia de IA bajo supervisión editorial humana y etiquetado transparente.
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
}
