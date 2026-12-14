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
//
// 2026-12-03 consolidation (account manager, from the full price catalog;
// vault client-esteban-media/wiki/esteban-price-catalog-2026-12-03): three
// bands were moved so no band contradicts a published product price.
//   - youtube starts at the 2-5 minute rung of YOUTUBE_LENGTH_LADDER ($250);
//     the old $450 floor sat above the long-video add-on.
//   - realestate starts above the walkthrough ($349) and tops out at a
//     multi-cut paid-ad package; the old $575-1,075 sat above a filmed and
//     edited listing reel ($199).
//   - ecommerce starts at the UGC pack unit price ($1,250 / 5 = $250).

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
  // 2026-12-13 owner feedback (voice note, same day): the $650/$1,100 raise is
  // reverted. Filming only (no editing) must cost less than an edited party
  // package for the same hours, so: half day $500, full day $1,000, extra hour $120.
  // Still the lowest published South Florida rate found (Beverly Boy half day
  // $1,500-$2,200, Fame $900).
  halfDay: 500,
  halfDayHours: 4,
  fullDay: 1000,
  fullDayHours: 8,
  extraHour: 120,
  currency: "USD",
  source: "owner decision 2026-12-13 voice note: filming only, half day up to 4 hours $500, full day up to 8 hours $1,000, extra hour $120; editing priced separately",
} as const;

export const PRICING_BANDS: Record<PricingBandId, PricingBand> = {
  youtube: {
    id: "youtube",
    baseMin: 250,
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
    baseMin: 350,
    baseMax: 750,
    marketMin: 250,
    marketMax: 1200,
    source: "market $250-1,200 short ad creative",
  },
  ecommerce: {
    id: "ecommerce",
    baseMin: 250,
    baseMax: 500,
    marketMin: 250,
    marketMax: 1200,
    source: "market $250-1,200 short ad creative",
  },
  // On-location filming add-on: the owner's filming rates (FILMING_RATES),
  // half day (up to 4 hours) to full day (up to 8 hours); figures in FILMING_RATES.
  "on-location": {
    id: "on-location",
    baseMin: FILMING_RATES.halfDay,
    baseMax: FILMING_RATES.fullDay,
    marketMin: 300,
    marketMax: 1000,
    source: "owner filming rates 2026-12-13: $650 half day to $1,100 full day (market $300-1,000 half-day)",
  },
};

/**
 * YouTube / long-form edit by finished length (account manager, 2026-12-03,
 * from the 2026-12-01 brief). One ladder, so "from $250" and the $850 top of the
 * band describe the same price list. Longer than 15 minutes is quoted.
 */
export const YOUTUBE_LENGTH_LADDER = [
  { minMinutes: 2, maxMinutes: 5, usd: 250 },
  { minMinutes: 5, maxMinutes: 10, usd: 450 },
  { minMinutes: 10, maxMinutes: 15, usd: 650 },
] as const;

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

/** Drone photography add-on on the smaller real estate plans. 2026-12-13: $99 -> $75,
 * under SnapSpace's $79 and Estate Shutter's $199 South Florida drone add-ons. */
export const REAL_ESTATE_DRONE_PHOTO_ADD_ON = 75;

/** Real estate listing media (catalog 2026): photo tiers by home size, add-ons and fees. */
export const REAL_ESTATE_MEDIA_PRICES = {
  photoTiers: [199, 249, 299, 399, 499],
  zillow3dTourFrom: 149,
  premiumListingVideoPerMinute: 200,
  outOfAreaFee: 75,
  reshootFee: 100,
} as const;

/**
 * Travel from the Fort Lauderdale base, one schedule for every page (owner
 * decision 2026-12-08: "do it by miles", then confirmed). Distances are
 * ESTIMATED one-way drive miles (straight line x 1.25), not measured routes.
 * Fees are per shoot, confirmed in the written quote before booking. The
 * real-estate $75 tier stays "per property" in its own wording
 * (REAL_ESTATE_MEDIA_PRICES.outOfAreaFee is the same number).
 */
export const TRAVEL_FEE_SCHEDULE = {
  tiers: [
    {
      id: "included",
      maxMiles: 40,
      fee: 0,
      cities: ["Broward County", "Miami-Dade through Kendall", "Boca Raton", "Delray Beach", "Boynton Beach"],
    },
    { id: "near", maxMiles: 60, fee: REAL_ESTATE_MEDIA_PRICES.outOfAreaFee, cities: ["West Palm Beach"] },
    { id: "far", maxMiles: 100, fee: 150, cities: ["Homestead", "Palm Beach Gardens", "Jupiter", "Key Largo"] },
    { id: "farthest", maxMiles: null, fee: 200, cities: ["Islamorada", "Marathon"] },
  ],
  /** Beyond any tier: quoted per project, starting at the top fee. */
  quotedFrom: { city: "Key West", fee: 200 },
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
  source: "FILMING_RATES half day ($650, up to 4 hours of filming)",
} as const;

/**
 * The one filming price phrase, EN or ES:
 * "from $500 for a half day (up to 4 hours of filming), $1,000 for a full day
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
 * "from $500 a half day or $1,000 a full day" / "desde $500 medio día o $1,000 día completo".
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
  // 2026-12-13: a full 8-hour day quotes the published full-day price ($1,000),
  // even though 4 h + 4 extra hours at $120 is $980.
  if (h === FILMING_RATES.fullDayHours) return FILMING_RATES.fullDay;
  if (h < FILMING_RATES.fullDayHours) {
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

/**
 * Rules that were defined in code but never printed (2026-12-03 catalog
 * finding 11 and 12): rush, extra change rounds and the single-video versus
 * weekly turnaround. One sentence, EN or ES, so no page quotes a rule the site
 * never states. Reads EXPRESS_RULES, REVISION_ROUNDS, TURNAROUND and
 * ARRANQUE_WEEKLY_TERMS, so the words follow the numbers.
 */
export function priceRulesText(locale: "en" | "es"): string {
  const rush = Math.round((EXPRESS_RULES.rush24to48hMultiplier - 1) * 100);
  const same = Math.round((EXPRESS_RULES.sameDayMultiplier - 1) * 100);
  const short = usd(REVISION_ROUNDS.shortVideo);
  const film = usd(REVISION_ROUNDS.filmOrProject);
  const days = TURNAROUND.arranque.minimumDays;
  const lo = ARRANQUE_WEEKLY_TERMS.deliveryHoursMin;
  const hi = ARRANQUE_WEEKLY_TERMS.deliveryHoursMax;
  return locale === "es"
    ? `Entrega urgente: +${rush}% en 24 a 48 horas o +${same}% el mismo día. Una ronda de cambios adicional cuesta ${short} por video corto o ${film} por película o proyecto. Un video suelto toma al menos ${days} días; los planes semanales se entregan en ${lo} a ${hi} horas.`
    : `Rush delivery adds ${rush}% for 24 to 48 hours or ${same}% for same day. A round of changes beyond the one included costs ${short} per short video or ${film} per film or project. A one-time video takes at least ${days} days; weekly plans are delivered in ${lo} to ${hi} hours.`;
}

/**
 * Finding 7 and the three catalog-only prices (2026-12-03). The catalog showed
 * these numbers; no page said what they meant. Reads the figures above, so
 * the words follow the numbers.
 */
export function turnkeyAndExtrasText(locale: "en" | "es"): string {
  const single = PACKAGE_PRICES.arranque;
  const edit = usd(single.kind === "from" ? single.amount : 0);
  const ssd = usd(ON_SITE_ADD_ONS.rapidSsdDelivery);
  const yacht = usd(YACHT_PRODUCTION.fullDaySolo);
  const multi = usd(TURNKEY_PRODUCTION_BUNDLES.multiCamFullDay);
  return locale === "es"
    ? `Un video terminado, grabado y editado por nosotros, cuesta más que una edición desde ${edit} porque incluye la grabación, el equipo y la edición completa. Un día completo en yate con las tomas sin editar cuesta ${yacht}; un día completo con varias cámaras, grabado y terminado, ${multi}; y la entrega el mismo día en un disco de estado sólido, ${ssd} (sin costo si traes tu propio disco).`
    : `A finished video, filmed and edited by us, costs more than an edit from ${edit} because it includes filming, crew and the full edit. A full yacht day with the footage left unedited is ${yacht}; a full multi-camera day, filmed and finished, is ${multi}; and same-day delivery on a solid-state drive is ${ssd} (free if you bring your own drive).`;
}

/**
 * Prices set by the account manager on 2026-12-03 for services that had no
 * published number, from the full catalog review (vault client-esteban-media/
 * wiki/esteban-price-catalog-2026-12-03). Esteban has not confirmed them; they
 * follow his standing instruction to price a little under South Florida
 * agencies. Edit here only: every page, llms.txt line and the catalog PDF read
 * these. All four are "from" prices and every project still gets a quote.
 *   - portraitFrom: one person, one session; Miami headshot studios list
 *     roughly $150-$500 for an individual session.
 *   - aiPhotoEnhancement: per finished photo, with a minimum order.
 *   - conversionWebsiteFrom: a custom multi-page site; a single landing page
 *     is LANDING_PAGE_PRICE ($1,500) and larger builds are quoted from $7,000.
 *   - localSeoFromPerMonth: Google Business Profile, citations and local
 *     pages, on the same 3-month start as the social retainers.
 */
export const DICTATED_PRICES_2026_12_03 = {
  portraitFrom: 250,
  aiPhotoEnhancement: { perPhotoFrom: 15, minimumPhotos: 10 },
  conversionWebsiteFrom: 3500,
  localSeoFromPerMonth: 600,
} as const;

/** Private celebration price answer (private-party pages, EN and ES). */
export function celebrationPriceText(locale: "en" | "es"): string {
  const LIGHT = usd(CELEBRATION_FILM_BUNDLES.light);
  const half = usd(CELEBRATION_FILM_BUNDLES.halfDay);
  const full = usd(CELEBRATION_FILM_BUNDLES.fullDay);
  const two = usd(CELEBRATION_FILM_BUNDLES.twoPersonFullDay);
  return locale === "es"
    ? `Para una celebración privada, un paquete ligero parte desde ${LIGHT} (hasta 4 horas de grabación, dos Reels de momentos destacados editados, con música y subtítulos, y todo el material en bruto en 48 horas). Una película terminada se cotiza por cobertura, no por hora: el medio día parte desde ${half}, el día completo desde ${full} y el día completo con dos personas de equipo desde ${two}. Incluye la consulta, la cobertura y una película resumen editada; el traslado y cualquier entregable adicional se confirman por escrito antes de reservar.`
    : `For a private celebration, a light package starts at ${LIGHT} (up to 4 hours of filming, two edited highlight Reels with music and captions, and all raw footage within 48 hours). A finished film is quoted by coverage, not by the hour: a half day starts from ${half}, a full day from ${full}, and a full day with a two-person crew from ${two}. That covers the consultation, the coverage and an edited highlight film; travel and any additional deliverables are confirmed in writing before booking.`;
}

/** Answer-first price lines for the three growth-system pages that showed no price. */
export function conversionWebsitePriceText(locale: "en" | "es"): string {
  const from = usd(DICTATED_PRICES_2026_12_03.conversionWebsiteFrom);
  const landing = usd(LANDING_PAGE_PRICE.from);
  const upper = usd(LANDING_PAGE_PRICE.typicalUpper);
  return locale === "es"
    ? `Un sitio web de conversión de varias páginas empieza desde ${from}. Una sola landing page empieza en ${landing}; los proyectos más grandes con integraciones suelen costar ${upper} o más. El precio final sigue el número de páginas, quién escribe los textos y qué herramientas hay que conectar, y llega por escrito antes de empezar.`
    : `A multi-page conversion website starts from ${from}. A single landing page starts at ${landing}; larger projects with integrations usually run ${upper} or more. The final price follows the number of pages, who writes the copy and which tools need to connect, and it arrives in writing before work starts.`;
}

export function localSeoPriceText(locale: "en" | "es"): string {
  const from = usd(DICTATED_PRICES_2026_12_03.localSeoFromPerMonth);
  const months = RETAINER_TERMS.startMonths;
  return locale === "es"
    ? `El trabajo de presencia local y SEO empieza desde ${from} al mes, con un inicio de ${months} meses y luego mes a mes. El precio final sigue cuántos perfiles, páginas y ubicaciones hay que trabajar, y llega por escrito antes de empezar.`
    : `Local presence and SEO work starts from ${from} a month, with a ${months}-month start and then month to month. The final price follows how many profiles, pages and locations need work, and it arrives in writing before work starts.`;
}

export function leadCapturePriceText(locale: "en" | "es"): string {
  const crm = usd(AI_ASSISTANT_PLANS.crmPerMonth);
  const basic = usd(RETAINER_ADD_ONS["follow-up-boss-basic"].usd);
  const full = usd(RETAINER_ADD_ONS["follow-up-boss-full"].usd);
  const bot = usd(CHATBOT_PRICE.from);
  const care = usd(CARE_AND_PRODUCTION_PLANS.aiChatbotCare.amount);
  return locale === "es"
    ? `La captura de clientes y el seguimiento automatizado empiezan desde ${basic} una sola vez para enviar tus contactos a Follow Up Boss (${full} con planes de seguimiento completos), o ${crm} al mes por un CRM administrado. Un chatbot con IA empieza en ${bot} de configuración más un plan de cuidado de ${care} al mes. El precio final llega por escrito antes de empezar.`
    : `Lead capture and follow-up automation starts from ${basic} one time to route your leads into Follow Up Boss (${full} with full follow-up plans), or ${crm} a month for a managed CRM. An AI chatbot starts at ${bot} to set up plus a ${care}-a-month care plan. The final price arrives in writing before work starts.`;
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
  // 2026-12-13 owner decision: a published add-on menu priced under Fame's
  // Miami menu (second camera +$250, 3 social clips +$300, drone +$400).
  secondCamera: 200,
  extraReelsThree: 250,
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
  // Owner decision 2026-12-13, raised the same day after owner feedback ("a little
  // more expensive, it's cheap"): $599 -> $699. Up to 4 hours of filming, two edited vertical highlight Reels
  // with music and captions, and all raw footage delivered within 48 hours.
  // Set against Breto Socials (4 hours, 2 edited videos, $450) in the competitor
  // catalog: same two Reels plus the raw footage.
  light: 699,
  lightReels: 2,
  lightRawFilesHours: 48,
  lightHours: 4,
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
 * up, plus a monthly fee. The monthly amount is the AI Chatbot Care Plan the
 * owner approved on 2026-10-29 ($750 a month, CARE_AND_PRODUCTION_PLANS), so
 * every chatbot price line names it instead of an unexplained "monthly fee".
 */
export const CHATBOT_PRICE = {
  from: 2000,
  currency: "USD",
  monthlyFee: true,
  source: "owner fact 2026-10-14 (relayed by the project operator): AI chatbots from $2,000 setup; the monthly amount is the $750 AI Chatbot Care Plan the owner approved 2026-10-29 (CARE_AND_PRODUCTION_PLANS.aiChatbotCare)",
} as const;

/** The one answer-first price line for chatbots, EN or ES. */
export function chatbotPriceText(locale: "en" | "es"): string {
  const from = usd(CHATBOT_PRICE.from);
  const care = usd(CARE_AND_PRODUCTION_PLANS.aiChatbotCare.amount);
  return locale === "es"
    ? `Un chatbot con IA empieza en ${from} de configuración, más un plan de cuidado de ${care} al mes.`
    : `An AI chatbot starts at ${from} to set up, plus a ${care}-a-month care plan.`;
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
  "long-youtube-video": { id: "long-youtube-video", usd: 250, billing: "each", hours: 4, status: "confirmed", note: "From; priced by finished length on YOUTUBE_LENGTH_LADDER ($250 for 2-5 min, $450 for 5-10, $650 for 10-15). Longer is quoted. Same ladder as the YouTube band, so the two never disagree" },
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
  /** Introductory first session, one flat price (owner decision 2026-12-03). */
  sessionFirstUsd: 150,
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
  starterUsd: AI_ASSISTANT_PLANS.sessionFirstUsd,
  groupQuoted: true,
} as const;

/**
 * Competitive offers, owner decision 2026-12-13, priced from the vault competitor
 * catalog (esteban-competitor-price-catalog-2026-12-13, esteban-20-competitive-gaps-2026-12-13).
 * Rule: undercut the published competitor price where Esteban still clears about
 * $75/hour of his total time on consumer work and $100/hour on business work
 * (filming time plus an assumed ~1.5 hours of editing per Reel).
 * Competitor references (V = read on their own page): Breto Socials 6h $650 / 8h $850 (V),
 * Miami Wedding Studio 2h film $650 (V), Feeling Yachty party bundle $400-$450,
 * Fame highlight reel $500 (V), Editing Garage 10 Reels $149-$299 (V, offshore),
 * Level Your Sound episode + 3 reels $200, Soona $39/photo and $93/clip (V),
 * V1 vertical reel $99, YachtWay $21-$31 per foot (V), Breto $100 date hold (V).
 * Partner-dependent items (drone tiers, event photographer, livestream) are NOT
 * priced here until partner costs are known.
 */
export const COMPETITIVE_OFFERS = {
  celebrationSixHour: 899,
  celebrationSixHourReels: 3,
  celebrationEightHour: 1099,
  celebrationEightHourReels: 4,
  smallWedding: 599,
  smallWeddingHours: 2,
  yachtPartyLight: 549,
  yachtPartyLightHours: 2,
  yachtPartyLightReels: 2,
  dateHoldDeposit: 100,
  dateHoldBelow: 1000,
  sameDayHighlightReel: 349,
  reelPackTen: 849,
  podcastEpisodeClips: 299,
  podcastEpisodeMinutes: 60,
  productPhotoEach: 35,
  productPhotoMinimum: 10,
  productVideoClip: 85,
  realEstateVerticalCut: 79,
  realEstateAgentIntro: 49,
  boatListingPerFoot: 15,
  boatListingMinimum: 400,
} as const;

/**
 * Standalone drone shoot tiers, owner decision 2026-12-13 ("if we don't have drone
 * prices, put them lower than market"). Always flown by an FAA Part 107 licensed
 * pilot partner (never Esteban); airspace authorization is the partner's. Market:
 * Seven Mile Digital $300 / $550 / $900 (own page; may be a demo site), Dronegenuity
 * $299 per visit, Fame drone add-on +$400 (all VERIFIED in the vault catalog).
 * 2026-12-13 second pass (owner: "grab from competition but lower"): Miami Sky Drone
 * $250 photo package (1h, 20 photos) and $475 photo+video, OmniScenic video $500,
 * ProShoot Florida $250-$800 per session. Partner-cost proxy: contract Part 107 pilots
 * earn $48-$73/h (Indeed), so a short shoot costs the partner roughly $100. Restricted airspace near FLL/MIA can add authorization time.
 */
export const DRONE_SHOOT_TIERS = {
  starter: { price: 229, flightMinutes: 30, photos: 10, clipSeconds: "30 to 45" },
  standard: { price: 429, flightMinutes: 60, photos: 20, clipSeconds: "60" },
  cinematic: { price: 699, flightMinutes: 120, photos: 25, clipSeconds: "90" },
} as const;

export function droneTiersText(locale: "en" | "es"): string {
  const t = DRONE_SHOOT_TIERS;
  return locale === "es"
    ? `Las grabaciones con dron por separado tienen tres niveles: Inicial ${usd(t.starter.price)} (hasta ${t.starter.flightMinutes} minutos de vuelo, ${t.starter.photos} fotos editadas y un clip de ${t.starter.clipSeconds} segundos), Estándar ${usd(t.standard.price)} (hasta 1 hora, ${t.standard.photos} fotos y un clip editado de ${t.standard.clipSeconds} segundos) y Cinemático ${usd(t.cinematic.price)} (hasta 2 horas, ${t.cinematic.photos} fotos y una edición 4K de ${t.cinematic.clipSeconds} segundos).`
    : `Standalone drone shoots come in three tiers: Starter ${usd(t.starter.price)} (up to ${t.starter.flightMinutes} minutes of flight, ${t.starter.photos} edited photos and one ${t.starter.clipSeconds} second clip), Standard ${usd(t.standard.price)} (up to 1 hour, ${t.standard.photos} photos and one edited ${t.standard.clipSeconds} second clip) and Cinematic ${usd(t.cinematic.price)} (up to 2 hours, ${t.cinematic.photos} photos and a ${t.cinematic.clipSeconds} second 4K edit).`;
}

/**
 * Same-night event content ("Contenido Instantáneo para Eventos"), owner-requested
 * offer 2026-12-13: phone filming through the whole event, Reels edited on the spot
 * and delivered the SAME NIGHT, plus organic behind-the-scenes clips. It complements
 * (never replaces) a professional photographer or videographer, who delivers weeks
 * later.
 *
 * PRICES ARE NOT DECIDED. The three tiers below carry placeholder figures only, set
 * between existing offers so the owner has a starting point: the light celebration
 * package (CELEBRATION_FILM_BUNDLES.light, 4 hours + 2 next-day Reels on a camera),
 * the same-day highlight Reel add-on (COMPETITIVE_OFFERS.sameDayHighlightReel) and
 * the filming half day (FILMING_RATES.halfDay). While `pricesConfirmed` is false, NO
 * placeholder figure may render on a page, in schema or in llms.txt: every surface
 * reads instantEventPriceText() / instantEventTierPriceText(), which return the
 * "price on request" line. app/__tests__/same-night-event-content.test.ts fails if a
 * placeholder figure renders. To publish: replace each placeholder with the owner's
 * number, flip pricesConfirmed to true, delete the TODO comments.
 */
export const INSTANT_EVENT_CONTENT = {
  pricesConfirmed: false as boolean,
  tiers: {
    esencial: {
      hours: 3,
      sameNightReels: 2,
      price: 589, // TODO-PRECIO-POR-CONFIRMAR
    },
    completo: {
      hours: 5,
      sameNightReels: 4,
      price: 949, // TODO-PRECIO-POR-CONFIRMAR
    },
    premium: {
      hours: 8,
      sameNightReels: 6,
      price: 1390, // TODO-PRECIO-POR-CONFIRMAR
    },
  },
} as const;

export type InstantEventTierId = keyof typeof INSTANT_EVENT_CONTENT.tiers;

const INSTANT_EVENT_PRICE_ON_REQUEST = {
  es: "Precio por confirmar · cotiza por WhatsApp",
  en: "Price on request · quote on WhatsApp",
} as const;

/** The price line for the whole offer: "price on request" until the owner confirms. */
export function instantEventPriceText(locale: "en" | "es"): string {
  if (!INSTANT_EVENT_CONTENT.pricesConfirmed) return INSTANT_EVENT_PRICE_ON_REQUEST[locale];
  const from = usd(INSTANT_EVENT_CONTENT.tiers.esencial.price);
  return locale === "es" ? `Desde ${from}` : `From ${from}`;
}

/** The price line for one tier: "price on request" until the owner confirms. */
export function instantEventTierPriceText(tier: InstantEventTierId, locale: "en" | "es"): string {
  if (!INSTANT_EVENT_CONTENT.pricesConfirmed) return INSTANT_EVENT_PRICE_ON_REQUEST[locale];
  return usd(INSTANT_EVENT_CONTENT.tiers[tier].price);
}

/**
 * AI content course ("Curso de contenido con IA"), owner-stated 2026-12-13 in
 * Esteban's WhatsApp voice note, approved by the operator: a small, low-cost
 * online course, about $10, teaching people to make AI content (AI models,
 * visuals and videos) for their OWN brand: what can be done, real results, how
 * to use them and the prompts. It will be promoted on Esteban's social channels
 * for about 15 days.
 *
 * THE COURSE DOES NOT EXIST YET. `status: "waitlist"` means the pages are an
 * early-access list: no checkout, no Offer with availability in schema, and the
 * price is only ever shown as the launch price ("US$10 al lanzamiento").
 * Flip `status` only when the course is actually on sale.
 */
export const COURSE_AI_CONTENT = {
  price: 10,
  status: "waitlist" as "waitlist" | "on-sale",
} as const;

/** "US$10 al lanzamiento" / "$10 at launch", read from COURSE_AI_CONTENT. */
export function courseLaunchPriceText(locale: "en" | "es"): string {
  const price = usd(COURSE_AI_CONTENT.price);
  return locale === "es" ? `US${price} al lanzamiento` : `${price} at launch`;
}
