import { COMPARISON_CHECKED, COMPARISON_GROUPS } from "@/lib/competitor-comparison";
import { CREW_RECORDING_RATES, FILMING_RATES, SHORT_FORM, TRAVEL_FEE_SCHEDULE, usd } from "@/lib/pricing";

/**
 * English guide: how much a videographer costs in Miami and South Florida.
 * Twin of /es/cuanto-cobra-un-videografo-en-miami. Written 2026-12-09.
 *
 * Truth rules: every Esteban Moreno Media number is read from lib/pricing.ts.
 * Every other studio's figure is quoted exactly as the fetched page states it,
 * named to its source, and recorded in docs/geo-sources-2026-12-09.md. Nothing
 * is rounded, averaged or restated.
 */

export const VIDEOGRAPHER_COST_PATH = "/guides/how-much-does-a-videographer-cost-in-miami";
export const VIDEOGRAPHER_COST_ES_PATH = "/es/cuanto-cobra-un-videografo-en-miami";

export const VIDEOGRAPHER_COST_SOURCES = {
  larsMiller: {
    label: "Lars Miller Media: videographer prices (page modified 2026-11-09)",
    href: "https://larsmillermedia.com/videographer-prices",
  },
  osiris: {
    label: "Osiris Photo and Film: what does video production cost in Miami",
    href: "https://osirisphotoandfilm.com/what-does-video-production-cost-in-miami",
  },
} as const;

const HALF = usd(FILMING_RATES.halfDay);
const FULL = usd(FILMING_RATES.fullDay);
const EXTRA = usd(FILMING_RATES.extraHour);
const EDIT = usd(SHORT_FORM.perVideoFrom);
const [T0, T1, T2, T3] = TRAVEL_FEE_SCHEDULE.tiers;

// 2026-12-13 (gap #17): the dated price check reuses the verified comparison
// rows (lib/competitor-comparison.ts); no competitor figure is retyped here.
const CMP = COMPARISON_GROUPS.flatMap((g) => g.rows);
const cmp = (name: string, service: string) => {
  const row = CMP.find((r) => r.competitor.name.startsWith(name) && r.service.en.startsWith(service));
  if (!row) throw new Error(`Comparison row missing: ${name} / ${service}`);
  return row;
};
const FAME_HALF = cmp("Fame", "Half-day event");
const BEVERLY_HALF = cmp("Beverly Boy", "Half-day brand");

export const VIDEOGRAPHER_COST_CHECKED = COMPARISON_CHECKED;
/** Heading of the dated comparison block rendered under the price-check section. */
export const VIDEOGRAPHER_COST_CHECK_HEADING = {
  en: `South Florida prices, checked ${COMPARISON_CHECKED}`,
  es: `Precios en el sur de la Florida, revisados el ${COMPARISON_CHECKED}`,
} as const;

export const VIDEOGRAPHER_COST_TITLE = "How Much Does a Videographer Cost in Miami and South Florida?";
export const VIDEOGRAPHER_COST_DESCRIPTION = `A videographer in Miami and South Florida costs ${HALF} for a half day of up to ${FILMING_RATES.halfDayHours} hours and ${FULL} for a full day of up to ${FILMING_RATES.fullDayHours} hours with Esteban Moreno Media; editing is separate.`;

export const VIDEOGRAPHER_COST_LEAD = `A videographer in Miami and South Florida costs ${HALF} for a half day of filming (up to ${FILMING_RATES.halfDayHours} hours) and ${FULL} for a full day (up to ${FILMING_RATES.fullDayHours} hours) with Esteban Moreno Media, plus ${EXTRA} for each extra hour; editing is priced separately, from ${EDIT} per video.`;

export const VIDEOGRAPHER_COST_TABLE = {
  caption: "What a filming day rate covers at Esteban Moreno Media",
  head: ["", "Half day", "Full day"],
  rows: [
    ["Price", HALF, FULL],
    ["Time on location", `Up to ${FILMING_RATES.halfDayHours} hours`, `Up to ${FILMING_RATES.fullDayHours} hours`],
    ["Extra time", `${EXTRA} per hour`, `${EXTRA} per hour`],
    ["Crew and kit", "One videographer, Sony Alpha 7 IV 4K camera, audio", "One videographer, Sony Alpha 7 IV 4K camera, audio"],
    ["Editing", `Not included; from ${EDIT} per video`, `Not included; from ${EDIT} per video`],
    ["Two-person crew", `${usd(CREW_RECORDING_RATES.twoPerson.halfDay)}`, `${usd(CREW_RECORDING_RATES.twoPerson.fullDay)}`],
  ],
} as const;

export const VIDEOGRAPHER_COST_MARKET_TABLE = {
  caption: "Ranges other South Florida studios publish, quoted from their own pages",
  head: ["Source", "Half day", "Full day", "What that source says it covers"],
  rows: [
    [
      "Lars Miller Media",
      "$750 to $2,000",
      "$1,500 to $4,000+",
      "Half day: up to 4 hrs filming, 1 location, highlight edit. Full day: up to 8 to 10 hrs, multiple setups, interviews and B-roll.",
    ],
    [
      "Osiris Photo and Film",
      "$500 to $1,500 or more",
      "$800 to $2,500 or more",
      "Filming labor only, depending on the videographer's experience, specialization and responsibilities.",
    ],
  ],
} as const;

export type VideographerCostSection = {
  id: string;
  question: string;
  /** 100-180 words; the first sentence answers the question. */
  answer: string;
  table?: "day-rate" | "market" | "price-check";
};

export const VIDEOGRAPHER_COST_SECTIONS: VideographerCostSection[] = [
  {
    id: "charge",
    question: "How much do you charge for a video production?",
    answer: `At Esteban Moreno Media, filming is ${HALF} for a half day of up to ${FILMING_RATES.halfDayHours} hours and ${FULL} for a full day of up to ${FILMING_RATES.fullDayHours} hours, with one videographer, a Sony Alpha 7 IV 4K camera and audio included, and ${EXTRA} for each extra hour. Editing is a separate line, from ${EDIT} per video, so a finished production is the filming day plus the edits you order, confirmed in a written quote before the date is booked. The sections below break down what a day rate includes, what other South Florida studios publish, and how to compare quotes line by line.`,
  },
  {
    id: "day-rate",
    question: "What does a videographer day rate include?",
    answer: `A day rate pays for the time on location, the camera and the audio, and it does not include editing unless the quote says so. At Esteban Moreno Media a half day is ${HALF} for up to ${FILMING_RATES.halfDayHours} hours and a full day is ${FULL} for up to ${FILMING_RATES.fullDayHours} hours, with one videographer, a Sony Alpha 7 IV 4K camera and audio. Time beyond that is ${EXTRA} per hour. A finished video is a second line on the quote: editing starts from ${EDIT} per video, and a round of changes is included. When two angles or a second person for vertical Reels are needed, a two-person crew is ${usd(CREW_RECORDING_RATES.twoPerson.halfDay)} for a half day and ${usd(CREW_RECORDING_RATES.twoPerson.fullDay)} for a full day. Every shoot is confirmed in a written quote before the date is booked.`,
    table: "day-rate",
  },
  {
    id: "market",
    question: "What do other South Florida videographers charge?",
    answer: `Other studios publish wider ranges than a single rate, and the table below quotes two of them exactly as their own pages state them. Lars Miller Media lists a half-day shoot at $750 to $2,000 and a full-day shoot at $1,500 to $4,000+, and says most professional videographers in South Florida charge between $100 and $250 per hour, usually with a two-hour minimum. Osiris Photo and Film gives a planning range of $500 to $1,500 or more for up to four hours of filming labor and $800 to $2,500 or more for a full day. The two sources define a day differently, and neither is a quote for your project. Compare the same job: hours on location, what the camera kit includes, whether an edit is part of the price, and what travel adds.`,
    table: "market",
  },
  {
    id: "price-check",
    question: `How do South Florida videographer prices compare, checked ${COMPARISON_CHECKED}?`,
    answer: `Esteban Moreno Media films a half day for ${HALF} and a full day for ${FULL}, and two other South Florida studios publish their half-day prices on their own pages, checked ${COMPARISON_CHECKED}. Fame lists a half-day Miami event crew at ${FAME_HALF.competitor.price.en}, and Beverly Boy Productions lists a half-day Miami brand or interview shoot at ${BEVERLY_HALF.competitor.price.en}. The table below shows each figure next to ours, with what it includes and a link to the page it was read on. The difference column is computed from the two published figures and only shows a saving when our price is lower, so a later price change cannot leave a false claim here. These are published starting prices, not quotes: compare the hours on location, the crew, whether the raw footage or an edit is included, and what travel adds before you choose.`,
    table: "price-check",
  },
  {
    id: "travel",
    question: "Does travel change what a videographer costs in South Florida?",
    answer: `Travel only changes the price outside the first ${T0.maxMiles} estimated drive miles from Fort Lauderdale, which is Broward County, Miami-Dade through Kendall, Boca Raton, Delray Beach and Boynton Beach, so a Miami or Fort Lauderdale shoot has no travel fee. ${T1.cities.join(", ")} adds ${usd(T1.fee)}; ${T2.cities.join(", ")} adds ${usd(T2.fee)}; and ${T3.cities.join(" and ")} adds ${usd(T3.fee)}. Key West is quoted per project, from ${usd(TRAVEL_FEE_SCHEDULE.quotedFrom.fee)}. Fees are per shoot, distances are estimated drive miles and not a measured route, and the fee is confirmed in the written quote before you book. Palm Beach County and the Keys stay inside the service area; the fee is the only difference.`,
  },
  {
    id: "quote",
    question: "What should I send to get an accurate videographer quote?",
    answer: `Send the date, the address area, how many hours you need on location, what the video is for and where it will be published. Those five answers move the price more than anything else on this page. Say whether the footage already exists, because editing existing clips starts from ${EDIT} per video and needs no travel at all. Say whether you want Spanish, English or both, and name any drone work: drone shots are flown by an FAA Part 107 licensed pilot partner and listed as their own line. The quote comes back in writing for that scope, with the filming rate, the travel line if one applies, and the editing line. Every figure on this page is a starting point that can be talked through before booking.`,
  },
];
