import {
  AI_COMMERCIAL,
  AI_SERVICES,
  PACKAGE_PRICES,
  REVISION_ROUNDS,
  RETAINER_TERMS,
  SHORT_FORM,
  SOCIAL_RETAINERS,
  usd,
} from "@/lib/pricing";
import { F, type CreatorEnPage, type CreatorEsPage } from "@/lib/creator-lane-pages";

/**
 * Small-business lane pages (2026-12-07): the four questions a South Florida
 * owner types into an AI engine, answered with the price first. Evidence:
 * vault client-esteban-media wiki/esteban-smb-lane-read-2026-12-07.md (clean
 * ChatGPT read, 8 prompts: Esteban named on 2 of 7 clean ones; absent on
 * monthly content, edit-my-phone-footage and AI plus real footage, EN and ES;
 * the cited winners put a flat monthly price in the first screen, then
 * sections per business type, an FAQ and details blocks).
 *
 * Every dollar figure is read from lib/pricing.ts. The only AI work described
 * is what the site already documents: the AI-generated commercial, the AI
 * add-ons, and the AI planning step before an edit. No client result is
 * invented; the one client number used (DuPont) is quoted from its published
 * case study. Esteban is never called solo or one-person, no drone work is
 * described, and no turnaround is promised.
 */

// ---- figures (one place, read from pricing) -------------------------------
const growthMonthly = PACKAGE_PRICES.crecimiento.kind === "from" ? usd(PACKAGE_PRICES.crecimiento.amount) : "";

const S = {
  from: F.from,
  growth: growthMonthly,
  youFilm: usd(SOCIAL_RETAINERS.youFilm.usd),
  weFilm: usd(SOCIAL_RETAINERS.weFilm.usd),
  postsEn: SOCIAL_RETAINERS.youFilm.postsPerMonth.replace("-", " to "),
  postsEs: SOCIAL_RETAINERS.youFilm.postsPerMonth.replace("-", " a "),
  platforms: SOCIAL_RETAINERS.youFilm.platforms,
  sessionHours: SOCIAL_RETAINERS.weFilm.filmingSessionHours,
  startMonths: RETAINER_TERMS.startMonths,
  notice: RETAINER_TERMS.cancelNoticeDays,
  deposit: RETAINER_TERMS.depositPercentOfFirstMonth,
  discoveryMin: RETAINER_TERMS.discoveryCallMinutes,
  kickoffMin: RETAINER_TERMS.kickoffCallMinutes,
  monthlyCallMin: RETAINER_TERMS.monthlyCallMinutes,
  reportDays: RETAINER_TERMS.reportEveryDays,
  aiFrom: usd(AI_COMMERCIAL.from),
  aiLen: AI_COMMERCIAL.lengthSeconds,
  voice: usd(AI_SERVICES.voiceoverPerVideo),
  broll: usd(AI_SERVICES.bRollPerVideo),
  anim: usd(AI_SERVICES.animationFrom),
  micro: usd(AI_SERVICES.microShortFilmFrom),
  mixExample: usd(SHORT_FORM.perVideoFrom + AI_SERVICES.bRollPerVideo + AI_SERVICES.voiceoverPerVideo),
  extraRound: usd(REVISION_ROUNDS.shortVideo),
};

const WEEKLY_EN = `${F.week1} a week for 1 video, ${F.week2} for 2 or ${F.week3} for 3`;
const WEEKLY_ES = `${F.week1} por semana por 1 video, ${F.week2} por 2 o ${F.week3} por 3`;

const EN_PATH = {
  monthly: "/services/monthly-video-content-small-business-south-florida",
  ai: "/services/ai-video-content-small-business-miami",
  mix: "/services/real-footage-and-ai-video-prices",
  phone: "/services/edit-my-phone-videos-and-what-to-film-next",
} as const;

const ES_SLUG = {
  monthly: "contenido-de-video-mensual-para-negocios-sur-de-florida",
  ai: "contenido-de-video-con-ia-para-negocios-miami",
  mix: "video-real-y-con-ia-precios",
  phone: "editar-mis-videos-del-celular-que-grabar",
} as const;

/** EN path -> ES path, read by lib/language-routes.ts, the sitemap and the tests. */
export const SMB_LANE_PAIRS: Record<string, string> = {
  [EN_PATH.monthly]: `/es/${ES_SLUG.monthly}`,
  [EN_PATH.ai]: `/es/${ES_SLUG.ai}`,
  [EN_PATH.mix]: `/es/${ES_SLUG.mix}`,
  [EN_PATH.phone]: `/es/${ES_SLUG.phone}`,
};

export const SMB_LANE_EN_PATHS = Object.values(EN_PATH);
export const SMB_LANE_ES_PATHS = Object.values(ES_SLUG).map((s) => `/es/${s}`);
export { S as SMB_FIGURES };

const DUPONT_EN = "/case-studies/dupont-ai-commercial";
const DUPONT_ES = "/es/casos-de-estudio/dupont-ai-commercial";

// ---------------------------------------------------------------------------
// ENGLISH
// ---------------------------------------------------------------------------
export const smbEnPages: CreatorEnPage[] = [
  // 1. monthly content --------------------------------------------------------
  {
    path: EN_PATH.monthly,
    metaTitle: "Monthly Video Content for Small Business",
    metaDescription: `Monthly video content for South Florida small businesses: a content plan and edited videos from ${S.growth} a month, or ${S.youFilm} a month with posting. Esteban films from ${S.weFilm}.`,
    eyebrow: "Monthly video content · Small business · South Florida",
    h1: `Monthly video content for a small business in South Florida, from ${S.growth} a month.`,
    description: `Esteban Moreno Media plans, edits and, on the larger plans, publishes a small business's video content every month: from ${S.growth}, ${S.youFilm} if you film on your phone and we post, or from ${S.weFilm} if Esteban films.`,
    answerQuestion: "How much does monthly video content cost for a small business in South Florida?",
    answerFirst: `Esteban Moreno Media sells monthly video content on three flat plans. Growth is from ${S.growth} a month: a content plan, a publishing calendar, editing and a monthly report, and you post the videos yourself. The ${S.youFilm} a month plan adds writing and publishing: you record 1 to 2 hours a month on your phone and ${S.postsEn} posts go out on ${S.platforms} platforms. From ${S.weFilm} a month, Esteban films one session a month of up to ${S.sessionHours} hours at up to 2 locations in Broward or Miami-Dade. He is bilingual, with fluent English, so the content can be in English, Spanish or both.`,
    pricingQuestion: "What are all the monthly and weekly prices?",
    craftHeading: "What a month of video content includes.",
    craft: [
      { title: "A plan before the camera", detail: "A content plan and a publishing calendar say what gets made and when, so a month is a system and not a scramble." },
      { title: "Edited and captioned", detail: "Every video is edited for vertical viewing, with captions so it works without sound." },
      { title: "A monthly report", detail: `A report every ${S.reportDays} days shows what was posted, so the next month starts from what the last one produced.` },
    ],
    depthHeading: "How monthly video content works for a small business.",
    depth: [
      {
        question: "What does each monthly plan include?",
        body: `There are three monthly plans, and each one says who films. Growth is from ${S.growth} a month: Esteban builds a content plan and a publishing calendar, edits the videos and sends a monthly report, and you publish them. The ${S.youFilm} a month plan adds writing and publishing: you record 1 to 2 hours a month on your phone, and ${S.postsEn} posts a month go out on ${S.platforms} platforms. From ${S.weFilm} a month, Esteban films one session a month of up to ${S.sessionHours} hours at up to 2 locations in Broward or Miami-Dade, and the same ${S.postsEn} posts go out. The scope is written down, so the price on the quote is the price you pay unless you add something. Tell Esteban how many hours a month you can give to filming; that one answer usually decides the plan.`,
      },
      {
        question: "What does a month look like for a restaurant, salon, gym or service business?",
        body: `The plan is the same; what you film changes with the business. A restaurant films the dishes and the kitchen the guest never sees. A salon films a before and after, with the client's permission. A gym films a class, a coach's tip or a member's goal, again with permission. A service business such as a plumber, a cleaner or an accountant films one question a customer asks and the answer, a job in progress and a finished result. Each of these is a short vertical video a business can record in a visit and a half. The content plan lists the topics for the month before anyone films, so the owner does not decide what to record on the day. Send a link to your busiest account and the plan starts from what your customers already react to.`,
      },
      {
        question: "What are the terms: contract, deposit and changes?",
        body: `The monthly plans start with ${S.startMonths} months and then continue month to month, with ${S.notice} days' notice to end. A deposit of ${S.deposit}% of the first month is paid up front and counts toward month one. Each video and post includes one round of changes, and an extra round is ${S.extraRound}, so send all your notes together in one list. Before anything starts there is a ${S.discoveryMin} minute discovery call with no charge, followed by a written quote. Paid ads and full message management are not in the plans; they are extras quoted before you agree to them. If a month needs something the plan does not list, it is priced in writing first, so the invoice never contains a surprise.`,
      },
      {
        question: "Which plan should a small business start with?",
        body: `Start from your time, not from the price. If you already post and only lack a plan and edited videos, Growth from ${S.growth} a month is the smallest step. If you cannot also write captions and post on seven platforms, the ${S.youFilm} a month plan removes that work and asks only for 1 to 2 hours of phone filming. If the business is a place people visit, such as a restaurant, a salon or a gym, and you do not want to film at all, the plan from ${S.weFilm} a month sends Esteban to you once a month. If you are not sure you want a monthly commitment, one edited video starts at ${S.from}, and weekly editing is ${WEEKLY_EN}, with a ${F.weeklyMinWeeks}-week minimum. A few weeks of editing is a low-commitment way to test the rhythm before a monthly plan.`,
      },
    ],
    faqHeading: "Questions before choosing a monthly plan.",
    faqs: [
      { question: "How much is the cheapest monthly option?", answer: `Growth starts at ${S.growth} a month and includes a content plan, a publishing calendar, editing and a monthly report. If you want to try one video first, an edit starts at ${S.from}.` },
      { question: "Do you film at my business?", answer: `Yes, on the plan from ${S.weFilm} a month: one session a month of up to ${S.sessionHours} hours and up to 2 locations in Broward or Miami-Dade.` },
      { question: "Can the videos be in Spanish and English?", answer: "Yes. Esteban is bilingual, with fluent English, and the videos, captions and posts can be in English, Spanish or both." },
      { question: "Is there a long contract?", answer: `The plans start with ${S.startMonths} months and then run month to month with ${S.notice} days' notice to end.` },
      { question: "Can you also post for me?", answer: `Yes, on the ${S.youFilm} a month plan and the plan from ${S.weFilm} a month, which publish ${S.postsEn} posts a month on ${S.platforms} platforms. Growth does not include publishing.` },
    ],
    relatedHeading: "Related pages.",
    related: [
      { title: "Social media management in Fort Lauderdale and Miami", detail: "The two plans that write and publish for you.", href: "/services/social-media-management-fort-lauderdale-miami" },
      { title: "An ongoing video partner for your company", detail: "A longer-running monthly relationship.", href: "/services/monthly-video-partner-south-florida" },
      { title: "Real footage plus AI: simple prices", detail: "Every price in one list.", href: EN_PATH.mix },
      { title: "Contenido de video mensual para negocios", detail: "La versión en español de esta página.", href: `/es/${ES_SLUG.monthly}` },
    ],
    proof: {
      title: "A South Florida client whose social media Esteban runs",
      text: "DuPont International Realty is a South Florida brokerage whose social media Esteban runs. It is a real estate client, not a restaurant, salon or gym, so it shows the monthly work and not those industries.",
      href: DUPONT_EN,
      label: "Read the DuPont case study",
    },
    inquiry: {
      serviceId: "monthly_video_content",
      serviceName: "monthly video content",
      goalPrompt: "get video content made for my business every month",
      assetPrompt: "your business type, how many hours a month you can film, and the accounts you post on",
    },
    contactSource: "monthly-video-content-small-business",
    serviceName: "Monthly video content for small businesses",
    serviceDescription: `Monthly video content for South Florida small businesses: Growth from ${S.growth} a month, ${S.youFilm} a month with writing and publishing, or from ${S.weFilm} a month with filming.`,
    serviceType: "Monthly video content",
    dive: {
      id: "monthly-content-details",
      title: "How the first month starts",
      destinations: "Discovery call, kickoff, report and what is not included",
      sections: [
        { heading: "How does the first month start?", paragraphs: [`With a free ${S.discoveryMin} minute discovery call and a written quote. After you accept, the ${S.deposit}% deposit of the first month is paid and a ${S.kickoffMin} minute kickoff call sets the topics, the accounts and who films.`] },
        { heading: "What do I see every month?", paragraphs: [`A report every ${S.reportDays} days and a ${S.monthlyCallMin} minute call, so each month is planned from what the last one produced. Paid ads and full message management are extras quoted separately.`] },
      ],
    },
  },

  // 2. AI content, camera-shy ---------------------------------------------------
  {
    path: EN_PATH.ai,
    metaTitle: "AI Video Content for Small Business",
    metaDescription: `AI-made video content for Miami and Fort Lauderdale small businesses: a ${S.aiLen} second AI commercial from ${S.aiFrom}, no footage needed. AI use is always disclosed.`,
    eyebrow: "AI video content · Small business · Miami and Fort Lauderdale",
    h1: `AI-made video content for a small business that does not want to film, from ${S.aiFrom} a video.`,
    description: `Esteban Moreno Media makes ${S.aiLen} second commercials with AI from your brief, logo and offer, from ${S.aiFrom} a video, so nobody has to be filmed. AI use is disclosed.`,
    answerQuestion: "Can a small business get AI-made video content if it does not want to be filmed or cannot afford a shoot?",
    answerFirst: `Yes. Esteban Moreno Media makes a ${S.aiLen} second commercial entirely with AI from your brief, logo and offer, from ${S.aiFrom} per video, with no footage needed, so nobody has to be on camera. If you have some footage, an edited Reel from your own clips starts at ${S.from}, and AI add-ons are priced on top: voiceover ${S.voice} per video, generated b-roll ${S.broll} per video, animation from ${S.anim} and a short AI-assisted brand film from ${S.micro}. Esteban is bilingual, with fluent English. A person decides the script and checks every claim, and the use of AI is disclosed in the delivery note.`,
    pricingQuestion: "What do the AI options cost?",
    craftHeading: "What AI-made video content includes.",
    craft: [
      { title: "A commercial from a brief", detail: "You send the offer, the logo and the message; the commercial is built from them, without a shoot." },
      { title: "A person decides", detail: "The script, the pacing and the claims are decided by a person, and a generated frame that invents a feature is refused." },
      { title: "Disclosed, never disguised", detail: "The delivery note names what was generated and what was filmed, so nothing pretends to be a camera original." },
    ],
    depthHeading: "How AI-made video content works for a small business.",
    depth: [
      {
        question: "What does an AI-made commercial cost and include?",
        body: `A fully AI-generated commercial of ${S.aiLen} seconds starts at ${S.aiFrom} per video. It is built from your brief, logo and offer, and no footage is needed. That makes it the lowest-friction option for an owner who is camera-shy, who is busy running the counter, or who cannot pay for a crew. If you have your own clips, an edited Reel starts at ${S.from}, and the AI parts are added line by line: voiceover at ${S.voice}, generated b-roll at ${S.broll}, animation from ${S.anim} and a short AI-assisted brand film from ${S.micro}. Because add-ons are listed separately, a voiceover is never hidden inside a price that does not mention it. A written quote lists each line before work starts, and each edit includes one round of changes.`,
      },
      {
        question: "Is AI cheaper than filming, and when is filming the better choice?",
        body: `Often, for one short ad: an AI commercial from ${S.aiFrom} compares with filming from ${F.half} for a half day of up to ${F.halfHours} hours, with editing priced separately. But cheaper is not always right. A restaurant's signature dish, a property's actual finishes and a product's label, texture and size should be filmed, not generated, because a customer will check the real thing against the picture. AI fits best where the idea matters more than the exact object: a seasonal offer, an announcement, a message about a service, a scene that would be costly to stage. For a place people visit, a mix of real footage and AI usually serves better than either alone, and the mix is priced on the real-footage-plus-AI page.`,
      },
      {
        question: "How is the use of AI disclosed?",
        body: `Every project's delivery note names what was generated and what was filmed. Nothing is presented as a camera original when it is not. Platforms also have their own rules: Meta, TikTok and YouTube each ask creators to label realistic AI-generated or significantly altered content, and the label is set on the platform, not only in the caption. The client posts the video and follows those rules, and the video is delivered so the label can be applied honestly. In regulated categories such as real estate listings and food advertising, the client's own compliance review still governs the claims. If you are unsure whether a video needs a label, ask before you post it, and the delivery note will state exactly which parts were made with AI.`,
      },
      {
        question: "What has Esteban actually made with AI?",
        body: `The published example is DuPont International Realty, a South Florida brokerage whose social media Esteban runs. The AI commercials for DuPont were made with no film shoot: an 18-second spot and an 8-second Reel of a jet ski in a flooded street. The Reel drew 3,157 Instagram views and 2,071 accounts reached, with 25 shares, on DuPont's own account, as read in Metricool on November 26, 2026. That is one client's result on one post, not a promise for yours. Esteban also uses an AI assistant before editing, to sort takes, choose a hook and plan the cuts, and then makes the editing decisions himself. The case studies show both, so you can judge the work before you ask for a quote.`,
      },
    ],
    faqHeading: "Questions before ordering AI video content.",
    faqs: [
      { question: "Do I have to be on camera?", answer: `No. The AI commercial from ${S.aiFrom} per video is built from your brief, logo and offer, with no footage needed.` },
      { question: "Can the AI make a video of me?", answer: "Esteban has not published a project that makes an AI version of a real person. Ask before you assume it; if it is offered, it is quoted and disclosed in writing first." },
      { question: "Will people know it is AI?", answer: "The delivery note names which parts were generated, and the platforms' own labels apply to realistic AI content. Nothing is presented as a camera original." },
      { question: "Can the commercial be in Spanish?", answer: "Yes. Esteban is bilingual, with fluent English, and the commercial can be in English, Spanish or both." },
      { question: "What do I send to start?", answer: "Your offer, your logo, the message you want and where it will be posted. A written quote follows." },
    ],
    relatedHeading: "Related pages.",
    related: [
      { title: "AI commercial video and Reels in Miami", detail: "The full AI commercial page.", href: "/services/ai-commercial-video-reels-miami" },
      { title: "Should I use AI myself or hire an editor?", detail: "An honest comparison for small businesses.", href: "/guides/ai-video-editing-vs-human-editor" },
      { title: "Real footage plus AI: simple prices", detail: "Every price in one list.", href: EN_PATH.mix },
      { title: "Contenido de video con IA para negocios", detail: "La versión en español de esta página.", href: `/es/${ES_SLUG.ai}` },
    ],
    proof: {
      title: "AI commercials made with no shoot",
      text: "Esteban made AI commercials for DuPont International Realty with no film shoot. The 8-second jet-ski Reel drew 3,157 Instagram views on DuPont's account (Metricool, read November 26, 2026). It is one client's result, not a promise.",
      href: DUPONT_EN,
      label: "Read the DuPont case study",
    },
    inquiry: {
      serviceId: "ai_video_content",
      serviceName: "AI video content",
      goalPrompt: "get an AI-made video for my business",
      assetPrompt: "your offer, your logo, the message you want and where it will be posted",
    },
    contactSource: "ai-video-content-small-business",
    serviceName: "AI video content for small businesses",
    serviceDescription: `AI-generated ${S.aiLen} second commercials from ${S.aiFrom} per video with no footage, and AI add-ons on edited Reels, with disclosure of AI use.`,
    serviceType: "AI video content",
    dive: {
      id: "ai-content-details",
      title: "What to send, and what the AI does not do",
      destinations: "Brief, claims, people and platform labels",
      sections: [
        { heading: "What should I send for an AI commercial?", paragraphs: ["Your offer in one sentence, your logo, any price or date that must appear, and where the video will be posted. The script and every claim are checked by a person before anything is made, so send only facts you can stand behind."] },
        { heading: "What does the AI not do?", paragraphs: ["It does not invent a feature, a size, an ingredient or a view, and it does not replace the real object when a customer will inspect it. Real footage stays the better choice for a dish, a property or a product label."] },
      ],
    },
  },

  // 3. real footage plus AI, simple prices ---------------------------------------
  {
    path: EN_PATH.mix,
    metaTitle: "Real Footage and AI Video: Simple Prices",
    metaDescription: `Real footage and AI video with simple prices: edits from ${S.from}, AI commercials from ${S.aiFrom}, filming from ${F.half}, monthly plans from ${S.growth}. South Florida.`,
    eyebrow: "Real footage and AI · Simple prices · South Florida",
    h1: `Real footage plus AI video for a small business: simple prices from ${S.from}.`,
    description: `One price list for a small business that wants real footage and AI together: edits from ${S.from}, AI commercials from ${S.aiFrom}, filming from ${F.half}, monthly plans from ${S.growth}.`,
    answerQuestion: "How much does it cost to mix real footage and AI-made video for a small business?",
    answerFirst: `Esteban Moreno Media prices the mix line by line. Editing your own footage starts at ${S.from} per video. AI add-ons go on top: voiceover ${S.voice}, generated b-roll ${S.broll}, animation from ${S.anim}. A video made entirely with AI, ${S.aiLen} seconds, starts at ${S.aiFrom} per video. Filming by Esteban is ${F.half} for a half day of up to ${F.halfHours} hours or ${F.full} for a full day of up to ${F.fullHours} hours. Monthly plans start at ${S.growth}. All prices are starting points, and the written quote lists every line before work starts. Esteban is bilingual, with fluent English.`,
    pricingQuestion: "What is the whole price list?",
    craftHeading: "What the mix means in practice.",
    craft: [
      { title: "Real where it must be real", detail: "A dish, a product, a property and a face are filmed, because a customer will compare them with the real thing." },
      { title: "AI where it saves money", detail: "Voiceover, generated b-roll, animation and whole commercials are made with AI when that serves the idea." },
      { title: "One quote, every line", detail: "The quote shows each item, so you can remove one and see the total change." },
    ],
    depthHeading: "How the mix is priced.",
    depth: [
      {
        question: "What is the simple price list?",
        body: `Editing: ${S.from} per video of your own footage, or weekly at ${WEEKLY_EN}. AI add-ons on an edit: voiceover ${S.voice} per video, generated b-roll ${S.broll} per video, animation from ${S.anim}, and a short AI-assisted brand film from ${S.micro}. A commercial made entirely with AI, ${S.aiLen} seconds: from ${S.aiFrom} per video. Filming: ${F.half} for a half day and ${F.full} for a full day, with extra hours at ${F.extraHour}. Subtitles: ${F.sub} per short video. Monthly: Growth from ${S.growth}, ${S.youFilm} with writing and publishing, from ${S.weFilm} with filming. Every number is a starting point, and the scope you choose sets the total. Send what you want made and the quote returns each line with its price.`,
      },
      {
        question: "What should be filmed for real, and what can AI make?",
        body: `Film what a customer will check: the dish the kitchen serves, the finishes of a property, the label and size of a product, and the people the business is. Use AI for what does not need to be exact: a voiceover over your clips, background footage that sets a mood without misrepresenting the product, a short animation, or a whole announcement ad when there is nothing to film. The rule Esteban follows is that AI never invents a feature, an ingredient or a view. A mix works because each part does the job it is good at. Tell Esteban which parts of your business a customer will inspect, and those are filmed; the rest can be priced as AI to lower the total.`,
      },
      {
        question: "What does a mixed video cost, with an example?",
        body: `Take one edited video from your own phone footage, with generated b-roll to cover a gap and an AI voiceover. That is ${S.from} for the edit, ${S.broll} for the b-roll and ${S.voice} for the voiceover, from ${S.mixExample} in total, with one round of changes included. If you would rather have a whole ${S.aiLen} second ad with no footage, it starts at ${S.aiFrom}. If you want the mix every month, the monthly plans from ${S.growth} cover planning and editing, and AI items are quoted as add-ons in writing. The example uses only the starting prices on this page. Your own total depends on the length, the number of videos and the scope, which is why the written quote comes before any work.`,
      },
      {
        question: "Can the price change after I agree?",
        body: `Not without your written agreement. The quote states the lines you chose, and each edit includes one round of changes. An extra round is ${S.extraRound} for a short video, so send your notes in one list. Rush work adds ${F.rushPercent}% to the project total and is confirmed in writing first, and a standard single video needs at least ${F.minDays} days. If you add b-roll, a voiceover or another video after the quote, that line is priced before it is made. AI use is named in the delivery note, so you always know which parts were generated. This keeps the invoice equal to the quote, which is the point of listing prices on the page at all.`,
      },
    ],
    faqHeading: "Questions about the price of mixed video.",
    faqs: [
      { question: "What is the lowest price to start?", answer: `One edit of your own footage from ${S.from}, or a ${S.aiLen} second AI commercial from ${S.aiFrom}.` },
      { question: `Are the AI add-ons included in the ${S.from}?`, answer: `No. Voiceover is ${S.voice} per video, generated b-roll ${S.broll} per video and animation from ${S.anim}, each priced on top of the edit.` },
      { question: "Do you film too?", answer: `Yes, in Broward and Miami-Dade: ${F.half} for a half day or ${F.full} for a full day.` },
      { question: "Is AI use disclosed?", answer: "Yes. The delivery note names what was generated and what was filmed." },
      { question: "Can this be monthly?", answer: `Yes. Monthly plans start at ${S.growth}, and AI items are quoted in writing as add-ons.` },
    ],
    relatedHeading: "Related pages.",
    related: [
      { title: "AI-made video content for small business", detail: "AI commercials for owners who do not want to film.", href: EN_PATH.ai },
      { title: "Monthly video content for small business", detail: "The three monthly plans.", href: EN_PATH.monthly },
      { title: "All published prices", detail: "The full pricing page.", href: "/pricing" },
      { title: "Video real y con IA: precios", detail: "La versión en español de esta página.", href: `/es/${ES_SLUG.mix}` },
    ],
    proof: {
      title: "How Esteban plans an edit with AI",
      text: "Esteban's own Reel shows the three questions he asks an AI assistant before editing real footage: which takes, which hook and which cuts. A person then makes the editing decisions.",
      href: "/case-studies/ai-edit-prep-reel",
      label: "See the edit-planning case study",
    },
    inquiry: {
      serviceId: "real_footage_and_ai_video",
      serviceName: "real footage and AI video",
      goalPrompt: "get a quote that mixes my footage with AI",
      assetPrompt: "your footage if you have any, what you want made, and where it will be posted",
    },
    contactSource: "real-footage-and-ai-video-prices",
    serviceName: "Real footage and AI video for small businesses",
    serviceDescription: `Edits from ${S.from}, AI voiceover ${S.voice}, generated b-roll ${S.broll}, AI commercials from ${S.aiFrom}, filming from ${F.half} and monthly plans from ${S.growth}.`,
    serviceType: "Video editing and AI video production",
    dive: {
      id: "mix-details",
      title: "Reading a quote that mixes real and AI",
      destinations: "Lines, add-ons and what is disclosed",
      sections: [
        { heading: "How is a quote laid out?", paragraphs: ["One line for the edit, one line for each AI add-on, one line for filming if you need it, and the number of rounds of changes. Remove a line and the total changes by that line, so you can fit the work to a budget."] },
        { heading: "What is written in the delivery note?", paragraphs: ["Which parts were generated with AI and which were filmed, so you can follow each platform's labelling rules when you post."] },
      ],
    },
  },

  // 4. phone videos look bad ------------------------------------------------------
  {
    path: EN_PATH.phone,
    metaTitle: "Who Edits My Phone Videos and Plans What to Film",
    metaDescription: `Phone videos that look bad: Esteban edits them from ${S.from} a video and, on the Growth plan from ${S.growth} a month, plans what to film next. South Florida, remote editing.`,
    eyebrow: "Phone video editing · Content plan · South Florida",
    h1: `My phone videos look bad: who edits them and tells me what to film next? From ${S.from} a video.`,
    description: `Esteban Moreno Media edits phone footage from ${S.from} a video, and the Growth plan from ${S.growth} a month adds a content plan that says what to film next.`,
    answerQuestion: "Who can edit my phone videos and tell me what to film next?",
    answerFirst: `Esteban Moreno Media edits phone footage from ${S.from} per video, with captions available at ${F.sub} per short video and one round of changes included. To be told what to film next, the Growth plan from ${S.growth} a month adds a content plan, a publishing calendar and a monthly report. On the ${S.youFilm} a month plan you record 1 to 2 hours a month on your phone and Esteban writes, edits and publishes ${S.postsEn} posts. Editing is remote, so you can be anywhere; Esteban is in South Florida and is bilingual, with fluent English. Editing improves sound, cuts and captions, but it cannot rescue footage that is out of focus or far too dark.`,
    pricingQuestion: "What does editing and planning cost?",
    craftHeading: "What happens to phone footage.",
    craft: [
      { title: "Cut to what matters", detail: "Dead air and repeated takes are removed, and the first seconds are built to give a viewer a reason to stay." },
      { title: "Sound and captions fixed", detail: "Voice is balanced over music and captions are added, so the video works with the sound off." },
      { title: "A plan for next time", detail: "On the Growth plan, a content plan and calendar name the next videos to film, so you are not guessing." },
    ],
    depthHeading: "How phone video editing and planning work.",
    depth: [
      {
        question: "Who edits phone footage, and what does it cost?",
        body: `Esteban Moreno Media does, remotely, from ${S.from} per video, with one round of changes included. Weekly editing is ${WEEKLY_EN}, with a ${F.weeklyMinWeeks}-week minimum and then cancel any week. Each weekly video can be up to ${F.weeklyMaxSeconds} seconds from up to ${F.weeklyMaxFootage} minutes of footage. Captions are ${F.sub} per short video. You send the clips from your phone, say where the video will be posted, and get back a finished vertical file. Send the original files, not copies downloaded from an app, because compressed copies lose quality that an editor cannot recover. Ask for a written quote with the number of videos and it will state the exact price for each line before any editing starts.`,
      },
      {
        question: "Who tells me what to film next?",
        body: `Two of the monthly plans do. Growth from ${S.growth} a month includes a content plan and a publishing calendar, so each month lists the videos to make before you pick up the phone, and a monthly report shows what was posted. The ${S.youFilm} a month plan goes further: you record 1 to 2 hours a month on your phone, and Esteban writes, edits and publishes ${S.postsEn} posts on ${S.platforms} platforms. A single edit does not include planning. Esteban also uses an AI assistant before editing to sort takes, choose a hook and plan the cuts, and then makes the editing decisions himself, which is edit planning and not a filming plan. If you only want a list of ideas, say so, and the quote will say what is included.`,
      },
      {
        question: "What can editing fix, and what can it not?",
        body: `Editing can fix pacing, cut the dull parts, balance the voice, match the color across clips, crop to vertical and add captions and a hook. It cannot fix a clip that is out of focus, so dark that detail is lost, or recorded with a voice too faint to hear. For those, filming again is cheaper than editing. A few habits fix most phone footage: wipe the lens, film near a window, hold the phone still, and record with the microphone close to the speaker. If the problem is the filming itself, Esteban can film for you at ${F.half} for a half day of up to ${F.halfHours} hours. Send two or three of your worst clips and the quote will say which ones are worth editing.`,
      },
      {
        question: "How should I record and send my phone footage?",
        body: `Esteban's guide on recording with an iPhone for professional editing recommends locking focus and exposure, recording in 4K at 24 or 30 frames per second, using a lapel microphone, and sending uncompressed files through Google Drive or Dropbox. Keep one frame rate for the whole shoot, because mixing rates forces conversions that show up as stutter. Turn on the grid so the horizon and the speaker's eyes sit on the same lines from clip to clip. Name each file with the date and what it shows. For ideas of what to film today, the free daily shot list planner on this site lists the shots to capture. With those habits, an edit from ${S.from} looks like a production and not a rescue.`,
      },
    ],
    faqHeading: "Questions about editing phone videos.",
    faqs: [
      { question: "How much does it cost to edit one phone video?", answer: `From ${S.from} per video, with one round of changes included. Captions are ${F.sub} per short video.` },
      { question: "Can you tell me what to film?", answer: `Yes, on the monthly plans: Growth from ${S.growth} a month includes a content plan and calendar, and the ${S.youFilm} a month plan also writes, edits and publishes.` },
      { question: "My video is dark or blurry. Can you fix it?", answer: "Editing can improve color and sound, but it cannot restore detail that was never recorded. Send a sample and the quote will say whether it is worth editing." },
      { question: "Do I need a special camera?", answer: "No. A recent phone is enough when the lens is clean, the light is good and the sound is close." },
      { question: "Can the captions be in Spanish?", answer: "Yes. Esteban is bilingual, with fluent English, and captions can be in English, Spanish or both." },
    ],
    relatedHeading: "Related pages.",
    related: [
      { title: "How to record with an iPhone for professional editing", detail: "The settings that give an editor clean footage.", href: "/guides/record-video-with-iphone-for-professional-editing" },
      { title: "Reels editor in Fort Lauderdale", detail: "How a short vertical edit works.", href: "/services/reels-editor-fort-lauderdale" },
      { title: "Monthly video content for small business", detail: "Plans that include a content plan.", href: EN_PATH.monthly },
      { title: "Editar mis videos del celular", detail: "La versión en español de esta página.", href: `/es/${ES_SLUG.phone}` },
    ],
    proof: {
      title: "Promotional video edited from client footage",
      text: "The Bar Door Monkey Miami credit is promotional video editing from client footage. It is a published example of editing footage the client provided; nothing published confirms it was shot on a phone.",
      href: "/portfolio/bar-door-monkey",
      label: "See the Bar Door Monkey Miami work",
    },
    inquiry: {
      serviceId: "phone_video_editing",
      serviceName: "phone video editing and content plan",
      goalPrompt: "get my phone videos edited and a plan for what to film",
      assetPrompt: "two or three sample clips, where you post, and how many videos a week you want",
    },
    contactSource: "edit-my-phone-videos",
    serviceName: "Phone video editing and content planning",
    serviceDescription: `Phone footage edited from ${S.from} per video, captions ${F.sub}, and a content plan and calendar on the Growth plan from ${S.growth} a month.`,
    serviceType: "Video editing and content planning",
    dive: {
      id: "phone-details",
      title: "How to send phone clips",
      destinations: "Files, samples and what to include",
      sections: [
        { heading: "What should I send first?", paragraphs: ["Two or three sample clips, original files and not downloads from an app, plus where you post and how often you want to. The quote then says which clips are worth editing and what each line costs."] },
        { heading: "What do I get back?", paragraphs: ["A finished vertical video in the format you publish in, with captions if you ordered them, and one round of changes. Send every change in one list."] },
      ],
    },
  },
];

// ---------------------------------------------------------------------------
// SPANISH
// ---------------------------------------------------------------------------
export const smbEsPages: CreatorEsPage[] = [
  // 1. monthly ----------------------------------------------------------------
  {
    slug: ES_SLUG.monthly,
    title: "Contenido de video mensual para negocios pequeños en el sur de Florida",
    metadataTitle: "Video Mensual para Negocios",
    description: `Esteban Moreno Media planea, edita y, en los planes mayores, publica el contenido de video de tu negocio cada mes: desde ${S.growth}, ${S.youFilm} si grabas con tu teléfono, o desde ${S.weFilm} si Esteban graba.`,
    metaDescription: `Video mensual para negocios del sur de Florida: plan y videos editados desde ${S.growth} al mes, o ${S.youFilm} con publicación. Esteban graba desde ${S.weFilm}.`,
    eyebrow: "Contenido de video mensual / Negocios pequeños / Sur de Florida",
    h1: `Contenido de video mensual para un negocio pequeño en el sur de Florida, desde ${S.growth} al mes.`,
    lead: `Planes mensuales con el precio a la vista: desde ${S.growth} al mes con plan y edición, ${S.youFilm} si grabas tú y nosotros publicamos, y desde ${S.weFilm} si Esteban graba.`,
    keyword: "contenido de video mensual para negocios",
    answerQuestion: "¿Cuánto cuesta el contenido de video mensual para un negocio pequeño en el sur de Florida?",
    answerFirst: `Esteban Moreno Media vende el contenido de video mensual en tres planes con precio fijo. Crecimiento cuesta desde ${S.growth} al mes: un plan de contenido, un calendario de publicación, edición y un reporte mensual, y tú publicas los videos. El plan de ${S.youFilm} al mes suma redacción y publicación: grabas 1 a 2 horas al mes con tu teléfono y salen ${S.postsEs} publicaciones en ${S.platforms} plataformas. Desde ${S.weFilm} al mes, Esteban graba una sesión al mes de hasta ${S.sessionHours} horas en hasta 2 lugares de Broward o Miami-Dade. Esteban es bilingüe, con inglés fluido, así que el contenido puede ir en español, en inglés o en ambos.`,
    bestFor: [
      "Dueños de restaurantes, salones, gimnasios y servicios que quieren un plan fijo y no improvisar cada semana.",
      "Negocios que ya publican pero sin orden ni ritmo.",
      "Quienes prefieren un precio mensual claro antes que cotizar cada video.",
    ],
    scopingQuestions: [
      "¿Cuántas horas al mes puedes dedicar a grabar?",
      "¿En qué cuentas publicas hoy?",
      "¿Tus clientes leen en español, en inglés o en ambos?",
    ],
    projectFit: `Para ver trabajo real, revisa el [caso de DuPont International Realty](${DUPONT_ES}), una inmobiliaria del sur de Florida cuyas redes maneja Esteban; es un cliente inmobiliario, no un restaurante ni un gimnasio. Los dos planes que escriben y publican están en [manejo de redes sociales en Fort Lauderdale y Miami](/es/manejo-de-redes-sociales-fort-lauderdale-miami). La versión en inglés está en [Monthly video content for small business](${EN_PATH.monthly}).`,
    sectionsHeading: "¿Cómo funciona el contenido de video mensual?",
    sections: [
      {
        heading: "¿Qué incluye cada plan mensual?",
        paragraphs: [
          `Hay tres planes mensuales y cada uno dice quién graba. Crecimiento cuesta desde ${S.growth} al mes: Esteban arma un plan de contenido y un calendario de publicación, edita los videos y envía un reporte mensual, y tú los publicas. El plan de ${S.youFilm} al mes suma redacción y publicación: grabas 1 a 2 horas al mes con tu teléfono y salen ${S.postsEs} publicaciones al mes en ${S.platforms} plataformas. Desde ${S.weFilm} al mes, Esteban graba una sesión al mes de hasta ${S.sessionHours} horas en hasta 2 lugares de Broward o Miami-Dade, y salen las mismas ${S.postsEs} publicaciones. El alcance queda por escrito, así que el precio de la cotización es el que pagas salvo que sumes algo. Dile a Esteban cuántas horas al mes puedes dedicar a grabar; esa respuesta casi siempre decide el plan.`,
        ],
      },
      {
        heading: "¿Cómo es un mes para un restaurante, un salón, un gimnasio o un servicio?",
        paragraphs: [
          `El plan es el mismo; cambia lo que se graba. Un restaurante graba los platos y la cocina que el cliente no ve. Un salón graba un antes y un después, con permiso de la clienta. Un gimnasio graba una clase, un consejo del entrenador o la meta de un socio, también con permiso. Un negocio de servicios, como un plomero, una limpieza o un contador, graba una pregunta que hacen los clientes y su respuesta, un trabajo en marcha y un resultado terminado. Cada uno es un video vertical corto que se puede grabar en una visita y media. El plan de contenido enumera los temas del mes antes de que alguien grabe, así que el dueño no decide qué grabar el mismo día. Envía el enlace de tu cuenta más activa y el plan parte de lo que tus clientes ya comentan.`,
        ],
      },
      {
        heading: "¿Cuáles son las condiciones: contrato, depósito y cambios?",
        paragraphs: [
          `Los planes mensuales empiezan con ${S.startMonths} meses y después siguen mes a mes, con ${S.notice} días de aviso para terminar. Se paga por adelantado el ${S.deposit}% del primer mes, que forma parte del mes uno. Cada video y publicación incluye una ronda de cambios, y una ronda extra cuesta ${S.extraRound}, así que envía todas tus notas juntas en una lista. Antes de empezar hay una llamada de descubrimiento de ${S.discoveryMin} minutos sin costo, y luego una cotización escrita. Los anuncios pagados y el manejo completo de mensajes no están en los planes; son extras que se cotizan antes de que aceptes. Si un mes necesita algo que el plan no lista, se cotiza por escrito primero, así que la factura nunca trae sorpresas.`,
        ],
      },
      {
        heading: "¿Con qué plan debería empezar un negocio pequeño?",
        paragraphs: [
          `Empieza por tu tiempo, no por el precio. Si ya publicas y solo te faltan el plan y los videos editados, Crecimiento desde ${S.growth} al mes es el paso más pequeño. Si además no puedes escribir los textos y publicar en siete plataformas, el plan de ${S.youFilm} al mes te quita ese trabajo y solo pide de 1 a 2 horas con el teléfono. Si tu negocio es un lugar que la gente visita y no quieres grabar nada, el plan desde ${S.weFilm} al mes envía a Esteban una vez al mes. Si no estás seguro de querer un compromiso mensual, un video editado empieza en ${S.from}, y la edición semanal cuesta ${WEEKLY_ES}, con un mínimo de ${F.weeklyMinWeeks} semanas. Unas semanas de edición son una forma de bajo compromiso para probar el ritmo antes de un plan mensual.`,
        ],
      },
    ],
    faqs: [
      { question: "¿Cuál es la opción mensual más barata?", answer: `Crecimiento desde ${S.growth} al mes, con plan de contenido, calendario, edición y reporte mensual. Si quieres probar con un video, una edición empieza en ${S.from}.` },
      { question: "¿Graban en mi negocio?", answer: `Sí, con el plan desde ${S.weFilm} al mes: una sesión al mes de hasta ${S.sessionHours} horas y hasta 2 lugares en Broward o Miami-Dade.` },
      { question: "¿Los videos pueden ir en español y en inglés?", answer: "Sí. Esteban es bilingüe, con inglés fluido, y los videos, subtítulos y publicaciones pueden ir en español, inglés o ambos." },
      { question: "¿Hay un contrato largo?", answer: `Los planes empiezan con ${S.startMonths} meses y luego siguen mes a mes con ${S.notice} días de aviso para terminar.` },
      { question: "¿También publican por mí?", answer: `Sí, con el plan de ${S.youFilm} al mes y el plan desde ${S.weFilm} al mes, que publican ${S.postsEs} publicaciones al mes en ${S.platforms} plataformas. Crecimiento no publica.` },
    ],
    dive: {
      id: "mensual-detalles",
      title: "Cómo empieza el primer mes",
      destinations: "Llamada, arranque, reporte y qué no se incluye",
      sections: [
        { heading: "¿Cómo empieza el primer mes?", paragraphs: [`Con una llamada de descubrimiento de ${S.discoveryMin} minutos sin costo y una cotización escrita. Cuando aceptas, se paga el ${S.deposit}% del primer mes y una llamada de arranque de ${S.kickoffMin} minutos define los temas, las cuentas y quién graba.`] },
        { heading: "¿Qué veo cada mes?", paragraphs: [`Un reporte cada ${S.reportDays} días y una llamada de ${S.monthlyCallMin} minutos, para planear cada mes con lo que produjo el anterior. Los anuncios pagados y el manejo completo de mensajes son extras que se cotizan aparte.`] },
      ],
    },
  },

  // 2. AI ---------------------------------------------------------------------
  {
    slug: ES_SLUG.ai,
    title: "Contenido de video hecho con IA para negocios pequeños en Miami y Fort Lauderdale",
    metadataTitle: "Video con IA para Negocios",
    description: `Esteban Moreno Media hace comerciales de ${S.aiLen} segundos con IA a partir de tu oferta, tu logo y tu mensaje, desde ${S.aiFrom} por video, para que nadie tenga que grabarse. El uso de IA se avisa.`,
    metaDescription: `Video hecho con IA para negocios de Miami y Fort Lauderdale: comercial de ${S.aiLen} segundos desde ${S.aiFrom}, sin material grabado. El uso de IA se avisa.`,
    eyebrow: "Video con IA / Negocios pequeños / Miami y Fort Lauderdale",
    h1: `Contenido de video hecho con IA para un negocio que no quiere grabarse, desde ${S.aiFrom} por video.`,
    lead: `Un comercial de ${S.aiLen} segundos hecho con IA desde ${S.aiFrom} por video, sin material grabado y sin que nadie salga en cámara.`,
    keyword: "contenido de video con IA para negocios",
    answerQuestion: "¿Puede un negocio pequeño tener contenido de video hecho con IA si no quiere grabarse o no puede pagar una producción?",
    answerFirst: `Sí. Esteban Moreno Media hace un comercial de ${S.aiLen} segundos completamente con IA a partir de tu oferta, tu logo y tu mensaje, desde ${S.aiFrom} por video, sin material grabado, así que nadie tiene que salir en cámara. Si tienes algo de material, un Reel editado de tus propios clips empieza en ${S.from}, y los complementos de IA se cobran aparte: locución ${S.voice} por video, b-roll generado ${S.broll} por video, animación desde ${S.anim} y una pieza corta de marca asistida por IA desde ${S.micro}. Esteban es bilingüe, con inglés fluido. Una persona decide el guion y revisa cada afirmación, y el uso de IA se avisa en la nota de entrega.`,
    bestFor: [
      "Dueños que no quieren salir en cámara.",
      "Negocios que no pueden pagar una producción con equipo.",
      "Quienes necesitan un anuncio corto para una oferta o un anuncio de temporada.",
    ],
    scopingQuestions: [
      "¿Cuál es tu oferta en una frase?",
      "¿Tienes logo y precios o fechas que deban aparecer?",
      "¿Dónde se va a publicar el video?",
    ],
    projectFit: `El ejemplo publicado es el [caso de DuPont International Realty](${DUPONT_ES}): comerciales con IA hechos sin sesión de grabación. Para el servicio completo, mira los [Reels comerciales con IA en Miami](/es/reels-comerciales-con-ia-miami). La versión en inglés está en [AI video content for small business](${EN_PATH.ai}).`,
    sectionsHeading: "¿Cómo funciona el contenido de video con IA?",
    sections: [
      {
        heading: "¿Cuánto cuesta un comercial hecho con IA y qué incluye?",
        paragraphs: [
          `Un comercial de ${S.aiLen} segundos hecho completamente con IA empieza en ${S.aiFrom} por video. Se arma con tu oferta, tu logo y tu mensaje, y no necesita material grabado. Eso lo vuelve la opción más fácil para un dueño que se siente incómodo en cámara, que está ocupado atendiendo el mostrador o que no puede pagar un equipo. Si tienes tus propios clips, un Reel editado empieza en ${S.from}, y las partes de IA se suman línea por línea: locución a ${S.voice}, b-roll generado a ${S.broll}, animación desde ${S.anim} y una pieza corta de marca asistida por IA desde ${S.micro}. Como los complementos se listan aparte, una locución nunca queda escondida en un precio que no la menciona. Una cotización escrita lista cada línea antes de empezar, y cada edición incluye una ronda de cambios.`,
        ],
      },
      {
        heading: "¿La IA sale más barata que grabar, y cuándo conviene grabar?",
        paragraphs: [
          `A menudo, para un anuncio corto: un comercial con IA desde ${S.aiFrom} se compara con grabar desde ${F.half} por medio día de hasta ${F.halfHours} horas, con la edición cotizada aparte. Pero más barato no siempre es mejor. El plato estrella de un restaurante, los acabados reales de una propiedad y la etiqueta, la textura y el tamaño de un producto se deben grabar, no generar, porque el cliente va a comparar la imagen con lo real. La IA rinde más donde importa la idea y no el objeto exacto: una oferta de temporada, un anuncio, un mensaje sobre un servicio, una escena que sería cara de montar. Para un lugar que la gente visita, una mezcla de material real e IA suele servir mejor que cualquiera de los dos solos, y esa mezcla tiene su precio en la página de video real y con IA.`,
        ],
      },
      {
        heading: "¿Cómo se avisa el uso de IA?",
        paragraphs: [
          `La nota de entrega de cada proyecto nombra qué se generó y qué se grabó. Nada se presenta como material de cámara cuando no lo es. Las plataformas también tienen sus reglas: Meta, TikTok y YouTube piden a los creadores etiquetar el contenido realista generado con IA o muy alterado, y la etiqueta se pone en la plataforma, no solo en el texto. El cliente publica el video y sigue esas reglas; el video se entrega para que la etiqueta se pueda aplicar con honestidad. En categorías reguladas, como anuncios inmobiliarios y de comida, la revisión de cumplimiento del propio cliente sigue mandando sobre las afirmaciones. Si no sabes si un video necesita etiqueta, pregunta antes de publicarlo, y la nota de entrega indicará con exactitud qué partes se hicieron con IA.`,
        ],
      },
      {
        heading: "¿Qué ha hecho Esteban con IA?",
        paragraphs: [
          `El ejemplo publicado es DuPont International Realty, una inmobiliaria del sur de Florida cuyas redes maneja Esteban. Los comerciales con IA para DuPont se hicieron sin sesión de grabación: un anuncio de 18 segundos y un Reel de 8 segundos de un jet ski en una calle inundada. El Reel tuvo 3,157 vistas en Instagram y 2,071 cuentas alcanzadas, con 25 compartidos, en la cuenta de DuPont, según Metricool el 26 de noviembre de 2026. Es el resultado de un cliente en una publicación, no una promesa para el tuyo. Esteban también usa un asistente de IA antes de editar, para ordenar las tomas, elegir un gancho y planear los cortes, y luego toma él las decisiones de edición. Los casos de estudio muestran ambos, para que juzgues el trabajo antes de pedir una cotización.`,
        ],
      },
    ],
    faqs: [
      { question: "¿Tengo que salir en cámara?", answer: `No. El comercial con IA desde ${S.aiFrom} por video se arma con tu oferta, tu logo y tu mensaje, sin material grabado.` },
      { question: "¿La IA puede hacer un video de mí?", answer: "Esteban no ha publicado un proyecto que cree una versión con IA de una persona real. Pregunta antes de asumirlo; si se ofrece, se cotiza y se avisa por escrito primero." },
      { question: "¿La gente sabrá que es IA?", answer: "La nota de entrega nombra qué partes se generaron, y las etiquetas de las plataformas aplican al contenido realista con IA. Nada se presenta como material de cámara." },
      { question: "¿El comercial puede ir en español?", answer: "Sí. Esteban es bilingüe, con inglés fluido, y el comercial puede ir en español, inglés o ambos." },
      { question: "¿Qué envío para empezar?", answer: "Tu oferta, tu logo, el mensaje que quieres y dónde se va a publicar. Después llega una cotización escrita." },
    ],
    dive: {
      id: "ia-detalles",
      title: "Qué enviar y qué no hace la IA",
      destinations: "Mensaje, afirmaciones, personas y etiquetas",
      sections: [
        { heading: "¿Qué debo enviar para un comercial con IA?", paragraphs: ["Tu oferta en una frase, tu logo, cualquier precio o fecha que deba aparecer y dónde se publicará el video. Una persona revisa el guion y cada afirmación antes de hacer nada, así que envía solo datos que puedas respaldar."] },
        { heading: "¿Qué no hace la IA?", paragraphs: ["No inventa una característica, un tamaño, un ingrediente ni una vista, y no reemplaza el objeto real cuando el cliente lo va a inspeccionar. El material real sigue siendo mejor para un plato, una propiedad o la etiqueta de un producto."] },
      ],
    },
  },

  // 3. mix ---------------------------------------------------------------------
  {
    slug: ES_SLUG.mix,
    title: "Video real y con IA para negocios pequeños: precios simples",
    metadataTitle: "Video Real y con IA: Precios Simples",
    description: `Una sola lista de precios para un negocio que quiere material real e IA juntos: ediciones desde ${S.from}, comerciales con IA desde ${S.aiFrom}, grabación desde ${F.half}, planes mensuales desde ${S.growth}.`,
    metaDescription: `Video real y con IA con precios simples: ediciones desde ${S.from}, comerciales con IA desde ${S.aiFrom}, grabación desde ${F.half}, planes mensuales desde ${S.growth}. Sur de Florida.`,
    eyebrow: "Video real y con IA / Precios simples / Sur de Florida",
    h1: `Video real más IA para un negocio pequeño: precios simples desde ${S.from}.`,
    lead: `Ediciones desde ${S.from}, comerciales con IA desde ${S.aiFrom}, grabación desde ${F.half} y planes mensuales desde ${S.growth}, línea por línea.`,
    keyword: "video real y con IA precios",
    answerQuestion: "¿Cuánto cuesta mezclar material real y video hecho con IA para un negocio pequeño?",
    answerFirst: `Esteban Moreno Media cobra la mezcla línea por línea. Editar tu propio material empieza en ${S.from} por video. Los complementos de IA se suman: locución ${S.voice}, b-roll generado ${S.broll}, animación desde ${S.anim}. Un video hecho completamente con IA, de ${S.aiLen} segundos, empieza en ${S.aiFrom} por video. Que Esteban grabe cuesta ${F.half} por medio día de hasta ${F.halfHours} horas o ${F.full} por un día completo de hasta ${F.fullHours} horas. Los planes mensuales empiezan en ${S.growth}. Todos los precios son puntos de partida, y la cotización escrita lista cada línea antes de empezar. Esteban es bilingüe, con inglés fluido.`,
    bestFor: [
      "Negocios que quieren saber cuánto cuesta cada pieza antes de pedir.",
      "Dueños con algo de material propio y ganas de usar IA para el resto.",
      "Quienes comparan una producción con un anuncio hecho con IA.",
    ],
    scopingQuestions: [
      "¿Qué material tienes y qué quieres que se haga?",
      "¿Qué partes de tu negocio va a inspeccionar un cliente?",
      "¿Dónde se va a publicar?",
    ],
    projectFit: `El ejemplo más cercano es el [caso de estudio sobre cómo Esteban planea una edición con IA](/es/casos-de-estudio/ai-edit-prep-reel): material real, con IA para planear y una persona que decide. Para el anuncio hecho solo con IA, mira [contenido de video con IA para negocios](/es/${ES_SLUG.ai}). La versión en inglés está en [Real footage and AI video prices](${EN_PATH.mix}).`,
    sectionsHeading: "¿Cómo se cobra la mezcla?",
    sections: [
      {
        heading: "¿Cuál es la lista de precios simple?",
        paragraphs: [
          `Edición: ${S.from} por video de tu propio material, o semanal a ${WEEKLY_ES}. Complementos de IA en una edición: locución ${S.voice} por video, b-roll generado ${S.broll} por video, animación desde ${S.anim} y una pieza corta de marca asistida por IA desde ${S.micro}. Un comercial hecho completamente con IA, de ${S.aiLen} segundos: desde ${S.aiFrom} por video. Grabación: ${F.half} por medio día y ${F.full} por un día completo, con horas extra a ${F.extraHour}. Subtítulos: ${F.sub} por video corto. Mensual: Crecimiento desde ${S.growth}, ${S.youFilm} con redacción y publicación, desde ${S.weFilm} con grabación. Cada número es un punto de partida, y el alcance que elijas fija el total. Envía lo que quieres que se haga y la cotización devuelve cada línea con su precio.`,
        ],
      },
      {
        heading: "¿Qué se debe grabar de verdad y qué puede hacer la IA?",
        paragraphs: [
          `Graba lo que un cliente va a comprobar: el plato que sirve la cocina, los acabados de una propiedad, la etiqueta y el tamaño de un producto, y las personas que son el negocio. Usa IA para lo que no necesita ser exacto: una locución sobre tus clips, un fondo que da ambiente sin tergiversar el producto, una animación corta o un anuncio completo cuando no hay nada que grabar. La regla de Esteban es que la IA nunca inventa una característica, un ingrediente ni una vista. La mezcla funciona porque cada parte hace el trabajo que mejor hace. Dile a Esteban qué partes de tu negocio va a inspeccionar un cliente; esas se graban, y el resto se puede cotizar con IA para bajar el total.`,
        ],
      },
      {
        heading: "¿Cuánto cuesta un video mezclado, con un ejemplo?",
        paragraphs: [
          `Toma un video editado con tu propio material del teléfono, con b-roll generado para tapar un hueco y una locución con IA. Son ${S.from} por la edición, ${S.broll} por el b-roll y ${S.voice} por la locución: desde ${S.mixExample} en total, con una ronda de cambios incluida. Si prefieres un anuncio completo de ${S.aiLen} segundos sin material, empieza en ${S.aiFrom}. Si quieres la mezcla cada mes, los planes mensuales desde ${S.growth} cubren la planificación y la edición, y los elementos de IA se cotizan por escrito como complementos. El ejemplo usa solo los precios de partida de esta página. Tu total depende de la duración, la cantidad de videos y el alcance, y por eso la cotización escrita va antes de cualquier trabajo.`,
        ],
      },
      {
        heading: "¿Puede cambiar el precio después de aceptar?",
        paragraphs: [
          `No sin tu acuerdo por escrito. La cotización indica las líneas que elegiste, y cada edición incluye una ronda de cambios. Una ronda extra cuesta ${S.extraRound} en un video corto, así que envía tus notas en una sola lista. El trabajo urgente suma ${F.rushPercent}% al total del proyecto y se confirma por escrito primero, y un video individual estándar necesita al menos ${F.minDays} días. Si agregas b-roll, una locución u otro video después de la cotización, esa línea se cotiza antes de hacerse. El uso de IA se nombra en la nota de entrega, así que siempre sabes qué partes se generaron. Así la factura es igual a la cotización, que es el sentido de publicar precios en la página.`,
        ],
      },
    ],
    faqs: [
      { question: "¿Cuál es el precio más bajo para empezar?", answer: `Una edición de tu propio material desde ${S.from}, o un comercial de ${S.aiLen} segundos con IA desde ${S.aiFrom}.` },
      { question: `¿Los complementos de IA están incluidos en los ${S.from}?`, answer: `No. La locución cuesta ${S.voice} por video, el b-roll generado ${S.broll} por video y la animación desde ${S.anim}, cada uno sumado a la edición.` },
      { question: "¿También graban?", answer: `Sí, en Broward y Miami-Dade: ${F.half} por medio día o ${F.full} por un día completo.` },
      { question: "¿Se avisa el uso de IA?", answer: "Sí. La nota de entrega nombra qué se generó y qué se grabó." },
      { question: "¿Puede ser mensual?", answer: `Sí. Los planes mensuales empiezan en ${S.growth}, y los elementos de IA se cotizan por escrito como complementos.` },
    ],
    dive: {
      id: "mezcla-detalles",
      title: "Cómo leer una cotización que mezcla real e IA",
      destinations: "Líneas, complementos y qué se avisa",
      sections: [
        { heading: "¿Cómo se arma una cotización?", paragraphs: ["Una línea para la edición, una para cada complemento de IA, una para la grabación si la necesitas y la cantidad de rondas de cambios. Si quitas una línea, el total baja en ese monto, así que puedes ajustar el trabajo a tu presupuesto."] },
        { heading: "¿Qué dice la nota de entrega?", paragraphs: ["Qué partes se generaron con IA y cuáles se grabaron, para que sigas las reglas de etiquetado de cada plataforma al publicar."] },
      ],
    },
  },

  // 4. phone --------------------------------------------------------------------
  {
    slug: ES_SLUG.phone,
    title: "Mis videos del celular se ven mal: quién los edita y me dice qué grabar",
    metadataTitle: "Editar Videos del Celular",
    description: `Esteban Moreno Media edita videos del celular desde ${S.from} por video, y el plan Crecimiento desde ${S.growth} al mes suma un plan de contenido que dice qué grabar después.`,
    metaDescription: `Videos del celular que se ven mal: Esteban los edita desde ${S.from} por video y, con el plan Crecimiento desde ${S.growth} al mes, planea qué grabar. Edición remota.`,
    eyebrow: "Edición de videos del celular / Plan de contenido / Sur de Florida",
    h1: `Mis videos del celular se ven mal: ¿quién los edita y me dice qué grabar? Desde ${S.from} por video.`,
    lead: `Esteban edita tus videos del celular desde ${S.from} por video, y el plan Crecimiento desde ${S.growth} al mes te dice qué grabar después.`,
    keyword: "editar videos del celular",
    answerQuestion: "¿Quién puede editar mis videos del celular y decirme qué grabar después?",
    answerFirst: `Esteban Moreno Media edita videos del celular desde ${S.from} por video, con subtítulos a ${F.sub} por video corto y una ronda de cambios incluida. Para que te digan qué grabar después, el plan Crecimiento desde ${S.growth} al mes suma un plan de contenido, un calendario de publicación y un reporte mensual. Con el plan de ${S.youFilm} al mes grabas 1 a 2 horas al mes con tu teléfono y Esteban escribe, edita y publica ${S.postsEs} publicaciones. La edición es remota, así que puedes estar en cualquier lugar; Esteban está en el sur de Florida y es bilingüe, con inglés fluido. La edición mejora el sonido, los cortes y los subtítulos, pero no rescata un video desenfocado o demasiado oscuro.`,
    bestFor: [
      "Dueños que graban con el teléfono y no saben qué hacer con los clips.",
      "Negocios que quieren un plan de qué grabar cada mes.",
      "Quienes sienten que sus videos se ven aficionados.",
    ],
    scopingQuestions: [
      "¿Puedes enviar dos o tres clips de muestra?",
      "¿Dónde publicas y cuántos videos por semana quieres?",
      "¿Quieres solo edición o también un plan de qué grabar?",
    ],
    projectFit: `Un ejemplo publicado de edición sobre material del cliente es el crédito de [Bar Door Monkey Miami](/es/portafolio/bar-door-monkey); nada publicado confirma que se grabó con un teléfono. La guía para grabar con iPhone está en [cómo grabar video con iPhone para edición profesional](/es/guias/grabar-video-con-iphone-para-edicion-profesional). La versión en inglés está en [Edit my phone videos](${EN_PATH.phone}).`,
    sectionsHeading: "¿Cómo funcionan la edición y el plan?",
    sections: [
      {
        heading: "¿Quién edita videos del celular y cuánto cuesta?",
        paragraphs: [
          `Esteban Moreno Media, de forma remota, desde ${S.from} por video, con una ronda de cambios incluida. La edición semanal cuesta ${WEEKLY_ES}, con un mínimo de ${F.weeklyMinWeeks} semanas y después se puede cancelar cualquier semana. Cada video semanal puede durar hasta ${F.weeklyMaxSeconds} segundos y salir de hasta ${F.weeklyMaxFootage} minutos de material. Los subtítulos cuestan ${F.sub} por video corto. Envías los clips desde tu teléfono, dices dónde se publicará el video y recibes un archivo vertical terminado. Envía los archivos originales, no copias descargadas de una aplicación, porque las copias comprimidas pierden una calidad que el editor no puede recuperar. Pide una cotización escrita con la cantidad de videos y te dirá el precio exacto de cada línea antes de empezar a editar.`,
        ],
      },
      {
        heading: "¿Quién me dice qué grabar después?",
        paragraphs: [
          `Dos de los planes mensuales lo hacen. Crecimiento desde ${S.growth} al mes incluye un plan de contenido y un calendario de publicación, así que cada mes lista los videos por hacer antes de que tomes el teléfono, y un reporte mensual muestra lo publicado. El plan de ${S.youFilm} al mes va más lejos: grabas 1 a 2 horas al mes con tu teléfono y Esteban escribe, edita y publica ${S.postsEs} publicaciones en ${S.platforms} plataformas. Una edición suelta no incluye planificación. Esteban también usa un asistente de IA antes de editar para ordenar las tomas, elegir un gancho y planear los cortes, y luego decide él la edición; eso es planeación de la edición, no un plan de grabación. Si solo quieres una lista de ideas, dilo, y la cotización dirá qué incluye.`,
        ],
      },
      {
        heading: "¿Qué puede arreglar la edición y qué no?",
        paragraphs: [
          `La edición puede arreglar el ritmo, cortar las partes aburridas, equilibrar la voz, igualar el color entre clips, recortar a vertical y agregar subtítulos y un gancho. No puede arreglar un clip desenfocado, tan oscuro que se pierde el detalle o con una voz demasiado baja para oírse. En esos casos, volver a grabar sale más barato que editar. Unos pocos hábitos arreglan la mayoría de los videos del celular: limpiar el lente, grabar cerca de una ventana, sostener el teléfono quieto y acercar el micrófono a quien habla. Si el problema es la grabación misma, Esteban puede grabar por ti desde ${F.half} por medio día de hasta ${F.halfHours} horas. Envía dos o tres de tus peores clips y la cotización dirá cuáles vale la pena editar.`,
        ],
      },
      {
        heading: "¿Cómo debo grabar y enviar mis videos del celular?",
        paragraphs: [
          `La guía de Esteban para grabar con iPhone para edición profesional recomienda bloquear el enfoque y la exposición, grabar en 4K a 24 o 30 cuadros por segundo, usar un micrófono de solapa y enviar archivos sin comprimir por Google Drive o Dropbox. Usa una misma velocidad de cuadros en toda la sesión, porque mezclarlas obliga a conversiones que se notan como saltos. Activa la cuadrícula para que el horizonte y los ojos de quien habla queden en las mismas líneas de un clip a otro. Nombra cada archivo con la fecha y lo que muestra. Para ideas de qué grabar hoy, el planificador gratuito de tomas diarias de este sitio lista las tomas a capturar. Con esos hábitos, una edición desde ${S.from} se ve como una producción y no como un rescate.`,
        ],
      },
    ],
    faqs: [
      { question: "¿Cuánto cuesta editar un video del celular?", answer: `Desde ${S.from} por video, con una ronda de cambios incluida. Los subtítulos cuestan ${F.sub} por video corto.` },
      { question: "¿Pueden decirme qué grabar?", answer: `Sí, en los planes mensuales: Crecimiento desde ${S.growth} al mes incluye un plan de contenido y calendario, y el plan de ${S.youFilm} al mes además escribe, edita y publica.` },
      { question: "Mi video está oscuro o borroso. ¿Lo pueden arreglar?", answer: "La edición puede mejorar el color y el sonido, pero no recupera un detalle que nunca se grabó. Envía una muestra y la cotización dirá si vale la pena editarlo." },
      { question: "¿Necesito una cámara especial?", answer: "No. Un teléfono reciente alcanza si el lente está limpio, la luz es buena y el sonido está cerca." },
      { question: "¿Los subtítulos pueden ir en español?", answer: "Sí. Esteban es bilingüe, con inglés fluido, y los subtítulos pueden ir en español, inglés o ambos." },
    ],
    dive: {
      id: "celular-detalles",
      title: "Cómo enviar clips del celular",
      destinations: "Archivos, muestras y qué incluir",
      sections: [
        { heading: "¿Qué debo enviar primero?", paragraphs: ["Dos o tres clips de muestra, archivos originales y no descargas de una aplicación, además de dónde publicas y cada cuánto quieres hacerlo. La cotización dirá qué clips vale la pena editar y cuánto cuesta cada línea."] },
        { heading: "¿Qué recibo?", paragraphs: ["Un video vertical terminado en el formato en que publicas, con subtítulos si los pediste, y una ronda de cambios. Envía todos los cambios en una sola lista."] },
      ],
    },
  },
];
