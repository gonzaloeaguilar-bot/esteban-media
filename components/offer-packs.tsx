import { Container } from "@/components/ui/container";
import { whatsappHref } from "@/lib/packages";
import { COMPETITIVE_OFFERS as O, DRONE_SHOOT_TIERS as D, usd } from "@/lib/pricing";
import { site } from "@/lib/site";

/**
 * Fixed-price packs (2026-12-13). Every figure comes from COMPETITIVE_OFFERS in
 * lib/pricing.ts; this component holds no price. Server-rendered so AI assistants
 * and crawlers that run no JavaScript can quote each pack.
 */
function rows(es: boolean) {
  return es
    ? [
        { name: "Paquete de 10 Reels", price: usd(O.reelPackTen), what: `10 videos cortos editados con tus clips, con subtítulos en español o inglés (${usd(Math.round(O.reelPackTen / 10))} por Reel).` },
        { name: "Episodio de podcast + 3 clips", price: usd(O.podcastEpisodeClips), what: `Un episodio de hasta ${O.podcastEpisodeMinutes} minutos editado y 3 clips verticales para redes.` },
        { name: "Fotos de producto", price: `${usd(O.productPhotoEach)} por foto`, what: `Mínimo ${O.productPhotoMinimum} fotos editadas (${usd(O.productPhotoEach * O.productPhotoMinimum)}).` },
        { name: "Clip de video de producto", price: `${usd(O.productVideoClip)} por clip`, what: "Un clip corto de producto listo para tienda en línea o anuncio." },
        { name: "Grabación con dron", price: `desde ${usd(D.starter.price)}`, what: `Volada por un piloto aliado con licencia FAA Part 107: ${D.starter.photos} fotos editadas y un clip corto desde ${usd(D.starter.price)}, hasta ${usd(D.cinematic.price)} con edición 4K.` },
        { name: "Video para venta de embarcaciones", price: `${usd(O.boatListingPerFoot)} por pie`, what: `Fotos y video para el anuncio de tu barco, mínimo ${usd(O.boatListingMinimum)}.` },
      ]
    : [
        { name: "10-Reel pack", price: usd(O.reelPackTen), what: `10 short videos edited from your clips, with Spanish or English captions (${usd(Math.round(O.reelPackTen / 10))} per Reel).` },
        { name: "Podcast episode + 3 clips", price: usd(O.podcastEpisodeClips), what: `One episode up to ${O.podcastEpisodeMinutes} minutes, edited, plus 3 vertical clips for social.` },
        { name: "Product photos", price: `${usd(O.productPhotoEach)} per photo`, what: `${O.productPhotoMinimum}-photo minimum, edited (${usd(O.productPhotoEach * O.productPhotoMinimum)}).` },
        { name: "Product video clip", price: `${usd(O.productVideoClip)} per clip`, what: "One short product clip ready for an online store or ad." },
        { name: "Drone shoot", price: `from ${usd(D.starter.price)}`, what: `Flown by an FAA Part 107 licensed pilot partner: ${D.starter.photos} edited photos and a short clip from ${usd(D.starter.price)}, up to ${usd(D.cinematic.price)} with a 4K edit.` },
        { name: "Boat listing media", price: `${usd(O.boatListingPerFoot)} per foot`, what: `Photos and video for your boat listing, ${usd(O.boatListingMinimum)} minimum.` },
      ];
}

export function OfferPacks({ locale, source }: { locale: "en" | "es"; source: string }) {
  const es = locale === "es";
  return (
    <section className="bg-[#f6f1ea] py-10 text-[#101214] sm:py-14" data-section={`offer_packs_${source}`}>
      <Container size="xl">
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl">{es ? "¿Qué paquetes tienen precio fijo?" : "Which packs have a fixed price?"}</h2>
          <p className="mt-4 text-lg leading-relaxed">
            {es
              ? "Estos paquetes tienen precio fijo publicado: eliges, confirmas por WhatsApp y empezamos."
              : "These packs have a fixed, published price: pick one, confirm on WhatsApp and we start."}
          </p>
          <ul className="mt-6 divide-y divide-[#ddd4c8]">
            {rows(es).map((r) => (
              <li key={r.name} className="py-3">
                <p className="flex flex-wrap items-baseline justify-between gap-x-4 font-medium">
                  <span>{r.name}</span>
                  <span>{r.price}</span>
                </p>
                <p className="mt-1 leading-relaxed text-[#40474d]">{r.what}</p>
              </li>
            ))}
          </ul>
          <a
            className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[var(--em-accent-ink)] px-5 py-3 text-white"
            href={whatsappHref(site.phone.e164, es ? "Hola Esteban, me interesa un paquete de precio fijo:" : "Hi Esteban, I'm interested in a fixed-price pack:")}
            target="_blank"
            rel="noopener noreferrer"
            data-cta={`offer_packs_${source}_whatsapp`}
          >
            {es ? "Pedir un paquete" : "Ask for a pack"}
          </a>
        </div>
      </Container>
    </section>
  );
}
