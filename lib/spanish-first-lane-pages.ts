import { PACKAGE_PRICES, RETAINER_TERMS, SOCIAL_RETAINERS, usd } from "@/lib/pricing";
import { F, type CreatorEnPage, type CreatorEsPage } from "@/lib/creator-lane-pages";

/**
 * Spanish-first lane pages (2026-12-07): three bilingual pairs for Spanish-first
 * creators and owners. Evidence: vault client-esteban-media
 * wiki/esteban-colombian-spanish-first-lane-2026-12-07.md (autocomplete reads,
 * 2026-12-07, and the owner's note that Esteban is Colombian).
 *
 * Every dollar figure is read from lib/pricing.ts. The platform and AI claims
 * on the explainer page were read from the primary pages named in SOURCES on
 * 2026-12-07 (Google Search Central pages and the Ahrefs study, each with the
 * date printed on the page). Any number that could not be read at its source
 * is left out. The time-zone statement was checked against the IANA time zone
 * database (America/Bogota has no daylight saving time; America/New_York does).
 * No client result, birthplace, city, school or family detail is invented;
 * Esteban is never called solo or one-person; no drone work is described.
 */

// ---- figures (one place, read from pricing) -------------------------------
const growthMonthly = PACKAGE_PRICES.crecimiento.kind === "from" ? usd(PACKAGE_PRICES.crecimiento.amount) : "";

export const SF = {
  from: F.from,
  growth: growthMonthly,
  sub: F.sub,
  yt1: F.yt1,
  yt2: F.yt2,
  yt3: F.yt3,
  yt1Min: F.yt1Min,
  yt2Min: F.yt2Min,
  yt3Min: F.yt3Min,
  yt1MinEs: F.yt1MinEs,
  yt2MinEs: F.yt2MinEs,
  yt3MinEs: F.yt3MinEs,
  week1: F.week1,
  week2: F.week2,
  week3: F.week3,
  minWeeks: F.weeklyMinWeeks,
  half: F.half,
  halfHours: F.halfHours,
  youFilm: usd(SOCIAL_RETAINERS.youFilm.usd),
  notice: RETAINER_TERMS.cancelNoticeDays,
};

/** Primary sources read on 2026-12-07; the dates are the "last updated" dates printed on each page. */
export const SOURCES = {
  video: "https://developers.google.com/search/docs/appearance/video",
  starter: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
  ranking: "https://developers.google.com/search/docs/appearance/ranking-systems-guide",
  aiFeatures: "https://developers.google.com/search/docs/appearance/ai-features",
  multilingual: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites",
  ahrefs: "https://ahrefs.com/blog/ai-brand-visibility-correlations/",
} as const;

const WEEKLY_EN = `${SF.week1} a week for 1 video, ${SF.week2} for 2 or ${SF.week3} for 3`;
const WEEKLY_ES = `${SF.week1} por semana por 1 video, ${SF.week2} por 2 o ${SF.week3} por 3`;

const EN_PATH = {
  why: "/services/why-video-and-social-content-helps-people-find-you",
  start: "/services/start-on-youtube-instagram-tiktok-spanish-speaking-south-florida",
  colombia: "/services/video-editor-for-colombian-creators-paid-in-usd",
} as const;

const ES_SLUG = {
  why: "por-que-el-contenido-en-video-y-redes-ayuda-a-que-te-encuentren",
  start: "empezar-en-youtube-instagram-tiktok-en-espanol-sur-de-florida",
  colombia: "editor-de-video-para-creadores-en-colombia-pago-en-dolares",
} as const;

/** EN path -> ES path, read by lib/language-routes.ts, the sitemap and the tests. */
export const SF_LANE_PAIRS: Record<string, string> = {
  [EN_PATH.why]: `/es/${ES_SLUG.why}`,
  [EN_PATH.start]: `/es/${ES_SLUG.start}`,
  [EN_PATH.colombia]: `/es/${ES_SLUG.colombia}`,
};

export const SF_LANE_EN_PATHS = Object.values(EN_PATH);
export const SF_LANE_ES_PATHS = Object.values(ES_SLUG).map((s) => `/es/${s}`);

const GREAT_REVIEWER = "/portfolio/great-reviewer-iphone-18";
const GREAT_REVIEWER_ES = "/es/portafolio/great-reviewer-iphone-18";
const DUPONT_EN = "/case-studies/dupont-ai-commercial";
const DUPONT_ES = "/es/casos-de-estudio/dupont-ai-commercial";

// ---------------------------------------------------------------------------
// ENGLISH
// ---------------------------------------------------------------------------
export const sfEnPages: CreatorEnPage[] = [
  // 1. why video and social content helps people find you ----------------------
  {
    path: EN_PATH.why,
    metaTitle: "Why Video and Social Content Helps People Find You",
    metaDescription: `Social posts are not a direct Google ranking factor, but video shows in Google results and YouTube feeds AI answers. Sourced explainer, with edits from ${SF.from} a video.`,
    eyebrow: "Plain-language guide · Google and AI answers · Sources cited",
    h1: `Why video and social content helps people find you on Google and in AI answers, and what it does not do.`,
    description: `A sourced explainer for small businesses and creators: what Google says about social posts and video, what a 75,000-brand study found about YouTube and AI answers, and what a first video costs from ${SF.from}.`,
    answerQuestion: "Does posting video and social content help people find my business on Google and in AI answers?",
    answerFirst: `Partly, and the honest answer has three parts. Social posts are not a direct Google ranking factor: Google's published guide to its ranking systems does not mention likes, followers or engagement. But video can appear in Google's main results, Video mode, Images and Discover, and a 75,000-brand study by Ahrefs found that YouTube mentions correlated with AI visibility more strongly than any other factor it tested, which shows a link and not a cause. Real, steady content gives engines something to find and people something to mention. Esteban Moreno Media edits that content from ${SF.from} per video.`,
    pricingQuestion: "What does it cost to make this content?",
    craftHeading: "What this page covers.",
    craft: [
      { title: "What Google says", detail: "Quotes and dates from Google Search Central, read on December 7, 2026, with the page named." },
      { title: "What a study found", detail: "The Ahrefs study of 75,000 brands, published December 12, 2025, with its own warning that correlation is not causation." },
      { title: "What to do about it", detail: `A plain next step: one real video, then a steady rhythm, from ${SF.from} per edited video.` },
    ],
    depthHeading: "What is true, what is not and what is unknown.",
    depth: [
      {
        question: "Do social media posts help my website rank on Google?",
        body: `Not directly, as far as Google's own documentation shows. Its guide to Google Search ranking systems, last updated December 1, 2026, lists the systems that sort results, and the words likes, followers, social media and engagement do not appear in it. What Google does say, in its SEO Starter Guide, is that promoting new content, including through social media promotion, leads to faster discovery by people interested in the same subject and also by search engines. So posts are a way for people to find you, not a score that moves you up a list. Anyone who sells you more followers as a ranking tactic is selling something Google does not describe. A post is worth making when a person who sees it can then find, trust and contact you.`,
      },
      {
        question: "Does video appear in Google results?",
        body: `Yes. Google's video SEO best practices, last updated December 18, 2025, say videos can appear in several places on Google, including the main search results page, Video mode, Google Images and Discover. The same page says that to be eligible for video features such as video results and Key Moments, you should create a dedicated watch page for each video, if that makes sense for your business, and make sure Google can find and fetch the video. In plain terms, a video that lives only inside a social app is not the same as a video on your own page with a clear title, a short description and the transcript or captions next to it. A published video on your own site gives Google something it describes as eligible for video results.`,
      },
      {
        question: "Does YouTube help my business show up in AI answers?",
        body: `There is a measured link, and it is not proof of cause. In a study published December 12, 2025, Ahrefs analyzed 75,000 brands and found that YouTube mentions, meaning a brand name in a YouTube video title, transcript or description, correlated with brand visibility in ChatGPT, Google's AI Mode and AI Overviews at about 0.737, the strongest of the factors it tested. Branded web mentions correlated at 0.66 to 0.71. Ahrefs reports that AI Mode and AI Overviews cite YouTube more than any other domain, and that YouTube is the sixth most-cited domain in ChatGPT. Ahrefs itself warns that correlation is not causation, so posting videos does not ensure a mention. The fair reading is that brands people talk about on video are also brands AI answers tend to name.`,
      },
      {
        question: "Does Google treat AI answers differently from normal search?",
        body: `Google says its generative AI features in Search, such as AI Overviews and AI Mode, are rooted in its core Search ranking and quality systems, and its guide, last updated December 2, 2026, says to keep prioritizing foundational SEO best practices over what it calls AEO or GEO hacks, such as a clear technical structure and unique, valuable content. That means no separate trick exists for AI answers in Google's own words. The work that serves a person is the work to do: say clearly what you do, where and for whom; show real examples; and keep the page readable by a machine as plain text. Video adds a second format of the same real work. It supports the foundation Google describes. It does not replace it.`,
      },
      {
        question: "Should I publish in Spanish, English or both?",
        body: `Publish in the language your customers use to look for you, and if you serve both, make each language a separate page. Google's guidance on multilingual sites recommends different URLs for each language version rather than changing the language by cookie or browser setting, and hreflang annotations so it can show the right version. Esteban is bilingual, with fluent English, and Spanish-first creators and owners can post the same real video with Spanish captions, English captions or both. This site's own pages are published as Spanish and English pairs for that reason. Which language is better for your audience is a question your own account answers: look at who watches, comments and asks, and make the next video in the language they use.`,
      },
    ],
    faqHeading: "Questions about video, social posts and being found.",
    faqs: [
      { question: "Is social media a Google ranking factor?", answer: "Google's published guide to its ranking systems, last updated December 1, 2026, does not mention likes, followers or engagement. Social promotion helps people discover your content, which the Google SEO Starter Guide describes, but it is not listed as a ranking score." },
      { question: "Does a video help me show up on Google?", answer: "Videos can appear on Google's main results, Video mode, Images and Discover, according to Google's video best practices. A dedicated page on your own site for each video makes it eligible for video features." },
      { question: "Does YouTube help AI answers mention me?", answer: "Ahrefs found a correlation of about 0.737 between YouTube mentions and AI visibility across 75,000 brands, the strongest factor it tested. Ahrefs notes correlation is not causation, so no result is promised." },
      { question: "What does a first video cost?", answer: `An edited video starts at ${SF.from}. Weekly editing is ${WEEKLY_EN}, with a ${SF.minWeeks}-week minimum. A written quote comes before any work.` },
      { question: "Can the videos be in Spanish and English?", answer: "Yes. Esteban is bilingual, with fluent English, and videos, captions and posts can be in Spanish, English or both." },
    ],
    relatedHeading: "Related pages.",
    related: [
      { title: "Start on YouTube, Instagram or TikTok in Spanish in South Florida", detail: "Price-first help, in person or remote.", href: EN_PATH.start },
      { title: "How much does a YouTube editor cost?", detail: "Every price by video length.", href: "/services/how-much-does-a-youtube-editor-cost" },
      { title: "Monthly video content for a small business", detail: "Flat monthly plans, price up front.", href: "/services/monthly-video-content-small-business-south-florida" },
      { title: "Por qué el contenido en video y redes ayuda a que te encuentren", detail: "La versión en español de esta página.", href: `/es/${ES_SLUG.why}` },
    ],
    proof: {
      title: "A South Florida client whose social media Esteban runs",
      text: "DuPont International Realty is a South Florida brokerage whose social media Esteban runs. It is a real estate client, and no search ranking result is claimed on this page.",
      href: DUPONT_EN,
      label: "Read the DuPont case study",
    },
    inquiry: {
      serviceId: "video_content_for_discovery",
      serviceName: "video content for being found online",
      goalPrompt: "get real video content made so more people can find my business",
      assetPrompt: "your business or channel, the language you post in, and any videos you already have",
    },
    contactSource: "why-video-social-content-helps-be-found",
    serviceName: "Video content editing for creators and small businesses",
    serviceDescription: `Edited video content for creators and small businesses, from ${SF.from} per video, in Spanish, English or both.`,
    serviceType: "Video editing",
    dive: {
      id: "sources-details",
      title: "Sources and dates",
      destinations: "Every page this guide read, with its last-updated date",
      sections: [
        {
          heading: "Which pages did this guide read?",
          paragraphs: [
            `Read on December 7, 2026. Google Search Central: [Video SEO best practices](${SOURCES.video}), last updated December 18, 2025. [SEO Starter Guide](${SOURCES.starter}), last updated December 1, 2026. [A guide to Google Search ranking systems](${SOURCES.ranking}), last updated December 1, 2026. [Optimizing for generative AI search](${SOURCES.aiFeatures}), last updated December 2, 2026. [Managing multi-regional and multilingual sites](${SOURCES.multilingual}). Study: [Ahrefs, Top Brand Visibility Factors in ChatGPT, AI Mode, and AI Overviews (75k Brands Studied)](${SOURCES.ahrefs}), December 12, 2025.`,
          ],
        },
        {
          heading: "What did this guide leave out?",
          paragraphs: ["Any number that could not be read at its source. No promise of ranking, traffic or AI mentions is made, and no client result is claimed. A study correlation is reported as a correlation."],
        },
      ],
    },
  },

  // 2. Spanish-speaking people in South Florida starting out -------------------
  {
    path: EN_PATH.start,
    metaTitle: "Start on YouTube, Instagram or TikTok in Spanish",
    metaDescription: `Spanish-speaking creators and small business owners in South Florida: price-first help to start on YouTube, Instagram or TikTok, in person or remote, from ${SF.from} a video.`,
    eyebrow: "Spanish-speaking creators and owners · South Florida · In person or remote",
    h1: `Start on YouTube, Instagram or TikTok in Spanish in South Florida, from ${SF.from} a video.`,
    description: `Esteban Moreno Media helps Spanish-speaking creators and small business owners in South Florida start on YouTube, Instagram or TikTok: editing from ${SF.from} per video, in person or remote, in Spanish and English.`,
    answerQuestion: "Who can help me start on YouTube, Instagram or TikTok in Spanish in South Florida?",
    answerFirst: `Esteban Moreno Media can, in person in Broward and Miami-Dade or remotely. Esteban is Colombian, works in Spanish and is bilingual with fluent English, so he can edit your first videos in Spanish and add English captions when you want an English audience too. An edited video starts at ${SF.from}. Weekly editing is ${WEEKLY_EN}, with a ${SF.minWeeks}-week minimum and cancellation after that. If you would rather not film alone, Esteban films from ${SF.half} for a half day of up to ${SF.halfHours} hours. A written quote with the price comes before any work.`,
    pricingQuestion: "What does it cost to start?",
    craftHeading: "What starting looks like.",
    craft: [
      { title: "A price before the first video", detail: `One edited video from ${SF.from}, or a weekly plan, written down before work starts.` },
      { title: "In Spanish, with English when you want it", detail: "Videos, captions and posts in Spanish, English or both, so a Spanish-first creator can reach both audiences." },
      { title: "In person or remote", detail: "Send clips from your phone, or have Esteban film in Broward or Miami-Dade." },
    ],
    depthHeading: "How starting works for a Spanish-speaking creator or owner.",
    depth: [
      {
        question: "What does it cost to start on YouTube, Instagram or TikTok?",
        body: `You can start with one edited video from ${SF.from}, with one round of changes included, and see the result before you commit to more. Weekly editing is ${WEEKLY_EN}, with a ${SF.minWeeks}-week minimum and cancellation after that. Subtitles are ${SF.sub} per short video. A longer YouTube video is priced by its length: ${SF.yt1} for ${SF.yt1Min} minutes, ${SF.yt2} for ${SF.yt2Min} and ${SF.yt3} for ${SF.yt3Min}. A small business that wants a monthly plan starts from ${SF.growth} a month for a plan, a calendar and edited videos. Every project gets a written quote with each line, so a price on this page is the starting point and not a surprise later. Tell Esteban what you want to make and how many videos you can film, and the quote follows.`,
      },
      {
        question: "Can I start with just my phone?",
        body: `Yes. A recent phone is enough if the lens is clean, the light comes from a window and the microphone is close to the person speaking. Send the original files, not copies saved from an app, because compressed copies lose quality an editor cannot recover. Esteban edits remotely from South Florida, or in person if you want someone beside you for your first shoot. If filming is the part you dread, a half day with Esteban from ${SF.half}, up to ${SF.halfHours} hours, gives you a bank of clips to edit over several weeks. For a new channel, the useful first goal is a first published video, not a perfect one. Send two or three clips and ask what is worth editing before you buy anything else.`,
      },
      {
        question: "Which platform should I start on, and in which language?",
        body: `Start on the one where your viewers already are, and post in the language they use. YouTube suits longer videos and the ones people search for later; Instagram and TikTok suit short vertical clips. A Spanish-first creator can also reach an English audience, because the same edit can carry Spanish speech with English captions, or the reverse. Esteban is bilingual, with fluent English, so captions in both languages are written by someone who speaks both. For a small business, begin with one account and a rhythm you can keep, and add a second platform after a month. If you are not sure, tell Esteban who you want to reach and in which language, and the quote will propose a first plan.`,
      },
      {
        question: "Who is Esteban, and what has he published?",
        body: `Esteban Moreno Media is a small, AI-first video studio in Fort Lauderdale, led by Esteban, who is Colombian, bilingual and fluent in English. He works with a second camera operator and a network of partners when a project needs them. A published creator-style example is the vertical content video made for The Great Reviewer, shown as the format and with no audience result claimed. Esteban also runs the social media for DuPont International Realty, a South Florida brokerage; it is a real estate client, not a creator channel. Nothing on this page promises followers, views or income. What it offers is clear editing, a written price and a bilingual person to talk to in the language you prefer.`,
      },
    ],
    faqHeading: "Questions before starting in Spanish.",
    faqs: [
      { question: "How much is the first video?", answer: `An edited video starts at ${SF.from}, with one round of changes included. Weekly editing is ${WEEKLY_EN}.` },
      { question: "Can we talk in Spanish?", answer: "Yes. Esteban works in Spanish and is bilingual, with fluent English, so you can explain what you want in the language you are most comfortable in." },
      { question: "Can my videos reach an English audience too?", answer: "Yes. The same video can carry Spanish speech with English captions, or English speech with Spanish captions, or both." },
      { question: "Do you work in person?", answer: `Yes, in Broward and Miami-Dade. Filming starts from ${SF.half} for a half day of up to ${SF.halfHours} hours, and editing can be done remotely.` },
      { question: "Do you promise followers or views?", answer: "No. Nothing on this site promises followers, views or income. The work is editing and, if you want it, filming, with a written price." },
    ],
    relatedHeading: "Related pages.",
    related: [
      { title: "Why video and social content helps people find you", detail: "A sourced explainer on Google and AI answers.", href: EN_PATH.why },
      { title: "Who can help me start a YouTube channel?", detail: "The start-a-channel page.", href: "/services/start-a-youtube-channel-help" },
      { title: "How much does a YouTube editor cost?", detail: "Every price by video length.", href: "/services/how-much-does-a-youtube-editor-cost" },
      { title: "Empezar en YouTube, Instagram o TikTok en español", detail: "La versión en español de esta página.", href: `/es/${ES_SLUG.start}` },
    ],
    proof: {
      title: "A published creator-style video",
      text: "A published vertical content video Esteban Moreno Media produced and edited for The Great Reviewer, shown as an example of the format. No audience or commercial result is claimed.",
      href: GREAT_REVIEWER,
      label: "Watch the example",
    },
    inquiry: {
      serviceId: "spanish_first_start",
      serviceName: "starting on YouTube, Instagram or TikTok in Spanish",
      goalPrompt: "start my channel or my business video content in Spanish",
      assetPrompt: "the platform you want, the language you will speak, and any clips you already have",
    },
    contactSource: "spanish-first-start-south-florida",
    serviceName: "Video editing and filming for Spanish-speaking creators and owners in South Florida",
    serviceDescription: `Editing from ${SF.from} per video, weekly plans and filming from ${SF.half} a half day for Spanish-speaking creators and small business owners in South Florida, in Spanish and English.`,
    serviceType: "Video editing",
    dive: {
      id: "spanish-first-start-details",
      title: "How the first week goes",
      destinations: "What to send, what you get back and when you can stop",
      sections: [
        { heading: "What do I send first?", paragraphs: ["Two or three clips, the platform where you want to post and the language you will speak. A written quote lists each line before work starts."] },
        { heading: "Can I stop?", paragraphs: [`Weekly editing has a ${SF.minWeeks}-week minimum, and after that you can cancel any week. A monthly plan runs on the terms in its written quote.`] },
      ],
    },
  },

  // 3. Colombia-based creators and small businesses ------------------------------
  {
    path: EN_PATH.colombia,
    metaTitle: "Video Editor for Colombian Creators, Paid in USD",
    metaDescription: `A US-based, bilingual video editor for creators and small businesses in Colombia, priced in US dollars from ${SF.from} a video. Esteban is Colombian. Spanish direction, English captions.`,
    eyebrow: "Colombia-based creators and small businesses · Remote · Priced in USD",
    h1: `A US-based video editor for creators and small businesses in Colombia, priced in US dollars from ${SF.from} a video.`,
    description: `Esteban Moreno Media edits remotely for creators and small businesses in Colombia: Spanish direction, English captions for a US audience, files handed off in the cloud, priced in US dollars from ${SF.from} per video.`,
    answerQuestion: "Can a creator or small business in Colombia hire a US-based video editor and pay in US dollars?",
    answerFirst: `Yes. Esteban Moreno Media edits remotely from South Florida for creators and small businesses in Colombia, with prices in US dollars: an edited video starts at ${SF.from}, and weekly editing is ${WEEKLY_EN}, with a ${SF.minWeeks}-week minimum. Esteban is Colombian, works in Spanish and is bilingual with fluent English, so you can direct the edit in Spanish and get English captions for a US audience. Colombia has no daylight saving time, so your clock matches Florida in winter and runs one hour behind it in summer. A written quote comes before any work.`,
    pricingQuestion: "What do the prices look like in US dollars?",
    craftHeading: "What working from Colombia looks like.",
    craft: [
      { title: "Prices in US dollars", detail: `One edited video from ${SF.from}, and weekly editing at ${WEEKLY_EN}, written in the quote.` },
      { title: "Direct the edit in Spanish", detail: "Notes, revisions and style references can be in Spanish; captions can be in English, Spanish or both." },
      { title: "Cloud handoff", detail: "Footage moves through shared folders, and the finished video comes back as a review link." },
    ],
    depthHeading: "How a Colombian creator or business works with a US-based editor.",
    depth: [
      {
        question: "What does it cost, and in which currency?",
        body: `Prices are published and quoted in US dollars. An edited video starts at ${SF.from}, with one round of changes included, and weekly editing is ${WEEKLY_EN}, with a ${SF.minWeeks}-week minimum and cancellation after that. Subtitles are ${SF.sub} per short video. A YouTube video is priced by its length: ${SF.yt1} for ${SF.yt1Min} minutes, ${SF.yt2} for ${SF.yt2Min} and ${SF.yt3} for ${SF.yt3Min}. A small business that wants a monthly plan starts from ${SF.growth} a month for a plan, a calendar and edited videos. A written quote lists each line before work starts. Ask the quote how you will pay, because the payment method is confirmed in the quote and this page does not list one. The price is in dollars, so what you send in pesos depends on the exchange rate on the day you pay.`,
      },
      {
        question: "Is the time difference a problem?",
        body: `Usually not. Colombia is on UTC minus 5 all year and does not change its clocks, according to the IANA time zone database. Florida is on Eastern Time, which is also UTC minus 5 in winter, so a Colombian morning is a Florida morning from November to March. During US daylight saving time, from March to November, Florida is one hour ahead, so a message sent at 9 in the morning in Bogotá arrives at 10 in Florida. Esteban works from South Florida, which means your working day and his overlap for most of it. Send footage at the end of your day, and notes come back through the review link. The overlap is useful for a quick call in Spanish when a revision is easier to explain out loud.`,
      },
      {
        question: "How do I send footage and get the video back?",
        body: `Footage and the brief move through shared folders such as Google Drive, Dropbox or Frame.io. Organize a project in one folder: the main footage, the audio, your logo, and a short note about the goal of the video and where it will be posted. Send the original files, not copies saved from a messaging app. Esteban handles the editing, color, sound cleanup and captions, and delivers a review link where you can leave comments at exact moments in the video. For the longer handoff steps, see the remote editing handoff guide linked below. If you work in Spanish, the notes can be in Spanish, and the captions can be written in English for a US audience, in Spanish for yours, or in both.`,
      },
      {
        question: "Has Esteban worked in Colombia before?",
        body: `Esteban is Colombian, and in 2021 he worked in Colombia for the Medellín agency Jungelbox on a corporate video for Banacol, a banana and plantain exporter in Urabá, Antioquia. His role was the aerial footage; the agency produced and edited the video. The case study states his role exactly as he described it and claims no client result; read it for the details instead of relying on a summary here. That is past agency work in Colombia. It is not a promise about your project, and it is the only Colombian client work published on this site. For your own project, the best proof is a small first edit: send one clip, get a written price, and judge the result before you commit to a weekly plan. Nothing here promises views, followers or sales.`,
      },
    ],
    faqHeading: "Questions from Colombia before hiring.",
    faqs: [
      { question: "Are the prices in US dollars?", answer: `Yes. An edited video starts at ${SF.from}, and weekly editing is ${WEEKLY_EN}. The quote confirms how to pay.` },
      { question: "Can I give directions in Spanish?", answer: "Yes. Esteban is Colombian, works in Spanish and is bilingual, with fluent English. Notes and revisions can be in Spanish." },
      { question: "Can the captions be in English for a US audience?", answer: "Yes. Captions can be in English, Spanish or both on the same video." },
      { question: "What is the time difference with Florida?", answer: "Colombia does not change its clocks. Florida matches Colombia in winter and is one hour ahead during US daylight saving time, from March to November." },
      { question: "Can I stop whenever I want?", answer: `Weekly editing has a ${SF.minWeeks}-week minimum, and after that you can cancel any week.` },
    ],
    relatedHeading: "Related pages.",
    related: [
      { title: "Remote video editing for Colombia", detail: "The full Colombia service page.", href: "/services/remote-video-editing-colombia" },
      { title: "How to hand off footage for remote editing", detail: "The handoff guide.", href: "/guides/remote-video-editing-handoff" },
      { title: "How much does a YouTube editor cost?", detail: "Every price by video length.", href: "/services/how-much-does-a-youtube-editor-cost" },
      { title: "Editor de video para creadores en Colombia", detail: "La versión en español de esta página.", href: `/es/${ES_SLUG.colombia}` },
    ],
    proof: {
      title: "Past agency work in Colombia",
      text: "In 2021 Esteban delivered the aerial footage in Colombia for the Medellín agency Jungelbox's corporate video for Banacol; the agency edited the video. The case study states his role exactly and claims no client result.",
      href: "/case-studies/banacol",
      label: "Read the Banacol case study",
    },
    inquiry: {
      serviceId: "colombia_creator_editing",
      serviceName: "video editing for Colombia-based creators and businesses",
      goalPrompt: "get my videos edited by a bilingual editor and pay in US dollars",
      assetPrompt: "your channel or business, the language of the video, and a link to one clip",
    },
    contactSource: "colombia-creator-editing-usd",
    serviceName: "Remote video editing for creators and small businesses in Colombia",
    serviceDescription: `Remote editing from ${SF.from} per video in US dollars for creators and small businesses in Colombia, with Spanish direction and English or Spanish captions.`,
    serviceType: "Video editing",
    dive: {
      id: "colombia-details",
      title: "How the first project starts",
      destinations: "What to send, the quote and the review link",
      sections: [
        { heading: "What do I send first?", paragraphs: ["One clip or a link to your channel, the language of the video and where it will be posted. A written quote in US dollars follows, with each line listed."] },
        { heading: "Where are the existing Colombia pages?", paragraphs: ["The full service page is [Remote video editing for Colombia](/services/remote-video-editing-colombia), and the Spanish version is [Edición de video remota para Colombia](/es/edicion-de-video-remota-colombia). The Banacol work is described on its [case study](/case-studies/banacol)."] },
      ],
    },
  },
];

// ---------------------------------------------------------------------------
// SPANISH
// ---------------------------------------------------------------------------
export const sfEsPages: CreatorEsPage[] = [
  // 1. por que el contenido ayuda a que te encuentren -----------------------------
  {
    slug: ES_SLUG.why,
    title: "Por qué tener contenido en video y redes ayuda a que te encuentren (Google y la IA)",
    metadataTitle: "Video y Redes: Por Qué Te Encuentran",
    description: `Una explicación con fuentes para negocios pequeños y creadores: lo que dice Google sobre las publicaciones en redes y el video, lo que halló un estudio de 75,000 marcas sobre YouTube y las respuestas de IA, y cuánto cuesta un primer video desde ${SF.from}.`,
    metaDescription: `Las redes no son un factor directo de Google, pero el video aparece en Google y YouTube alimenta la IA. Guía con fuentes; edición desde ${SF.from}.`,
    eyebrow: "Guía en lenguaje claro / Google y respuestas de IA / Con fuentes",
    h1: "¿Por qué tener contenido en video y redes ayuda a que te encuentren en Google y en la IA, y qué no hace?",
    lead: `Una respuesta honesta con fuentes de Google y de un estudio de 75,000 marcas. La edición de un video empieza en ${SF.from}.`,
    keyword: "por qué el video y las redes ayudan a que te encuentren",
    answerQuestion: "¿Publicar video y contenido en redes ayuda a que la gente encuentre mi negocio en Google y en las respuestas de IA?",
    answerFirst: `En parte, y la respuesta honesta tiene tres partes. Las publicaciones en redes no son un factor directo de posicionamiento en Google: la guía publicada por Google sobre sus sistemas de clasificación no menciona los me gusta, los seguidores ni la interacción. Pero el video puede aparecer en los resultados principales de Google, en el modo Videos, en Imágenes y en Discover, y un estudio de Ahrefs con 75,000 marcas halló que las menciones en YouTube se correlacionaron con la visibilidad en la IA más que cualquier otro factor probado; eso muestra un vínculo, no una causa. El contenido real y constante da a los buscadores algo que encontrar y a las personas algo que mencionar. Esteban Moreno Media edita ese contenido desde ${SF.from} por video.`,
    bestFor: [
      "Dueños de negocios y creadores que quieren saber qué hace de verdad el video para que los encuentren.",
      "Quienes dudan si vale la pena publicar si Google no cuenta los seguidores.",
      "Quienes prefieren datos con fuente a promesas.",
    ],
    scopingQuestions: [
      "¿Tienes un sitio web o solo redes sociales?",
      "¿En qué idioma te buscan tus clientes?",
      "¿Ya tienes videos que podamos editar?",
    ],
    projectFit: `Para ver trabajo real, revisa el [caso de DuPont International Realty](${DUPONT_ES}), una inmobiliaria del sur de Florida cuyas redes maneja Esteban; es un cliente inmobiliario y esta página no afirma ningún resultado de posicionamiento. Si quieres empezar, lee [empezar en YouTube, Instagram o TikTok en español](/es/${ES_SLUG.start}). La versión en inglés está en [Why video and social content helps people find you](${EN_PATH.why}).`,
    sectionsHeading: "Lo que es cierto, lo que no y lo que no se sabe.",
    sections: [
      {
        heading: "¿Las publicaciones en redes sociales ayudan a que mi sitio web suba en Google?",
        paragraphs: [
          `No de forma directa, hasta donde muestra la propia documentación de Google. Su guía de los sistemas de clasificación de la Búsqueda de Google, actualizada por última vez el 1 de diciembre de 2026, enumera los sistemas que ordenan los resultados, y las palabras me gusta, seguidores, redes sociales e interacción no aparecen en ella. Lo que sí dice Google en su Guía de inicio de SEO es que promocionar el contenido nuevo, incluida la promoción en redes sociales, lleva a un descubrimiento más rápido por parte de personas interesadas en el mismo tema y también de los buscadores. Así que las publicaciones son una forma de que la gente te encuentre, no un puntaje que te sube en una lista. Quien te venda seguidores como táctica de posicionamiento vende algo que Google no describe. Una publicación vale la pena cuando quien la ve puede encontrarte, confiar en ti y contactarte.`,
        ],
      },
      {
        heading: "¿El video aparece en los resultados de Google?",
        paragraphs: [
          `Sí. Las prácticas recomendadas de SEO para video de Google, actualizadas por última vez el 18 de diciembre de 2025, dicen que los videos pueden aparecer en varios lugares de Google, entre ellos la página principal de resultados, el modo Videos, Google Imágenes y Discover. La misma página dice que, para ser elegible para funciones de video como los resultados de video y los Momentos clave, conviene crear una página de visualización dedicada para cada video, si tiene sentido para tu negocio, y asegurarte de que Google pueda encontrar y descargar el video. En palabras sencillas, un video que vive solo dentro de una aplicación social no es lo mismo que un video en tu propia página con un título claro, una descripción breve y la transcripción o los subtítulos al lado. Un video publicado en tu sitio le da a Google algo que él mismo describe como elegible para resultados de video.`,
        ],
      },
      {
        heading: "¿YouTube ayuda a que mi negocio aparezca en las respuestas de IA?",
        paragraphs: [
          `Hay un vínculo medido, y no es prueba de causa. En un estudio publicado el 12 de diciembre de 2025, Ahrefs analizó 75,000 marcas y halló que las menciones en YouTube, es decir, el nombre de una marca en el título, la transcripción o la descripción de un video, se correlacionaron con la visibilidad de la marca en ChatGPT, el Modo IA de Google y las Vistas creadas con IA en alrededor de 0.737, el más fuerte de los factores que probó. Las menciones de marca en la web se correlacionaron entre 0.66 y 0.71. Ahrefs informa que el Modo IA y las Vistas creadas con IA citan a YouTube más que a cualquier otro dominio, y que YouTube es el sexto dominio más citado en ChatGPT. El propio Ahrefs advierte que correlación no es causalidad, así que publicar videos no asegura una mención. La lectura justa es que las marcas de las que se habla en video también son las que las respuestas de IA suelen nombrar.`,
        ],
      },
      {
        heading: "¿Google trata las respuestas de IA de forma distinta a la búsqueda normal?",
        paragraphs: [
          `Google dice que sus funciones de IA generativa en la Búsqueda, como las Vistas creadas con IA y el Modo IA, se basan en sus sistemas centrales de clasificación y calidad, y su guía, actualizada por última vez el 2 de diciembre de 2026, dice que se sigan priorizando las prácticas básicas de SEO por encima de lo que llama trucos de AEO o GEO, como una estructura técnica clara y contenido único y valioso. Eso significa que, en palabras de Google, no existe un truco aparte para las respuestas de IA. El trabajo que sirve a una persona es el trabajo que hay que hacer: decir con claridad qué haces, dónde y para quién; mostrar ejemplos reales; y mantener la página legible como texto simple para una máquina. El video suma un segundo formato del mismo trabajo real. Apoya la base que describe Google. No la reemplaza.`,
        ],
      },
      {
        heading: "¿Debo publicar en español, en inglés o en ambos?",
        paragraphs: [
          `Publica en el idioma que usan tus clientes para buscarte, y si atiendes a ambos, haz de cada idioma una página aparte. La guía de Google sobre sitios multilingües recomienda usar direcciones distintas para cada versión de idioma, en lugar de cambiar el idioma con una cookie o un ajuste del navegador, y usar anotaciones hreflang para que pueda mostrar la versión correcta. Esteban es bilingüe, con inglés fluido, y los creadores y dueños que piensan primero en español pueden publicar el mismo video real con subtítulos en español, en inglés o en ambos. Las páginas de este sitio se publican en pares en español e inglés por esa razón. Cuál idioma conviene a tu audiencia lo responde tu propia cuenta: mira quién ve, comenta y pregunta, y haz el siguiente video en el idioma que usan.`,
        ],
      },
    ],
    faqs: [
      { question: "¿Las redes sociales son un factor de posicionamiento en Google?", answer: "La guía publicada por Google sobre sus sistemas de clasificación, actualizada el 1 de diciembre de 2026, no menciona los me gusta, los seguidores ni la interacción. La promoción en redes ayuda a que la gente descubra tu contenido, como describe la Guía de inicio de SEO de Google, pero no figura como un puntaje de clasificación." },
      { question: "¿Un video me ayuda a aparecer en Google?", answer: "Los videos pueden aparecer en los resultados principales de Google, el modo Videos, Imágenes y Discover, según las prácticas recomendadas de video de Google. Una página dedicada en tu sitio para cada video lo hace elegible para las funciones de video." },
      { question: "¿YouTube ayuda a que las respuestas de IA me mencionen?", answer: "Ahrefs halló una correlación de alrededor de 0.737 entre las menciones en YouTube y la visibilidad en la IA en 75,000 marcas, el factor más fuerte que probó. Ahrefs aclara que correlación no es causalidad, así que no se promete ningún resultado." },
      { question: "¿Cuánto cuesta un primer video?", answer: `Un video editado empieza en ${SF.from}. La edición semanal cuesta ${WEEKLY_ES}, con un mínimo de ${SF.minWeeks} semanas. Una cotización escrita viene antes de cualquier trabajo.` },
      { question: "¿Los videos pueden ir en español y en inglés?", answer: "Sí. Esteban es bilingüe, con inglés fluido, y los videos, subtítulos y publicaciones pueden ir en español, inglés o ambos." },
    ],
    dive: {
      id: "fuentes-detalles",
      title: "Fuentes y fechas",
      destinations: "Cada página que leyó esta guía, con su fecha de actualización",
      sections: [
        {
          heading: "¿Qué páginas leyó esta guía?",
          paragraphs: [
            `Leídas el 7 de diciembre de 2026. Google Search Central: [Video SEO best practices](${SOURCES.video}), actualizada el 18 de diciembre de 2025. [SEO Starter Guide](${SOURCES.starter}), actualizada el 1 de diciembre de 2026. [A guide to Google Search ranking systems](${SOURCES.ranking}), actualizada el 1 de diciembre de 2026. [Optimizing for generative AI search](${SOURCES.aiFeatures}), actualizada el 2 de diciembre de 2026. [Managing multi-regional and multilingual sites](${SOURCES.multilingual}). Estudio: [Ahrefs, Top Brand Visibility Factors in ChatGPT, AI Mode, and AI Overviews (75k Brands Studied)](${SOURCES.ahrefs}), 12 de diciembre de 2025. Las fuentes están en inglés; los nombres de las funciones de Google se tradujeron aquí.`,
          ],
        },
        {
          heading: "¿Qué dejó fuera esta guía?",
          paragraphs: ["Cualquier cifra que no se pudo leer en su fuente. No se promete posicionamiento, tráfico ni menciones de IA, y no se afirma ningún resultado de clientes. Una correlación de un estudio se informa como correlación."],
        },
      ],
    },
  },

  // 2. empezar en español en el sur de Florida -----------------------------------
  {
    slug: ES_SLUG.start,
    title: "Empezar en YouTube, Instagram o TikTok en español en el sur de Florida",
    metadataTitle: "Empezar en Redes en Español",
    description: `Esteban Moreno Media ayuda a creadores y dueños de negocios pequeños que hablan español en el sur de Florida a empezar en YouTube, Instagram o TikTok: edición desde ${SF.from} por video, en persona o remota, en español y en inglés.`,
    metaDescription: `Empezar en YouTube, Instagram o TikTok en español en el sur de Florida: precio primero, en persona o remoto, desde ${SF.from} por video.`,
    eyebrow: "Creadores y dueños en español / Sur de Florida / En persona o remoto",
    h1: `Empezar en YouTube, Instagram o TikTok en español en el sur de Florida, desde ${SF.from} por video.`,
    lead: `Con el precio a la vista: un video editado desde ${SF.from}, edición semanal y filmación desde ${SF.half} por medio día, en español y en inglés.`,
    keyword: "empezar en youtube instagram tiktok en español sur de florida",
    answerQuestion: "¿Quién puede ayudarme a empezar en YouTube, Instagram o TikTok en español en el sur de Florida?",
    answerFirst: `Esteban Moreno Media, en persona en Broward y Miami-Dade o de forma remota. Esteban es colombiano, trabaja en español y es bilingüe, con inglés fluido, así que puede editar tus primeros videos en español y sumar subtítulos en inglés cuando quieras llegar también a una audiencia en inglés. Un video editado empieza en ${SF.from}. La edición semanal cuesta ${WEEKLY_ES}, con un mínimo de ${SF.minWeeks} semanas y cancelación después. Si prefieres no grabar solo, Esteban graba desde ${SF.half} por medio día de hasta ${SF.halfHours} horas. Una cotización escrita con el precio viene antes de cualquier trabajo.`,
    bestFor: [
      "Creadores nuevos que hablan español y quieren publicar su primer video sin saber por dónde empezar.",
      "Dueños de negocios pequeños que quieren un precio claro antes de decidir.",
      "Quienes quieren llegar a una audiencia en español y también a una en inglés.",
    ],
    scopingQuestions: [
      "¿En qué plataforma quieres empezar?",
      "¿En qué idioma hablarás en tus videos?",
      "¿Ya tienes clips grabados o empiezas de cero?",
    ],
    projectFit: `Para ver el formato, mira el [video de contenido publicado para The Great Reviewer](${GREAT_REVIEWER_ES}), mostrado como ejemplo del formato y sin ningún resultado de audiencia. Para entender por qué publicar ayuda a que te encuentren, lee [por qué el contenido en video y redes ayuda a que te encuentren](/es/${ES_SLUG.why}). Los precios por duración están en [cuánto cuesta un editor de YouTube](/es/cuanto-cuesta-un-editor-de-youtube). La versión en inglés está en [Start on YouTube, Instagram or TikTok in Spanish](${EN_PATH.start}).`,
    sectionsHeading: "¿Cómo empiezo en español sin gastar de más?",
    sections: [
      {
        heading: "¿Cuánto cuesta empezar en YouTube, Instagram o TikTok?",
        paragraphs: [
          `Puedes empezar con un video editado desde ${SF.from}, con una ronda de cambios incluida, y ver el resultado antes de comprometerte con más. La edición semanal cuesta ${WEEKLY_ES}, con un mínimo de ${SF.minWeeks} semanas y cancelación después. Los subtítulos cuestan ${SF.sub} por video corto. Un video largo de YouTube se cotiza por su duración: ${SF.yt1} por ${SF.yt1MinEs} minutos, ${SF.yt2} por ${SF.yt2MinEs} y ${SF.yt3} por ${SF.yt3MinEs}. Un negocio pequeño que quiere un plan mensual empieza desde ${SF.growth} al mes por un plan, un calendario y videos editados. Cada proyecto recibe una cotización escrita con cada línea, así que el precio de esta página es el punto de partida y no una sorpresa. Dile a Esteban qué quieres hacer y cuántos videos puedes grabar, y la cotización llega después.`,
        ],
      },
      {
        heading: "¿Puedo empezar solo con mi teléfono?",
        paragraphs: [
          `Sí. Un teléfono reciente alcanza si el lente está limpio, la luz entra por una ventana y el micrófono está cerca de quien habla. Envía los archivos originales, no copias guardadas desde una aplicación, porque las copias comprimidas pierden una calidad que el editor no puede recuperar. Esteban edita de forma remota desde el sur de Florida, o en persona si quieres a alguien a tu lado en tu primera grabación. Si grabar es lo que más te cuesta, medio día con Esteban desde ${SF.half}, hasta ${SF.halfHours} horas, te deja un banco de clips para editar durante varias semanas. Para un canal nuevo, la primera meta útil es publicar un primer video, no uno perfecto. Envía dos o tres clips y pregunta cuáles vale la pena editar antes de comprar nada más.`,
        ],
      },
      {
        heading: "¿En qué plataforma conviene empezar y en qué idioma?",
        paragraphs: [
          `Empieza donde ya están tus espectadores y publica en el idioma que usan. YouTube sirve para videos más largos y los que la gente busca después; Instagram y TikTok sirven para clips verticales cortos. Quien piensa primero en español también puede llegar a una audiencia en inglés, porque la misma edición puede llevar voz en español con subtítulos en inglés, o al revés. Esteban es bilingüe, con inglés fluido, así que los subtítulos en los dos idiomas los escribe alguien que habla ambos. Para un negocio pequeño, empieza con una cuenta y un ritmo que puedas mantener, y suma una segunda plataforma después de un mes. Si no estás seguro, dile a Esteban a quién quieres llegar y en qué idioma, y la cotización propondrá un primer plan.`,
        ],
      },
      {
        heading: "¿Quién es Esteban y qué ha publicado?",
        paragraphs: [
          `Esteban Moreno Media es un estudio de video pequeño, con la IA como base de trabajo, en Fort Lauderdale, dirigido por Esteban, que es colombiano, bilingüe y con inglés fluido. Trabaja con un segundo camarógrafo y una red de aliados cuando un proyecto lo necesita. Un ejemplo publicado al estilo de creador es el video vertical hecho para The Great Reviewer, mostrado como formato y sin ningún resultado de audiencia. Esteban también maneja las redes de DuPont International Realty, una inmobiliaria del sur de Florida; es un cliente inmobiliario, no un canal de creador. Nada en esta página promete seguidores, vistas ni ingresos. Lo que ofrece es edición clara, un precio por escrito y una persona bilingüe con quien hablar en el idioma que prefieras.`,
        ],
      },
    ],
    faqs: [
      { question: "¿Cuánto cuesta el primer video?", answer: `Un video editado empieza en ${SF.from}, con una ronda de cambios incluida. La edición semanal cuesta ${WEEKLY_ES}.` },
      { question: "¿Podemos hablar en español?", answer: "Sí. Esteban trabaja en español y es bilingüe, con inglés fluido, así que puedes explicar lo que quieres en el idioma en que te sientas más cómodo." },
      { question: "¿Mis videos pueden llegar también a una audiencia en inglés?", answer: "Sí. El mismo video puede llevar voz en español con subtítulos en inglés, o voz en inglés con subtítulos en español, o ambos." },
      { question: "¿Trabajan en persona?", answer: `Sí, en Broward y Miami-Dade. La filmación empieza desde ${SF.half} por medio día de hasta ${SF.halfHours} horas, y la edición puede hacerse de forma remota.` },
      { question: "¿Prometen seguidores o vistas?", answer: "No. Nada en este sitio promete seguidores, vistas ni ingresos. El trabajo es edición y, si lo quieres, filmación, con un precio por escrito." },
    ],
    dive: {
      id: "empezar-detalles",
      title: "Cómo es la primera semana",
      destinations: "Qué enviar, qué recibes y cuándo puedes parar",
      sections: [
        { heading: "¿Qué envío primero?", paragraphs: ["Dos o tres clips, la plataforma donde quieres publicar y el idioma en que hablarás. Una cotización escrita enumera cada línea antes de empezar."] },
        { heading: "¿Puedo parar?", paragraphs: [`La edición semanal tiene un mínimo de ${SF.minWeeks} semanas, y después puedes cancelar cualquier semana. Un plan mensual sigue las condiciones de su cotización escrita.`] },
      ],
    },
  },

  // 3. creadores y negocios en Colombia ------------------------------------------
  {
    slug: ES_SLUG.colombia,
    title: "Editor de video en Estados Unidos para creadores y negocios en Colombia, con pago en dólares",
    metadataTitle: "Editor de Video para Colombia, USD",
    description: `Esteban Moreno Media edita de forma remota para creadores y negocios pequeños en Colombia: dirección en español, subtítulos en inglés para una audiencia en Estados Unidos, entrega por la nube y precios en dólares desde ${SF.from} por video.`,
    metaDescription: `Editor bilingüe en EE. UU. para creadores y negocios en Colombia: precios en dólares desde ${SF.from} por video. Esteban es colombiano. Dirección en español.`,
    eyebrow: "Creadores y negocios en Colombia / Remoto / Precios en dólares",
    h1: `Un editor de video en Estados Unidos para creadores y negocios pequeños en Colombia, con precios en dólares desde ${SF.from} por video.`,
    lead: `Dirige la edición en español y recibe subtítulos en inglés para una audiencia en Estados Unidos. Un video editado desde ${SF.from}.`,
    keyword: "editor de video estados unidos para colombia pago en dólares",
    answerQuestion: "¿Puede un creador o un negocio pequeño en Colombia contratar a un editor de video en Estados Unidos y pagar en dólares?",
    answerFirst: `Sí. Esteban Moreno Media edita de forma remota desde el sur de Florida para creadores y negocios pequeños en Colombia, con precios en dólares: un video editado empieza en ${SF.from}, y la edición semanal cuesta ${WEEKLY_ES}, con un mínimo de ${SF.minWeeks} semanas. Esteban es colombiano, trabaja en español y es bilingüe, con inglés fluido, así que puedes dirigir la edición en español y recibir subtítulos en inglés para una audiencia en Estados Unidos. Colombia no cambia la hora por horario de verano, así que tu reloj coincide con el de Florida en invierno y va una hora atrás en verano. Una cotización escrita viene antes de cualquier trabajo.`,
    bestFor: [
      "Creadores en Colombia que quieren llegar a una audiencia en inglés en Estados Unidos.",
      "Negocios pequeños y agencias en Bogotá, Medellín, Cali o Barranquilla que quieren un editor bilingüe.",
      "Quienes prefieren un precio claro en dólares antes de empezar.",
    ],
    scopingQuestions: [
      "¿En qué idioma está el video y en cuál serán los subtítulos?",
      "¿Cuántos videos al mes necesitas?",
      "¿Dónde se publicará cada video?",
    ],
    projectFit: `La página completa del servicio es [edición de video remota para Colombia](/es/edicion-de-video-remota-colombia). El trabajo de Esteban en Colombia está en el [caso de estudio de Banacol](/es/casos-de-estudio/banacol), trabajo pasado para una agencia, con su función descrita tal como él la contó y sin ningún resultado de cliente. Para empezar desde cero, lee [cómo empezar un canal de YouTube](/es/empezar-canal-youtube). La versión en inglés está en [Video editor for Colombian creators, paid in USD](${EN_PATH.colombia}).`,
    sectionsHeading: "¿Cómo trabaja un creador o negocio en Colombia con un editor en Estados Unidos?",
    sections: [
      {
        heading: "¿Cuánto cuesta y en qué moneda?",
        paragraphs: [
          `Los precios se publican y se cotizan en dólares estadounidenses. Un video editado empieza en ${SF.from}, con una ronda de cambios incluida, y la edición semanal cuesta ${WEEKLY_ES}, con un mínimo de ${SF.minWeeks} semanas y cancelación después. Los subtítulos cuestan ${SF.sub} por video corto. Un video de YouTube se cotiza por su duración: ${SF.yt1} por ${SF.yt1MinEs} minutos, ${SF.yt2} por ${SF.yt2MinEs} y ${SF.yt3} por ${SF.yt3MinEs}. Un negocio pequeño que quiere un plan mensual empieza desde ${SF.growth} al mes por un plan, un calendario y videos editados. Una cotización escrita enumera cada línea antes de empezar. Pregunta en la cotización cómo se paga, porque el método de pago se confirma ahí y esta página no enumera uno. El precio está en dólares, así que lo que envíes en pesos depende de la tasa de cambio del día en que pagues.`,
        ],
      },
      {
        heading: "¿La diferencia de hora es un problema?",
        paragraphs: [
          `Normalmente no. Colombia está en UTC menos 5 todo el año y no cambia sus relojes, según la base de datos de zonas horarias IANA. Florida está en hora del Este, que en invierno también es UTC menos 5, así que una mañana en Colombia es una mañana en Florida de noviembre a marzo. Durante el horario de verano de Estados Unidos, de marzo a noviembre, Florida va una hora adelante, así que un mensaje enviado a las 9 de la mañana en Bogotá llega a las 10 en Florida. Esteban trabaja desde el sur de Florida, lo que significa que tu jornada y la suya coinciden casi todo el día. Envía el material al final de tu día y las notas regresan por el enlace de revisión. Esa coincidencia sirve para una llamada corta en español cuando una corrección es más fácil de explicar en voz alta.`,
        ],
      },
      {
        heading: "¿Cómo envío el material y recibo el video?",
        paragraphs: [
          `El material y el brief viajan por carpetas compartidas como Google Drive, Dropbox o Frame.io. Organiza cada proyecto en una carpeta: el material principal, el audio, tu logo y una nota breve con el objetivo del video y dónde se publicará. Envía los archivos originales, no copias guardadas desde una aplicación de mensajes. Esteban se encarga de la edición, el color, la limpieza de sonido y los subtítulos, y entrega un enlace de revisión donde puedes comentar en momentos exactos del video. Para los pasos de entrega con más detalle, mira la guía de entrega para edición remota enlazada abajo. Si trabajas en español, las notas pueden ir en español, y los subtítulos pueden escribirse en inglés para una audiencia en Estados Unidos, en español para la tuya o en ambos.`,
        ],
      },
      {
        heading: "¿Esteban ya trabajó en Colombia?",
        paragraphs: [
          `Esteban es colombiano, y en 2021 trabajó en Colombia para la agencia Jungelbox, de Medellín, en un video corporativo para Banacol, una exportadora de banano y plátano en Urabá, Antioquia. Su función fue la de las tomas aéreas; la agencia produjo y editó el video. El caso de estudio indica su función tal como él la describió y no afirma ningún resultado de cliente; léelo para ver los detalles en lugar de confiar en un resumen aquí. Es trabajo pasado para una agencia en Colombia. No es una promesa sobre tu proyecto, y es el único trabajo para clientes en Colombia publicado en este sitio. Para tu propio proyecto, la mejor prueba es una primera edición pequeña: envía un clip, recibe un precio por escrito y juzga el resultado antes de comprometerte con un plan semanal. Nada aquí promete vistas, seguidores ni ventas.`,
        ],
      },
    ],
    faqs: [
      { question: "¿Los precios son en dólares?", answer: `Sí. Un video editado empieza en ${SF.from}, y la edición semanal cuesta ${WEEKLY_ES}. La cotización confirma cómo se paga.` },
      { question: "¿Puedo dar las indicaciones en español?", answer: "Sí. Esteban es colombiano, trabaja en español y es bilingüe, con inglés fluido. Las notas y las correcciones pueden ir en español." },
      { question: "¿Los subtítulos pueden ir en inglés para una audiencia en Estados Unidos?", answer: "Sí. Los subtítulos pueden ir en inglés, en español o en ambos en el mismo video." },
      { question: "¿Cuál es la diferencia de hora con Florida?", answer: "Colombia no cambia sus relojes. Florida coincide con Colombia en invierno y va una hora adelante durante el horario de verano de Estados Unidos, de marzo a noviembre." },
      { question: "¿Puedo parar cuando quiera?", answer: `La edición semanal tiene un mínimo de ${SF.minWeeks} semanas, y después puedes cancelar cualquier semana.` },
    ],
    dive: {
      id: "colombia-detalles",
      title: "Cómo empieza el primer proyecto",
      destinations: "Qué enviar, la cotización y el enlace de revisión",
      sections: [
        { heading: "¿Qué envío primero?", paragraphs: ["Un clip o el enlace de tu canal, el idioma del video y dónde se publicará. Sigue una cotización escrita en dólares, con cada línea enumerada."] },
        { heading: "¿Dónde están las páginas existentes sobre Colombia?", paragraphs: ["La página completa es [Edición de video remota para Colombia](/es/edicion-de-video-remota-colombia), y la versión en inglés es [Remote video editing for Colombia](/services/remote-video-editing-colombia). El trabajo de Banacol está en su [caso de estudio](/es/casos-de-estudio/banacol)."] },
      ],
    },
  },
];
