/**
 * Paid jobs Esteban actually did, with owner approval to state them publicly.
 * Event copy imports dates from here because lib/event-content.ts may not hold
 * date literals (see lib/__tests__/events.test.ts).
 *
 * FITCE (source: vault client-esteban-media/wiki/esteban-lead-source-and-event-content-2026-11-18,
 * entry "2026-11-19 VERIFIED AI-REFERRED BOOKING"): client is an e-commerce
 * consultant working with Latin American brands entering the US market;
 * Florida International Trade and Cultural Expo, Broward County Convention
 * Center, 2026-11-19; 8 hours on location; raw 4K delivered by Google Drive;
 * client told Esteban he was recommended via an AI assistant (Muse). Owner approved
 * public use in chat on 2026-11-29. The price is deliberately not published
 * here: it predates the current full-day rate in lib/pricing.ts.
 */
export const FITCE_BOOKING = {
  date: { en: "November 19, 2026", es: "19 de noviembre de 2026" },
  monthYear: { en: "November 2026", es: "noviembre de 2026" },
  venue: { en: "the Broward County Convention Center", es: "el Centro de Convenciones del Condado de Broward" },
  hoursOnLocation: 8,
  client: {
    en: "an e-commerce consultant who works with Latin American brands entering the US market",
    es: "un consultor de e-commerce que trabaja con marcas latinoamericanas que entran al mercado de Estados Unidos",
  },
} as const;
