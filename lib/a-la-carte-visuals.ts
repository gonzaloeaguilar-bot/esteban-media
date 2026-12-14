import type { Locale } from "@/lib/packages";

/**
 * Art and preparation guidance; service names, prices and URLs remain in packages.ts.
 *
 * 2026-12-13 (art direction, defect 5): the three filming services and the
 * product demo all showed the same AI tripod render, which read as placeholder
 * art. Each now carries a real still from work already on the site (`photo`).
 * Only the services with no real footage keep a concept illustration, and no
 * file is used twice.
 */
const PHOTOS = {
  // Art pass 4 (2026-12-14): "Product or real estate photography" showed an
  // AI render. Now a staged-bedroom frame from a listing reel Esteban edited
  // (lib/real-estate-reels.ts "Staged bedroom walkthrough"), not used by any
  // plan card. Crop position lives in PHOTO_POSITION.
  foto: "/real-estate-reels/reel-03.jpg",
  grabacion: "/portfolio/local-business-camera-work.jpg",
  multicam: "/portfolio/event-conference-filming.jpg",
  yate: "/private-events/yacht-party-miami-skyline-cover.jpg",
  kickstarter: "/portfolio/sony-a7iv-unboxing.png",
  // Art pass 5 (2026-12-14): "Local SEO and AI-search visibility" showed a
  // clay 3D render. Now a real screenshot of a live client page built for
  // local search: Front Line Auto's "All Repair Services ... in Oakland Park"
  // (https://frontlineautosfl.com/oakland-park-auto-repair-services/,
  // captured 2026-12-14). The agency built that site (AGENTS/vault: agency
  // facts); a different page from the home screenshot the "Todo incluido"
  // package card uses.
  seo: "/portfolio/front-line-auto-local-services-page.jpg",
} as const;
/**
 * Art pass 5 (2026-12-14): services with no real asset show no image at all
 * rather than a clay render. "AI photo enhancement" has no real before/after
 * frame in the repo (public/email-assets/before_after.jpg is a generated
 * mock-up of an unrelated product), so its card is text-only.
 */
const NO_IMAGE: ReadonlySet<string> = new Set(["mejora"]);
/** Vertical sources need their own 3:2 crop; landscape stills keep the CSS default. */
const PHOTO_POSITION: Partial<Record<keyof typeof PHOTOS, string>> = { foto: "50% 60%", seo: "0% 30%" };
const scenes = {
  ia: {
    image: "ai-content", kind: "create",
    en: "Send your logo, the offer, a visual reference and where you want to publish. No footage needed.",
    es: "Envíame tu logo, la oferta, una referencia visual y dónde quieres publicar. No hace falta material grabado.",
  },
  foto: {
    image: "photography", kind: "capture",
    en: "Tell me what I’ll be photographing, the location, and where you’ll use the photos. Share a reference if you have one.",
    es: "Cuéntame qué voy a fotografiar, la ubicación y dónde usarás las fotos. Comparte una referencia si tienes una.",
  },
  grabacion: {
    image: "photography", kind: "capture",
    en: "Tell me what we’re filming, the location, schedule, and how you want the raw 4K files delivered (Drive, Dropbox or hard drive).",
    es: "Cuéntame qué vamos a grabar, la locación, el horario y cómo quieres recibir los archivos 4K en bruto (Drive, Dropbox o disco).",
  },
  multicam: {
    image: "photography", kind: "capture",
    en: "Tell me the event scope, venue, schedule, number of angles required, and audio sources to record.",
    es: "Cuéntame el alcance del evento, el lugar, el horario, el número de ángulos y las fuentes de audio a grabar.",
  },
  yate: {
    image: "photography", kind: "capture",
    en: "Share the marina, charter hours, vessel size, cruising plan, and whether you need drone footage or lifestyle talent.",
    es: "Comparte la marina, horas de navegación, tamaño de la embarcación, ruta y si requieres tomas con dron o modelos.",
  },
  kickstarter: {
    image: "ai-content", kind: "create",
    en: "Share your prototype or product, campaign launch date, core target audience, and any script or storyboard ideas.",
    es: "Comparte tu prototipo o producto, fecha de lanzamiento, público objetivo e ideas de guión o storyboard.",
  },
  mejora: {
    image: "enhancement", kind: "enhance",
    en: "Send the original photo and point out what you want to improve. Tell me where you’ll use the finished image.",
    es: "Envíame la foto original y señala qué quieres mejorar. Dime dónde usarás la imagen final.",
  },
  seo: {
    image: "local-search", kind: "locate",
    en: "Share your website, business profile and the areas you serve. Tell me which service you want people to find.",
    es: "Comparte tu web, perfil del negocio y las zonas que atiendes. Dime qué servicio quieres que encuentren.",
  },
  auditoria: {
    image: "website-audit", kind: "inspect",
    en: "Share your website and the action you want visitors to take. Include any competitor sites you want to compare.",
    es: "Comparte tu web y qué quieres que hagan quienes la visitan. Incluye las webs de competidores que quieres comparar.",
  },
  automatizacion: {
    image: "automation", kind: "connect",
    en: "Describe the task you repeat, the tools you use, and what should happen when it’s finished. Leave out passwords and private customer data.",
    es: "Describe la tarea que repites, las herramientas que usas y qué debería pasar al terminar. No incluyas contraseñas ni datos privados de clientes.",
  },
} as const;

export function aLaCarteVisual(id: string, locale: Locale) {
  const scene = scenes[id as keyof typeof scenes];
  if (!scene) throw new Error(`Missing à la carte scene: ${id}`);
  const photo = PHOTOS[id as keyof typeof PHOTOS];
  return {
    image: NO_IMAGE.has(id) ? null : (photo ?? `/illustrations/carte-${scene.image}.webp`),
    photo: Boolean(photo),
    objectPosition: PHOTO_POSITION[id as keyof typeof PHOTOS],
    kind: scene.kind,
    preparation: scene[locale],
  };
}
