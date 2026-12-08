import {
  COMMERCIAL_VIDEO_TIERS,
  PRICE_TERMS,
  SHORT_FORM,
  TURNKEY_PRODUCTION_BUNDLES,
  YACHT_PRODUCTION,
  usd,
} from "@/lib/pricing";

/**
 * Answer-first blocks for two queries that sat past position 30 in Google
 * Search Console (2026-11-03..12-01) on pages whose first screen carried the
 * generic "who is Esteban" paragraph and no price for the service itself:
 *
 *   - "brand video production miami"  pos 54.5, 22 impr -> /services/brand-video-production-miami
 *   - "miami yacht videography"       pos 36.5, 21 impr -> /services/yacht-party-videographer-miami
 *
 * Same pattern as lib/buyer-question-answers.ts: a question H2 and a 100-180
 * word paragraph, every figure read from lib/pricing.ts (never typed here).
 * Yacht wording matches the figures lib/owner-fact-answers.ts already publishes
 * (raw half day, turnkey half day, full day with marine drone tracking); drone
 * flights are only ever described as flown by a licensed Part 107 pilot partner.
 */

export type LosingQueryId = "brand-video-production-miami" | "yacht-videography-miami";

export type LosingQueryCopy = {
  path: string;
  question: string;
  answer: string;
};

const EDIT_FROM = usd(SHORT_FORM.perVideoFrom);
const DEMO = usd(COMMERCIAL_VIDEO_TIERS.basic.from);
const NARRATIVE = usd(COMMERCIAL_VIDEO_TIERS.brandNarrative.from);
const ACTORS_MIN = usd(COMMERCIAL_VIDEO_TIERS.actorsAndStudio.fromMin);
const ACTORS_MAX = usd(COMMERCIAL_VIDEO_TIERS.actorsAndStudio.fromMax);
const YACHT_RAW_HALF = usd(YACHT_PRODUCTION.halfDaySolo);
const YACHT_RAW_FULL = usd(YACHT_PRODUCTION.fullDaySolo);
const YACHT_FILM_HALF = usd(TURNKEY_PRODUCTION_BUNDLES.yachtHalfDay);
const YACHT_FILM_FULL = usd(TURNKEY_PRODUCTION_BUNDLES.yachtFullDay);

export const LOSING_QUERY_ANSWERS: Record<LosingQueryId, LosingQueryCopy> = {
  "brand-video-production-miami": {
    path: "/services/brand-video-production-miami",
    question: "Who produces brand videos in Miami, and what do they cost?",
    answer: `Esteban Moreno Media, a small, AI-first studio led by Esteban Moreno in Fort Lauderdale, produces brand videos for Miami businesses in Spanish, English or both. A founder-led brand or product demo of ${COMMERCIAL_VIDEO_TIERS.basic.duration} filmed at your location starts from ${DEMO}. A cinematic brand film of ${COMMERCIAL_VIDEO_TIERS.brandNarrative.duration} with a 2-person crew and 3 social ad hook cutdowns starts from ${NARRATIVE}. A commercial with professional actors and a rented studio runs ${ACTORS_MIN} to ${ACTORS_MAX}+ depending on casting and usage rights. If your team already has footage, editing it into a brand video starts from ${EDIT_FROM} per video. ${PRICE_TERMS.en} Before a quote, we agree the audience, message, launch date and the formats you need, such as a website cut plus vertical clips.`,
  },
  // Key kept for stability. 2026-12-07: this page now answers the PARTY intent only;
  // generic "yacht videography" belongs to the yacht charter page (winner).
  "yacht-videography-miami": {
    path: "/services/yacht-party-videographer-miami",
    question: "How much does a yacht party videographer cost in Miami?",
    answer: `Esteban Moreno Media, a small, AI-first studio based in Fort Lauderdale, films private yacht parties, birthday cruises and bachelorette charters from Biscayne Bay, the Miami River and Haulover. Party shoots need a half day at minimum. Filming only, with the footage handed over unedited, starts from ${YACHT_RAW_HALF} for a half day and ${YACHT_RAW_FULL} for a full day. A finished party highlight film starts from ${YACHT_FILM_HALF} for a half day, and up to ${YACHT_FILM_FULL} for a full day with marine drone tracking flown by an FAA Part 107 licensed pilot partner. Send the departure marina, cruise hours, guest count and the deliverables you want, such as a horizontal recap and vertical Reels, and the written quote follows. Filming for a charter company or a boat you are marketing is a different job, covered on the yacht charter video page. ${PRICE_TERMS.en}`,
  },
};
