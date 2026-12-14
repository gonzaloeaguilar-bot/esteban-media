// Platform reach hub (2026-12-07). Four English guides that answer "how do I get
// more reach on Instagram, TikTok, YouTube or LinkedIn" by separating what each
// platform has said on its own pages from what only third parties claim.
//
// Intent gap (no Search Console rows are claimed): on 2026-12-07 Search Console
// showed 0 impressions for creator growth queries because no page existed, and
// AI-engine answers to "how do I get more reach on <platform>" name vendor blogs
// (Later, Hootsuite, Sprout, SocialPilot, Metricool), not this site. The vendor
// pages conflict with each other, which is the gap: a dated log with the
// platform's own page next to every claim.
//
// Claim discipline.
//   - Every platform statement below was read on its official page on
//     2026-12-07 with WebFetch. The URL, what it supports and a short quote are
//     in docs/platform-hub-sources-2026-12-07.md. A page that would not load is
//     said to be unread here, never filled in from memory.
//   - A number appears only when the official page states it and the link sits
//     next to it. Third-party claims appear only as "reported" or "unverified".
//   - No client result, audience number or anecdote is published. Esteban
//     figures come from lib/pricing.ts through F. Esteban Moreno Media is a
//     small AI-first studio; nothing here says solo or one-person.
//
// The English guides are served by static route files under
// app/(english)/guides/<slug>/ rather than the localized GuidePair list in
// lib/guides.ts. Their Spanish twins (lib/platform-hub-es.ts, served from
// app/(spanish)/es/guias/<slug>/) pair with them through
// PLATFORM_GUIDE_ES_SLUGS, and both sides carry reciprocal hreflang.

import type { Metadata } from "next";

import { F } from "@/lib/creator-lane-pages";
import { buildPageMetadata } from "@/lib/site-metadata";
import type { Guide, GuideId } from "@/lib/guides";

export const PLATFORM_CHECKED = "2026-12-07";

// ---- official pages, all read 2026-12-07 ---------------------------------
export const IG_RANKING = "https://about.instagram.com/blog/announcements/instagram-ranking-explained";
export const IG_REELS_AI = "https://transparency.meta.com/features/explaining-ranking/ig-reels-chaining/";
export const IG_ORIGINAL = "https://creators.instagram.com/original-content-guidelines/";
export const IG_ORIG_2024 = "https://creators.instagram.com/blog/recommendations-and-originality";
export const IG_ORIG_2026 = "https://creators.instagram.com/blog/rewarding-original-creators-on-instagram";
export const IG_ELIGIBILITY = "https://creators.instagram.com/blog/instagram-recommendations-eligibility-tips-creators";
export const IG_AI_PROFILE = "https://creators.instagram.com/blog/ai-generated-profile-label";
export const META_AI_LABELS = "https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/";
export const TC_IG_AI = "https://techcrunch.com/2026/12/02/instagram-cracks-down-on-undisclosed-realistic-ai-generated-content/";

export const TT_SYSTEM = "https://www.tiktok.com/transparency/en-us/recommendation-system/";
export const TT_GUIDELINES = "https://www.tiktok.com/community-guidelines/en/integrity-authenticity";
export const TT_JV = "https://newsroom.tiktok.com/announcement-from-the-new-tiktok-usds-joint-venture-llc?lang=en";

export const YT_VIEWS_BLOG = "https://blog.youtube/inside-youtube/engaged-views-youtube-explained/";
export const YT_COUNTED = "https://support.google.com/youtube/answer/2991785";
export const YT_SHORTS = "https://support.google.com/youtube/answer/10059070";
export const YT_SYNTHETIC = "https://support.google.com/youtube/answer/14328491";
export const YT_INAUTHENTIC = "https://support.google.com/youtube/answer/1311392";
export const YT_SPAM = "https://support.google.com/youtube/answer/2801973";
export const YT_RECS = "https://www.youtube.com/howyoutubeworks/product-features/recommendations/";
export const YT_FAQ = "https://support.google.com/youtube/answer/141805";
export const YT_COPYRIGHT = "https://support.google.com/youtube/answer/6013276";

export const LI_VIDEO = "https://www.linkedin.com/help/linkedin/answer/a6290168";
export const LI_FEED = "https://news.linkedin.com/2026/ImprovingTheFeed";
export const LI_AI = "https://www.linkedin.com/help/linkedin/answer/a1481496";
export const YT_RECS_HELP = "https://support.google.com/youtube/answer/16089387";
export const YT_SHORTS_PRESS = "https://www.searchenginejournal.com/youtube-explains-how-shorts-algorithm-works/494953/";
export const LI_AUTHENTIC = "https://news.linkedin.com/2026/authentic-content-and-conversations";

const proofShorts = {
  href: "/portfolio/gains-from-geebs-shorts",
  title: "Two published Shorts",
  description:
    "Two vertical videos, 31 and 36 seconds, edited by Esteban Moreno Media and published on a public YouTube channel. They show the format; nothing published confirms an audience result.",
};
const proofCaptions = {
  href: "/portfolio/bar-door-monkey",
  title: "Bar Door Monkey Miami",
  description:
    "Approved portfolio credits include published caption video formatting. Linked as a public sample, not as evidence of identical deliverables in every project.",
};

export const PLATFORM_GUIDE_SLUGS = [
  "platform-changes-confirmed-vs-reported",
  "instagram-reels-reach-what-instagram-says",
  "tiktok-reach-what-tiktok-says",
  "youtube-shorts-reach-what-youtube-says",
] as const;

/** English slug -> Spanish twin slug under /es/guias/ (2026-12-07 Spanish wave). */
export const PLATFORM_GUIDE_ES_SLUGS = {
  "platform-changes-confirmed-vs-reported": "cambios-de-plataformas-confirmados-vs-reportados",
  "instagram-reels-reach-what-instagram-says": "alcance-reels-instagram-lo-que-dice-instagram",
  "tiktok-reach-what-tiktok-says": "alcance-tiktok-lo-que-dice-tiktok",
  "youtube-shorts-reach-what-youtube-says": "alcance-youtube-shorts-lo-que-dice-youtube",
} as const satisfies Record<(typeof PLATFORM_GUIDE_SLUGS)[number], string>;

export function platformGuideAlternates(slug: (typeof PLATFORM_GUIDE_SLUGS)[number]) {
  return {
    "en-US": `/guides/${slug}`,
    "es-US": `/es/guias/${PLATFORM_GUIDE_ES_SLUGS[slug]}`,
    "x-default": `/guides/${slug}`,
  };
}

type PlatformGuideCopy = Omit<Guide, "id" | "locale">;

const TABLE_HEADERS = ["Date", "Platform", "What changed", "Status", "Official source", "What to change in the edit"];

const logGuide: PlatformGuideCopy = {
  slug: "platform-changes-confirmed-vs-reported",
  metadataTitle: "Platform Changes: Confirmed vs Reported",
  title: "Instagram, TikTok, YouTube and LinkedIn changes: confirmed, reported or unverified",
  description:
    "A dated log of platform changes that affect reach. Each one is labelled confirmed, reported or unverified, with the official page we read and what to change in the edit.",
  eyebrow: "Creator guide / Platform changes",
  answer:
    "Every change in this log is dated, labelled confirmed, reported or unverified, and tied to the platform's own page that we read on 7 December 2026. Anything we could not source is listed separately with the reason, and each confirmed change ends on what to change in the edit.",
  proof: proofShorts,
  sections: [
    {
      heading: "How do we decide whether a platform change is confirmed?",
      paragraphs: [
        "A change is confirmed only when the platform's own page says it and we opened that page on 7 December 2026. It is reported when a news outlet describes it and the platform's own page is not named or not found. It is unverified when we found the claim only on vendor blogs or in search snippets, and those go in the last list below, not in the log.",
        "Two limits apply to every row. A confirmed row means the platform said it, not that the change moved anyone's reach, because none of these pages publish effect sizes. And a page that carries no date of its own is labelled that way instead of being given one. Vendor blogs rarely separate these cases, which is why their lists of algorithm updates conflict.",
      ],
    },
    {
      heading: "What has Instagram confirmed in 2026?",
      paragraphs: [
        "Instagram's confirmed changes are mostly about originality and honest labelling, not a secret ranking formula. The last column turns each one into an edit decision: what to export, what to add and what to disclose before upload.",
      ],
      table: {
        caption: "Instagram confirmed changes, official page read 2026-12-07",
        headers: TABLE_HEADERS,
        rows: [
          ["2026-12-02", "Instagram", "Meta updated its AI-labelling page: unlabelled realistic AI content can be ineligible for recommendations, and creators can add a disclosure or ask for review.", "Confirmed", `[Meta, AI labelling](${META_AI_LABELS}) (checked ${PLATFORM_CHECKED})`, "Keep a list of which shots are AI-made so the disclosure at upload is accurate."],
          ["2026-08-31", "Instagram", "The AI creator label was renamed AI-generated profile; profiles featuring an AI-generated person that do not add it can have reach limited.", "Confirmed", `[Instagram creators](${IG_AI_PROFILE}) (checked ${PLATFORM_CHECKED})`, "Only relevant if an account uses an AI-generated presenter; label the profile."],
          ["2026-04-30", "Instagram", "Originality limits extended from Reels to photos and carousels: accounts that mainly post unoriginal content are not recommended; a border, watermark, subtitles or a credit line do not count as an edit.", "Confirmed", `[Instagram creators](${IG_ORIG_2026}) (checked ${PLATFORM_CHECKED})`, "When you use someone else's footage, add real context or commentary, not a frame or a caption."],
        ],
      },
    },
    {
      heading: "What has TikTok confirmed in 2026?",
      paragraphs: [
        "TikTok's confirmed items are a stated retraining plan with no schedule and a Community Guidelines update on originality and AI labels. They are separate rows because one is a plan and the other is a rule already in force.",
      ],
      table: {
        caption: "TikTok confirmed changes, official page read 2026-12-07",
        headers: TABLE_HEADERS,
        rows: [
          ["2026-08-25 (effective 2026-09-24)", "TikTok", "Community Guidelines: realistic AI-generated or significantly edited content must be labelled; unoriginal or reused material with nothing new is ineligible for For You.", "Confirmed", `[TikTok Community Guidelines](${TT_GUIDELINES}) (checked ${PLATFORM_CHECKED})`, "Add something new to any reused clip, such as your own voiceover or structure, and label AI shots."],
          ["2026-01-23", "TikTok", "The US joint venture was announced and stated that it will retrain, test and update the recommendation algorithm on US user data, secured in Oracle's US cloud. The page gives no schedule.", "Confirmed (a stated plan)", `[TikTok newsroom](${TT_JV}) (checked ${PLATFORM_CHECKED})`, "Nothing to re-cut. Compare your own retention month to month instead of chasing rumours."],
        ],
      },
    },
    {
      heading: "What has YouTube confirmed in 2026?",
      paragraphs: [
        "YouTube's confirmed items concern how a view is counted and which kinds of content can earn. None of them says Shorts are ranked differently, so the edit advice is about the first second and original structure.",
      ],
      table: {
        caption: "YouTube confirmed changes, official page read 2026-12-07",
        headers: TABLE_HEADERS,
        rows: [
          ["2026-08-19 (effective 2026-08-24)", "YouTube", "A view now counts from the first frame in every format; the previous definition is called an engaged view; recommendations are stated as unchanged.", "Confirmed", `[YouTube blog](${YT_VIEWS_BLOG}) (checked ${PLATFORM_CHECKED})`, "Judge the edit by engaged views and retention, not raw views, and win the first second."],
          ["2026-11 (month only)", "YouTube", "Public view counts on watch pages are to include estimated co-views, meaning people watching together on a TV screen; the page says this does not affect Partner Program earnings or eligibility.", "Confirmed", `[YouTube Help](${YT_COUNTED}) (checked ${PLATFORM_CHECKED})`, "No change to the edit; use engaged views when judging a cut."],
        ],
      },
    },
    {
      heading: "What has LinkedIn confirmed in 2026?",
      paragraphs: [
        "LinkedIn's two March 2026 posts concern the feed's ranking model and what it calls inauthentic activity. The first says the changes are already rolling out; neither names a posting window or a length.",
      ],
      table: {
        caption: "LinkedIn confirmed changes, official page read 2026-12-07",
        headers: TABLE_HEADERS,
        rows: [
          ["2026-03-13", "LinkedIn", "Engagement pods and automated comments are stated as not allowed; LinkedIn says it limits the reach of inauthentic activity.", "Confirmed", `[LinkedIn news](${LI_AUTHENTIC}) (checked ${PLATFORM_CHECKED})`, "Give the video one real point of view; skip pod and comment-automation tactics."],
          ["2026-03-12", "LinkedIn", "Feed ranking upgraded with larger sequence models plus LLMs; LinkedIn says it is reducing engagement bait such as comment-to-agree prompts and videos that do not match their text.", "Confirmed", `[LinkedIn news](${LI_FEED}) (checked ${PLATFORM_CHECKED})`, "Make the post text describe the video exactly and remove the comment-to-agree line."],
        ],
      },
    },
    {
      heading: "Which earlier changes still shape reach?",
      paragraphs: [
        "Three older confirmed changes still explain current behaviour: Instagram's 2024 rule that only the original of identical content is recommended, and YouTube's 2025 Shorts view definition and inauthentic content rename. They are kept apart from the 2026 rows so the dates stay easy to scan.",
      ],
      table: {
        caption: "Earlier confirmed changes, official page read 2026-12-07",
        headers: TABLE_HEADERS,
        rows: [
          ["2024-04-30", "Instagram", "When Instagram finds identical content it recommends only the original, labels the copy with a link to the original creator, and makes repeat aggregators ineligible for recommendations.", "Confirmed", `[Instagram creators](${IG_ORIG_2024}) (checked ${PLATFORM_CHECKED})`, "Export fresh from your project file; do not re-upload a download from another app."],
          ["2025-07-15", "YouTube", "Partner Program: \"repetitious content\" renamed \"inauthentic content\"; mass-produced and templated content, and reused content without commentary, are not eligible to earn.", "Confirmed", `[YouTube Help](${YT_INAUTHENTIC}) (checked ${PLATFORM_CHECKED})`, "Vary structure from video to video and add your own voice to anything reused."],
          ["2025-03-31", "YouTube", "A Short view counts each time the Short starts to play or replays, with no minimum watch time; the older metric became engaged views.", "Confirmed", `[YouTube Help](${YT_SHORTS}) (checked ${PLATFORM_CHECKED})`, "Open on the strongest frame; the count starts at play, so the hook decides who stays."],
        ],
      },
    },
    {
      heading: "What is reported but not confirmed by the platform?",
      paragraphs: [
        "One item sits here. TechCrunch reported on 2 December 2026 that Instagram will warn creators before publishing when a file carries industry-standard AI signals, and that cartoons, digital artwork and minor AI edits need no disclosure. The article does not name or link an Instagram post, so the detail beyond Meta's own page stays reported. The row below shows what the outlet said and keeps it separate from the confirmed table above, because a news report can be accurate and still describe a rule the platform has not written down on a page we can open. If Instagram publishes that detail, the row moves to confirmed with the new link and a new check date. Until then, treat it as likely but unproven, and check your own export before you rely on it.",
      ],
      table: {
        caption: "Reported changes, article read 2026-12-07",
        headers: ["Date", "Platform", "What was reported", "Status", "Source read", "What to change in the edit"],
        rows: [
          ["2026-12-02", "Instagram", "Pre-publish warning for files with AI signals; no disclosure needed for cartoons, digital art or minor AI edits; a Captured with a camera label was introduced.", "Reported", `[TechCrunch](${TC_IG_AI}) (checked ${PLATFORM_CHECKED})`, "Check your export for AI metadata before you upload and disclose when a shot is realistic and AI-made."],
        ],
      },
    },
    {
      heading: "Do I have to label AI-made video?",
      paragraphs: [
        "TikTok and YouTube require a label or disclosure for realistic content, Meta says unlabelled realistic AI content can lose recommendations on Instagram and Facebook, and LinkedIn only recommends disclosure. The table gives the rule in each platform's own pages, with the one Instagram detail that only the press has reported kept apart. Disclosure rules are narrow: they cover realistic people, places or events, not filters, captions or audio clean-up.",
        `Esteban Moreno Media says on its AI video page that the delivery note for each AI project names what was generated and what was filmed, so the label you add at upload is accurate; see [AI video for small businesses](/services/ai-video-content-small-business-miami).`,
      ],
      table: {
        caption: "AI labelling rules by platform, pages read 2026-12-07",
        headers: ["Platform", "What the platform says", "Status", "Official source"],
        rows: [
          ["Instagram", "Unlabelled realistic AI content can be ineligible for recommendations; a profile featuring an AI-generated person without the AI-generated profile label can have reach limited.", "Confirmed", `[Meta](${META_AI_LABELS}), [Instagram creators](${IG_AI_PROFILE})`],
          ["Instagram, 2 December 2026 detail", "A warning before publishing when a file carries AI signals; cartoons and minor edits exempt.", "Reported (press only, no Instagram post found)", `[TechCrunch](${TC_IG_AI})`],
          ["Facebook", "The same Meta page says unlabelled realistic AI content can be ineligible for recommendations on Instagram and Facebook; disclose or request review.", "Confirmed", `[Meta](${META_AI_LABELS})`],
          ["TikTok", "Realistic AI-generated or significantly edited content must be labelled; unlabelled content may be removed, restricted or labelled.", "Confirmed", `[TikTok Community Guidelines](${TT_GUIDELINES})`],
          ["YouTube", "Realistic altered or synthetic content must be disclosed in YouTube Studio; repeated non-disclosure can bring removal or Partner Program suspension.", "Confirmed", `[YouTube Help](${YT_SYNTHETIC})`],
          ["LinkedIn", "LinkedIn recommends telling others if you relied heavily on AI.", "Confirmed", `[LinkedIn Help](${LI_AI})`],
        ],
      },
    },
    {
      heading: "Which claims could we not confirm, and why?",
      paragraphs: [
        "These are claims you will see on vendor blogs or in AI answers. Each is listed with the reason we did not publish it as fact, because a page that would not load is a gap in our reading, not evidence either way.",
      ],
      bullets: [
        "A TikTok US feed retrain in April 2026 on Oracle systems: only third-party blogs say it; the 23 January statement says the joint venture will retrain and gives no schedule, and we found no official page announcing it finished.",
        "Exact ranking weights, such as sends counting more than likes on Instagram: the Instagram and TikTok pages we read list signals but publish no weights.",
        "Instagram letting people tune topics in Reels (a late 2025 feature): seen in a third-party guide only; no official page read.",
        "LinkedIn first-hour windows and dwell-time weighting: vendor blogs state them; none of the LinkedIn pages we read does. LinkedIn's 2022 feed myth-busting post now redirects and could not be read.",
        "Instagram's Recommendation Guidelines and AI-label help pages, TikTok's For You help article, and TikTok's AI-content help page: they returned an empty shell or a not-found page to our reader, so they are unread, not absent.",
        "Instagram engagement bait: the only Meta page we read on the topic names Facebook only, so we make no Instagram-specific claim.",
        "Anything Shorts-specific about ranking: YouTube's recommendation pages we read do not mention Shorts. A 2023 Shorts-lead Q&A is reported by Search Engine Journal only.",
      ],
    },
    {
      heading: "What changed in December 2026?",
      paragraphs: [
        `Monthly digest, updated ${PLATFORM_CHECKED}. This section repeats only rows already in the log above, with the same links and labels, and adds no new claim. Two items in the log are dated December 2026, both on 2 December and both about Instagram and AI labels. First, confirmed: Meta's AI-labelling page, which shows an update on 2 December 2026, says unlabelled realistic AI content can be ineligible for recommendations and that creators can add a disclosure or ask for review ([Meta, AI labelling](${META_AI_LABELS})). Second, reported and not confirmed: TechCrunch described a pre-publish warning for files with AI signals, with no disclosure needed for cartoons, digital art or minor AI edits, but the article names no Instagram post ([TechCrunch](${TC_IG_AI})). The log holds no December 2026 entry for TikTok, YouTube or LinkedIn. That is a statement about what we have sourced, not proof that nothing else changed. The edit decision is the one already in the log: keep a list of which shots are AI-made so the disclosure at upload is accurate.`,
      ],
    },
    {
      heading: "What should you change in the edit whatever the algorithm does?",
      paragraphs: [
        `Four edit decisions show up across the confirmed rows: open on the strongest frame, add something of your own to anything reused, export clean from the project file, and label AI shots honestly. None needs a rumour about a new algorithm. Esteban Moreno Media edits Reels, TikToks and Shorts from your own clips, from ${F.from} per video; see [Reels editing in Miami](/services/reels-editor-miami), [content creator editing](/services/content-creator-video-editing-miami) or the [Reels cost calculator](/reels-editing-cost-calculator). Each platform page below follows the same order: how it chooses what to show, what it does not publish, what its own policy says reduces reach, and then the edit. Platform pages: [Instagram](/guides/instagram-reels-reach-what-instagram-says), [TikTok](/guides/tiktok-reach-what-tiktok-says), [YouTube Shorts](/guides/youtube-shorts-reach-what-youtube-says), and [LinkedIn video](/guides/b2b-video-marketing-funnel-strategy).`,
      ],
    },
  ],
  faqs: [
    { question: "Do I have to label AI-made video on Instagram, TikTok, YouTube, LinkedIn or Facebook?", answer: "TikTok and YouTube require labels or disclosure for realistic AI content, Meta says unlabelled realistic AI content can be ineligible for recommendations on Instagram and Facebook, and LinkedIn recommends disclosure without requiring it. Instagram's December 2026 pre-publish warning is reported by TechCrunch only." },
    { question: "Did TikTok retrain its US algorithm in April 2026?", answer: "We could not confirm it. TikTok's own 23 January 2026 statement says the US joint venture will retrain, test and update the recommendation algorithm on US user data and gives no schedule. Claims of an April retrain come from third-party blogs." },
    { question: "What counts as confirmed in this log?", answer: "A change the platform's own page states, which we opened on 7 December 2026. Anything from a news outlet is labelled reported, and anything we found only on vendor blogs is listed as a claim we could not confirm." },
    { question: "Does a confirmed change mean my reach will change?", answer: "No. The pages say what changed, not how much reach moved, and none of them publishes an effect size." },
    { question: "Why are some Instagram and TikTok help pages missing from the sources?", answer: "Their help pages returned an empty shell or a not-found page to our reader, so we did not use them. We say so in the list of claims we could not confirm." },
  ],
};

const instagramGuide: PlatformGuideCopy = {
  slug: "instagram-reels-reach-what-instagram-says",
  // 2026-12-14 influencer reverse funnel: autocomplete "why are my reels not getting views" / "por que mis reels no tienen alcance"; YouTube Help threads "stopped getting views on YouTube shorts" / "Mis Shorts Están Recibiendo CERO Views". Titles use the creator's words.
  metadataTitle: "Why Are My Reels Not Getting Views?",
  title: "Why are my Reels not getting views? What Instagram has actually said",
  description:
    "Why are my Reels not getting views? What Instagram's own pages say about how Reels are chosen, reposted or watermarked content, and what to change in the edit.",
  eyebrow: "Creator guide / Instagram reach",
  answer:
    "Instagram says Reels come mostly from accounts you do not follow and are ordered by how likely each viewer is to watch, like, reshare or visit the audio. It publishes no weights, so any exact multiplier is a third-party claim. The part you control is original footage, a clean export and the first seconds, which all live in the edit.",
  proof: proofCaptions,
  sections: [
    {
      heading: "How does Instagram choose which Reels to show?",
      paragraphs: [
        `Instagram's ranking explainer, published 31 May 2023, says Reels are sourced mainly from accounts you do not follow and then ordered by how interesting they seem to you. It names the predictions as how likely you are to reshare, watch fully, like or visit the audio page ([Instagram](${IG_RANKING})).`,
        `A newer Meta page, marked updated 11 November 2025, describes four steps: gather candidate Reels, use a lightweight model to select about 100, predict relevance, and rank by score ([Meta transparency](${IG_REELS_AI})). Reels predicted to give more value are shown sooner. Neither page gives a formula, so treat any "secret order of signals" article as a guess unless it cites these two pages.`,
      ],
    },
    {
      heading: "Which signals does Instagram list, and which numbers does it keep back?",
      paragraphs: [
        `The 2023 post lists, roughly by importance, your own activity, your history with the poster, information about the Reel such as audio and visuals, and information about the poster ([Instagram](${IG_RANKING})). The 2025 page adds inputs such as whether a viewer watched at least three seconds, comments, likes, saves, reshares, external shares and time spent on the Reel ([Meta transparency](${IG_REELS_AI})).`,
        "What neither page gives is a weight: not how much a reshare counts against a like, and not a minimum watch percentage. Claims such as \"sends count three times as much\" come from third parties and are listed as unverified in our change log.",
      ],
      fold: {
        summary: "Dates and limits of each Instagram page we read",
        paragraphs: [
          "Instagram ranking explained: published 31 May 2023, no later update date shown. Meta transparency Reels page: updated 11 November 2025. Original content guidelines: no date shown, footer 2026. Rewarding original creators: 30 April 2026. Recommendations and originality: 30 April 2024. Eligibility tips: 30 August 2022, updated 25 April 2023.",
          "Instagram's own Recommendation Guidelines help page and its AI-label help pages returned an empty shell to our reader on 7 December 2026, so we did not use them. Full list with dates: [platform changes, confirmed vs reported](/guides/platform-changes-confirmed-vs-reported).",
        ],
      },
    },
    {
      heading: "Does Instagram limit the reach of reposted or watermarked Reels?",
      paragraphs: [
        `Yes, for people who do not already follow the account. Instagram's original content guidelines say unoriginal content may be ineligible for recommendations to non-followers, that borders, watermarks, speed changes and simply crediting the creator do not count as material edits, and that followers' feeds are not affected ([Instagram creators](${IG_ORIGINAL})).`,
        `Eligibility is judged on recent posts over a rolling 30 days, and creators can check Account Status and appeal. On 30 April 2026 Instagram extended these limits from Reels to photos and carousels ([Instagram creators](${IG_ORIG_2026})). When it finds identical content it recommends only the original and labels the copy ([Instagram creators](${IG_ORIG_2024})).`,
      ],
    },
    {
      heading: "What does Instagram's own guidance say reduces reach or risks removal?",
      paragraphs: [
        "Only items Instagram or Meta state on a page we read are listed. Where we could not read the page, we say so instead of guessing.",
      ],
      bullets: [
        `Unoriginal or reused Reels and aggregated content; the guidance says to avoid re-uploading Reels already on Instagram, and lists watermarked or blurry Reels as visibly recycled or low quality ([Instagram creators](${IG_ELIGIBILITY}), updated April 2023).`,
        `Content that breaks the Community Guidelines: recent or repeated removals can make a whole account ineligible for recommendations (same page).`,
        `Undisclosed realistic AI content, which Meta says can be made ineligible for recommendations ([Meta](${META_AI_LABELS}), updated 2 December 2026), and profiles with an AI-generated person that skip the label ([Instagram creators](${IG_AI_PROFILE})).`,
        "Engagement bait: we could not confirm an Instagram-specific statement; the Meta page we read names Facebook only.",
        "Music and copyright on Instagram: not read this session, so no claim is made.",
      ],
    },
    {
      heading: "What should you change in the edit to give a Reel the best chance?",
      paragraphs: [
        `Instagram's creator guidance says to keep Reels vertical at 9:16, high resolution and under 3 minutes, and to hook viewers within the first 3 seconds ([Instagram creators](${IG_ELIGIBILITY}), updated April 2023). In the edit that means: export 9:16 from your project file without another app's watermark, put the point in the opening line, and add your own voice or context to any clip you did not film. Esteban Moreno Media edits Reels from your clips, from ${F.from} per video; see [Reels editing in Miami](/services/reels-editor-miami) or [Fort Lauderdale](/services/reels-editor-fort-lauderdale), and our [safe-zone guide](/guides/vertical-horizontal-video-exports-and-safe-zones) for framing.`,
      ],
    },
  ],
  faqs: [
    { question: "Does Instagram penalise Reels with a TikTok watermark?", answer: "Instagram's guidance lists watermarked Reels as visibly recycled content that can be left out of recommendations to people who do not follow you, and says a watermark does not count as an edit." },
    { question: "Does Instagram publish how much a reshare counts compared with a like?", answer: "No. The Instagram and Meta pages list signals such as reshares, likes, saves and watch time but publish no weights." },
    { question: "How long can a Reel be to stay eligible for recommendations?", answer: "Instagram's creator guidance, updated April 2023, says to keep Reels under 3 minutes. We did not find a newer length statement." },
    { question: "Where can I see whether my account is limited?", answer: "Instagram points creators to Account Status, which shows whether content is eligible to be recommended and lets you request a review." },
  ],
};

const tiktokGuide: PlatformGuideCopy = {
  slug: "tiktok-reach-what-tiktok-says",
  metadataTitle: "TikTok Reach: What TikTok Says",
  title: "TikTok reach: what TikTok has actually said about the For You feed",
  description:
    "What TikTok's own pages say about how the For You feed works, the 2026 US retrain claim we could not confirm, and what in your edit can keep a video out.",
  eyebrow: "Creator guide / TikTok reach",
  answer:
    "TikTok says its For You feed selects eligible videos, predicts how likely you are to interact with each, ranks them, checks similarity and applies recommendation rules. It also says it will retrain the US algorithm, but no official page confirms an April retrain. What you control is originality, labelling and pacing, all of which sit in the edit.",
  proof: proofShorts,
  sections: [
    {
      heading: "How does TikTok choose what appears on the For You feed?",
      paragraphs: [
        `TikTok's recommendation system page describes a sequence: select eligible videos, predict how likely you are to interact with each, rank them, run a similarity check, and apply recommendation rules. The videos that rank highest and pass those steps make up your feed ([TikTok transparency](${TT_SYSTEM})).`,
        "The page lists its own criteria as safety for a broad audience, respect for local contexts, content neutrality, championing opportunities for original and creative expression, and exploration of varied topics. It shows no publication date, only a 2025 copyright line, and it publishes no weights, so every claim of an exact formula is a guess.",
      ],
    },
    {
      heading: "Which signals does TikTok say it uses?",
      paragraphs: [
        `On the viewer side, TikTok lists videos you view, like or share, plus region, device language, recent interactions and follow relationships. On the video side it lists when and where it was posted, the author's language setting, the soundtrack, length and hashtags. The interactions it says it predicts are likes, shares, comments, Not Interested marks, follows, finishes, skips, favorites, watch time and taps on the soundtrack ([TikTok transparency](${TT_SYSTEM})).`,
        "The same page says consecutive videos that are too alike, such as those using the same sound, may be swapped for more varied content. That is a statement about a viewer's feed, not a penalty on your account.",
      ],
    },
    {
      heading: "Did TikTok retrain its US feed in April 2026?",
      paragraphs: [
        `We could not confirm that. The official statement is dated 23 January 2026: the TikTok USDS Joint Venture \"will retrain, test, and update the content recommendation algorithm on U.S. user data\", and the algorithm will be secured in Oracle's US cloud. The page gives no schedule, frequency or milestones ([TikTok newsroom](${TT_JV})).`,
        "Claims of an April retrain on Oracle systems appear on third-party blogs only, and we found no TikTok or Oracle page saying a retrain finished. We therefore list it as unverified in the [change log](/guides/platform-changes-confirmed-vs-reported). The practical advice does not depend on it: compare your own finish and skip numbers month to month rather than re-cutting everything for a rumour.",
      ],
    },
    {
      heading: "What does TikTok's own policy say can keep a video out of For You?",
      paragraphs: [
        `TikTok's Community Guidelines, released 25 August 2026 and effective 24 September 2026, are the source for every item here ([TikTok Community Guidelines](${TT_GUIDELINES})).`,
      ],
      bullets: [
        "Unoriginal or reused material with nothing new is ineligible for the For You feed; post only content you created or have the right to share.",
        "Fake engagement: trading services, automation tools and scripts that inflate signals are prohibited; content that manipulates people into gifts, likes or follows is ineligible for For You.",
        "AI-generated or significantly edited content showing realistic scenes or people must be labelled; unlabelled content may be removed, restricted or labelled by TikTok.",
        "Deceptive or inauthentic accounts can be banned or restricted from search and For You.",
        "Music and copyright: TikTok's page says only to post what you have the right to share; its music-specific help pages were not read.",
      ],
    },
    {
      heading: "What should you change in the edit to give a TikTok a fair chance?",
      paragraphs: [
        `Because TikTok says it predicts finishes, skips and watch time, tighten the pacing until each section earns its seconds. Because reused material with nothing new is ineligible, add your own voiceover, structure or context to any borrowed clip, and keep a note of which shots are AI-made so the label is accurate. Esteban Moreno Media edits TikToks, Reels and Shorts from your clips, from ${F.from} per video; see [TikTok ad and short-form editing in Miami](/services/tiktok-ad-video-editor-miami), [content creator editing](/services/content-creator-video-editing-miami) and the [Reels cost calculator](/reels-editing-cost-calculator).`,
      ],
    },
  ],
  faqs: [
    { question: "Did TikTok change its US algorithm in 2026?", answer: "TikTok's 23 January 2026 statement says the US joint venture will retrain, test and update the recommendation algorithm on US data. No official page we found confirms a completed retrain or a date." },
    { question: "Does TikTok say original content ranks higher?", answer: "Its recommendation page lists championing opportunities for original and creative expression among its criteria, and its Community Guidelines say unoriginal or reused material with nothing new is ineligible for For You. It publishes no weights." },
    { question: "Do I have to label AI-generated videos on TikTok?", answer: "TikTok's Community Guidelines say creators must label AI-generated or significantly edited content that shows realistic scenes or people, and that unlabelled content may be removed, restricted or labelled." },
    { question: "Can I post the same video to TikTok and Instagram?", answer: "TikTok's guidelines concern originality and the right to share the content, not cross-posting your own footage. Instagram lists watermarked Reels as lower quality, so export a clean version for each." },
  ],
};

const youtubeGuide: PlatformGuideCopy = {
  slug: "youtube-shorts-reach-what-youtube-says",
  // 2026-12-14 influencer reverse funnel: autocomplete "why are my reels not getting views" / "por que mis reels no tienen alcance"; YouTube Help threads "stopped getting views on YouTube shorts" / "Mis Shorts Están Recibiendo CERO Views". Titles use the creator's words.
  metadataTitle: "Why Are My Shorts Not Getting Views?",
  title: "Why are my Shorts not getting views? What YouTube has actually said",
  description:
    "What YouTube's own pages say about how Shorts views are counted since 2026, where viewers find Shorts, and which content policies can limit earnings. Sources linked.",
  eyebrow: "Creator guide / YouTube Shorts reach",
  answer:
    "YouTube says a view now counts from the first frame in every format and the older definition is called an engaged view, with recommendations stated as unchanged. It publishes no Shorts-specific ranking formula. What you control is the opening second, original structure and honest disclosure, all of which sit in the edit.",
  proof: proofShorts,
  sections: [
    {
      heading: "How are YouTube Shorts views counted now?",
      paragraphs: [
        `YouTube's blog post of 19 August 2026, effective 24 August, says views are counted from the very first frame in all formats, including Shorts. The previous definition is now called an engaged view, which counts when someone clicks to watch or watches past the opening seconds. The post says recommendations and Partner Program eligibility, which rests on qualified views, are unchanged ([YouTube blog](${YT_VIEWS_BLOG})).`,
        `This follows 31 March 2025, when a Short view began counting each time the Short starts or replays with no minimum watch time ([YouTube Help](${YT_SHORTS})). A November 2026 co-view estimate also adds people watching together on a TV to public counts ([YouTube Help](${YT_COUNTED})). A bigger number is therefore not proof of a better video.`,
      ],
    },
    {
      heading: "Where do viewers find Shorts, and how long can one be?",
      paragraphs: [
        `YouTube lists the Shorts tab in the app, search results including on TVs, the YouTube homepage, the channel homepage, and subscriptions and notifications as places Shorts can be found. A Short can run up to 3 minutes using the multi-segment camera, and the page names a 1080p maximum upload resolution ([YouTube Help](${YT_SHORTS})).`,
        "The practical point for the edit is that a Short is not seen only in the swipe feed. In search or on a channel page a viewer sees the first frame before pressing play, so the opening frame and the first line work as both thumbnail and hook.",
      ],
    },
    {
      heading: "Does YouTube say how Shorts are ranked?",
      paragraphs: [
        `Not in the pages we read. YouTube's recommendation page lists viewing behaviour, likes, dislikes, subscriptions, feedback and satisfaction surveys as signals, and says channel reputation and quality affect how and to whom content is surfaced; it does not mention Shorts ([YouTube](${YT_RECS})).`,
        `The YouTube Help FAQ says the system looks at what viewers watch and do not watch, what they search for, likes and dislikes and Not Interested feedback, and that one under-performing video does not hurt a channel by itself ([YouTube Help](${YT_FAQ})). It has no Shorts section. We therefore make no Shorts-specific ranking claim about weights or order.`,
        `One YouTube Help page does describe the Shorts player: it shows a Shorts Feed that is "personalized to reflect what we think you want to see next", and the page adds that different YouTube features rely on certain recommendation signals more than others ([YouTube Help](${YT_RECS_HELP})). It does not say Shorts and long-form videos run on separate systems.`,
      ],
      fold: {
        summary: "Reported: what a 2023 YouTube Q&A is said to have covered",
        paragraphs: [
          `REPORTED, not confirmed by a YouTube page we read. Search Engine Journal wrote on 28 August 2023 that YouTube's Shorts product lead Todd Sherman answered creator questions and said both formats share one aim, getting videos to people they value, while Shorts differ because viewers often swipe through a feed and long-form viewers choose what to watch ([Search Engine Journal](${YT_SHORTS_PRESS})). Other outlets describe separate Shorts and long-form recommendation systems and a small test audience that widens or narrows; we did not find that wording on any YouTube page, so we do not state it as fact. The article is three years old and the view-count definition changed in 2026.`,
        ],
      },
    },
    {
      heading: "What does YouTube's own policy say can limit earnings or reach?",
      paragraphs: [
        "Each item below comes from a YouTube Help page we read on 7 December 2026.",
      ],
      bullets: [
        `Repetitive or mass-produced content, including AI content from generic templates, and reused content with no commentary or added value, is ineligible to earn, with channel-wide monetization risk ([YouTube Help](${YT_INAUTHENTIC})).`,
        `Fake engagement and malicious clickbait: misleading titles or thumbnails are prohibited, while asking viewers to like, comment or subscribe is allowed ([YouTube Help](${YT_SPAM})).`,
        `Realistic AI-generated or altered content must be disclosed in YouTube Studio; disclosure alone does not restrict audience or monetization, but repeated non-disclosure can bring removal or Partner Program suspension ([YouTube Help](${YT_SYNTHETIC})).`,
        `Music: a Content ID claim can block, monetize or track a video, and claimed audio can be muted, trimmed or replaced ([YouTube Help](${YT_COPYRIGHT})).`,
      ],
    },
    {
      heading: "What should you change in the edit to give a Short a fair chance?",
      paragraphs: [
        `A view starts at the first frame, so open on the strongest image instead of a logo or a slow fade, and judge the cut by engaged views and retention rather than the headline number. Give every Short its own structure and voice so the channel does not read as templated, and keep the audio rights clean. Esteban Moreno Media edits Shorts, Reels and TikToks from your clips, from ${F.from} per video; see [YouTube video editing in Miami](/services/youtube-video-editing-service-miami), [content creator editing](/services/content-creator-video-editing-miami) and [how to improve video retention](/guides/how-to-improve-video-retention-rate).`,
      ],
    },
  ],
  faqs: [
    { question: "What is an engaged view on YouTube?", answer: "YouTube's 19 August 2026 post says the previous definition of a view is now called an engaged view: it counts when someone clicks to watch or watches past the opening seconds. A view itself now counts from the first frame." },
    { question: "How long can a YouTube Short be?", answer: "YouTube's Shorts help page says up to 3 minutes using the multi-segment camera." },
    { question: "Do I have to disclose AI in a Short?", answer: "YouTube requires disclosure of realistic content that is fully or partly AI-generated or altered, set in YouTube Studio when you upload. Minor edits such as filters, captions or audio repair need no disclosure." },
    { question: "Does YouTube say Shorts need a minimum watch time to count as a view?", answer: "No. Since 31 March 2025 a Short view counts each time the Short starts to play or replays, with no minimum watch time." },
  ],
};

const guideById: Record<string, PlatformGuideCopy> = Object.fromEntries(
  [logGuide, instagramGuide, tiktokGuide, youtubeGuide].map((copy) => [copy.slug, copy]),
);

/**
 * A GuideDetailPage-shaped record for an English-only platform guide. The id is
 * a stable string used only for page-level conditionals that never match these
 * guides; they are not members of the localized GUIDE_IDS list.
 */
export function getPlatformGuide(slug: (typeof PLATFORM_GUIDE_SLUGS)[number]): Guide {
  const copy = guideById[slug];
  if (!copy) throw new Error(`Unknown platform guide ${slug}`);
  return {
    ...copy,
    id: `platform-${slug}` as unknown as GuideId,
    locale: "en",
    companionPath: `/es/guias/${PLATFORM_GUIDE_ES_SLUGS[slug]}`,
  };
}

export function getPlatformGuides(): Guide[] {
  return PLATFORM_GUIDE_SLUGS.map(getPlatformGuide);
}

export function buildPlatformGuideMetadata(slug: (typeof PLATFORM_GUIDE_SLUGS)[number]): Metadata {
  const guide = getPlatformGuide(slug);
  return buildPageMetadata({
    title: guide.metadataTitle,
    description: guide.metaDescription ?? guide.description,
    path: `/guides/${guide.slug}`,
    locale: "en",
    languages: platformGuideAlternates(slug),
  });
}
