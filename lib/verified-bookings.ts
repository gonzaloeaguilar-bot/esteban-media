/**
 * Paid jobs Esteban actually did, with owner approval to state them publicly.
 * Event copy imports dates from here because lib/event-content.ts may not hold
 * date literals (see lib/__tests__/events.test.ts).
 *
 * FITCE: booked via WhatsApp, client-reported discovery through an AI
 * assistant; 8 hours on location, raw 4K by Google Drive. Owner approved
 * public use in chat on 2026-11-29. The price is deliberately not published
 * here: it predates the current full-day rate in lib/pricing.ts.
 */
export const FITCE_BOOKING = {
  date: { en: "November 19, 2026", es: "19 de noviembre de 2026" },
  monthYear: { en: "November 2026", es: "noviembre de 2026" },
} as const;
