import { CompetitorComparison } from "@/components/competitor-comparison";
import { SubQuestions } from "@/components/sub-questions";
import { GeoServicePage, type GeoServicePageContent } from "@/components/geo-service-page";
import { FoodCreatorChoice } from "@/components/food-creator-choice";
import { ClientReviews } from "@/components/client-reviews";
import { CaseStudyRail } from "@/components/case-study-rail";
import { ReelsCapCutComparison } from "@/components/reels-capcut-comparison";
import { reviewSourceUrl } from "@/lib/client-reviews";
import { googleReviewSnapshot } from "@/lib/client-reviews";
import { ARRANQUE_WEEKLY_TERMS, SHORT_FORM, turnaroundFor, usd } from "@/lib/pricing";
import { buildPageMetadata } from "@/lib/site-metadata";
import { whatsappHref } from "@/lib/packages";
import { site } from "@/lib/site";

const content: GeoServicePageContent = {
  path: "/services/reels-editor-fort-lauderdale",
  eyebrow: "Fort Lauderdale reels editor",
  title: "Reel editor and short-form video editor in Fort Lauderdale for the clips you already have.",
  description:
    "Send existing clips and a clear goal; Esteban turns them into a focused Reel, TikTok, or Short with one message, legible captions, and one final action. The edit can stay remote, while a local shoot is scoped separately only when new footage is needed.",
  // Two-sentence visible opening (art direction 2026-12-13); the full
  // description still feeds metadata, schema and the answer sections.
  // 2026-12-14: answer-first with the price. GSC 90d: "reel editor fort
  // lauderdale" 56 impressions at 16.6, "editor de reels fort lauderdale" 108 at 17.3.
  lead: `Reels editing in Fort Lauderdale from ${usd(SHORT_FORM.perVideoFrom)} per video: send the clips you already have and a clear goal. Esteban turns them into a focused Reel, TikTok or Short with legible captions and one final action.`,
  locationLabel: "Fort Lauderdale / South Florida / Remote",
  proofTitle: "A published example",
  // Art direction pass 3 (2026-12-14, defect 4): the ML Colombia poster is a
  // soft 1280x720 frame and led the page at the desktop fold. Homeowners is
  // a sharp 1280x720 poster and is exactly this service: a social video
  // Esteban edited from footage the agency 300 Bees supplied
  // (lib/portfolio.ts + messages/en.json "homeowners").
  proofText:
    "Watch the published Homeowners social video, edited by Esteban from footage the agency 300 Bees supplied. Send your clips and goals so he can recommend an edit for your project.",
  proofHref: "/portfolio/homeowners",
  proofLabel: "Watch the Homeowners social video",
  primaryCta: "Ask about Reels editing",
  contactSource: "reels-editor-fort-lauderdale",
  secondaryHref: "/resources/remote-editing-handoff-checklist",
  secondaryLabel: "Prepare your footage",
  spanishVersion: { href: "/es/editor-de-reels-fort-lauderdale", label: "¿Prefieres en español? Editor de Reels en Fort Lauderdale" },
  localProof: {
    href: reviewSourceUrl,
    label: "Read public Google reviews before you ask",
  },
  serviceName: "Reels Editor in Fort Lauderdale",
  pricingQuestion: "How much does a Reels editor in Fort Lauderdale cost?",
  serviceDescription:
    "Fort Lauderdale Reels editing for businesses with existing clips, including Instagram Reels, TikTok, and YouTube Shorts.",
  serviceType: "Short form video editing",
  areaServed: "South Florida, from Palm Beach through the Keys / Remote",
  answerService: "Reels editor in Fort Lauderdale",
  // Art pass 5 (2026-12-14): the generated question read as a keyword
  // string ("How does Reels editor in Fort Lauderdale with Esteban Moreno
  // Media work?"). A sentence a person would ask; the city stays in the lede.
  answerQuestion: "How does Reels editing with Esteban work?",
  // Art pass 4 (2026-12-14): ~180 words read as a wall on the phone; the
  // first two sentences stay visible, the rest folds (still in the HTML).
  answerFold: true,
  answerFirst:
    `Esteban Moreno Media provides Instagram Reels editing for Fort Lauderdale businesses. As a reel editor and short-form video editor, Esteban works from the clips you already have. If you need a short-form video editor in Fort Lauderdale, reels editing with Esteban Moreno Media starts with the clips you already have. Send the original files, one idea per video and the platform it will run on, and Esteban cuts them into Reels, TikToks or Shorts with captions inside the safe zones and one clear action at the end. The editing is remote and the conversation runs in Spanish first, with fluent English available. Editing starts from ${usd(SHORT_FORM.perVideoFrom)} a video with the Starter package, and every project gets a written quote. When the footage cannot show the offer yet, a local shoot in South Florida is scoped separately, never assumed.`,
  craftHeading: "What Fort Lauderdale Reels need from the edit.",
  depthHeading: "Fort Lauderdale Reels editing questions, answered.",
  craft: [
    {
      title: "The first line has a job",
      detail:
        "For example, a restaurant could send phone clips of a dish, the dining room, and a short owner introduction. One edit might show the dish first, explain what makes it distinct, and end with one reservation action. Esteban selects usable footage with the business; this is an example of a possible brief, not a claim about a published client project.",
    },
    {
      title: "Captions that do not cover the product",
      detail:
        "Phone platforms place buttons, captions, profile names, and comments over the video. Text has to stay readable without covering faces, food, property details, tools, or before-and-after proof. Safe zones are part of the edit, not a final export afterthought.",
    },
    {
      title: "One action per clip",
      detail:
        "A business Reel gets weaker when it asks for a visit, a call, a follow, a menu click, and a quote in the same few seconds. One clip should usually push one action. That makes the ending easier to write and gives the business a clearer way to judge whether the video is useful.",
    },
  ],
  // Citable depth, translated from copy Esteban already publishes in Spanish at
  // /es/editor-de-reels-fort-lauderdale. Nothing new is claimed here.
  depth: [
    {
      question: "Who is a reel editor and short-form video editor in Fort Lauderdale?",
      body:
        `Esteban Moreno Media: a small, AI-first studio led by Esteban Moreno and based in Fort Lauderdale, working in Spanish first with fluent English. Send the clips you already filmed and Esteban edits them into Reels, TikToks and YouTube Shorts with readable captions, one message per video and one closing action. Editing starts from ${usd(SHORT_FORM.perVideoFrom)} a video with the Starter package, with a written quote before any work begins, and it is done remotely, so nothing needs to be booked on site. Filming in Broward is scoped separately, and only when the footage does not exist yet. The public Google Business Profile shows ${googleReviewSnapshot.reviewCount} reviews at ${googleReviewSnapshot.rating.toFixed(1)}, which you can read before you ask; they appear further down this page.`,
    },
    {
      question: "What makes a business Reel useful?",
      body:
        "A business Reel does not need to tell the whole brand story. It should open on the clearest thing it has — the problem, the result, or the most immediate visual moment — and then carry the viewer to one simple action: message, call, visit, book, or look at more work. The edit decides what stays out, and that is most of the job. Long silences, repeated takes, slow intros and small text all cost attention before the offer has been explained. Cutting those is not a stylistic preference; it is what keeps the clip watchable long enough to make its point.",
    },
    {
      question: "What should the footage you send include?",
      body:
        "The useful package is original clips, a style reference, the main text or idea, a logo if one applies, and the platform it will be published on. If there is a voice-over or a testimonial, the audio should be shared at the best quality available rather than pulled from a compressed copy. It also helps to say what must not be used. An editor chooses better when they know which scenes are mandatory, which takes are repeats, and which part of the product, the room or the person has to stay visible throughout. That note usually saves a revision round on its own.",
    },
    {
      question: "How does the edit adapt to Instagram, TikTok and Shorts?",
      body:
        "Vertical platforms place buttons, captions and comments on top of the video. Subtitles and anything that matters therefore have to stay inside the safe zones, without covering faces, products, food, properties or tools. The same video can also need small changes per platform: a different cover frame, a different length, a different opening line, or a version with no music. Deciding the first channel before editing works better than trying to correct for it at export, because the crop, the pacing and the text placement all follow from where the clip is going to run.",
    },
    {
      question: "Should you send existing clips or plan a local shoot first?",
      body:
        "Start with editing when you already have original clips that show the product, service, people or place well enough to make one clear point. Send the strongest takes, the platform, and the action the viewer should take; that lets the edit focus on pacing, captions and a useful ending. Plan a local shoot when the footage cannot show the offer yet, when essential scenes are missing, or when the business needs a specific location or team moment captured. The two jobs solve different problems: remote editing shapes material you have, while a shoot creates the material before the edit begins.",
    },
    {
      question: "What should a Fort Lauderdale business decide before asking for a Reel edit?",
      body:
        "Decide the one question the Reel needs to answer before choosing music, captions, or a trend. It might be what the service includes, what happens at a first visit, why a product is different, or what a customer should do next. Then send the original clips that support that one answer, the account where it will run, and one person who can approve the draft. That short brief lets the editor see whether the existing footage can carry the message or whether a local shoot needs to be scoped separately. It also prevents a Reel from becoming a list of unrelated offers. For a practical folder-and-notes checklist, use the remote editing handoff guide before sharing files.",
    },
  ],
  faqHeading: "Questions before sending Fort Lauderdale Reels footage.",
  faqs: [
    {
      question: "What footage should I send for Reels editing?",
      answer:
        "Send original clips when possible, not downloaded social copies. Include the strongest moments, any voiceover or talking-head clips, brand files, a reference Reel, and the platform where the video will be published. If the business is local, include one or two clips that show the location, product, team, or neighborhood context so the edit does not feel generic.",
    },
    {
      question: "Can one batch become several Reels?",
      answer:
        "Yes, when the footage contains more than one clear idea. A batch can become a service explainer, a quick tip, a before-and-after, a customer question, and a simple offer clip. It is better to make fewer focused videos than to stretch weak footage into many nearly identical posts, because repeated clips give the viewer no new reason to watch.",
    },
    {
      question: "Do Reels need trending audio?",
      answer:
        "Not always. A trend can help discovery, but it cannot fix unclear footage or a weak message. For businesses, clear captions, understandable audio, and a fast path to the offer usually matter more than copying a sound. If a trend is used, the edit still needs to make sense when the viewer watches with sound off.",
    },
    {
      question: "How long does a Reel edit take in Fort Lauderdale?",
      answer:
        `For a single short video, turnaround is at least ${turnaroundFor("arranque").minimumDays} days on the footage you send, a floor and not a promised date. Weekly plans return each video in ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMin} to ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMax} hours. The delivery date is written into the quote.`,
    },
    {
      question: "Can you edit Reels remotely for a Fort Lauderdale business?",
      answer:
        "Yes. Reels editing is a strong fit for remote work when the business can send original files, a short brief, references, and one person to approve changes. A local shoot is only needed when there is no usable footage or the business needs new scenes, people, products, or location details captured.",
    },
    {
      question: "reel editor fort lauderdale",
      answer:
        `Esteban Moreno Media is a reel editor in Fort Lauderdale for businesses that already have clips: you send the original footage, a short brief and one reference, and the edit comes back captioned and inside the platform safe zones. A single short video starts from ${usd(SHORT_FORM.perVideoFrom)} with the Arranque package, and filming can be scoped separately when the footage does not exist yet.`,
    },
    {
      question: "Can a South Florida business request filming as well as Reels editing?",
      answer:
        "Yes. Esteban is based in Fort Lauderdale and can scope on-location work across South Florida, from Palm Beach through the Keys, when a project needs footage that does not exist yet. The quote confirms the exact site, access, schedule, capture needs, finished versions, and any transportation cost for a distant location. If your team already has usable clips, remote editing can start from those files without a shoot.",
    },
  ],
  relatedHeading: "Related short-form and local services.",
  related: [
    {
      title: "Video Production Fort Lauderdale",
      detail: "Plan a shoot or edit a fuller business video around Fort Lauderdale.",
      href: "/services/video-production-fort-lauderdale",
    },
    {
      title: "Reels Editor Miami",
      detail: "Short-form editing for Miami and remote businesses.",
      href: "/services/reels-editor-miami",
    },
    {
      title: "Editor de Reels en Fort Lauderdale",
      detail: "La versión en español para negocios de Broward que ya tienen clips.",
      href: "/es/editor-de-reels-fort-lauderdale",
    },
    {
      title: "Content Repurposing",
      detail: "Turn one long video, podcast or shoot into a set of short social clips.",
      href: "/services/content-repurposing-service-miami",
    },
    {
      title: "Remote editing handoff checklist",
      detail: "Prepare original clips, the message, references, and the first publishing channel before requesting an edit.",
      href: "/resources/remote-editing-handoff-checklist",
    },
    {
      title: "South Florida Reels editing price index",
      detail: "Compare dated published prices by provider, marketplace, and software before requesting a scoped quote.",
      href: "/guides/reels-video-editing-prices-south-florida",
    },
    {
      title: "Reels and video in Hollywood, FL",
      detail: "Remote Reels editing for Hollywood businesses, between Fort Lauderdale and Miami.",
      href: "/services/small-business-video-hollywood-fl",
    },
    {
      title: "Reels and video in Pembroke Pines",
      detail: "Short-form editing for southwest Broward businesses and creators.",
      href: "/services/small-business-video-pembroke-pines",
    },
    {
      title: "Reels and video editing in West Palm Beach",
      detail: "Remote editing of the footage West Palm Beach businesses already have.",
      href: "/services/video-editing-west-palm-beach",
    },
    {
      title: "Reels and video editing in Boca Raton",
      detail: "Remote Reels editing for Boca Raton businesses, at the south end of Palm Beach County.",
      href: "/services/video-production-boca-raton",
    },
  ],
  inquiry: {
    serviceId: "reels_editor_fort_lauderdale",
    serviceName: "Fort Lauderdale Reels editing",
    goalPrompt: "turn supplied clips into Reels, TikTok, or Shorts for a local business",
    assetPrompt: "raw clips, brand notes, a reference Reel, captions or talking points, and the posting platform",
    proofHref: "/portfolio/ml-colombia",
    proofLabel: "Review short-form proof",
  },
  venueLine: "Fort Lauderdale Auto Sales in Fort Lauderdale (dealership web and AI concierge systems) and [real-estate Reels for a two-story home in Davie](/case-studies/real-estate-reels-davie) (listing tour and seller explainers, edited).",
  decisionRail: {
    eyebrow: "Choose your starting point",
    heading: "What do you already have for the next Reel?",
    intro: "Choose the closest option. The message gives Esteban the useful first detail before anyone assumes a larger shoot.",
    decisions: [
      {
        id: "reels_ftl_existing_clips",
        title: "I already have clips",
        detail: "Send the strongest original clips, one idea and the platform where the Reel will run.",
        href: whatsappHref(site.phone.e164, "Hi Esteban, I already have clips for a Fort Lauderdale Reel. I want to turn them into a clear social video."),
        action: "Ask about one Reel",
      },
      {
        id: "reels_ftl_weekly",
        title: "I need Reels every week",
        detail: "Tell Esteban how often you want to publish and whether you already have a filming routine.",
        href: whatsappHref(site.phone.e164, "Hi Esteban, I need recurring Reels editing for a Fort Lauderdale business. I want to talk about a weekly editing plan."),
        action: "Ask about weekly editing",
      },
      {
        id: "reels_ftl_filming",
        title: "I need filming too",
        detail: "Share the location, the scenes you need and the target date. Filming is scoped separately from editing.",
        href: whatsappHref(site.phone.e164, "Hi Esteban, I need filming plus Reels editing for a Fort Lauderdale business. The location is ____ and the target date is ____."),
        action: "Ask about filming and editing",
      },
    ],
  },
  proofRail: {
    eyebrow: "Finished work you can inspect",
    heading: "Look at the edit before asking for a quote.",
    intro: "These are published projects. They show the work itself, not a promised performance result for a new project.",
    projects: [
      // The proof card above leads with Homeowners (pass 3, 2026-12-14); the
      // rail used to repeat the lead proof (art direction pass 2). Different real
      // work here, described as lib/portfolio + messages/en.json describe it.
      {
        href: "/portfolio/great-reviewer-iphone-18",
        title: "The Great Reviewer: iPhone 18 Pro Max content video",
        description: "A published content video produced and edited for The Great Reviewer.",
        eyebrow: "Published content video",
        linkLabel: "Watch the published video",
      },
      {
        href: "/portfolio/gains-from-geebs-shorts",
        title: "Gains From Geebs short-form videos",
        description: "Published short-form videos made for a fitness-coaching brand.",
        eyebrow: "Published short-form work",
        linkLabel: "See the published work",
      },
    ],
  },
};

export const metadata = buildPageMetadata({
  // 2026-10-28: GSC Aug-Oct shows "reel editor fort lauderdale" (11 impr, pos 9.1)
  // and "editor de reels fort lauderdale" (15 impr, pos 11.5) with 0 clicks on
  // this page; the title did not say "reel editor" and the snippet answered nothing.
  // 2026-11-30: GSC 11-02..11-28 "editor de reels fort lauderdale" 35 impr, pos 9.3,
  // 0 clicks on THIS English page (Google serves en-US to English-set browsers)
  // while /es/editor-de-reels-fort-lauderdale sits at pos 75. Say it in Spanish too.
  // 2026-12-07: same GSC window, 0 clicks at pos 7-9 on 3 queries; title now carries
  // the published starting price (lib/pricing.ts) and the description leads with
  // "short-form video editor" (22 impr, pos 11.5) plus the written-quote promise.
  // 2026-12-07 (wave 3): answer-first outcome wording. The title keeps the exact query
  // and names what comes back (captioned Reels) with the published starting price;
  // the snippet says what the visitor sends and what they get. No new claim: price,
  // remote editing, written quote and Spanish are all published on this page.
  // 2026-12-13 (gap #2, vault esteban-50-gaps-2026-12-13): GSC 90 days, 126 impr at
  // pos 8.1 and still 0 clicks. "Bilingual" replaces "Captioned" in the title (the
  // owner-confirmed language fact, and the reason a Spanish searcher clicks), and
  // the snippet adds "published prices"; the price stays in both.
  title: `Reels Editor in Fort Lauderdale: Bilingual Reels from ${usd(SHORT_FORM.perVideoFrom)}`,
  description:
    `Send your clips to a Fort Lauderdale Reels editor: captioned Reels, TikToks and Shorts from ${usd(SHORT_FORM.perVideoFrom)} a video. Published prices, written quote first. En español.`,
  path: content.path,
  locale: "en",
});

export default function ReelsEditorFortLauderdalePage() {
  return (
    <>
      <GeoServicePage
        content={content}
        foldDetail
        showcase={
          <>
            <FoodCreatorChoice locale="en" sourcePage="fort-lauderdale-reels" />
            <ReelsCapCutComparison />
            <SubQuestions page="reels-fort-lauderdale" locale="en" />
            <CaseStudyRail ids={["ai-edit-prep-reel"]} locale="en" source="reels_ftl_service_case" />
            <CompetitorComparison locale="en" source="reels_ftl" groups={["editing"]} />
          </>
        }
      />
      <ClientReviews locale="en" />
    </>
  );
}
