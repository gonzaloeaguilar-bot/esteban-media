// Single source of truth for every published price figure on the site.
//
// Base bands are South Florida market rates for an editing-led freelancer
// (Esteban's actual model), less a standing 10% introductory discount.
// Each band was checked against published 2026 rate guides before the
// discount was applied; see docs/pricing-basis.md. The `source` field carries
// that market provenance.
//
// These are deliberately NOT Miami full-production-company rates
// ($4,500-20,000), because that comparable assumes a full crew and is the
// wrong model for editing-led work. Do not "correct" upward to it.
//
// Output stays an indicative range; the UI requires a scoped quote.

// Short-form social is NOT a band any more: it is priced like Starter (see
// SHORT_FORM below), because a $350-675 "single video" band contradicted the
// owner-confirmed Starter ($100 per video) on the same site (2026-10-08).
export type PricingBandId =
  | "youtube"
  | "corporate"
  | "realestate"
  | "ecommerce"
  | "on-location";

export type PricingBand = {
  id: PricingBandId;
  /** Discounted band published by the estimator (USD). */
  baseMin: number;
  baseMax: number;
  /** Published market comparable the band was checked against (USD). */
  marketMin: number;
  marketMax: number;
  /** Market provenance, per docs/pricing-basis.md. */
  source: string;
};

// Filming only (on-location recording, no editing). Owner decision 2026-11-26:
// the account manager for Esteban Moreno Media approved "$500 / $900 / $150"
// ("Ok hazlo"). This is the ONE filming price structure on the site: it
// replaced the event pages' $400 half day / $700 full day AND the $125 per
// hour, 4-hour-minimum copy. Editing is separate (from $100 per video, see
// SHORT_FORM). Every filming figure reads from here; never hard-code it.
export const FILMING_RATES = {
  halfDay: 500,
  halfDayHours: 4,
  fullDay: 900,
  fullDayHours: 8,
  extraHour: 150,
  currency: "USD",
  source: "owner decision 2026-11-26: filming only, half day up to 4 hours $500, full day up to 8 hours $900, extra hour $150; editing priced separately",
} as const;

export const PRICING_BANDS: Record<PricingBandId, PricingBand> = {
  youtube: {
    id: "youtube",
    baseMin: 450,
    baseMax: 850,
    marketMin: 300,
    marketMax: 1500,
    source: "market $300-1,500 per YouTube edit",
  },
  corporate: {
    id: "corporate",
    baseMin: 725,
    baseMax: 1450,
    marketMin: 500,
    marketMax: 2500,
    source: "market $500-2,500 per medium/explainer project",
  },
  realestate: {
    id: "realestate",
    baseMin: 575,
    baseMax: 1075,
    marketMin: 250,
    marketMax: 1200,
    source: "market $250-1,200 short ad creative",
  },
  ecommerce: {
    id: "ecommerce",
    baseMin: 400,
    baseMax: 775,
    marketMin: 250,
    marketMax: 1200,
    source: "market $250-1,200 short ad creative",
  },
  // On-location filming add-on: the owner's filming rates (FILMING_RATES),
  // half day ($500, up to 4 hours) to full day ($900, up to 8 hours).
  "on-location": {
    id: "on-location",
    baseMin: FILMING_RATES.halfDay,
    baseMax: FILMING_RATES.fullDay,
    marketMin: 300,
    marketMax: 1000,
    source: "owner filming rates 2026-11-26: $500 half day to $900 full day (market $300-1,000 half-day)",
  },
};

export type VolumeMultiplier = { multMin: number; multMax: number };

export const VOLUME_MULTIPLIERS: Record<
  "pack-5" | "monthly-15" | "monthly-30",
  VolumeMultiplier
> = {
  "pack-5": { multMin: 3.8, multMax: 3.9 },
  "monthly-15": { multMin: 4.5, multMax: 5.5 },
  "monthly-30": { multMin: 8, multMax: 9.5 },
};

export const EXPRESS_MULTIPLIER = 1.25;

// Published South Florida PHOTOGRAPHY market context quoted in lib/guides.ts
// (product-photography cost guides, EN + ES). These are published market
// rates for the area, never a price commitment from Esteban Moreno Media.
export const PRODUCT_PHOTO_MARKET = {
  /** Simple white-background catalog images, per image (USD). */
  perImageMin: 25,
  perImageMax: 50,
  /** Miami studios' advertised entry rate, per image (USD). */
  miamiEntryPerImage: 35,
  /** Half-day sessions in Miami, plus production expenses (USD). */
  halfDayMin: 300,
  halfDayMax: 1000,
  source:
    "published 2026 South Florida / Miami product-photography market rates; see docs/pricing-basis.md",
} as const;

/** "1,000" style formatting for prose in guides. */
export function usd(n: number): string {
  return `$${n.toLocaleString("en-US")}`;
}

// Esteban's own package prices, set by him in his 2026-09 services guide
// (the "Paquetes" document he sends clients). These are owner-set starting
// points, not market bands: every package page shows them as "desde"/"from",
// and the quote process says a scoped quote is always issued. Change a price
// here and every surface that shows it follows.
export type PackageId = "arranque" | "crecimiento" | "presencia-local" | "todo-incluido";

export type PackagePrice =
  | { kind: "from"; amount: number; unit: "video" | "month" | "production-day" }
  | { kind: "custom" };

export const PACKAGE_PRICES: Record<PackageId, PackagePrice> = {
  arranque: { kind: "from", amount: 100, unit: "video" },
  crecimiento: { kind: "from", amount: 950, unit: "month" },
  "presencia-local": { kind: "from", amount: 1600, unit: "month" },
  "todo-incluido": { kind: "custom" },
};

// Real estate monthly plans, from Esteban's 2026-09-30 "Real Estate" price
// guide. Figures only: the words that go with them live in
// lib/real-estate-plans.ts, so a price is edited in exactly one place.
//
// These are the MONTHLY plans. The per-shoot rate card is a separate source of
// truth (REAL_ESTATE_MEDIA in lib/services-config.ts) and is not touched here.
export type RealEstatePlanId = "essential" | "plus" | "premium";

export type RealEstatePlan = {
  id: RealEstatePlanId;
  /** USD per month. */
  price: number;
  /** Properties per month, each up to 3,000 SF. */
  properties: number;
  productionDays: number;
  /** Drone photography is an add-on on the smaller plans. */
  drone: "add-on" | "included";
  /** Posts or reels per week, as printed ("3–4" is a range, not a number). */
  postsPerWeek: string;
};

export const REAL_ESTATE_PLANS: RealEstatePlan[] = [
  { id: "essential", price: 750, properties: 1, productionDays: 2, drone: "add-on", postsPerWeek: "2" },
  { id: "plus", price: 1250, properties: 2, productionDays: 3, drone: "add-on", postsPerWeek: "3–4" },
  { id: "premium", price: 1950, properties: 3, productionDays: 3, drone: "included", postsPerWeek: "5" },
];

/** Drone photography add-on on the smaller real estate plans (catalog 2026: +$99). */
export const REAL_ESTATE_DRONE_PHOTO_ADD_ON = 99;

/** Real estate listing media (catalog 2026): photo tiers by home size, add-ons and fees. */
export const REAL_ESTATE_MEDIA_PRICES = {
  photoTiers: [199, 249, 299, 399, 499],
  zillow3dTourFrom: 149,
  premiumListingVideoPerMinute: 200,
  outOfAreaFee: 75,
  reshootFee: 100,
} as const;

export const REAL_ESTATE_PLAN_TERMS = {
  minimumMonths: 3,
  /** Metricool report cadence, in days (every 2 weeks). */
  reportEveryDays: 14,
  cancelNoticeDays: 30,
} as const;

// Owner, in session, 2026-10-13, verbatim: "a week min for turn around."
// Scoped to editing (Arranque/per-video) only — the owner answered the
// per-video question, not the monthly real-estate plan or the business
// production-day lane, so no entry exists for those here. Worded as a FLOOR,
// never a promised delivery date: see turnaroundFor() below and its callers.
export type TurnaroundId = "arranque";

export const TURNAROUND: Record<TurnaroundId, { minimumDays: number }> = {
  arranque: { minimumDays: 7 },
} as const;

/**
 * Reads the floor, never lets a caller type "one week" by hand. Mirrors
 * priceFor()'s shape: one function, one source, so the UI cannot drift from
 * the owner's actual answer.
 */
export function turnaroundFor(id: TurnaroundId): { minimumDays: number } {
  return TURNAROUND[id];
}

// Arranque (Starter) on a WEEKLY subscription. Same service as the Arranque
// package — the client films, Esteban edits remotely — sold by videos per week.
// Owner-approved 2026-10-07 from the client proposal
// (~/code/esteban-propuesta/propuesta.html). Figures only; the words live in
// lib/arranque-weekly.ts.
//
// No reference/"was" price and no discount badge: a permanent public discount
// reads as a fake reference price. The owner confirmed on 2026-10-08 that
// Arranque is one video edit, so its $100 is per video, and the plain
// comparison (from $80 per video weekly vs $100 for a single video) is published.
export type ArranqueWeeklyOptionId = "one-per-week" | "two-per-week" | "three-per-week";

export type ArranqueWeeklyOption = {
  id: ArranqueWeeklyOptionId;
  videosPerWeek: number;
  /** USD per week, paid at the start of each week. */
  pricePerWeek: number;
  changesPerVideo: number;
};

export const ARRANQUE_WEEKLY_OPTIONS: ArranqueWeeklyOption[] = [
  { id: "one-per-week", videosPerWeek: 1, pricePerWeek: 85, changesPerVideo: 1 },
  { id: "two-per-week", videosPerWeek: 2, pricePerWeek: 160, changesPerVideo: 2 },
  { id: "three-per-week", videosPerWeek: 3, pricePerWeek: 240, changesPerVideo: 2 },
];

export const ARRANQUE_WEEKLY_TERMS = {
  maxVideoSeconds: 90,
  /** Footage per video. */
  maxFootageMinutes: 10,
  deliveryHoursMin: 48,
  deliveryHoursMax: 72,
  /** Owner-approved 2026-10-08: weekly payment, 4-week minimum, then cancel any week. */
  minimumWeeks: 4,
} as const;

export function arranqueWeeklyPerVideo(option: ArranqueWeeklyOption): number {
  return option.pricePerWeek / option.videosPerWeek;
}

/** Lowest weekly price and lowest per-video figure, for "desde" lines. */
export const ARRANQUE_WEEKLY_FROM = {
  perWeek: Math.min(...ARRANQUE_WEEKLY_OPTIONS.map((o) => o.pricePerWeek)),
  perVideo: Math.min(...ARRANQUE_WEEKLY_OPTIONS.map(arranqueWeeklyPerVideo)),
} as const;

// Short-form / social video, priced the way Starter is sold (owner, 2026-10-08:
// "Starter is really just 1 video edit"). One price model for the package
// card, the calculator and every guide that quotes the calculator:
//   - once: from $100 per video (PACKAGE_PRICES.arranque);
//   - every week: $85 for 1 video, $160 for 2, $240 for 3 (ARRANQUE_WEEKLY_OPTIONS);
//   - a 5-video pack is 5 single videos, with no invented discount.
// The 15- and 30-video monthly calculator options are not offered for
// short-form: no owner-set price exists for that volume, and deriving one
// would publish a commitment nobody made. They remain for the other bands.
// Market context ($100-500 per short-form video) is unchanged.
const ARRANQUE_PRICE = PACKAGE_PRICES.arranque;

export const SHORT_FORM = {
  perVideoFrom: ARRANQUE_PRICE.kind === "from" ? ARRANQUE_PRICE.amount : 0,
  packOf: 5,
  weekly: ARRANQUE_WEEKLY_OPTIONS,
  marketMin: 100,
  marketMax: 500,
  source: "market $100-500 per short-form video",
} as const;

/** "$85 a week for 1 video, $160 a week for 2 videos or $240 a week for 3 videos". */
export function shortFormWeeklyText(locale: "en" | "es"): string {
  const [one, two, three] = SHORT_FORM.weekly;
  return locale === "es"
    ? `${usd(one.pricePerWeek)} por semana por ${one.videosPerWeek} video, ${usd(two.pricePerWeek)} por ${two.videosPerWeek} videos o ${usd(three.pricePerWeek)} por ${three.videosPerWeek} videos`
    : `${usd(one.pricePerWeek)} a week for ${one.videosPerWeek} video, ${usd(two.pricePerWeek)} a week for ${two.videosPerWeek} videos or ${usd(three.pricePerWeek)} a week for ${three.videosPerWeek} videos`;
}

/** "from $100 per video, or $85 a week for 1 video, $160 a week for 2 videos and $240 a week for 3 videos". */
export function shortFormPriceText(locale: "en" | "es"): string {
  const [one, two, three] = SHORT_FORM.weekly;
  const from = usd(SHORT_FORM.perVideoFrom);
  return locale === "es"
    ? `desde ${from} por video, o ${usd(one.pricePerWeek)} por semana por ${one.videosPerWeek} video, ${usd(two.pricePerWeek)} por semana por ${two.videosPerWeek} videos y ${usd(three.pricePerWeek)} por semana por ${three.videosPerWeek} videos`
    : `from ${from} per video, or ${usd(one.pricePerWeek)} a week for ${one.videosPerWeek} video, ${usd(two.pricePerWeek)} a week for ${two.videosPerWeek} videos and ${usd(three.pricePerWeek)} a week for ${three.videosPerWeek} videos`;
}

// Restaurant promo video (owner decision, re-confirmed 2026-10-13:
// "$240 +"). A scoped promo edit for a restaurant, bar or café from the
// venue's footage; every project still gets a written quote. This is the one
// place the figure lives: the restaurant pages and their cost answers read it.
export const RESTAURANT_PROMO = {
  from: 240,
  unit: "project",
  source: "owner decision 2026-10-13: restaurant promo video $240 and up",
} as const;

// Product photography SESSION floor (owner-authorized 2026-08-28, docs/pricing-basis.md:
// "Product photography session | $280"; published as "Desde $280 por sesión").
// A real shoot with the product in front of the camera. AI-assisted images made
// from supplied photos are a different service and have no published floor.
export const PRODUCT_PHOTO_SESSION = {
  from: 500,
  unit: "session",
  source: "owner-authorized $280 2026-08-28 (docs/pricing-basis.md); raised to $350 in the 2026-10-28 market review; raised to $500 in the 2026-10-29 price inventory that Stripe charges",
} as const;

// On-location raw video capture (no editing). Same figures as FILMING_RATES;
// kept as a named alias because event, trade-show and buyer pages read it.
export const RAW_FILMING_RATES = {
  halfDay: FILMING_RATES.halfDay,
  fullDay: FILMING_RATES.fullDay,
  extraHour: FILMING_RATES.extraHour,
  currency: "USD",
  source: FILMING_RATES.source,
} as const;

export const ON_LOCATION_CAPTURE = {
  from: FILMING_RATES.halfDay,
  unit: "half-day",
  source: "FILMING_RATES half day ($500, up to 4 hours of filming)",
} as const;

/**
 * The one filming price phrase, EN or ES:
 * "from $500 for a half day (up to 4 hours of filming), $900 for a full day
 * (up to 8 hours) and $150 for each extra hour".
 */
export function filmingPriceText(locale: "en" | "es"): string {
  const half = usd(FILMING_RATES.halfDay);
  const full = usd(FILMING_RATES.fullDay);
  const extra = usd(FILMING_RATES.extraHour);
  return locale === "es"
    ? `desde ${half} por medio día (hasta ${FILMING_RATES.halfDayHours} horas de grabación), ${full} por día completo (hasta ${FILMING_RATES.fullDayHours} horas) y ${extra} por cada hora adicional`
    : `from ${half} for a half day (up to ${FILMING_RATES.halfDayHours} hours of filming), ${full} for a full day (up to ${FILMING_RATES.fullDayHours} hours) and ${extra} for each extra hour`;
}

/**
 * Compact form for word-budgeted answers (100-180 word sections):
 * "from $500 a half day or $900 a full day" / "desde $500 medio día o $900 día completo".
 */
export function filmingPriceShortText(locale: "en" | "es"): string {
  const half = usd(FILMING_RATES.halfDay);
  const full = usd(FILMING_RATES.fullDay);
  return locale === "es" ? `desde ${half} medio día o ${full} día completo` : `from ${half} a half day or ${full} a full day`;
}

/**
 * Filming-only price for a number of hours on location: half day up to 4
 * hours, then the extra-hour rate, never above the full day up to 8 hours;
 * beyond 8 hours, the full day plus the extra-hour rate per started hour.
 */
export function filmingQuote(hours: number): number {
  const h = Math.max(0, Math.ceil(hours));
  if (h <= FILMING_RATES.halfDayHours) return FILMING_RATES.halfDay;
  if (h <= FILMING_RATES.fullDayHours) {
    return Math.min(
      FILMING_RATES.halfDay + (h - FILMING_RATES.halfDayHours) * FILMING_RATES.extraHour,
      FILMING_RATES.fullDay,
    );
  }
  return FILMING_RATES.fullDay + (h - FILMING_RATES.fullDayHours) * FILMING_RATES.extraHour;
}

/** @deprecated Filming is no longer hourly; use filmingPriceText(). Kept so open branches still compile. */
export const filmingHourlyText = filmingPriceText;

// ---------------------------------------------------------------------------
// On-site crew, multi-camera, yacht and turnkey catalog (2026-10-18)
// ---------------------------------------------------------------------------

/**
 * Owner decision 2026-10-28: every published figure is a STARTING point and
 * the final quote is always open to conversation. Render this line wherever a
 * price list ends (pricing page, home route cards, the catalog PDF).
 */
export const PRICE_TERMS = {
  en: "Every price is a starting point: the final quote follows your scope, and we can always talk it through.",
  es: "Todos los precios son puntos de partida: la cotización final sigue tu alcance y siempre podemos conversarla.",
} as const;
export function priceTermsText(locale: "en" | "es"): string {
  return PRICE_TERMS[locale];
}

export const CREW_RECORDING_RATES = {
  // Solo filming = FILMING_RATES (owner decision 2026-11-26). No hourly rate:
  // half day up to 4 hours, full day up to 8 hours, then a per-extra-hour rate.
  solo: {
    minimumHours: FILMING_RATES.halfDayHours,
    minimumAmount: FILMING_RATES.halfDay,
    halfDay: FILMING_RATES.halfDay,
    fullDay: FILMING_RATES.fullDay,
    extraHour: FILMING_RATES.extraHour,
    description: "1 solo videographer + Sony Alpha 7 IV 4K kit + audio",
  },
  twoPerson: {
    hourly: 200,
    minimumHours: 4,
    minimumAmount: 800,
    halfDay: 800,
    fullDay: 1600,
    description: "2-person event crew: Lead 4K DP + dedicated mobile content creator with dual iPhones for vertical Reels, BTS & attendee soundbites",
  },
  multiCamera: {
    hourly: 225,
    minimumHours: 4,
    minimumAmount: 900,
    halfDay: 900,
    fullDay: 1800,
    description: "2–3 cameras (Sony + secondary angles) + soundboard XLR feed & multi-track lavalier audio",
  },
} as const;

export const YACHT_PRODUCTION = {
  halfDaySolo: 750,
  fullDaySolo: 1400,
  halfDayTwoPerson: 1200,
  fullDayTwoPerson: 2200,
  marineDroneAddOn: 250,
  unit: "session",
  source: "South Florida marine videography rate card (Biscayne Bay / Fort Lauderdale charter shoots)",
} as const;

export const COMMERCIAL_VIDEO_TIERS = {
  basic: {
    from: 1500,
    duration: "60–90 seconds",
    crew: "Solo videographer",
    scope: "Founder-led product demo on client location",
    revisions: 1,
  },
  brandNarrative: {
    from: 3500,
    duration: "60–120 seconds",
    crew: "2-person production crew",
    scope: "Cinematic brand film with 3 social ad hook variations",
    revisions: 2,
  },
  actorsAndStudio: {
    fromMin: 8500,
    fromMax: 12000,
    duration: "30–60s hero commercial + multi-format cutdowns",
    crew: "3 to 4 person commercial crew",
    scope: "Studio soundstage rental, actor casting (1-2 actors + commercial buyout), HMUA stylist, custom sound mix",
    revisions: 2,
  },
} as const;

export const KICKSTARTER_LAUNCH = {
  from: COMMERCIAL_VIDEO_TIERS.basic.from,
  unit: "project",
  shootHours: 3.5,
  videoLength: "60–90 seconds",
  source: "3-tier commercial production, 2026-10-28 market review: basic demo, brand narrative, actors and studio (see COMMERCIAL_VIDEO_TIERS)",
} as const;

/** The one answer-first price line for commercial videos, EN or ES. */
export function commercialVideoPriceText(locale: "en" | "es"): string {
  const basic = usd(COMMERCIAL_VIDEO_TIERS.basic.from);
  const narrative = usd(COMMERCIAL_VIDEO_TIERS.brandNarrative.from);
  const actorsMin = usd(COMMERCIAL_VIDEO_TIERS.actorsAndStudio.fromMin);
  const actorsMax = usd(COMMERCIAL_VIDEO_TIERS.actorsAndStudio.fromMax);
  return locale === "es"
    ? `Videos comerciales y de producto desde ${basic} para demos básicos en locación del cliente (60–90 seg); producciones premium con narrativa de marca desde ${narrative} (hasta 2 minutos); y comerciales publicitarios con actores profesionales y renta de estudio desde ${actorsMin} a ${actorsMax}+ según requerimientos de casting y derechos comerciales.`
    : `Commercial and product videos start from ${basic} for basic founder-led product demos (60–90 seconds on client location); premium brand films with 2-person crew and ad hooks start from ${narrative} (up to 2 minutes); and commercial spots with professional actors and studio rental start from ${actorsMin} to ${actorsMax}+ depending on casting and usage rights.`;
}

export const ON_SITE_ADD_ONS = {
  soundboardAudio: 150,
  marineDrone: 250,
  mobileTeleprompter: 100,
  rapidSsdDelivery: 120,
} as const;

export const TURNKEY_PRODUCTION_BUNDLES = {
  soloHalfDay: 1250,
  soloFullDay: 2000,
  twoPersonHalfDay: 1900,
  twoPersonFullDay: 3000,
  multiCamHalfDay: 1750,
  multiCamFullDay: 3600,
  yachtHalfDay: 1800,
  yachtFullDay: 3200,
  kickstarterLaunch: 1500,
} as const;

/**
 * Private celebrations are finished storytelling projects, not hourly camera
 * rentals. These price floors cover consultation, coverage and a finished
 * highlight film; scope, travel and any requested additional deliverables are
 * confirmed in writing before booking.
 * Owner positioning decision 2026-10-28: personalized, craft-led work must
 * sit in the competitive South Florida finished-event market, not below it.
 */
export const CELEBRATION_FILM_BUNDLES = {
  halfDay: 1200,
  fullDay: 2800,
  twoPersonFullDay: 4000,
  // Yacht celebrations use the published turnkey yacht rate card (half-day
  // minimum; full day includes licensed marine drone tracking). Same numbers
  // the FAQ answer in lib/owner-fact-answers.ts already states publicly.
  yachtHalfDay: TURNKEY_PRODUCTION_BUNDLES.yachtHalfDay,
  yachtFullDay: TURNKEY_PRODUCTION_BUNDLES.yachtFullDay,
} as const;

/**
 * Landing pages. Owner fact 2026-10-14 (relayed by the project operator; vault
 * client-esteban-media/wiki/esteban-owner-facts-2026-10-14): a basic landing
 * page starts at $1,500; larger custom builds run $7,000 and up. Applies to
 * landing pages only. Full websites and chatbots have NO published price and
 * stay "custom quote" until Esteban gives one. Change the numbers here only.
 */
export const LANDING_PAGE_PRICE = {
  from: 1500,
  typicalUpper: 7000,
  currency: "USD",
  source: "owner fact 2026-10-14 (relayed by the project operator): basic landing page from $1,500; larger custom builds $7,000+",
} as const;

/** The one answer-first price line for landing pages, EN or ES. */
export function landingPagePriceText(locale: "en" | "es"): string {
  const from = usd(LANDING_PAGE_PRICE.from);
  const upper = usd(LANDING_PAGE_PRICE.typicalUpper);
  return locale === "es"
    ? `Una landing page básica empieza en ${from}; las páginas a la medida más grandes suelen costar ${upper} o más, según las páginas, los textos y las integraciones.`
    : `A basic landing page starts at ${from}; larger custom builds usually run ${upper} or more depending on pages, copy and integrations.`;
}

/**
 * AI chatbots. Owner fact 2026-10-14 (relayed by the project operator; vault
 * client-esteban-media/wiki/esteban-owner-facts-2026-10-14): from $2,000 to set
 * up, plus a monthly fee. The monthly amount was NOT given: never print a
 * number for it, only "plus a monthly fee".
 */
export const CHATBOT_PRICE = {
  from: 2000,
  currency: "USD",
  monthlyFee: true,
  source: "owner fact 2026-10-14 (relayed by the project operator): AI chatbots from $2,000 setup plus a monthly fee (amount not given)",
} as const;

/** The one answer-first price line for chatbots, EN or ES. */
export function chatbotPriceText(locale: "en" | "es"): string {
  const from = usd(CHATBOT_PRICE.from);
  return locale === "es"
    ? `Un chatbot con IA empieza en ${from} de configuración, más una cuota mensual.`
    : `An AI chatbot starts at ${from} to set up, plus a monthly fee.`;
}

// ---------------------------------------------------------------------------
// Services added 2026-10-29/30 (owner-approved; Stripe catalog carries the
// same figures, so the site and checkout cannot drift). Source: the
// owner-approved 2026-10-29 price inventory, plus the 2026-10-30
// expansion batch ("Todo sí").
// ---------------------------------------------------------------------------

/** Recurring care and production plans sold outside the package ladder. */
export const CARE_AND_PRODUCTION_PLANS = {
  aiChatbotCare: {
    amount: 750,
    unit: "month",
    setupFrom: 2000,
    source: "owner approval 2026-10-29: AI Chatbot Care Plan $750/mo, setup separate from $2,000",
  },
  podcastMulticam: {
    amount: 2000,
    unit: "month",
    source: "owner approval 2026-10-29: Podcast Multicam Production $2,000/mo, 4 episodes, 2 on-location multicam sessions",
  },
} as const;

/** Extra revision rounds beyond the round included in an edit. */
export const REVISION_ROUNDS = {
  shortVideo: 50,
  filmOrProject: 150,
} as const;

/**
 * Prices derived 2026-11-29 on the agency's instruction ("derive the
 * missing prices from what we already have, and less than market competitors").
 * Each is built from rates above and priced under the named South Florida
 * competitor that AI answers ranked first (Perplexity, 2026-11-29):
 * - listingReel $199: vertical reel up to 60 s, up to 1 hour at the property;
 *   = lowest photo tier; under V1 Real Estate Photography's $250 reel.
 * - listingWalkthrough $349: horizontal walkthrough + vertical cut, up to 2 hours
 *   on site; from premiumListingVideoPerMinute x 2 cuts; under V1 $400 / Presence $600.
 * - eventDay $1,800: up to 8 hours filming + 1-2 min recap + 5 interview/speaker
 *   clips + raw 4K files; = fullDay 900 + youtube band low 450 + 5 x 100 (1,850)
 *   rounded down; under VIDEO DEPT.'s $2,900 conference day / $3,000 package.
 * - productVideo $300 per product, 3-product minimum: one half-day shoot at the
 *   client's location; halfDay 500 / 3 + 100 edit = ~267; under Shootify $350.
 * - contentDay $1,500: up to 8 hours filming + 10 edited vertical videos with
 *   English/Spanish captions; fullDay 900 + 10 x 100 (1,900) bundled. Under Home &
 *   Yacht Marketing's Content Day ($1,200 for 3 videos = $400/video, read on
 *   homeandyachtmarketing.com/video-production 2026-11-29): here $150/video.
 * Vault: client-esteban-media/wiki/esteban-win-all-50-plan-2026-11-29.
 */
export const DERIVED_PRICES = {
  listingReel: 199,
  listingReelMaxSeconds: 60,
  listingWalkthrough: 349,
  eventDay: 1800,
  eventDayClips: 5,
  productVideoPerProduct: 300,
  productVideoMinimum: 3,
  contentDay: 1500,
  contentDayVideos: 10,
} as const;

/** Bilingual subtitling, sold per short video or per minute of long-form. */
export const SUBTITLING_PRICES = {
  perShortVideo: 50,
  longFormPerMinute: 5,
  longFormMinimum: 75,
  maxShortSeconds: 90,
} as const;

/**
 * Express delivery rule (owner approval 2026-10-29): a percentage on the
 * project total, confirmed in writing before work starts. Not a product.
 */
export const EXPRESS_RULES = {
  rush24to48hMultiplier: 1.25,
  sameDayMultiplier: 1.5,
} as const;

/** AI-assisted services (owner approval 2026-10-29). */
export const AI_SERVICES = {
  voiceoverPerVideo: 75,
  bRollPerVideo: 150,
  animationFrom: 500,
  microShortFilmFrom: 600,
} as const;

/**
 * AI-generated commercial (owner quote by email, reported by the account
 * manager 2026-11-26; vault client-esteban-media/wiki/
 * esteban-pricing-change-2026-11-26). A fully AI-generated commercial video,
 * 15–30 seconds, made from the client's brief with no footage needed: from
 * $350 per video. This is a separate product from the AI add-ons above, which
 * stay priced on top of an edit of the client's own footage. Every page, card,
 * JSON-LD Offer and llms line that shows this price reads it from here.
 */
export const AI_COMMERCIAL = {
  from: 350,
  unit: "video",
  lengthSeconds: "15–30",
  currency: "USD",
  source: "owner quote by email, reported by the account manager 2026-11-26: AI-generated commercial videos starting at $350 per video",
} as const;

/** The one answer-first price phrase for the AI-generated commercial, EN or ES. */
export function aiCommercialPriceText(locale: "en" | "es"): string {
  const from = usd(AI_COMMERCIAL.from);
  return locale === "es"
    ? `desde ${from} por video para un comercial de ${AI_COMMERCIAL.lengthSeconds} segundos hecho completamente con IA, sin necesidad de material grabado`
    : `from ${from} per video for a ${AI_COMMERCIAL.lengthSeconds} second commercial made entirely with AI, no footage needed`;
}

/** Expansion batch (owner approval 2026-10-30, "Todo sí"). */
export const EXPANSION_SERVICES = {
  ugcAdPack5: 1250,
  longFormRepurposing: 600,
  corporateLocalizationFrom: 300,
  droneSessionFrom: 300,
  vslEditingFrom: 725,
  tradeShowCoverageFrom: 900,
} as const;

/**
 * Wedding packages (owner order 2026-11-24: packages start at $2,500+, 50%
 * deposit). Half Day and Content Creation sit at the owner's $2,500 floor; the
 * Full Day figure is a working starting point until the owner confirms it.
 * The final price is always quoted per wedding.
 */
export const WEDDING_PACKAGES = {
  halfDayFrom: 2500,
  fullDayFrom: 4000,
  contentCreationFrom: 2500,
  depositPercent: 50,
} as const;

/**
 * Social media retainers and their add-ons (the "Rajkumar" use case,
 * 2026-12-01; vault client-esteban-media/wiki/rajkumar-pricing-gaps-recovered-2026-12-02).
 *
 * Before this table every one of these prices was typed into one email draft
 * and lived nowhere else, so each proposal re-derived them by hand. Set in the
 * 2026-12-01 session; published on the pricing and service pages on 2026-12-02
 * on the account manager's instruction (Esteban had not replied yet), so they
 * are "confirmed" for display. If Esteban changes a number, edit it here only:
 * the pages, the test and the quotes all read this table. "extra-platform" has
 * no price and is never shown.
 *
 * `hours` is OUR internal effort estimate. It is the costing basis, never a
 * published number (the 12-01 brief: "do not put hours in the email").
 * `impliedRate` = usd / hours; the test floors it so a proposal can never be
 * priced under what the work costs us.
 *
 * Overlap rule: a retainer may never quote under the published package it
 * overlaps. The "we film" retainer starts exactly where Local Presence starts
 * (derived below, so the two cannot drift) and the "you film" retainer sits at
 * or above Growth.
 */
export type RetainerStatus = "proposed" | "confirmed";

export const RETAINER_RATE_FLOOR_PER_HOUR = 40;

const LOCAL_PRESENCE = PACKAGE_PRICES["presencia-local"];
const GROWTH = PACKAGE_PRICES.crecimiento;

export const SOCIAL_RETAINERS = {
  /** Client records on a phone (1-2 h a month); we write, edit, publish. */
  youFilm: {
    usd: 1000,
    unit: "month",
    hours: 22,
    postsPerMonth: "12-13",
    platforms: 7,
    overlapsFloor: GROWTH.kind === "from" ? GROWTH.amount : 0,
    status: "confirmed" as RetainerStatus,
  },
  /** We film one session a month (up to 4 h, up to 2 locations). */
  weFilm: {
    usd: LOCAL_PRESENCE.kind === "from" ? LOCAL_PRESENCE.amount : 0,
    unit: "month",
    from: true,
    hours: 29,
    postsPerMonth: "12-13",
    platforms: 7,
    filmingSessionHours: 4,
    overlapsFloor: LOCAL_PRESENCE.kind === "from" ? LOCAL_PRESENCE.amount : 0,
    status: "confirmed" as RetainerStatus,
  },
} as const;

export type RetainerAddOnId =
  | "ad-management"
  | "follow-up-boss-basic"
  | "follow-up-boss-full"
  | "seller-email-weekly"
  | "market-update-twice-monthly"
  | "long-youtube-video"
  | "inbox-management"
  | "extra-revision-round"
  | "extra-platform";

export type RetainerAddOn = {
  id: RetainerAddOnId;
  usd: number;
  /** "once" is billed one time at setup; the rest bill every month. */
  billing: "once" | "month" | "each";
  hours: number;
  status: RetainerStatus;
  /** What it adds beyond the retainer, or what it replaces. */
  note: string;
};

export const RETAINER_ADD_ONS: Record<RetainerAddOnId, RetainerAddOn> = {
  // The ad budget itself is paid by the client straight to Meta.
  "ad-management": { id: "ad-management", usd: 150, billing: "month", hours: 3, status: "confirmed", note: "Facebook and Instagram ads; ad budget paid to Meta, not us" },
  "follow-up-boss-basic": { id: "follow-up-boss-basic", usd: 400, billing: "once", hours: 5, status: "confirmed", note: "Leads from forms and ads into Follow Up Boss, tagged by platform, tracking links, one follow-up plan; client pays the Follow Up Boss subscription" },
  "follow-up-boss-full": { id: "follow-up-boss-full", usd: 750, billing: "once", hours: 11, status: "confirmed", note: "Basic plus up to 4 follow-up plans, leads by topic and county, phone alerts, 12 ready emails and texts" },
  "seller-email-weekly": { id: "seller-email-weekly", usd: 200, billing: "month", hours: 3, status: "confirmed", note: "One weekly email to the seller list" },
  "market-update-twice-monthly": { id: "market-update-twice-monthly", usd: 200, billing: "month", hours: 3, status: "confirmed", note: "Two market updates a month; client sends or approves the numbers" },
  "long-youtube-video": { id: "long-youtube-video", usd: 250, billing: "each", hours: 4, status: "confirmed", note: "From; priced by length, 2-5 min. Longer is quoted. Overlaps the published long edit band, so the quote never goes under it" },
  // Replaces "comments and messages not included" on the real estate plans.
  "inbox-management": { id: "inbox-management", usd: 400, billing: "month", hours: 8, status: "confirmed", note: "Comments and messages on every platform, Monday to Friday, answered within 1 business day; leads sent to the client" },
  "extra-revision-round": { id: "extra-revision-round", usd: 50, billing: "each", hours: 1, status: "confirmed", note: "One round of changes per video and post is included; client sends all changes in one list" },
  // Competitor reference: LYFE charges $150 per extra platform. Not set by us
  // until a client needs more than the 7 included, so it stays unpriced.
  "extra-platform": { id: "extra-platform", usd: 0, billing: "month", hours: 0, status: "confirmed", note: "Not priced: the retainers include 7 platforms. Quote per request" },
};

/** Terms for retainers, aligned with REAL_ESTATE_PLAN_TERMS (3-month start, 30 days' notice). */
export const RETAINER_TERMS = {
  depositPercentOfFirstMonth: 50,
  startMonths: REAL_ESTATE_PLAN_TERMS.minimumMonths,
  cancelNoticeDays: REAL_ESTATE_PLAN_TERMS.cancelNoticeDays,
  includedRevisionRounds: 1,
  kickoffCallMinutes: 30,
  monthlyCallMinutes: 20,
  discoveryCallMinutes: 20,
  discoveryCallUsd: 0,
  replyWithinBusinessDays: 1,
  reportEveryDays: 30,
} as const;

export type RetainerQuoteInput = {
  plan: keyof typeof SOCIAL_RETAINERS;
  /** Each add-on with how many units: months for "month", count for "each", ignored for "once". */
  addOns?: { id: RetainerAddOnId; qty?: number }[];
  months?: number;
};

export type RetainerQuote = {
  /** Recurring USD per month, counting "each" add-ons at the qty given per month. */
  monthly: number;
  /** One-time USD, billed once at setup. */
  oneTime: number;
  months: number;
  /** monthly x months + oneTime. */
  total: number;
  /** Internal only: our estimated hours per month and one-time hours. */
  hoursPerMonth: number;
  hoursOnce: number;
};

/** Price a retainer plus add-ons. `qty` for an "each" add-on is units per month. */
export function retainerQuote(input: RetainerQuoteInput): RetainerQuote {
  const plan = SOCIAL_RETAINERS[input.plan];
  const months = input.months ?? RETAINER_TERMS.startMonths;
  let monthly: number = plan.usd;
  let oneTime = 0;
  let hoursPerMonth: number = plan.hours;
  let hoursOnce = 0;
  for (const line of input.addOns ?? []) {
    const a = RETAINER_ADD_ONS[line.id];
    const qty = line.qty ?? 1;
    if (a.billing === "once") {
      oneTime += a.usd;
      hoursOnce += a.hours;
    } else {
      monthly += a.usd * qty;
      hoursPerMonth += a.hours * qty;
    }
  }
  return { monthly, oneTime, months, total: monthly * months + oneTime, hoursPerMonth, hoursOnce };
}

/**
 * Business assistants: the assistant price menu quoted 2026-09-28 (menu version
 * 2026-09-29). Source notes live in the project vault, client-esteban-media
 * page rajkumar-pricing-gaps-recovered-2026-12-02.
 *
 * One assistant packaged with the system it runs on; the price includes
 * building that system. Tool subscriptions and ad spend are paid by the client
 * directly, at cost. These are "from" prices copied from the menu list prices
 * and shown on Esteban's pages on 2026-12-02 on the account manager's
 * instruction.
 *
 * Deliberately NOT here, because Esteban already publishes a different number
 * for the same job: the website ($6,900 in the menu; Esteban's landing page
 * is LANDING_PAGE_PRICE) and the Instagram/Facebook reply bot ($2,400 in the
 * menu; Esteban's chatbot is CHATBOT_PRICE). Also left out as off-brand for a
 * media studio: operations tracker, weekly money report, CEO assistant,
 * LinkedIn and social outreach.
 */
export type AssistantId =
  | "seo-geo"
  | "social-media"
  | "sales-crm"
  | "paid-ads"
  | "email"
  | "data"
  | "product-research";

export const AI_ASSISTANTS: Record<AssistantId, { id: AssistantId; usd: number; menuId: string }> = {
  "seo-geo": { id: "seo-geo", usd: 1800, menuId: "seo-geo" },
  "social-media": { id: "social-media", usd: 1800, menuId: "social-metricool" },
  "sales-crm": { id: "sales-crm", usd: 2400, menuId: "crm" },
  "paid-ads": { id: "paid-ads", usd: 2400, menuId: "paid-ads" },
  email: { id: "email", usd: 1500, menuId: "email-assistant" },
  data: { id: "data", usd: 3000, menuId: "data-layer" },
  "product-research": { id: "product-research", usd: 2000, menuId: "product-research" },
};

export const AI_ASSISTANT_PLANS = {
  /** Managed CRM on the client's domain, email and texting covered. */
  crmPerMonth: 297,
  /** Optional after delivery: monitoring, fixes and tool updates. */
  carePerMonth: 450,
  /** Care plus requests as they come up. */
  careSupportPerMonth: 900,
  /** Live working sessions, to guide a client who builds it himself. */
  sessionPerHour: 250,
  sessionMinimumHours: 2,
  /** Requested fixes are covered this many days after delivery. */
  warrantyDays: 30,
  /** 10% off when this many assistants are bought in one order. */
  stackingMinCount: 3,
  stackingPercent: 10,
} as const;

/** Total for a set of assistants with the 3-or-more discount applied to the one-time prices only. */
export function assistantsQuote(ids: AssistantId[]): { list: number; discountPercent: number; total: number } {
  const list = ids.reduce((sum, id) => sum + AI_ASSISTANTS[id].usd, 0);
  const discountPercent = ids.length >= AI_ASSISTANT_PLANS.stackingMinCount ? AI_ASSISTANT_PLANS.stackingPercent : 0;
  return { list, discountPercent, total: Math.round((list * (100 - discountPercent)) / 100) };
}

/**
 * AI coaching: help for a person or a small team who wants to start using AI
 * (set up their own assistant in Claude or ChatGPT, learn to prompt, build
 * a routine). Priced only from the live working session already in the
 * assistant quote (AI_ASSISTANT_PLANS): the client builds it, we guide, each
 * session ends on time and is followed by a written recap and prompts. The
 * starter is derived (minimum hours x hourly), never a separate number. A group
 * or company training has no published price and is quoted per group.
 */
export const AI_COACHING = {
  perHour: AI_ASSISTANT_PLANS.sessionPerHour,
  minimumHours: AI_ASSISTANT_PLANS.sessionMinimumHours,
  starterUsd: AI_ASSISTANT_PLANS.sessionPerHour * AI_ASSISTANT_PLANS.sessionMinimumHours,
  groupQuoted: true,
} as const;
