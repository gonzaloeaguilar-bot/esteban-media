import {
  ARRANQUE_WEEKLY_OPTIONS,
  ARRANQUE_WEEKLY_TERMS,
  CARE_AND_PRODUCTION_PLANS,
  COMPETITIVE_OFFERS,
  DERIVED_PRICES,
  EXPRESS_RULES,
  FILMING_RATES,
  PACKAGE_PRICES,
  REVISION_ROUNDS,
  SHORT_FORM,
  SUBTITLING_PRICES,
  YOUTUBE_LENGTH_LADDER,
  turnaroundFor,
  usd,
} from "@/lib/pricing";
import { FITCE_BOOKING } from "@/lib/verified-bookings";

/**
 * Creator-lane pages (2026-12-06/07): the questions beginner creators, small
 * podcasts, churches and conference organizers actually type, answered with
 * the price first. Evidence: vault client-esteban-media
 * esteban-creator-query-reverse-engineering-2026-12-06 (GSC 90 days: 21
 * creator-type queries, 433 impressions, 0 clicks; no page answered the
 * "how much" and "who can help me start" questions).
 *
 * Every figure is read from lib/pricing.ts or lib/verified-bookings.ts. No
 * client result, audience number or case is invented here. Esteban is never
 * called solo or one-person; no drone work is described on these pages.
 */

// ---- figures (one place, read from pricing) -------------------------------
const startAmount = PACKAGE_PRICES.arranque.kind === "from" ? PACKAGE_PRICES.arranque.amount : 0;
const growthAmount = PACKAGE_PRICES.crecimiento.kind === "from" ? PACKAGE_PRICES.crecimiento.amount : 0;
const localAmount = PACKAGE_PRICES["presencia-local"].kind === "from" ? PACKAGE_PRICES["presencia-local"].amount : 0;

export const F = {
  from: usd(SHORT_FORM.perVideoFrom),
  growth: usd(growthAmount),
  local: usd(localAmount),
  sub: usd(SUBTITLING_PRICES.perShortVideo),
  subMin: usd(SUBTITLING_PRICES.longFormMinimum),
  subPerMin: usd(SUBTITLING_PRICES.longFormPerMinute),
  subShortSeconds: SUBTITLING_PRICES.maxShortSeconds,
  yt1: usd(YOUTUBE_LENGTH_LADDER[0].usd),
  yt2: usd(YOUTUBE_LENGTH_LADDER[1].usd),
  yt3: usd(YOUTUBE_LENGTH_LADDER[2].usd),
  yt1Min: `${YOUTUBE_LENGTH_LADDER[0].minMinutes} to ${YOUTUBE_LENGTH_LADDER[0].maxMinutes}`,
  yt2Min: `${YOUTUBE_LENGTH_LADDER[1].minMinutes} to ${YOUTUBE_LENGTH_LADDER[1].maxMinutes}`,
  yt3Min: `${YOUTUBE_LENGTH_LADDER[2].minMinutes} to ${YOUTUBE_LENGTH_LADDER[2].maxMinutes}`,
  yt1MinEs: `${YOUTUBE_LENGTH_LADDER[0].minMinutes} a ${YOUTUBE_LENGTH_LADDER[0].maxMinutes}`,
  yt2MinEs: `${YOUTUBE_LENGTH_LADDER[1].minMinutes} a ${YOUTUBE_LENGTH_LADDER[1].maxMinutes}`,
  yt3MinEs: `${YOUTUBE_LENGTH_LADDER[2].minMinutes} a ${YOUTUBE_LENGTH_LADDER[2].maxMinutes}`,
  ytMaxMinutes: YOUTUBE_LENGTH_LADDER[YOUTUBE_LENGTH_LADDER.length - 1].maxMinutes,
  week1: usd(ARRANQUE_WEEKLY_OPTIONS[0].pricePerWeek),
  week2: usd(ARRANQUE_WEEKLY_OPTIONS[1].pricePerWeek),
  week3: usd(ARRANQUE_WEEKLY_OPTIONS[2].pricePerWeek),
  weeklyMinWeeks: ARRANQUE_WEEKLY_TERMS.minimumWeeks,
  weeklyMaxSeconds: ARRANQUE_WEEKLY_TERMS.maxVideoSeconds,
  weeklyMaxFootage: ARRANQUE_WEEKLY_TERMS.maxFootageMinutes,
  half: usd(FILMING_RATES.halfDay),
  halfHours: FILMING_RATES.halfDayHours,
  full: usd(FILMING_RATES.fullDay),
  fullHours: FILMING_RATES.fullDayHours,
  extraHour: usd(FILMING_RATES.extraHour),
  eventDay: usd(DERIVED_PRICES.eventDay),
  eventClips: DERIVED_PRICES.eventDayClips,
  extraRoundShort: usd(REVISION_ROUNDS.shortVideo),
  extraRoundProject: usd(REVISION_ROUNDS.filmOrProject),
  rushPercent: Math.round((EXPRESS_RULES.rush24to48hMultiplier - 1) * 100),
  podcastMonthly: usd(CARE_AND_PRODUCTION_PLANS.podcastMulticam.amount),
  podEpisode: usd(COMPETITIVE_OFFERS.podcastEpisodeClips),
  podEpisodeMinutes: COMPETITIVE_OFFERS.podcastEpisodeMinutes,
  minDays: turnaroundFor("arranque").minimumDays,
  fitceHours: FITCE_BOOKING.hoursOnLocation,
};

// ---- shared shapes ---------------------------------------------------------
export type CreatorSection = { question: string; body: string };
export type CreatorFaq = { question: string; answer: string };
export type CreatorDive = {
  id: string;
  title: string;
  destinations: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export type CreatorEnPage = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  description: string;
  answerQuestion: string;
  answerFirst: string;
  pricingQuestion: string;
  craftHeading: string;
  craft: { title: string; detail: string }[];
  depthHeading: string;
  depth: CreatorSection[];
  faqHeading: string;
  faqs: CreatorFaq[];
  relatedHeading: string;
  related: { title: string; detail: string; href: string }[];
  proof: { title: string; text: string; href: string; label: string };
  inquiry: {
    serviceId: string;
    serviceName: string;
    goalPrompt: string;
    assetPrompt: string;
  };
  contactSource: string;
  serviceName: string;
  serviceDescription: string;
  serviceType: string;
  dive: CreatorDive;
};

export type CreatorEsPage = {
  slug: string;
  title: string;
  metadataTitle: string;
  description: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  keyword: string;
  answerQuestion: string;
  answerFirst: string;
  bestFor: string[];
  scopingQuestions: string[];
  projectFit: string;
  sectionsHeading: string;
  sections: { heading: string; paragraphs: string[] }[];
  faqs: CreatorFaq[];
  dive: CreatorDive;
};

const EN_PATH = {
  cost: "/services/how-much-does-a-youtube-editor-cost",
  start: "/services/start-a-youtube-channel-help",
  podcast: "/services/podcast-video-editing",
  church: "/services/church-video-editing",
  conference: "/services/conference-recap-video",
  small: "/services/small-edits-for-creators",
} as const;

const ES_SLUG = {
  cost: "cuanto-cuesta-un-editor-de-youtube",
  start: "empezar-canal-youtube",
  podcast: "edicion-podcast-video",
  church: "edicion-video-iglesias",
  conference: "video-resumen-de-conferencias",
} as const;

/** EN path -> ES path, read by lib/language-routes.ts and the sitemap tests. */
export const CREATOR_LANE_PAIRS: Record<string, string> = {
  [EN_PATH.cost]: `/es/${ES_SLUG.cost}`,
  [EN_PATH.start]: `/es/${ES_SLUG.start}`,
  [EN_PATH.podcast]: `/es/${ES_SLUG.podcast}`,
  [EN_PATH.church]: `/es/${ES_SLUG.church}`,
  [EN_PATH.conference]: `/es/${ES_SLUG.conference}`,
};

/** English-only page in this lane (no Spanish twin was specified). */
export const CREATOR_LANE_EN_ONLY = [EN_PATH.small] as const;

export const CREATOR_LANE_EN_PATHS = Object.values(EN_PATH);
export const CREATOR_LANE_ES_PATHS = Object.values(ES_SLUG).map((s) => `/es/${s}`);

const WEEKLY_EN = `${F.week1} a week for 1 video, ${F.week2} for 2 or ${F.week3} for 3`;
const WEEKLY_ES = `${F.week1} por semana por 1 video, ${F.week2} por 2 o ${F.week3} por 3`;

// ---------------------------------------------------------------------------
// ENGLISH
// ---------------------------------------------------------------------------
export const creatorEnPages: CreatorEnPage[] = [
  // 1. cost ------------------------------------------------------------------
  {
    path: EN_PATH.cost,
    metaTitle: "How Much Does a YouTube Editor Cost?",
    metaDescription: `YouTube video editing from ${F.yt1} for a 2 to 5 minute video, ${F.from} for a short. Prices for 5, 10 and 15 minute videos, subtitles at ${F.sub}, changes and rush.`,
    eyebrow: "YouTube editing · Prices · Fort Lauderdale and Miami",
    h1: `How much does a YouTube editor cost? From ${F.yt1} a video.`,
    description: `Esteban Moreno Media edits YouTube videos by finished length, from ${F.yt1} for 2 to 5 minutes, and short vertical videos from ${F.from}. Here is what changes the price.`,
    answerQuestion: "How much does it cost to hire a video editor for YouTube?",
    answerFirst: `Esteban Moreno Media edits YouTube videos by finished length: ${F.yt1} for ${F.yt1Min} minutes, ${F.yt2} for ${F.yt2Min} minutes and ${F.yt3} for ${F.yt3Min} minutes. Longer than ${F.ytMaxMinutes} minutes is quoted. A short vertical video for Shorts, Reels or TikTok starts at ${F.from}, and subtitles are ${F.sub} per short video. Each edit includes one round of changes. Editing is done remotely, so you can be anywhere; Esteban films in person in Broward and Miami-Dade. He is bilingual, with fluent English, so titles, captions and subtitles can be in English, Spanish or both.`,
    pricingQuestion: "What are all the starting prices?",
    craftHeading: "What you get with a YouTube edit.",
    craft: [
      { title: "A cut that holds attention", detail: "Dead air and repeated takes are removed, the pace is set to the topic, and the first seconds are built to give a viewer a reason to stay." },
      { title: "Sound and picture cleaned up", detail: "Levels are balanced so voice sits clearly over music, and color is matched across clips so the video looks like one shoot." },
      { title: "Ready to upload", detail: "You get the finished file in the format you publish in, plus captions or subtitles if you ordered them." },
    ],
    depthHeading: "What changes the price of a YouTube edit?",
    depth: [
      {
        question: "Why does the price go up with the length of the video?",
        body: `Because a longer finished video means more footage to review, more cuts to make and more sound to balance. The published rungs are ${F.yt1} for a finished video of ${F.yt1Min} minutes, ${F.yt2} for ${F.yt2Min} minutes and ${F.yt3} for ${F.yt3Min} minutes. The length that counts is the finished video, not the raw footage you send. A creator who records 40 minutes and publishes 8 pays the ${F.yt2Min} minute rung. Anything over ${F.ytMaxMinutes} minutes is quoted in writing before work starts, so there is no surprise on the invoice. Send a link to one finished video of the length you usually publish, and the quote names the rung that applies before any work begins, so you can compare it with other editors on equal terms.`,
      },
      {
        question: "What do subtitles, extra changes and rush cost?",
        body: `Subtitles are ${F.sub} per short video of up to ${F.subShortSeconds} seconds, or ${F.subPerMin} per minute for long-form with a ${F.subMin} minimum. Every edit includes one round of changes. An extra round is ${F.extraRoundShort} for a short video and ${F.extraRoundProject} for a longer film or project, so send all your notes together in one list. Rush delivery in 24 to 48 hours adds ${F.rushPercent}% to the project total and is confirmed in writing first. Plan on at least ${F.minDays} days for a standard single video. Ask for the total in writing first. The quote lists the edit, the subtitles, any rush and the rounds of changes, so you can see what each choice adds before you agree to it.`,
      },
      {
        question: "Is it cheaper if I post every week?",
        body: `For short vertical videos, yes. Weekly plans are ${WEEKLY_EN}, against ${F.from} for a single video. Each weekly video can be up to ${F.weeklyMaxSeconds} seconds from up to ${F.weeklyMaxFootage} minutes of footage, and the plan has a ${F.weeklyMinWeeks}-week minimum, then you can cancel any week. Long YouTube videos are priced by length, not by this weekly plan, so a creator who posts one long video and a few Shorts a week can mix both. Ask for a written quote that shows both prices side by side, and start with one week of the plan before you decide whether the rhythm suits your channel.`,
      },
    ],
    faqHeading: "Questions before you hire a YouTube editor.",
    faqs: [
      { question: "What is the cheapest way to start?", answer: `One short video from ${F.from}, or one video a week for ${F.week1} a week. You can try one edit before you commit to a plan.` },
      { question: "Do you edit in Spanish and English?", answer: "Yes. Esteban is bilingual, with fluent English, so the edit, titles and subtitles can be in English, Spanish or both." },
      { question: "Do you film too?", answer: `Yes, in person in Broward and Miami-Dade: ${F.half} for a half day (up to ${F.halfHours} hours) or ${F.full} for a full day (up to ${F.fullHours} hours). Editing is separate.` },
      { question: "Can I see an example first?", answer: "Yes. The portfolio has published videos, and the Gains From Geebs Shorts are two vertical videos Esteban edited and that are published on a public YouTube channel." },
    ],
    relatedHeading: "Related pages.",
    related: [
      { title: "Start a YouTube channel", detail: "Who can help if you are starting from zero.", href: EN_PATH.start },
      { title: "Small edits for creators", detail: "One short, one project, one-off.", href: EN_PATH.small },
      { title: "YouTube video editing service in Miami", detail: "The full service page.", href: "/services/youtube-video-editing-service-miami" },
      { title: "Cuánto cuesta un editor de YouTube", detail: "La versión en español de esta página.", href: `/es/${ES_SLUG.cost}` },
    ],
    proof: {
      title: "Two YouTube Shorts we edited",
      text: "Gains From Geebs is the online coaching brand of Kris Oddo. Esteban Moreno Media edited a 31-second and a 36-second vertical video for it, both published on the Kris Oddo | Geebs Method YouTube channel. No audience result is claimed.",
      href: "/portfolio/gains-from-geebs-shorts",
      label: "Watch the two Shorts",
    },
    inquiry: {
      serviceId: "youtube_editing",
      serviceName: "YouTube video editing",
      goalPrompt: "get my YouTube videos edited",
      assetPrompt: "a link to your channel or a sample video, how many minutes you record, and the finished length you publish",
    },
    contactSource: "youtube-editor-cost",
    serviceName: "YouTube video editing prices",
    serviceDescription: `YouTube video editing by finished length from ${F.yt1} for 2 to 5 minutes, short vertical videos from ${F.from}, subtitles ${F.sub} per short video, remote editing with filming in Broward and Miami-Dade.`,
    serviceType: "YouTube video editing",
    dive: {
      id: "youtube-cost-details",
      title: "What to send so the quote is exact",
      destinations: "Files, notes, languages and how a round of changes works",
      sections: [
        { heading: "What should I send an editor?", paragraphs: ["Send the original files from your camera or phone, not a copy downloaded from social media, because a download has already lost quality. Add your logo or channel colors if you have them, a link to one video you like, and a line about who watches your channel. If you want music, say whether you have the rights or want a suggestion. A short note on what each video must say in its first ten seconds saves a round of changes later."] },
        { heading: "How does a round of changes work?", paragraphs: ["You watch the first cut and send every note in one message. Esteban makes those changes and sends the second version. That is the one round included. Notes that arrive one at a time make the work slower and are counted as extra rounds, so collect them first. If a change would alter what the video is about, it is quoted as new work instead."] },
      ],
    },
  },

  // 2. start a channel -------------------------------------------------------
  {
    path: EN_PATH.start,
    metaTitle: "Who Can Help Me Start a YouTube Channel?",
    metaDescription: `Starting a YouTube channel in South Florida: editing from ${F.from} per video, a monthly content plan from ${F.growth}, or filming from ${F.half}. Remote or in person.`,
    eyebrow: "Start a YouTube channel · South Florida or remote",
    h1: "Who can help me start a YouTube channel?",
    description: `Esteban Moreno Media helps new creators publish a first video, then a steady rhythm: editing from ${F.from} per video, a monthly plan from ${F.growth}, filming from ${F.half}.`,
    answerQuestion: "Who can help me start a YouTube channel?",
    answerFirst: `Esteban Moreno Media helps you start a YouTube channel in three sizes. You film and Esteban edits, from ${F.from} per short video or ${F.yt1} for a 2 to 5 minute YouTube video. Esteban plans and edits a month of content with you, from ${F.growth} a month. Or Esteban films you, from ${F.half} for a half day. Editing is remote, so you can be anywhere; filming is in person in Broward and Miami-Dade. He is bilingual, with fluent English. No one can promise views or subscribers, and this page does not: it gets you a channel that publishes steadily with videos that look finished.`,
    pricingQuestion: "What does each way of starting cost?",
    craftHeading: "What a first month looks like.",
    craft: [
      { title: "One video first", detail: "Start with one edited video so you see the style and the process before you spend more." },
      { title: "A rhythm you can keep", detail: "Once the first video works, a weekly plan or a monthly content plan keeps the channel moving without you editing at night." },
      { title: "Your voice, your language", detail: "Videos can be in English, Spanish or both, with subtitles that match." },
    ],
    depthHeading: "How do I start without overspending?",
    depth: [
      {
        question: "What are three sizes of help for a new channel?",
        body: `Small: you film on your phone and Esteban edits. A single short video starts at ${F.from}; a YouTube video of ${F.yt1Min} minutes is ${F.yt1}; weekly short videos are ${WEEKLY_EN}. Medium: the Growth package, from ${F.growth} a month, includes a content plan, a publishing calendar, the editing and a monthly report, for creators who want someone responsible for the rhythm. Large: Esteban films you in person, ${F.half} for a half day or ${F.full} for a full day, and the footage is edited separately. Most new channels begin small and move up only if the first month is working.`,
      },
      {
        question: "Do I need a camera, a studio or a big idea first?",
        body: `No studio is needed. Clips you record on your phone work when they are original files with usable light and sound. What helps most is a clear first topic and one sentence about who the video is for. If you have no videos yet, the Growth package begins with a content plan, so you walk in with a list of topics and a calendar instead of a blank page. If you want to be filmed, Esteban films in Broward and Miami-Dade; elsewhere, you film and the editing is remote. Either way, start with one video and judge the result before adding more.`,
      },
      {
        question: "Can this be in person in Miami, or only remote?",
        body: `Both. Editing is remote for anyone, in any city. Filming is in person in Fort Lauderdale, Broward and Miami-Dade, scoped per project, with ${F.half} for a half day of up to ${F.halfHours} hours and ${F.full} for a full day of up to ${F.fullHours} hours; each extra hour is ${F.extraHour}. Send a message about what you want to make and which size fits, and a written quote follows. Esteban works in English and Spanish, so you can plan, review and publish in the language your viewers watch in. Tell Esteban your city and whether you want to be filmed, and the quote will say which parts are remote and which are in person, so you know what to expect before you commit.`,
      },
    ],
    faqHeading: "Questions from people starting a channel.",
    faqs: [
      { question: "Will you grow my channel?", answer: "No one can promise views or subscribers, and Esteban does not. The work is editing, planning and filming so the channel publishes steadily with finished-looking videos." },
      { question: "What if I only want to try once?", answer: `One short video starts at ${F.from}. If you like it, move to a weekly plan at ${F.week1} a week for one video.` },
      { question: "Do you help in Spanish?", answer: "Yes. Esteban is bilingual, with fluent English, and works in Spanish and English." },
      { question: "How long until my first video?", answer: `Plan on at least ${F.minDays} days for a standard single video. Rush delivery in 24 to 48 hours adds ${F.rushPercent}% and is confirmed in writing.` },
    ],
    relatedHeading: "Related pages.",
    related: [
      { title: "How much does a YouTube editor cost?", detail: "Every price by video length.", href: EN_PATH.cost },
      { title: "Start in Spanish in South Florida", detail: "Price-first help for Spanish-speaking creators.", href: "/services/start-on-youtube-instagram-tiktok-spanish-speaking-south-florida" },
      { title: "Why video helps people find you", detail: "A sourced explainer on Google and AI answers.", href: "/services/why-video-and-social-content-helps-people-find-you" },
      { title: "Cómo empezar un canal de YouTube", detail: "La versión en español de esta página.", href: `/es/${ES_SLUG.start}` },
    ],
    proof: {
      title: "A published creator-style video",
      text: "A published vertical content video Esteban Moreno Media produced and edited for The Great Reviewer, shown as an example of the format. No audience or commercial result is claimed.",
      href: "/portfolio/great-reviewer-iphone-18",
      label: "Watch the example",
    },
    inquiry: {
      serviceId: "youtube_start",
      serviceName: "starting a YouTube channel",
      goalPrompt: "start a YouTube channel and publish steadily",
      assetPrompt: "your topic, whether you have any footage yet, your language, and which size of help fits",
    },
    contactSource: "start-youtube-channel",
    serviceName: "Help starting a YouTube channel",
    serviceDescription: `Editing from ${F.from} per video, a monthly content plan from ${F.growth} and filming from ${F.half} for creators starting a YouTube channel, remote or in person in Broward and Miami-Dade.`,
    serviceType: "YouTube channel launch support",
    dive: {
      id: "youtube-start-details",
      title: "How to get ready before the first call",
      destinations: "Topic, files, examples and language",
      sections: [
        { heading: "What should I decide before I write?", paragraphs: ["Three things: what the channel is about in one sentence, who it is for, and what language you will speak in. You do not need a logo, a name you love or a full plan. If you have a channel already, send the link. If you have footage, send one clip. If you have none, say so; the first quote will be for editing, a plan or filming depending on what you choose."] },
        { heading: "What should I not expect?", paragraphs: ["Do not expect a promise of views, subscribers or income; nobody can honestly give one. Do not expect a plan to be finished in a day, and do not expect the first video to be the best one. The aim of the first month is a published video and a rhythm you can keep. After that you decide whether to add weekly editing or a monthly plan."] },
      ],
    },
  },

  // 3. podcast ---------------------------------------------------------------
  {
    path: EN_PATH.podcast,
    metaTitle: "Podcast Video Editing: Episodes and Clips",
    metaDescription: `Podcast video editing in Spanish or English: one episode up to ${F.podEpisodeMinutes} minutes plus 3 clips for ${F.podEpisode}, clips from ${F.from} each. Filming from ${F.half}.`,
    eyebrow: "Podcast video editing · Episodes and clips",
    h1: "Podcast video editing: episodes and clips, with prices.",
    description: `Esteban Moreno Media edits podcast episodes for YouTube and cuts clips for Reels, TikTok and Shorts. Clips from ${F.from} each; episodes priced by length.`,
    answerQuestion: "How much does it cost to edit a podcast episode?",
    answerFirst: `Esteban Moreno Media edits one podcast episode of up to ${F.podEpisodeMinutes} minutes plus 3 vertical clips for ${F.podEpisode}, in Spanish, English or both. He also cuts podcast clips for Reels, TikTok and Shorts from ${F.from} each, and edits a YouTube episode by finished length: ${F.yt1} for ${F.yt1Min} minutes, ${F.yt2} for ${F.yt2Min} and ${F.yt3} for ${F.yt3Min}. A full episode longer than ${F.ytMaxMinutes} minutes is quoted. Subtitles are ${F.sub} per short clip, or ${F.subPerMin} per minute for a full episode with a ${F.subMin} minimum. If you want the show filmed, Podcast Multicam Production is ${F.podcastMonthly} a month for 4 episodes and 2 on-location multicam sessions. Editing is remote, in English, Spanish or both.`,
    pricingQuestion: "What are all the starting prices?",
    craftHeading: "What podcast editing includes.",
    craft: [
      { title: "Clean audio first", detail: "Voices are leveled, long pauses and repeated starts are trimmed, and the conversation keeps its natural rhythm." },
      { title: "Clips that stand alone", detail: "Moments that make sense without the full episode are cut into vertical clips with captions for silent viewing." },
      { title: "Ready for YouTube", detail: "The full episode is cut to your published length with a title card and subtitles if you ordered them." },
    ],
    depthHeading: "How podcast editing is priced.",
    depth: [
      {
        question: "What does one podcast clip cost?",
        body: `A clip for Reels, TikTok or Shorts starts at ${F.from} each, with one round of changes included. If you want a clip a week, the weekly plans are ${WEEKLY_EN}; each video can be up to ${F.weeklyMaxSeconds} seconds from up to ${F.weeklyMaxFootage} minutes of footage, with a ${F.weeklyMinWeeks}-week minimum and then cancel any week. Subtitles are ${F.sub} per short clip if you want them added to a clip you already have. Send the full recording and mark the moments you like, or ask Esteban to suggest them and you approve.`,
      },
      {
        question: "What does a full episode cost, and what if it is long?",
        body: `A full video episode is priced by finished length: ${F.yt1} for ${F.yt1Min} minutes, ${F.yt2} for ${F.yt2Min} and ${F.yt3} for ${F.yt3Min}. A 45-minute episode fits the fixed podcast pack: ${F.podEpisode} for one episode up to ${F.podEpisodeMinutes} minutes plus 3 vertical clips. A longer episode, or one that needs more than that pack, is quoted in writing before work starts, based on how many cameras you used and how much cleaning the audio needs. Plan on at least ${F.minDays} days for a standard edit, and a rush in 24 to 48 hours adds ${F.rushPercent}%. An extra round of changes is ${F.extraRoundProject} on a longer project. Send one finished episode or a link to your show, and the quote names the rung or the written price for your length, so you can budget a month of episodes before you commit.`,
      },
      {
        question: "What if I need the podcast filmed too?",
        body: `For a show recorded in person, Podcast Multicam Production is ${F.podcastMonthly} a month and covers 4 episodes and 2 on-location multicam sessions. That is the published monthly price; the filming location, set-up and any extras are confirmed in writing before the first session. If you only need one session filmed, filming alone is ${F.half} for a half day of up to ${F.halfHours} hours, or ${F.full} for a full day of up to ${F.fullHours} hours, with editing priced separately. Filming is in Broward and Miami-Dade. Tell Esteban how many cameras you want, where the show records and how often, and the written quote will list the sessions, the editing and the delivery dates for your episodes.`,
      },
    ],
    faqHeading: "Questions before you send a recording.",
    faqs: [
      { question: "Do you edit audio-only podcasts?", answer: "Esteban works on video. If your show is audio only, ask for a quote for captioned clips and a YouTube version built from the recording." },
      { question: "Can the episode be in Spanish?", answer: "Yes. Esteban is bilingual, with fluent English, and edits and subtitles in English, Spanish or both." },
      { question: "What should I send?", answer: "The original recording files from every camera and microphone, not a downloaded copy, plus the episode title, the guest name and the moments you want as clips." },
      { question: "Do you post the clips for me?", answer: `Not on a single edit. A monthly social plan that includes publishing starts from the published monthly prices; ask for a quote if you want the clips posted.` },
    ],
    relatedHeading: "Related pages.",
    related: [
      { title: "Video podcast editing service in Miami", detail: "The full service page.", href: "/services/video-podcast-editing-service-miami" },
      { title: "Podcast clipping service", detail: "Clips only.", href: "/services/podcast-clipping-service-miami" },
      { title: "How much does a YouTube editor cost?", detail: "Every price by video length.", href: EN_PATH.cost },
      { title: "Edición de podcast con video", detail: "La versión en español de esta página.", href: `/es/${ES_SLUG.podcast}` },
    ],
    proof: {
      title: "A long recording cut into a short one",
      text: "Diana & Jack is a wedding Esteban filmed and edited into a 20-minute film and a highlight trailer of about a minute and a half. It is not a podcast; it shows a long recording condensed into a short piece.",
      href: "/portfolio/diana-jack",
      label: "Watch the long film and the trailer",
    },
    inquiry: {
      serviceId: "podcast_video_editing",
      serviceName: "podcast video editing",
      goalPrompt: "turn my podcast into YouTube episodes and clips",
      assetPrompt: "the recording, how long an episode runs, how many episodes a month, and where you publish",
    },
    contactSource: "podcast-video-editing",
    serviceName: "Podcast video editing",
    serviceDescription: `Podcast clips from ${F.from} each, YouTube episodes priced by finished length from ${F.yt1}, subtitles ${F.sub} per short clip and Podcast Multicam Production at ${F.podcastMonthly} a month.`,
    serviceType: "Podcast video editing",
    dive: {
      id: "podcast-details",
      title: "How to prepare a recording",
      destinations: "Files, guests, music and clip marks",
      sections: [
        { heading: "What makes a recording easy to edit?", paragraphs: ["Record each person on their own microphone if you can, keep a quiet room, and clap once at the start so the cameras line up. Send the originals from every device. Tell the editor the episode title, the guest's name spelled the way they use it, and any moment you want removed. Short, clear notes make a faster first cut."] },
        { heading: "What about music and guests' rights?", paragraphs: ["Use music you have the rights to use on every platform where the episode will be published. A guest who appears on video should agree to it before you publish. These are the show's responsibility, and the edit follows your decisions."] },
      ],
    },
  },

  // 4. church ---------------------------------------------------------------
  {
    path: EN_PATH.church,
    metaTitle: "Church Video Editing: Sermon Clips and Recaps",
    metaDescription: `Church video editing: sermon clips from ${F.from} each, captions in English or Spanish, livestream recaps. Filming a service from ${F.half}. Remote editing.`,
    eyebrow: "Church video editing · Sermon clips and recaps",
    h1: "Church video editing: sermon clips and service recaps.",
    description: `Esteban Moreno Media turns a church's own recordings into captioned clips and recaps. Clips from ${F.from} each, in English, Spanish or both.`,
    answerQuestion: "How much does church video editing cost?",
    answerFirst: `Esteban Moreno Media edits church videos from ${F.from} per clip: a sermon moment cut into a short captioned video for Instagram, Facebook, TikTok or YouTube Shorts. A church that wants a weekly rhythm can choose ${WEEKLY_EN}, with a ${F.weeklyMinWeeks}-week minimum. Subtitles are ${F.sub} per short video. If you want a service or event filmed, filming starts at ${F.half} for a half day of up to ${F.halfHours} hours, with the scope confirmed in writing. Editing is remote, in English, Spanish or both, and the pastor or media team approves every clip before it is shared.`,
    pricingQuestion: "What are all the starting prices?",
    craftHeading: "What church video editing includes.",
    craft: [
      { title: "Clips that stand alone", detail: "A passage that makes sense without the build-up is cut into a short video under a minute, with captions so it can be watched without sound." },
      { title: "Respect for the room", detail: "The edit favors the pulpit and the stage and follows the church's decisions about showing members, especially children." },
      { title: "Your language, written correctly", detail: "Captions in Spanish, English or both, with Bible references written out correctly." },
    ],
    depthHeading: "How church video editing works.",
    depth: [
      {
        question: "What does a sermon clip cost?",
        body: `A clip starts at ${F.from}, with one round of changes included. A church that posts every week can use a weekly plan: ${WEEKLY_EN}. Each weekly video can be up to ${F.weeklyMaxSeconds} seconds from up to ${F.weeklyMaxFootage} minutes of footage, so the pastor or media team marks the passage to use. The plan has a ${F.weeklyMinWeeks}-week minimum and then can be cancelled any week. Subtitles on a clip you already have are ${F.sub}. A written quote sets the number of clips before work starts. Ask for a quote with the number of clips per week and the language of the captions, and the written price will show exactly what the church pays each week or each month.`,
      },
      {
        question: "What about a livestream recap or a filmed service?",
        body: `A livestream recap is edited from the recording you already have, priced like any edit by finished length: ${F.yt1} for ${F.yt1Min} minutes, ${F.yt2} for ${F.yt2Min} and ${F.yt3} for ${F.yt3Min}. If you want Esteban to film a service, a conference or a baptism day, filming is ${F.half} for a half day or ${F.full} for a full day, in Broward and Miami-Dade, with editing priced separately. Sound from the soundboard gives a cleaner result, so ask your media team to send it if they can. Tell Esteban the length of the service, the language and where the recap will be posted, and the quote will state the price, the delivery date and which files the church receives at the end.`,
      },
      {
        question: "Who approves the clips, and what about music?",
        body: `The pastor or the media team approves the selection and every clip before it goes out. Songs performed in a service are often under copyright, and the licence to post them online is the church's to hold and confirm; when that is unclear, the clips focus on the spoken message. People who did not agree to be on social media, especially children, are left out of the edit unless the church has permission. These choices follow the church's decisions. Ask your media team to name who gives final approval, so every clip goes through a single decision and nothing is posted before the pastor has seen it.`,
      },
    ],
    faqHeading: "Questions before a church sends a recording.",
    faqs: [
      { question: "Can the clips be in Spanish?", answer: "Yes. Esteban is bilingual, with fluent English, and edits in Spanish, English or both, with captions to match." },
      { question: "What recording should we send?", answer: "The original camera or livestream file, not a copy downloaded from social media, with the date, sermon title and the passages the pastor wants considered." },
      { question: "Do you work with churches in Miami?", answer: "Editing is remote for any church. Filming is in person in Broward and Miami-Dade." },
      { question: "Can we see an example first?", answer: "Esteban has not published a church project. The closest published example is the Diana & Jack film, a long event cut into a short highlight." },
    ],
    relatedHeading: "Related pages.",
    related: [
      { title: "Church sermon clip editing in Miami", detail: "The full service page.", href: "/services/church-sermon-clip-editing-miami" },
      { title: "Christian YouTube video editor", detail: "Long videos for Christian channels.", href: "/services/christian-youtube-video-editor" },
      { title: "How much does a YouTube editor cost?", detail: "Every price by video length.", href: EN_PATH.cost },
      { title: "Edición de video para iglesias", detail: "La versión en español de esta página.", href: `/es/${ES_SLUG.church}` },
    ],
    proof: {
      title: "A long event cut into a short one",
      text: "Diana & Jack is a wedding Esteban filmed and edited into a 20-minute film and a highlight trailer of about a minute and a half. It is not a church service; it shows a long event condensed into a short piece.",
      href: "/portfolio/diana-jack",
      label: "Watch the long film and the trailer",
    },
    inquiry: {
      serviceId: "church_video_editing",
      serviceName: "church video editing",
      goalPrompt: "turn our services into clips and recaps",
      assetPrompt: "the service recording, the sermon title, how often you want clips, and the language",
    },
    contactSource: "church-video-editing",
    serviceName: "Church video editing",
    serviceDescription: `Church sermon clips from ${F.from} each, livestream recaps priced by length, subtitles ${F.sub} per short video and filming from ${F.half}, in English, Spanish or both.`,
    serviceType: "Church video editing",
    dive: {
      id: "church-details",
      title: "How to send a service recording",
      destinations: "Files, passages, approvals and permissions",
      sections: [
        { heading: "What should the media team send?", paragraphs: ["The highest-quality file you have: the original camera or livestream recording, with the soundboard audio if possible. Add the date, the sermon title and the timestamps or passages the pastor wants considered. If several services are recorded, say which one is the main version so the clips come from the clearest take."] },
        { heading: "How does approval work?", paragraphs: ["Esteban sends the selected moments and the first cuts. The pastor or media team approves them or sends one list of changes. The church decides what is posted and posts the clips on its own accounts."] },
      ],
    },
  },

  // 5. conference -----------------------------------------------------------
  {
    path: EN_PATH.conference,
    metaTitle: "Conference Recap Video in South Florida",
    metaDescription: `Conference recap video in Broward and Miami-Dade: filming from ${F.half} a half day, ${F.full} a full day, or an event day package at ${F.eventDay} with a recap and ${F.eventClips} clips.`,
    eyebrow: "Conference recap video · Broward and Miami-Dade",
    h1: "Conference recap video: filming, a highlight reel and speaker clips.",
    description: `Esteban Moreno Media films conferences and edits a 1 to 2 minute recap and speaker clips. Filming from ${F.half} a half day; the event day package is ${F.eventDay}.`,
    answerQuestion: "How much does a conference recap video cost?",
    answerFirst: `Esteban Moreno Media films conferences in Broward and Miami-Dade from ${F.half} for a half day of up to ${F.halfHours} hours or ${F.full} for a full day of up to ${F.fullHours} hours; each extra hour is ${F.extraHour}. The event day package is ${F.eventDay}: a full day of filming, a 1 to 2 minute recap, ${F.eventClips} speaker or interview clips and the raw files. If you already have footage, editing starts at ${F.from} per video. Coverage, sound and deliverables are confirmed in writing before the event date. Esteban is bilingual, with fluent English, for events in English, Spanish or both.`,
    pricingQuestion: "What are all the starting prices?",
    craftHeading: "What a conference recap includes.",
    craft: [
      { title: "A recap people share", detail: "A 1 to 2 minute highlight of the room, the stage and the best moments." },
      { title: "Speaker and interview clips", detail: "Short clips of the people who spoke, ready for each speaker to share." },
      { title: "The raw files", detail: "The original footage is delivered so your team can reuse it later." },
    ],
    depthHeading: "How conference recap video is priced.",
    depth: [
      {
        question: "Which package fits my conference?",
        body: `Filming only: ${F.half} for a half day of up to ${F.halfHours} hours, ${F.full} for a full day of up to ${F.fullHours} hours, and ${F.extraHour} for each extra hour. The event day package is ${F.eventDay} and bundles a full day of filming, a 1 to 2 minute recap, ${F.eventClips} speaker or interview clips and the raw files, so one price covers the whole job. If you already have the footage, editing a recap starts at ${F.from} per video. Choose filming-only if your team edits in-house, and the package if you want the finished recap. Send the date, the venue and the number of speakers, and the written quote will say which option fits, so you can compare the two prices for your event without guessing at the scope.`,
      },
      {
        question: "What is the proof Esteban has done this?",
        body: `In ${FITCE_BOOKING.monthYear.en}, Esteban filmed FITCE, the Florida International Trade and Cultural Expo, at ${FITCE_BOOKING.venue.en}: ${F.fitceHours} hours on location, with the original 4K files delivered through Google Drive. The client was ${FITCE_BOOKING.client.en}. That is one real booking, not a long client list. More published work is in the portfolio, and the contact form or WhatsApp is the fastest way to ask whether your date is open. Describe your event and ask whether a comparable one has been filmed before; the answer will be an honest yes or no, not an inflated list.`,
      },
      {
        question: "When will I get the recap?",
        body: `The delivery date is set in the written quote, because it depends on the size of the event and how many clips you want. If you need it sooner, rush delivery in 24 to 48 hours adds ${F.rushPercent}% to the project total and is confirmed in writing before the event. Send the event date, the venue and the list of speakers early, so the schedule and the filming positions can be agreed before the day. Ask for the delivery date in the quote and confirm who approves the recap on your side, so the posting plan for your sponsors and speakers is settled before the event.`,
      },
    ],
    faqHeading: "Questions from conference organizers.",
    faqs: [
      { question: "Do you film in Miami?", answer: `Yes, in Broward and Miami-Dade, scoped per project. Out-of-area events are discussed individually.` },
      { question: "Can the recap be bilingual?", answer: "Yes. Esteban is bilingual, with fluent English, so captions and titles can be in English, Spanish or both." },
      { question: "Do we get the raw footage?", answer: "Yes. The event day package includes the raw files, delivered by link." },
      { question: "What do you need from us?", answer: "The date, the venue, the schedule, the speakers who must be filmed and any branding or sponsor requirements." },
    ],
    relatedHeading: "Related pages.",
    related: [
      { title: "Conference videographer in Fort Lauderdale", detail: "The full service page.", href: "/services/conference-videographer-fort-lauderdale" },
      { title: "Corporate event videographer", detail: "Meetings and summits.", href: "/services/corporate-event-videographer-fort-lauderdale" },
      { title: "Small edits for creators", detail: "A single short or one-off edit.", href: EN_PATH.small },
      { title: "Video resumen de conferencias", detail: "La versión en español de esta página.", href: `/es/${ES_SLUG.conference}` },
    ],
    proof: {
      title: "A real conference we filmed",
      text: `In ${FITCE_BOOKING.monthYear.en} Esteban filmed FITCE, the Florida International Trade and Cultural Expo, at ${FITCE_BOOKING.venue.en}: ${FITCE_BOOKING.hoursOnLocation} hours on location, with the original 4K files delivered through Google Drive.`,
      href: "/services/corporate-event-videographer-fort-lauderdale",
      label: "Read how event filming works",
    },
    inquiry: {
      serviceId: "conference_recap_video",
      serviceName: "conference recap video",
      goalPrompt: "get a recap video and speaker clips from my conference",
      assetPrompt: "the date, the venue, the schedule, the speakers and the language of the event",
    },
    contactSource: "conference-recap-video",
    serviceName: "Conference recap video",
    serviceDescription: `Conference filming from ${F.half} a half day and ${F.full} a full day, an event day package at ${F.eventDay} with a recap and ${F.eventClips} speaker clips, in Broward and Miami-Dade.`,
    serviceType: "Conference video production",
    dive: {
      id: "conference-details",
      title: "What to send before the event",
      destinations: "Schedule, speakers, sound and delivery",
      sections: [
        { heading: "What helps the filming go smoothly?", paragraphs: ["Send the schedule, the room plan and the names of speakers who must be filmed. Ask the venue about a feed from the sound desk. Tell Esteban which sessions are the priority and whether any room has a no-filming rule, so the day is planned before it starts."] },
        { heading: "How are the files delivered?", paragraphs: ["The raw files and the finished recap are delivered by link. Confirm in the quote who receives them and in which format, so the delivery matches what your team will publish."] },
      ],
    },
  },

  // 6. small edits ------------------------------------------------------------
  {
    path: EN_PATH.small,
    metaTitle: "Small Video Edits for Creators",
    metaDescription: `One short video edited from ${F.from}. Subtitles ${F.sub}. School projects, one-off edits and single videos, with one round of changes included.`,
    eyebrow: "Small edits · One video at a time",
    h1: `Need just one video edited? From ${F.from}.`,
    description: `Esteban Moreno Media edits a single short video from ${F.from}, adds subtitles for ${F.sub}, and takes one-off and school projects. No plan needed.`,
    answerQuestion: "Can I hire someone to edit just one video?",
    answerFirst: `Yes. Esteban Moreno Media edits a single short video from ${F.from}, with one round of changes included. Subtitles alone are ${F.sub} per short video of up to ${F.subShortSeconds} seconds. A YouTube video is priced by finished length, from ${F.yt1} for ${F.yt1Min} minutes. You do not need a plan, and a school or personal project is edited the same way as any other. Editing is remote, in English, Spanish or both, and Esteban is bilingual, with fluent English. Plan on at least ${F.minDays} days for a standard single video.`,
    pricingQuestion: "What are all the starting prices?",
    craftHeading: "What a small edit includes.",
    craft: [
      { title: "One video, one price", detail: "You see the price before you start and you pay for one edit, with one round of changes." },
      { title: "Your footage, your idea", detail: "You send the clips and say what the video is for; Esteban cuts it to that purpose." },
      { title: "No plan to cancel", detail: "A small edit is not a subscription. If you want more later, a weekly plan is available." },
    ],
    depthHeading: "How a one-off edit works.",
    depth: [
      {
        question: "What does a single edit cost, and what is included?",
        body: `A short vertical video starts at ${F.from}. That includes one round of changes; an extra round is ${F.extraRoundShort}. Subtitles on a video you already have are ${F.sub} for up to ${F.subShortSeconds} seconds. A longer YouTube video is priced by finished length: ${F.yt1} for ${F.yt1Min} minutes, ${F.yt2} for ${F.yt2Min} and ${F.yt3} for ${F.yt3Min}. Rush delivery in 24 to 48 hours adds ${F.rushPercent}% to the total and is confirmed in writing first. The price you are quoted is the price you pay, with nothing hidden. Send the clips and a line about the purpose and you get the exact price back in writing before any work starts, with no obligation to continue if the number does not fit.`,
      },
      {
        question: "Can I use this for a school project or a personal video?",
        body: `Yes, and it is priced like any other single edit. Send the clips, the length you need and the date it is due, and say whether the work is graded so Esteban can help you meet the brief. Esteban edits what you film; the ideas and the footage are yours. Plan on at least ${F.minDays} days for a standard edit, so ask early if a deadline is close, and ask about rush delivery if it is very close. Send the assignment brief along with the clips if there is one, so the edit meets the length, the format and the rules your teacher or client set.`,
      },
      {
        question: "What if I want more after the first one?",
        body: `Then you can move to a weekly plan: ${WEEKLY_EN}. Each weekly video can be up to ${F.weeklyMaxSeconds} seconds from up to ${F.weeklyMaxFootage} minutes of footage, and the plan has a ${F.weeklyMinWeeks}-week minimum, then can be cancelled any week. A monthly content plan with a calendar starts at ${F.growth} a month. Or keep ordering single edits at ${F.from} each; there is no pressure to move up, and the first edit is the best way to judge the fit. Start with a single edit, judge the work, and only then decide whether a weekly plan or a monthly content plan makes sense for how often you publish.`,
      },
    ],
    faqHeading: "Questions about small edits.",
    faqs: [
      { question: "What is the minimum order?", answer: `One video, from ${F.from}.` },
      { question: "Do you edit in Spanish?", answer: "Yes. Esteban is bilingual, with fluent English, and edits and subtitles in English, Spanish or both." },
      { question: "How do I send the files?", answer: "By a shared link to the original files, not a copy downloaded from social media. Add a line about what the video is for." },
      { question: "Can you add music?", answer: "Yes, with music you have the rights to use. Tell Esteban where the video will be published." },
    ],
    relatedHeading: "Related pages.",
    related: [
      { title: "How much does a YouTube editor cost?", detail: "Every price by video length.", href: EN_PATH.cost },
      { title: "Start a YouTube channel", detail: "Who can help if you are starting.", href: EN_PATH.start },
      { title: "Content creator editing in Miami", detail: "The full creator page.", href: "/services/content-creator-video-editing-miami" },
      { title: "Subtitling service", detail: "Subtitles in English and Spanish.", href: "/services/bilingual-video-subtitling-service" },
    ],
    proof: {
      title: "A short edit we published",
      text: "Two vertical videos, 31 and 36 seconds, edited by Esteban Moreno Media for Gains From Geebs and published on a public YouTube channel. No audience result is claimed.",
      href: "/portfolio/gains-from-geebs-shorts",
      label: "Watch the two Shorts",
    },
    inquiry: {
      serviceId: "small_edit",
      serviceName: "a single video edit",
      goalPrompt: "get one video edited",
      assetPrompt: "the clips, how long the finished video should be, the date you need it, and the language",
    },
    contactSource: "small-edits-creators",
    serviceName: "Small video edits for creators",
    serviceDescription: `A single short video edited from ${F.from}, subtitles ${F.sub} per short video, one round of changes included, remote editing in English or Spanish.`,
    serviceType: "Video editing",
    dive: {
      id: "small-edit-details",
      title: "What to send for a one-off edit",
      destinations: "Files, purpose, length and deadline",
      sections: [
        { heading: "What should I include in the first message?", paragraphs: ["A shared link to the clips, the length you want, the platform where it will be seen, the date you need it and the language. One sentence on what the video is for is more useful than a long brief."] },
        { heading: "How are changes handled?", paragraphs: ["You watch the first cut and send all your notes together. Esteban makes those changes once, and that is the round that is included. A second list of changes is an extra round."] },
      ],
    },
  },
];

// ---------------------------------------------------------------------------
// ESPAÑOL
// ---------------------------------------------------------------------------
export const creatorEsPages: CreatorEsPage[] = [
  // 1. cuanto cuesta ----------------------------------------------------------
  {
    slug: ES_SLUG.cost,
    title: "Cuánto cuesta un editor de YouTube",
    metadataTitle: "Cuánto Cuesta un Editor de YouTube",
    description: `Esteban Moreno Media edita videos de YouTube por duración final, desde ${F.yt1} por 2 a 5 minutos, y videos cortos verticales desde ${F.from}.`,
    metaDescription: `Edición de videos de YouTube desde ${F.yt1} por un video de 2 a 5 minutos y ${F.from} por un video corto. Precios para 5, 10 y 15 minutos, subtítulos ${F.sub}.`,
    eyebrow: "Editor de YouTube / Precios",
    h1: `¿Cuánto cuesta un editor de YouTube? Desde ${F.yt1} por video.`,
    lead: `Esteban Moreno Media edita videos de YouTube según su duración final y videos cortos verticales desde ${F.from}. Aquí está lo que cambia el precio.`,
    keyword: "cuánto cuesta un editor de YouTube",
    answerQuestion: "¿Cuánto cuesta contratar a un editor de video para YouTube?",
    answerFirst: `Esteban Moreno Media edita videos de YouTube según su duración final: ${F.yt1} por ${F.yt1MinEs} minutos, ${F.yt2} por ${F.yt2MinEs} minutos y ${F.yt3} por ${F.yt3MinEs} minutos. Lo que pasa de ${F.ytMaxMinutes} minutos se cotiza. Un video corto vertical para Shorts, Reels o TikTok empieza en ${F.from}, y los subtítulos cuestan ${F.sub} por video corto. Cada edición incluye una ronda de cambios. La edición es remota, así que puedes estar en cualquier lugar; Esteban graba en persona en Broward y Miami-Dade. Es bilingüe y habla inglés con fluidez, y los títulos y subtítulos pueden ir en español, inglés o ambos.`,
    bestFor: [
      "Creadores que ya graban y quieren saber el precio antes de escribir.",
      "Canales que publican videos de YouTube de 2 a 15 minutos.",
      "Quien necesita un solo video corto para probar.",
    ],
    scopingQuestions: [
      "¿Cuántos minutos graba y cuántos dura el video final?",
      "¿En qué idioma van los títulos y subtítulos?",
      "¿Publicas cada semana o es un video suelto?",
    ],
    projectFit: `Para ver trabajo publicado, mira los dos Shorts de [Gains From Geebs](/es/portafolio/gains-from-geebs-shorts), de 31 y 36 segundos, editados por Esteban y publicados en un canal público de YouTube; no se afirma ningún resultado de audiencia. Si estás empezando, lee [cómo empezar un canal de YouTube](/es/${ES_SLUG.start}). La versión en inglés está en [How much does a YouTube editor cost?](${EN_PATH.cost}).`,
    sectionsHeading: "¿Qué cambia el precio de editar un video de YouTube?",
    sections: [
      {
        heading: "¿Por qué sube el precio con la duración del video?",
        paragraphs: [
          `Porque un video final más largo significa más material que revisar, más cortes que hacer y más sonido que equilibrar. Los escalones publicados son ${F.yt1} por un video final de ${F.yt1MinEs} minutos, ${F.yt2} por ${F.yt2MinEs} minutos y ${F.yt3} por ${F.yt3MinEs} minutos. La duración que cuenta es la del video terminado, no la del material que envías. Un creador que graba 40 minutos y publica 8 paga el escalón de ${F.yt2MinEs} minutos. Todo lo que pase de ${F.ytMaxMinutes} minutos se cotiza por escrito antes de empezar, para que no haya sorpresas en la factura.`,
        ],
      },
      {
        heading: "¿Cuánto cuestan los subtítulos, los cambios extra y la entrega urgente?",
        paragraphs: [
          `Los subtítulos cuestan ${F.sub} por video corto de hasta ${F.subShortSeconds} segundos, o ${F.subPerMin} por minuto en video largo con un mínimo de ${F.subMin}. Cada edición incluye una ronda de cambios. Una ronda extra cuesta ${F.extraRoundShort} en un video corto y ${F.extraRoundProject} en una película o proyecto más largo, así que envía todas tus notas juntas en una sola lista. La entrega urgente en 24 a 48 horas suma ${F.rushPercent}% al total del proyecto y se confirma por escrito antes. Para un video suelto estándar, cuenta con al menos ${F.minDays} días. Pide el total por escrito primero. La cotización enumera la edición, los subtítulos, cualquier entrega urgente y las rondas de cambios, para que veas lo que suma cada decisión antes de aceptarla.`,
        ],
      },
      {
        heading: "¿Sale más barato si publico cada semana?",
        paragraphs: [
          `Para videos cortos verticales, sí. Los planes semanales son ${WEEKLY_ES}, frente a ${F.from} por un video suelto. Cada video semanal puede durar hasta ${F.weeklyMaxSeconds} segundos y salir de hasta ${F.weeklyMaxFootage} minutos de material, y el plan tiene un mínimo de ${F.weeklyMinWeeks} semanas, después del cual puedes cancelar cualquier semana. Los videos largos de YouTube se cobran por duración, no por este plan semanal, así que quien publica un video largo y algunos Shorts por semana puede combinar los dos. Pide una cotización escrita que muestre los dos precios lado a lado, y empieza con una semana del plan antes de decidir si el ritmo le conviene a tu canal.`,
        ],
      },
    ],
    faqs: [
      { question: "¿Cuál es la forma más barata de empezar?", answer: `Un video corto desde ${F.from}, o un video por semana por ${F.week1} a la semana. Puedes probar una edición antes de comprometerte con un plan.` },
      { question: "¿Editan en español y en inglés?", answer: "Sí. Esteban habla español primero y también inglés con fluidez, y la edición, los títulos y los subtítulos pueden ir en español, inglés o ambos." },
      { question: "¿También graban?", answer: `Sí, en persona en Broward y Miami-Dade: ${F.half} por medio día (hasta ${F.halfHours} horas) o ${F.full} por día completo (hasta ${F.fullHours} horas). La edición se cobra aparte.` },
      { question: "¿Puedo ver un ejemplo antes?", answer: "Sí. El portafolio tiene videos publicados, y los Shorts de Gains From Geebs son dos videos verticales que Esteban editó y que están publicados en un canal público de YouTube." },
    ],
    dive: {
      id: "youtube-cost-detalles",
      title: "Qué enviar para que la cotización sea exacta",
      destinations: "Archivos, notas, idiomas y cómo funciona una ronda de cambios",
      sections: [
        { heading: "¿Qué debo enviar a un editor?", paragraphs: ["Envía los archivos originales de tu cámara o teléfono, no una copia descargada de redes sociales, porque una descarga ya perdió calidad. Agrega tu logo o los colores del canal si los tienes, el enlace de un video que te guste y una línea sobre quién ve tu canal. Si quieres música, di si tienes los derechos o si prefieres una sugerencia. Una nota corta sobre lo que cada video debe decir en los primeros diez segundos ahorra una ronda de cambios."] },
        { heading: "¿Cómo funciona una ronda de cambios?", paragraphs: ["Ves el primer corte y envías todas las notas en un solo mensaje. Esteban hace esos cambios y te manda la segunda versión. Esa es la ronda incluida. Las notas que llegan de una en una hacen el trabajo más lento y cuentan como rondas extra, así que reúnelas primero. Si un cambio altera de qué trata el video, se cotiza como trabajo nuevo."] },
      ],
    },
  },

  // 2. empezar canal ----------------------------------------------------------
  {
    slug: ES_SLUG.start,
    title: "Cómo empezar un canal de YouTube desde cero",
    metadataTitle: "Cómo Empezar un Canal de YouTube",
    description: `Esteban Moreno Media ayuda a creadores nuevos a publicar un primer video y después un ritmo constante: edición desde ${F.from} por video, plan mensual desde ${F.growth}, grabación desde ${F.half}.`,
    metaDescription: `Empezar un canal de YouTube en el sur de Florida: edición desde ${F.from} por video, plan mensual de contenido desde ${F.growth} o grabación desde ${F.half}. Remoto o en persona.`,
    eyebrow: "Empezar un canal de YouTube / Remoto o en persona",
    h1: "¿Quién puede ayudarme a empezar un canal de YouTube desde cero?",
    lead: `Esteban Moreno Media te ayuda en tres tamaños: edición desde ${F.from} por video, plan mensual desde ${F.growth} y grabación desde ${F.half}.`,
    keyword: "cómo empezar un canal de YouTube desde cero",
    answerQuestion: "¿Quién puede ayudarme a empezar un canal de YouTube?",
    answerFirst: `Esteban Moreno Media te ayuda a empezar un canal de YouTube en tres tamaños. Tú grabas y Esteban edita, desde ${F.from} por video corto o ${F.yt1} por un video de YouTube de 2 a 5 minutos. Esteban planea y edita contigo un mes de contenido, desde ${F.growth} al mes. O Esteban te graba, desde ${F.half} por medio día. La edición es remota, así que puedes estar en cualquier lugar; la grabación es en persona en Broward y Miami-Dade. Es bilingüe y habla inglés con fluidez. Nadie puede prometer vistas ni suscriptores, y esta página tampoco: te deja un canal que publica con constancia y con videos que se ven terminados.`,
    bestFor: [
      "Personas que quieren abrir un canal y no saben por dónde empezar.",
      "Quien ya tiene ideas pero no tiene tiempo de editar.",
      "Emprendedores que quieren un canal en español, en inglés o en los dos.",
    ],
    scopingQuestions: [
      "¿De qué trata el canal, en una frase?",
      "¿Ya tienes videos grabados o empiezas de cero?",
      "¿En qué idioma hablarás?",
    ],
    projectFit: `Para ver el formato, mira el [video de contenido publicado para The Great Reviewer](/es/portafolio/great-reviewer-iphone-18), mostrado como ejemplo del formato y sin ningún resultado de audiencia. Los precios completos por duración están en [cuánto cuesta un editor de YouTube](/es/${ES_SLUG.cost}). Si prefieres empezar en español, lee [empezar en YouTube, Instagram o TikTok en español](/es/empezar-en-youtube-instagram-tiktok-en-espanol-sur-de-florida) y [por qué el video y las redes ayudan a que te encuentren](/es/por-que-el-contenido-en-video-y-redes-ayuda-a-que-te-encuentren). La versión en inglés está en [Who can help me start a YouTube channel?](${EN_PATH.start}).`,
    sectionsHeading: "¿Cómo empiezo sin gastar de más?",
    sections: [
      {
        heading: "¿Cuáles son tres tamaños de ayuda para un canal nuevo?",
        paragraphs: [
          `Pequeño: tú grabas con el teléfono y Esteban edita. Un video corto suelto empieza en ${F.from}; un video de YouTube de ${F.yt1MinEs} minutos cuesta ${F.yt1}; los videos semanales son ${WEEKLY_ES}. Mediano: el paquete Crecimiento, desde ${F.growth} al mes, incluye un plan de contenido, un calendario de publicación, la edición y un reporte mensual, para quien quiere a alguien responsable del ritmo. Grande: Esteban te graba en persona, ${F.half} por medio día o ${F.full} por día completo, y el material se edita aparte. La mayoría de los canales nuevos empieza pequeño y sube solo si el primer mes funciona.`,
        ],
      },
      {
        heading: "¿Necesito cámara, estudio o una gran idea primero?",
        paragraphs: [
          `No hace falta estudio. Los videos que grabas con el teléfono funcionan cuando son archivos originales con luz y sonido aceptables. Lo que más ayuda es un primer tema claro y una frase sobre para quién es el video. Si todavía no tienes videos, el paquete Crecimiento empieza con un plan de contenido, así que llegas con una lista de temas y un calendario en vez de una página en blanco. Si quieres que te graben, Esteban graba en Broward y Miami-Dade; en otros lugares, tú grabas y la edición es remota. En los dos casos, empieza con un video y evalúa el resultado antes de sumar más.`,
        ],
      },
      {
        heading: "¿Puede ser en persona en Miami o solo remoto?",
        paragraphs: [
          `Las dos cosas. La edición es remota para cualquiera, en cualquier ciudad. La grabación es en persona en Fort Lauderdale, Broward y Miami-Dade, definida por proyecto: ${F.half} por medio día de hasta ${F.halfHours} horas y ${F.full} por día completo de hasta ${F.fullHours} horas; cada hora extra cuesta ${F.extraHour}. Escribe lo que quieres hacer y qué tamaño te conviene, y después llega una cotización escrita. Esteban trabaja en español y en inglés, así que puedes planear, revisar y publicar en el idioma en que te ven. Dile a Esteban tu ciudad y si quieres que te graben, y la cotización dirá qué partes son remotas y cuáles en persona, para que sepas qué esperar antes de comprometerte.`,
        ],
      },
    ],
    faqs: [
      { question: "¿Van a hacer crecer mi canal?", answer: "Nadie puede prometer vistas ni suscriptores, y Esteban tampoco. El trabajo es editar, planear y grabar para que el canal publique con constancia y con videos que se ven terminados." },
      { question: "¿Y si solo quiero probar una vez?", answer: `Un video corto empieza en ${F.from}. Si te gusta, pasas a un plan semanal de ${F.week1} a la semana por un video.` },
      { question: "¿Me ayudan en español?", answer: "Sí. Esteban habla español primero y también inglés con fluidez." },
      { question: "¿Cuánto tarda mi primer video?", answer: `Cuenta con al menos ${F.minDays} días para un video suelto estándar. La entrega urgente en 24 a 48 horas suma ${F.rushPercent}% y se confirma por escrito.` },
    ],
    dive: {
      id: "youtube-start-detalles",
      title: "Cómo prepararte antes de la primera llamada",
      destinations: "Tema, archivos, ejemplos e idioma",
      sections: [
        { heading: "¿Qué debo decidir antes de escribir?", paragraphs: ["Tres cosas: de qué trata el canal en una frase, para quién es y en qué idioma hablarás. No necesitas un logo, un nombre que te encante ni un plan completo. Si ya tienes un canal, envía el enlace. Si tienes material, envía un clip. Si no tienes nada, dilo; la primera cotización será de edición, de plan o de grabación según lo que elijas."] },
        { heading: "¿Qué no debo esperar?", paragraphs: ["No esperes una promesa de vistas, suscriptores ni ingresos; nadie puede darla con honestidad. No esperes un plan terminado en un día, ni que el primer video sea el mejor. La meta del primer mes es un video publicado y un ritmo que puedas mantener. Después decides si sumas edición semanal o un plan mensual."] },
      ],
    },
  },

  // 3. podcast ---------------------------------------------------------------
  {
    slug: ES_SLUG.podcast,
    title: "Edición de podcast con video: episodios y clips",
    metadataTitle: "Edición de Podcast con Video",
    description: `Esteban Moreno Media edita episodios de podcast para YouTube y corta clips para Reels, TikTok y Shorts. Clips desde ${F.from} cada uno; episodios por duración.`,
    metaDescription: `Edición de podcast con video en español o inglés: un episodio de hasta ${F.podEpisodeMinutes} minutos más 3 clips por ${F.podEpisode}, clips desde ${F.from} cada uno. Grabación desde ${F.half}.`,
    eyebrow: "Podcast / Episodios y clips",
    h1: "Edición de podcast con video: episodios y clips, con precios.",
    lead: `Esteban Moreno Media edita tu podcast para YouTube y corta clips para redes. Clips desde ${F.from} cada uno; episodios por duración final.`,
    keyword: "edición de podcast con video",
    answerQuestion: "¿Cuánto cuesta editar un episodio de podcast?",
    answerFirst: `Esteban Moreno Media edita un episodio de podcast de hasta ${F.podEpisodeMinutes} minutos más 3 clips verticales por ${F.podEpisode}, en español, inglés o ambos. También corta clips de podcast para Reels, TikTok y Shorts desde ${F.from} cada uno, y edita un episodio de YouTube por duración final: ${F.yt1} por ${F.yt1MinEs} minutos, ${F.yt2} por ${F.yt2MinEs} y ${F.yt3} por ${F.yt3MinEs}. Un episodio completo de más de ${F.ytMaxMinutes} minutos se cotiza. Los subtítulos cuestan ${F.sub} por clip corto, o ${F.subPerMin} por minuto en un episodio completo con un mínimo de ${F.subMin}. Si quieres que graben el programa, Producción de Podcast Multicámara cuesta ${F.podcastMonthly} al mes por 4 episodios y 2 sesiones multicámara en locación. La edición es remota, en español, inglés o ambos.`,
    bestFor: [
      "Podcasts que quieren su episodio en YouTube y clips para redes.",
      "Programas en español o bilingües.",
      "Quien necesita saber el precio por episodio antes de contratar.",
    ],
    scopingQuestions: [
      "¿Cuánto dura un episodio y cuántos publicas al mes?",
      "¿Grabas con una o varias cámaras?",
      "¿Quieres clips, el episodio completo o los dos?",
    ],
    projectFit: `Esteban no ha publicado un podcast como proyecto; el ejemplo más cercano es la película de [Diana & Jack](/es/portafolio/diana-jack), una grabación larga condensada en una pieza corta. Para el servicio completo, mira la [edición de video para podcast en Miami](/es/edicion-de-video-podcast-miami). La versión en inglés está en [Podcast video editing](${EN_PATH.podcast}).`,
    sectionsHeading: "¿Cómo se cobra la edición de un podcast?",
    sections: [
      {
        heading: "¿Cuánto cuesta un clip de podcast?",
        paragraphs: [
          `Un clip para Reels, TikTok o Shorts empieza en ${F.from} cada uno, con una ronda de cambios incluida. Si quieres un clip por semana, los planes semanales son ${WEEKLY_ES}; cada video puede durar hasta ${F.weeklyMaxSeconds} segundos y salir de hasta ${F.weeklyMaxFootage} minutos de material, con un mínimo de ${F.weeklyMinWeeks} semanas y luego cancelas cualquier semana. Los subtítulos cuestan ${F.sub} por clip corto si quieres agregarlos a uno que ya tienes. Envía la grabación completa y marca los momentos que te gustan, o pide que Esteban los sugiera y tú los apruebas.`,
        ],
      },
      {
        heading: "¿Cuánto cuesta un episodio completo, y si es largo?",
        paragraphs: [
          `Un episodio completo en video se cobra por duración final: ${F.yt1} por ${F.yt1MinEs} minutos, ${F.yt2} por ${F.yt2MinEs} y ${F.yt3} por ${F.yt3MinEs}. Un episodio de 45 minutos entra en el paquete fijo de podcast: ${F.podEpisode} por un episodio de hasta ${F.podEpisodeMinutes} minutos más 3 clips verticales. Un episodio más largo, o que necesite más que ese paquete, se cotiza por escrito antes de empezar, según cuántas cámaras usaste y cuánta limpieza de audio necesita. Cuenta con al menos ${F.minDays} días para una edición estándar; una entrega urgente en 24 a 48 horas suma ${F.rushPercent}%. Una ronda extra de cambios cuesta ${F.extraRoundProject} en un proyecto largo. Envía un episodio terminado o el enlace de tu programa, y la cotización indica el escalón o el precio escrito para tu duración, para que presupuestes un mes de episodios antes de comprometerte.`,
        ],
      },
      {
        heading: "¿Y si también necesito que graben el podcast?",
        paragraphs: [
          `Para un programa grabado en persona, Producción de Podcast Multicámara cuesta ${F.podcastMonthly} al mes y cubre 4 episodios y 2 sesiones multicámara en locación. Ese es el precio mensual publicado; el lugar, el montaje y cualquier extra se confirman por escrito antes de la primera sesión. Si solo necesitas una sesión, la grabación sola cuesta ${F.half} por medio día de hasta ${F.halfHours} horas, o ${F.full} por día completo de hasta ${F.fullHours} horas, con la edición cotizada aparte. La grabación es en Broward y Miami-Dade. Dile a Esteban cuántas cámaras quieres, dónde graba el programa y con qué frecuencia, y la cotización escrita enumerará las sesiones, la edición y las fechas de entrega de tus episodios.`,
        ],
      },
    ],
    faqs: [
      { question: "¿Editan podcasts de solo audio?", answer: "Esteban trabaja con video. Si tu programa es solo de audio, pide una cotización de clips con subtítulos y una versión para YouTube hechas desde la grabación." },
      { question: "¿Puede ser un episodio en español?", answer: "Sí. Esteban habla español primero y también inglés con fluidez, y edita y subtitula en español, inglés o ambos." },
      { question: "¿Qué debo enviar?", answer: "Los archivos originales de cada cámara y micrófono, no una copia descargada, más el título del episodio, el nombre del invitado y los momentos que quieres como clips." },
      { question: "¿Publican los clips por mí?", answer: "No en una edición suelta. Un plan mensual de redes que incluye la publicación parte de los precios mensuales publicados; pide una cotización si quieres que publiquemos los clips." },
    ],
    dive: {
      id: "podcast-detalles",
      title: "Cómo preparar una grabación",
      destinations: "Archivos, invitados, música y marcas de clips",
      sections: [
        { heading: "¿Qué hace fácil de editar una grabación?", paragraphs: ["Graba a cada persona con su propio micrófono si puedes, usa una sala silenciosa y da una palmada al inicio para que las cámaras queden alineadas. Envía los originales de cada aparato. Dile al editor el título del episodio, el nombre del invitado como él lo escribe y cualquier momento que quieras quitar. Notas cortas y claras hacen un primer corte más rápido."] },
        { heading: "¿Y la música y los derechos de los invitados?", paragraphs: ["Usa música que tengas derecho a usar en todas las plataformas donde se publique el episodio. Un invitado que sale en video debe estar de acuerdo antes de publicar. Esto es responsabilidad del programa, y la edición sigue tus decisiones."] },
      ],
    },
  },

  // 4. iglesias --------------------------------------------------------------
  {
    slug: ES_SLUG.church,
    title: "Edición de video para iglesias: clips de prédicas y resúmenes",
    metadataTitle: "Edición de Video para Iglesias",
    description: `Esteban Moreno Media convierte las grabaciones de tu iglesia en clips con subtítulos y resúmenes. Clips desde ${F.from} cada uno, en español, inglés o ambos.`,
    metaDescription: `Edición de video para iglesias: clips de prédicas desde ${F.from} cada uno, subtítulos en español o inglés, resúmenes de transmisión. Grabar un servicio desde ${F.half}.`,
    eyebrow: "Iglesias / Clips de prédicas y resúmenes",
    h1: "Edición de video para iglesias: clips de prédicas y resúmenes de servicios.",
    lead: `Esteban Moreno Media edita las grabaciones de tu iglesia en clips cortos con subtítulos. Clips desde ${F.from} cada uno, en español, inglés o ambos.`,
    keyword: "edición de video para iglesias",
    answerQuestion: "¿Cuánto cuesta la edición de video para una iglesia?",
    answerFirst: `Esteban Moreno Media edita videos de iglesias desde ${F.from} por clip: un momento de la prédica convertido en un video corto con subtítulos para Instagram, Facebook, TikTok o YouTube Shorts. Una iglesia que quiere un ritmo semanal puede elegir ${WEEKLY_ES}, con un mínimo de ${F.weeklyMinWeeks} semanas. Los subtítulos cuestan ${F.sub} por video corto. Si quieres que graben un servicio o un evento, la grabación empieza en ${F.half} por medio día de hasta ${F.halfHours} horas, con el alcance confirmado por escrito. La edición es remota, en español, inglés o ambos, y el pastor o el equipo de medios aprueba cada clip antes de compartirlo.`,
    bestFor: [
      "Iglesias que quieren compartir la prédica durante la semana.",
      "Equipos de medios sin tiempo para editar.",
      "Congregaciones que publican en español, en inglés o en los dos.",
    ],
    scopingQuestions: [
      "¿Qué grabación tiene la iglesia: cámara o transmisión en vivo?",
      "¿Cuántos clips por semana quieren?",
      "¿Quién aprueba los clips antes de publicarse?",
    ],
    projectFit: `Esteban no ha publicado un proyecto de iglesia; el ejemplo más cercano es la película de [Diana & Jack](/es/portafolio/diana-jack), un evento largo condensado en una pieza corta. Para el servicio completo, mira la [edición de clips de prédicas para iglesias en Miami](/es/editor-de-videos-cristianos-youtube). La versión en inglés está en [Church video editing](${EN_PATH.church}).`,
    sectionsHeading: "¿Cómo funciona la edición de video para iglesias?",
    sections: [
      {
        heading: "¿Cuánto cuesta un clip de prédica?",
        paragraphs: [
          `Un clip empieza en ${F.from}, con una ronda de cambios incluida. Una iglesia que publica cada semana puede usar un plan semanal: ${WEEKLY_ES}. Cada video semanal puede durar hasta ${F.weeklyMaxSeconds} segundos y salir de hasta ${F.weeklyMaxFootage} minutos de material, así que el pastor o el equipo de medios marca el pasaje que se usará. El plan tiene un mínimo de ${F.weeklyMinWeeks} semanas y después se puede cancelar cualquier semana. Los subtítulos en un clip que ya tienes cuestan ${F.sub}. Una cotización escrita fija la cantidad de clips antes de empezar.`,
        ],
      },
      {
        heading: "¿Y un resumen de transmisión o un servicio grabado?",
        paragraphs: [
          `Un resumen de transmisión se edita de la grabación que ya tienes y se cobra como cualquier edición, por duración final: ${F.yt1} por ${F.yt1MinEs} minutos, ${F.yt2} por ${F.yt2MinEs} y ${F.yt3} por ${F.yt3MinEs}. Si quieres que Esteban grabe un servicio, una conferencia o un día de bautismos, la grabación cuesta ${F.half} por medio día o ${F.full} por día completo, en Broward y Miami-Dade, con la edición cotizada aparte. El sonido de la consola da un resultado más limpio, así que pide a tu equipo de medios que lo envíe si puede. Dile a Esteban la duración del servicio, el idioma y dónde se publicará el resumen, y la cotización indicará el precio, la fecha de entrega y los archivos que la iglesia recibe al final.`,
        ],
      },
      {
        heading: "¿Quién aprueba los clips y qué pasa con la música?",
        paragraphs: [
          `El pastor o el equipo de medios aprueba la selección y cada clip antes de que salga. Las canciones interpretadas en un servicio suelen tener derechos de autor, y la licencia para publicarlas en línea le corresponde a la iglesia confirmarla; cuando no está claro, los clips se centran en el mensaje hablado. Las personas que no aceptaron aparecer en redes, sobre todo los niños, se dejan fuera de la edición salvo que la iglesia tenga permiso. Estas decisiones siguen a la iglesia. Pide al equipo de medios que nombre a una persona con la aprobación final, para que cada clip pase por una sola decisión y nada se publique antes de que el pastor lo vea.`,
        ],
      },
    ],
    faqs: [
      { question: "¿Los clips pueden ir en español?", answer: "Sí. Esteban habla español primero y también inglés con fluidez, y edita en español, inglés o ambos, con subtítulos a juego." },
      { question: "¿Qué grabación debemos enviar?", answer: "El archivo original de la cámara o de la transmisión, no una copia descargada de redes, con la fecha, el título de la prédica y los pasajes que el pastor quiere considerar." },
      { question: "¿Trabajan con iglesias en Miami?", answer: "La edición es remota para cualquier iglesia. La grabación es en persona en Broward y Miami-Dade." },
      { question: "¿Podemos ver un ejemplo antes?", answer: "Esteban no ha publicado un proyecto de iglesia. El ejemplo publicado más cercano es la película de Diana & Jack, un evento largo condensado en un resumen corto." },
    ],
    dive: {
      id: "iglesias-detalles",
      title: "Cómo enviar la grabación de un servicio",
      destinations: "Archivos, pasajes, aprobaciones y permisos",
      sections: [
        { heading: "¿Qué debe enviar el equipo de medios?", paragraphs: ["El archivo de mayor calidad que tengan: la grabación original de cámara o de la transmisión, con el audio de la consola si es posible. Agreguen la fecha, el título de la prédica y los tiempos o pasajes que el pastor quiere considerar. Si se graban varios servicios, digan cuál es la versión principal para que los clips salgan de la toma más clara."] },
        { heading: "¿Cómo funciona la aprobación?", paragraphs: ["Esteban envía los momentos elegidos y los primeros cortes. El pastor o el equipo de medios los aprueba o envía una lista de cambios. La iglesia decide qué se publica y sube los clips en sus propias cuentas."] },
      ],
    },
  },

  // 5. conferencias ----------------------------------------------------------
  {
    slug: ES_SLUG.conference,
    title: "Video resumen de conferencias en el sur de Florida",
    metadataTitle: "Video Resumen de Conferencias",
    description: `Esteban Moreno Media graba conferencias y edita un resumen de 1 a 2 minutos y clips de oradores. Grabación desde ${F.half} por medio día; el paquete de día de evento cuesta ${F.eventDay}.`,
    metaDescription: `Video resumen de conferencias en Broward y Miami-Dade: grabación desde ${F.half} medio día, ${F.full} día completo, o día de evento a ${F.eventDay} con resumen y ${F.eventClips} clips.`,
    eyebrow: "Conferencias / Broward y Miami-Dade",
    h1: "Video resumen de conferencias: grabación, resumen y clips de oradores.",
    lead: `Esteban Moreno Media graba tu conferencia y edita un resumen de 1 a 2 minutos y clips de oradores. Grabación desde ${F.half} por medio día.`,
    keyword: "video resumen de conferencias",
    answerQuestion: "¿Cuánto cuesta un video resumen de una conferencia?",
    answerFirst: `Esteban Moreno Media graba conferencias en Broward y Miami-Dade desde ${F.half} por medio día de hasta ${F.halfHours} horas o ${F.full} por día completo de hasta ${F.fullHours} horas; cada hora extra cuesta ${F.extraHour}. El paquete de día de evento cuesta ${F.eventDay}: un día completo de grabación, un resumen de 1 a 2 minutos, ${F.eventClips} clips de oradores o entrevistas y los archivos originales. Si ya tienes el material, la edición empieza en ${F.from} por video. La cobertura, el sonido y los entregables se confirman por escrito antes de la fecha del evento. Esteban habla español primero y también inglés con fluidez, para eventos en español, inglés o ambos.`,
    bestFor: [
      "Organizadores de conferencias, congresos y ferias en Broward y Miami-Dade.",
      "Eventos en español, inglés o bilingües.",
      "Equipos que necesitan un resumen para compartir esa misma semana.",
    ],
    scopingQuestions: [
      "¿Cuál es la fecha, el lugar y el horario?",
      "¿Qué oradores deben grabarse?",
      "¿Quieres solo la grabación o también el resumen terminado?",
    ],
    projectFit: `Para ver cómo se graba un evento, lee [el videógrafo para conferencias en Fort Lauderdale](/es/videografo-para-conferencias-fort-lauderdale). La versión en inglés está en [Conference recap video](${EN_PATH.conference}).`,
    sectionsHeading: "¿Cómo se cobra un video resumen de conferencia?",
    sections: [
      {
        heading: "¿Qué paquete le conviene a mi conferencia?",
        paragraphs: [
          `Solo grabación: ${F.half} por medio día de hasta ${F.halfHours} horas, ${F.full} por día completo de hasta ${F.fullHours} horas y ${F.extraHour} por cada hora extra. El paquete de día de evento cuesta ${F.eventDay} e incluye un día completo de grabación, un resumen de 1 a 2 minutos, ${F.eventClips} clips de oradores o entrevistas y los archivos originales, así que un solo precio cubre todo el trabajo. Si ya tienes el material, editar un resumen empieza en ${F.from} por video. Elige solo grabación si tu equipo edita por su cuenta, y el paquete si quieres el resumen terminado. Envía la fecha, el lugar y el número de oradores, y la cotización escrita dirá qué opción conviene, para comparar los dos precios para tu evento sin adivinar el alcance.`,
        ],
      },
      {
        heading: "¿Qué prueba hay de que Esteban ya lo hizo?",
        paragraphs: [
          `En ${FITCE_BOOKING.monthYear.es}, Esteban grabó FITCE, la Florida International Trade and Cultural Expo, en ${FITCE_BOOKING.venue.es}: ${F.fitceHours} horas en el lugar, con los archivos originales en 4K entregados por Google Drive. El cliente fue ${FITCE_BOOKING.client.es}. Esa es una reserva real, no una larga lista de clientes. Hay más trabajo publicado en el portafolio, y el formulario de contacto o WhatsApp es la forma más rápida de preguntar si tu fecha está libre. Pregunta por un evento parecido al tuyo, y Esteban dirá con honestidad si ya filmó uno comparable, en lugar de inflar la lista. La cotización escrita deja claro qué incluye tu fecha.`,
        ],
      },
      {
        heading: "¿Cuándo recibo el resumen?",
        paragraphs: [
          `La fecha de entrega se fija en la cotización escrita, porque depende del tamaño del evento y de cuántos clips quieras. Si lo necesitas antes, la entrega urgente en 24 a 48 horas suma ${F.rushPercent}% al total del proyecto y se confirma por escrito antes del evento. Envía temprano la fecha, el lugar y la lista de oradores, para acordar el horario y las posiciones de grabación antes del día. Pide la fecha de entrega en la cotización y confirma quién aprueba el resumen de tu lado, para dejar resuelto el plan de publicación para patrocinadores y oradores antes del evento.`,
        ],
      },
    ],
    faqs: [
      { question: "¿Graban en Miami?", answer: "Sí, en Broward y Miami-Dade, definido por proyecto. Los eventos fuera de esa zona se conversan de forma individual." },
      { question: "¿El resumen puede ser bilingüe?", answer: "Sí. Esteban habla español primero y también inglés con fluidez, así que los subtítulos y títulos pueden ir en español, inglés o ambos." },
      { question: "¿Recibimos el material original?", answer: "Sí. El paquete de día de evento incluye los archivos originales, entregados por enlace." },
      { question: "¿Qué necesitan de nosotros?", answer: "La fecha, el lugar, el horario, los oradores que deben grabarse y cualquier requisito de marca o de patrocinadores." },
    ],
    dive: {
      id: "conferencias-detalles",
      title: "Qué enviar antes del evento",
      destinations: "Horario, oradores, sonido y entrega",
      sections: [
        { heading: "¿Qué ayuda a que la grabación salga bien?", paragraphs: ["Envía el horario, el plano de la sala y los nombres de los oradores que deben grabarse. Pregunta al lugar si hay una salida de la consola de sonido. Dile a Esteban qué sesiones son prioritarias y si alguna sala tiene una regla de no grabar, para planear el día antes de que empiece."] },
        { heading: "¿Cómo se entregan los archivos?", paragraphs: ["Los archivos originales y el resumen terminado se entregan por enlace. Confirma en la cotización quién los recibe y en qué formato, para que la entrega coincida con lo que tu equipo va a publicar."] },
      ],
    },
  },
];
