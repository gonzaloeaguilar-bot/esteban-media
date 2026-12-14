import type { RealEstatePlan } from "@/lib/pricing";

/**
 * One real frame per plan, each from a different listing reel Esteban edited
 * (lib/real-estate-reels.ts, titles verified against the posters). They show
 * the kind of property content a plan produces, not a specific listing, sale
 * or result.
 *
 * Art pass 4 (2026-12-14): replaced the AI "concept illustration" houses
 * (rule: real assets before generated ones). `objectPosition` picks the 3:2
 * crop of each vertical 720x1280 frame; `illustratedProperties` and
 * `includedDrone` still tie each plan to its source counts.
 */
export const REAL_ESTATE_PLAN_VISUALS: Record<RealEstatePlan["id"], {
  image: string; objectPosition: string; illustratedProperties: number; includedDrone: boolean;
  en: { line: string; alt: string }; es: { line: string; alt: string };
}> = {
  essential: {
    image: "/real-estate-reels/reel-02.jpg", objectPosition: "50% 55%", illustratedProperties: 1, includedDrone: false,
    en: { line: "One listing. A steady start.", alt: "An agent in a primary suite with a pool view, a frame from a listing reel Esteban edited" },
    es: { line: "Una propiedad. Un buen comienzo.", alt: "Una agente en una suite principal con vista a la piscina, fotograma de un reel inmobiliario que Esteban editó" },
  },
  plus: {
    image: "/real-estate-reels/reel-04.jpg", objectPosition: "50% 35%", illustratedProperties: 2, includedDrone: false,
    en: { line: "Two listings. More to share.", alt: "An agent on a waterfront condo balcony, a frame from a listing reel Esteban edited" },
    es: { line: "Dos propiedades. Más para compartir.", alt: "Una agente en el balcón de un condominio frente al agua, fotograma de un reel inmobiliario que Esteban editó" },
  },
  premium: {
    image: "/real-estate-reels/reel-05.jpg", objectPosition: "50% 75%", illustratedProperties: 3, includedDrone: true,
    en: { line: "Three listings. Drone included.", alt: "A waterfront tower seen from above, a frame from a listing reel Esteban edited" },
    es: { line: "Tres propiedades. Dron incluido.", alt: "Una torre frente al agua vista desde el aire, fotograma de un reel inmobiliario que Esteban editó" },
  },
};
