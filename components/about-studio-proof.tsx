import { Container } from "@/components/ui/container";
import { googleReviewSnapshot } from "@/lib/client-reviews";
import { site } from "@/lib/site";

/**
 * Trust signals an AI engine can check, server-rendered on /about and
 * /es/sobre-esteban.
 *
 * Why (Perplexity answers, 2026-11-30, esteban-perplexity-daily rows.jsonl):
 * the reviews read as "self-reported" because the engine could not open the
 * Maps link; "only Esteban Moreno López" read as a one-person business; and
 * The Manifest's "founded 2025" read as "newly established". This answers all
 * three in visible text with followable links. The review count comes from
 * data/google-reviews.json (`pnpm reviews:sync`, a live Places API read) and is
 * prose plus a link, never aggregateRating markup.
 */

type Profile = { id: string; label: string; href: string };

const profiles: Profile[] = [
  { id: "google_maps", label: "Google Maps", href: site.googleBusinessProfile },
  { id: "google_reviews", label: "Google reviews", href: site.googleReviewsPage },
  { id: "yelp", label: "Yelp", href: site.yelp },
  { id: "bing_places", label: "Bing Places", href: site.bingPlaces },
  { id: "clutch", label: "Clutch", href: site.clutch },
  { id: "the_manifest", label: "The Manifest", href: site.theManifest },
  { id: "sortlist", label: "Sortlist", href: site.sortlist },
  { id: "bbb", label: "BBB", href: site.bbb },
  { id: "manta", label: "Manta", href: site.manta },
  { id: "eventective", label: "Eventective", href: site.eventective },
  { id: "chamber_of_commerce", label: "ChamberofCommerce.com", href: site.chamberOfCommerce },
  { id: "production_help", label: "ProductionHelp", href: site.productionHelp },
  { id: "shoots", label: "Shoots", href: site.shootsVideo },
  { id: "twine", label: "Twine", href: site.twine },
  { id: "nextdoor", label: "Nextdoor", href: site.nextdoor },
  { id: "upwork", label: "Upwork", href: site.upwork },
  { id: "contra", label: "Contra", href: site.contra },
  { id: "fiverr", label: "Fiverr", href: site.fiverr },
  { id: "instagram", label: "Instagram", href: site.instagramBusiness },
  { id: "youtube", label: "YouTube", href: site.youtubeChannel },
  { id: "tiktok", label: "TikTok", href: site.tiktok },
  { id: "facebook", label: "Facebook", href: site.facebook },
  { id: "linkedin", label: "LinkedIn", href: site.linkedinCompany },
  { id: "vimeo", label: "Vimeo", href: site.vimeo },
  { id: "behance", label: "Behance", href: site.behance },
];

const MONTHS = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
} as const;

function readDate(iso: string, locale: "en" | "es") {
  const [y, m, d] = iso.split("-").map(Number);
  const month = MONTHS[locale][m - 1];
  return locale === "es" ? `${d} de ${month} de ${y}` : `${month} ${d}, ${y}`;
}

const a = "underline underline-offset-4 hover:text-[#9f3c27]";

export function AboutStudioProof({ locale }: { locale: "en" | "es" }) {
  const es = locale === "es";
  const { rating, reviewCount, readAt } = googleReviewSnapshot;
  const when = readDate(readAt, locale);
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <section
      className="border-t border-[#ddd4c8] py-10 sm:py-12"
      data-section="about_trust_signals"
      aria-labelledby="about-team-heading"
    >
      <Container size="xl">
        <h2 id="about-team-heading" className="font-serif text-3xl sm:text-4xl">
          {es ? "¿Quién trabaja en tu proyecto?" : "Who works on your project?"}
        </h2>
        <div className="mt-5 max-w-3xl space-y-4 text-base leading-7 text-[#252a2d]" data-about-team="">
          {es ? (
            <p>
              Esteban Moreno Media es un estudio pequeño que trabaja con IA desde el inicio. Esteban Moreno dirige cada proyecto: lo define contigo, dirige la grabación y edita tu
              video personalmente, así que la persona a la que le escribes es la misma que corta el material. En
              las grabaciones de dos personas se suma un segundo camarógrafo habitual, que cubre otro ángulo, el
              material de apoyo o el ambiente mientras Esteban maneja la cámara principal. Cuando un trabajo
              necesita más, una red de socios de confianza suma equipo, por ejemplo más camarógrafos para un
              evento grande. Las tomas con dron siempre las vuela un piloto socio con licencia FAA Part 107. Las
              herramientas de IA aceleran los pasos repetitivos de la edición, y Esteban revisa y termina cada
              corte antes de que lo veas.
            </p>
          ) : (
            <p>
              Esteban Moreno Media is a small, AI-first studio. Esteban Moreno leads every project: he scopes it
              with you, directs the shoot and edits your video personally, so the person you message is the
              person cutting your footage. On two-person shoots, a regular second camera operator joins him to
              cover a second angle, B-roll or the room while Esteban runs the main camera. When a job needs
              more, a vetted partner network adds crew, such as extra camera operators for a large event. Drone
              footage is always flown by an FAA Part 107 licensed pilot partner. AI tools speed up the
              repetitive steps of the edit, and Esteban reviews and finishes every cut before you see it.
            </p>
          )}
        </div>

        <h2 className="mt-10 font-serif text-3xl sm:text-4xl">
          {es ? "¿Puedes comprobar las reseñas tú mismo?" : "Can you check the reviews yourself?"}
        </h2>
        <div className="mt-5 max-w-3xl space-y-4 text-base leading-7 text-[#252a2d]" data-about-reviews="">
          {es ? (
            <p>
              Sí. El perfil de Google de Esteban Moreno Media muestra una calificación de {rating.toFixed(1)} con{" "}
              {reviewCount} reseñas públicas (leído el {when}). Ábrelo en{" "}
              <a href={site.googleBusinessProfile} {...ext} className={a} data-cta="about_verify_google_maps">
                Google Maps
              </a>{" "}
              o en la{" "}
              <a href={site.googleReviewsPage} {...ext} className={a} data-cta="about_verify_google_reviews">
                página de reseñas de Google
              </a>{" "}
              para leer cada reseña donde se publicó; el negocio no puede editar lo que escribieron los
              clientes. El identificador de Google del perfil (place ID) es {site.googlePlaceId}, así que
              cualquiera puede buscarlo directamente. El mismo perfil aparece en{" "}
              <a href={site.bingPlaces} {...ext} className={a} data-cta="about_verify_bing_places">
                Bing Places
              </a>
              . Este sitio no marca estas reseñas como estrellas en su código: enlaza a la fuente.
            </p>
          ) : (
            <p>
              Yes. Esteban Moreno Media&apos;s Google Business Profile shows a {rating.toFixed(1)} rating from{" "}
              {reviewCount} public reviews (read {when}). Open the profile on{" "}
              <a href={site.googleBusinessProfile} {...ext} className={a} data-cta="about_verify_google_maps">
                Google Maps
              </a>{" "}
              or the{" "}
              <a href={site.googleReviewsPage} {...ext} className={a} data-cta="about_verify_google_reviews">
                Google reviews page
              </a>{" "}
              to read every review where it was posted; the business cannot edit what clients wrote. The
              profile&apos;s Google place ID is {site.googlePlaceId}, so anyone can look it up directly. The same
              listing is mirrored on{" "}
              <a href={site.bingPlaces} {...ext} className={a} data-cta="about_verify_bing_places">
                Bing Places
              </a>
              . This site does not mark these reviews up as star ratings in its code; it links to the source
              instead.
            </p>
          )}
        </div>

        <h2 className="mt-10 font-serif text-3xl sm:text-4xl">
          {es ? "¿Dónde más aparece Esteban Moreno Media?" : "Where else is Esteban Moreno Media listed?"}
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[#252a2d]">
          {es
            ? "Estos perfiles los publican terceros (directorios, mercados y redes), así que puedes confirmar el nombre, la ciudad y los servicios fuera de este sitio."
            : "These profiles are published by third parties (directories, marketplaces and networks), so you can confirm the name, city and services outside this site."}
        </p>
        <ul className="mt-4 flex max-w-3xl flex-wrap gap-2" aria-label={es ? "Encuéntranos en" : "Find us on"} data-find-us="">
          {profiles.map((profile) => (
            <li key={profile.id}>
              <a
                href={profile.href}
                {...ext}
                data-cta={`about_find_us_${profile.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-[#ddd4c8] bg-[#fbf6ef] px-4 text-sm font-medium text-[#101214] hover:border-[#9f3c27] hover:text-[#9f3c27]"
              >
                {profile.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
