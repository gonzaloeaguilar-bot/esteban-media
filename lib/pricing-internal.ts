// Internal pricing notes: where each price in lib/pricing.ts came from, our own
// effort hours, and the hourly floor proposals are checked against.
//
// For the owner only. This file must never reach the browser: no
// "use client" file, component or page imports it, and lib/pricing.ts never
// does (app/__tests__/pricing-internal-not-shipped.test.ts). Before
// 2026-12-16 these notes sat inside lib/pricing.ts, and because client
// components import that module, they shipped in the site's JavaScript.
// Prices themselves stay in lib/pricing.ts; nothing here is shown on a page.

import * as pricing from "./pricing";
import type { RetainerAddOnId, RetainerQuoteInput } from "./pricing";

const FILMING_SOURCE = "price audit 2026-12-16, approved by the account manager (\"Todos\"): filming only, half day up to 4 hours $650, full day up to 8 hours $1,100, extra hour $150; editing priced separately";

/** Where each price came from, keyed by its export in lib/pricing.ts. */
export const PRICE_SOURCES = {
  FILMING_RATES: FILMING_SOURCE,
  PRICING_BANDS: {
    youtube: "market $300-1,500 per YouTube edit",
    corporate: "market $500-2,500 per medium/explainer project",
    realestate: "market $250-1,200 short ad creative",
    ecommerce: "market $250-1,200 short ad creative",
    "on-location": "owner filming rates 2026-12-13: $650 half day to $1,100 full day (market $300-1,000 half-day)",
  },
  PRODUCT_PHOTO_MARKET: "published 2026 South Florida / Miami product-photography market rates; see docs/pricing-basis.md",
  SHORT_FORM: "market $100-500 per short-form video",
  RESTAURANT_PROMO: "owner decision 2026-10-13: restaurant promo video $240 and up",
  PRODUCT_PHOTO_SESSION: "owner-authorized $280 2026-08-28 (docs/pricing-basis.md); raised to $350 in the 2026-10-28 market review; raised to $500 in the 2026-10-29 price inventory that Stripe charges",
  RAW_FILMING_RATES: FILMING_SOURCE,
  ON_LOCATION_CAPTURE: "FILMING_RATES half day ($650, up to 4 hours of filming)",
  YACHT_PRODUCTION: "South Florida marine videography rate card (Biscayne Bay / Fort Lauderdale charter shoots)",
  KICKSTARTER_LAUNCH: "3-tier commercial production, 2026-10-28 market review: basic demo, brand narrative, actors and studio (see COMMERCIAL_VIDEO_TIERS)",
  LANDING_PAGE_PRICE: "owner fact 2026-10-14 (relayed by the project operator): basic landing page from $1,500; larger custom builds $7,000+",
  CHATBOT_PRICE: "owner fact 2026-10-14 (relayed by the project operator): AI chatbots from $2,000 setup; the monthly amount is the $750 AI Chatbot Care Plan the owner approved 2026-10-29 (CARE_AND_PRODUCTION_PLANS.aiChatbotCare)",
  CARE_AND_PRODUCTION_PLANS: {
    aiChatbotCare: "owner approval 2026-10-29: AI Chatbot Care Plan $750/mo, setup separate from $2,000",
    podcastMulticam: "owner approval 2026-10-29: Podcast Multicam Production $2,000/mo, 4 episodes, 2 on-location multicam sessions",
  },
  AI_COMMERCIAL: "owner quote by email, reported by the account manager 2026-11-26: AI-generated commercial videos starting at $350 per video",
} as const;

// 2026-12-16: raised from $40 with the price audit; the "you film" plan sits at
// about $68/h on our 22-hour estimate, so the guard floor is $65, not the $75 target.
export const RETAINER_RATE_FLOOR_PER_HOUR = 65;

/** Our estimated hours per month for each social retainer (the costing basis, never published). */
export const RETAINER_PLAN_HOURS: Record<keyof typeof pricing.SOCIAL_RETAINERS, number> = {
  youFilm: 22,
  weFilm: 29,
};

/** Our estimated hours for each retainer add-on, per unit it bills. */
export const RETAINER_ADD_ON_HOURS: Record<RetainerAddOnId, number> = {
  "ad-management": 3,
  "follow-up-boss-basic": 5,
  "follow-up-boss-full": 11,
  "seller-email-weekly": 3,
  "market-update-twice-monthly": 3,
  "long-youtube-video": 4,
  "inbox-management": 8,
  "extra-revision-round": 1,
  "extra-platform": 0,
};

/** Our estimated hours for a retainer quote: per month, and one time at setup. */
export function retainerEffort(input: RetainerQuoteInput): { hoursPerMonth: number; hoursOnce: number } {
  let hoursPerMonth = RETAINER_PLAN_HOURS[input.plan];
  let hoursOnce = 0;
  for (const line of input.addOns ?? []) {
    const hours = RETAINER_ADD_ON_HOURS[line.id];
    if (pricing.RETAINER_ADD_ONS[line.id].billing === "once") hoursOnce += hours;
    else hoursPerMonth += hours * (line.qty ?? 1);
  }
  return { hoursPerMonth, hoursOnce };
}

/**
 * lib/pricing.ts as the price history saw it before 2026-12-16, with the
 * internal hours and floor back in their old places, so moving them here
 * changed no row of docs/historial-de-precios.csv.
 */
export function pricingForHistory(): Record<string, unknown> {
  const withHours = <T extends Record<string, object>>(table: T, hours: Record<string, number>) =>
    Object.fromEntries(Object.entries(table).map(([k, v]) => [k, { ...v, hours: hours[k] }]));
  return {
    ...pricing,
    RETAINER_RATE_FLOOR_PER_HOUR,
    SOCIAL_RETAINERS: withHours(pricing.SOCIAL_RETAINERS, RETAINER_PLAN_HOURS),
    RETAINER_ADD_ONS: withHours(pricing.RETAINER_ADD_ONS, RETAINER_ADD_ON_HOURS),
  };
}
