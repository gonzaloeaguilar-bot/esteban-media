import { GeoServicePage, type GeoServicePageContent } from "@/components/geo-service-page";
import { reviewSourceUrl } from "@/lib/client-reviews";
import { buildPageMetadata } from "@/lib/site-metadata";
import { ARRANQUE_WEEKLY_TERMS, SHORT_FORM, shortFormPriceText, turnaroundFor, usd } from "@/lib/pricing";

// Wave 3 GEO (2026-12-18): the exact query "video editor fort lauderdale"
// had no page at all (the root slug 404d); the closest pages were the
// /services/video-production-fort-lauderdale location page and the Wave 2
// company hub. This root page owns the editor query. Every price reads
// from lib/pricing.ts (SHORT_FORM is the canonical editing source), and
// the 48-72 hour figure is ARRANQUE_WEEKLY_TERMS, the same weekly-plan
// delivery window the pricing rules publish site-wide.
const content: GeoServicePageContent = {
  path: "/video-editor-fort-lauderdale",
  eyebrow: "Video editor, Fort Lauderdale",
  title: "Video Editor in Fort Lauderdale",
  description:
    `Video editor in Fort Lauderdale for businesses, realtors, and creators: editing from ${usd(SHORT_FORM.perVideoFrom)} per video from footage you already have, weekly plans delivered in ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMin} to ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMax} hours, in English and Spanish.`,
  lead: `If you are looking for a video editor Fort Lauderdale businesses can hand footage to today, Esteban Moreno Media edits Reels, Shorts, YouTube videos, and ads from the clips you already have, with editing from ${usd(SHORT_FORM.perVideoFrom)} per video and a written quote before work begins. Based in Fort Lauderdale, editing remotely for Miami, Brickell, Doral, and all of South Florida, in English and Spanish.`,
  locationLabel: "Fort Lauderdale / Miami / Brickell / Doral / Broward County",
  proofTitle: "See a finished edited video",
  proofText:
    "Watch the published Bar Door Monkey project to see a finished business video edited from supplied footage. Share the kind of video you need and the footage you already have so Esteban can quote the edit on its own.",
  proofHref: "/portfolio/bar-door-monkey",
  proofLabel: "Watch the Bar Door Monkey video",
  primaryCta: "Ask about video editing",
  contactSource: "video-editor-fort-lauderdale",
  secondaryHref: "/services/video-production-fort-lauderdale",
  secondaryLabel: "See Fort Lauderdale video production services",
  spanishVersion: {
    href: "/es/editor-de-video-miami",
    label: "¿Prefieres en español? Editor de video en Miami",
  },
  localProof: {
    href: reviewSourceUrl,
    label: "Read public Google reviews before you ask",
  },
  serviceName: "Video Editor in Fort Lauderdale",
  pricingQuestion: "How much does a video editor in Fort Lauderdale cost?",
  serviceDescription:
    "Video editor in Fort Lauderdale for short-form social video, YouTube, real estate video, and ads, with editing, bilingual subtitling in English and Spanish, color, and sound cleanup from supplied footage.",
  serviceType: "Video editing",
  areaServed: "South Florida, from Palm Beach through the Keys / Remote",
  answerService: "video editor in Fort Lauderdale",
  answerQuestion: "What does a video editor in Fort Lauderdale do for a business that already has footage?",
  answerFold: true,
  answerFirst:
    `A video editor in Fort Lauderdale at Esteban Moreno Media turns the footage a business already recorded, on a phone or a camera, into finished videos ready to publish: Reels, TikTok and YouTube Shorts, YouTube videos, real estate listing videos, and ads. Editing starts from ${usd(SHORT_FORM.perVideoFrom)} per video for a single edit, or on a weekly plan, ${shortFormPriceText("en")}. Weekly-plan videos are delivered in ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMin} to ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMax} hours once the complete footage arrives. Every edit includes captions, and Spanish, English, or bilingual subtitle versions come from the same footage. Send the goal, the deadline, and a link to the footage, and the written quote covers editing only, with filming quoted separately only if new footage has to be created.`,
  craftHeading: "Video editing services in Fort Lauderdale.",
  craft: [
    {
      title: "Short-form editing: Reels, TikTok, and Shorts",
      detail:
        "Vertical edits cut for the first two seconds: hook first, captions burned in, silences and dead takes removed, and the offer readable without sound. This is the weekly rhythm service for businesses and creators who film on their phones and need a finished video back fast.",
    },
    {
      title: "YouTube and long-form editing",
      detail:
        "Long videos edited to hold attention: clean cuts, clear sound, chapters for the description, and graphics only where they help the viewer follow the topic. Short vertical clips can be cut from the same episode so one recording feeds every platform.",
    },
    {
      title: "Bilingual subtitling in English and Spanish",
      detail:
        "South Florida sells in two languages. Captions, hooks, and full versions are prepared in Spanish and English from the same footage, planned in the brief so caption length and pacing follow each language instead of reading like a translation added at the end.",
    },
  ],
  depthHeading: "Video editor questions, answered.",
  depth: [
    {
      question: "Video editing services: what can be edited from footage you already have?",
      body:
        "Almost everything a business publishes weekly. The editing service covers short-form social video (Reels, TikTok, YouTube Shorts), YouTube and podcast video, real estate listing Reels and walkthrough cuts, UGC-style ads and product video, wedding and event highlight edits, and subtitling in English and Spanish. Each edit includes selection of the best takes, structure and pacing, captions, music, color correction, and sound cleanup, delivered in the sizes each platform needs. If the footage does not exist yet, filming in South Florida is quoted separately in writing; editing never has to wait for a shoot when clips already exist.",
    },
    {
      question: "Video editor near Fort Lauderdale: do you have to visit an office?",
      body:
        "No. Esteban Moreno Media is based in Fort Lauderdale and the editing itself is remote: you send footage, photos, and references through a shared Drive or Dropbox link, review the cut on your phone, and ask for changes by message or email. Businesses in Fort Lauderdale and Oakland Park get a local editor who knows the market, and clients in Miami, Brickell, Doral, or outside Florida get the same process without a visit. Communication is Spanish-first, with fluent English for bilingual projects, and the same person who quotes the edit is the person who cuts it.",
    },
    {
      question: "Editor de video en Fort Lauderdale: can the whole project run in Spanish?",
      body:
        "Yes. Spanish is the studio's first working language: the brief, the review rounds, and the delivered captions can all run in Spanish, with English versions produced from the same footage when the audience needs both. The Spanish page for this service is the editor de video en Miami page, which carries the same published prices and the same process in full Spanish, not a machine translation of this one.",
    },
  ],
  faqHeading: "Questions before hiring a video editor in Fort Lauderdale.",
  faqs: [
    {
      question: "How much does a video editor in Fort Lauderdale cost?",
      answer:
        `Editing is ${shortFormPriceText("en")}. Every project gets a written quote before work begins, and filming, when new footage is needed, is quoted separately from editing.`,
    },
    {
      question: "How fast is turnaround?",
      answer:
        `Weekly-plan videos are delivered in ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMin} to ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMax} hours after the complete footage arrives. A one-time video edit carries a ${turnaroundFor("arranque").minimumDays}-day minimum turnaround floor, stated as a floor and never as a promised delivery date; the written quote confirms the delivery date for each project.`,
    },
    {
      question: "Do you edit in Spanish and English?",
      answer:
        "Yes. Edits, captions, and full versions are produced in Spanish and English from the same footage, and the whole project, brief, reviews, and delivery, can run in Spanish.",
    },
    {
      question: "What should I send before asking for a quote?",
      answer:
        "Send the goal of the video, where it will be published, the deadline, and a link to the footage you already have, plus logo or brand files and a reference video if you have one. That is enough for a written editing quote; if the footage is not usable, the quote says so before any filming is proposed.",
    },
  ],
  relatedHeading: "Related editing and production services.",
  related: [
    {
      title: "Video Production Company Fort Lauderdale",
      detail: "The company hub for brands that need filming and editing planned together.",
      href: "/services/video-production-company-fort-lauderdale",
    },
    {
      title: "Reels Editor Fort Lauderdale",
      detail: "Turn local business footage into vertical clips for Instagram, TikTok, and Shorts.",
      href: "/services/reels-editor-fort-lauderdale",
    },
    {
      title: "Hire a Remote Video Editor",
      detail: "Send footage from anywhere and get editing, captions, and delivery handled remotely.",
      href: "/services/hire-remote-video-editor",
    },
    {
      title: "Real Estate Reels Video Editor",
      detail: "Listing Reels and property video editing for South Florida agents and teams.",
      href: "/services/real-estate-reels-video-editor-south-florida",
    },
    {
      title: "Editor de Video en Miami",
      detail: "Esta misma página de edición, completa en español, con los mismos precios publicados.",
      href: "/es/editor-de-video-miami",
    },
    {
      title: "Video Production Fort Lauderdale",
      detail: "Location service page for Fort Lauderdale business video, filming, and editing.",
      href: "/services/video-production-fort-lauderdale",
    },
  ],
  inquiry: {
    serviceId: "video_editor_fort_lauderdale",
    serviceName: "video editor in Fort Lauderdale",
    goalPrompt: "get weekly editing set up or quote a single video edit",
    assetPrompt: "the goal, deadline, existing footage, and where the finished videos will be published",
    proofHref: "/portfolio",
    proofLabel: "Review portfolio examples",
  },
};

export const metadata = buildPageMetadata({
  title: "Video Editor in Fort Lauderdale",
  description:
    `Video editor Fort Lauderdale businesses hire for Reels, Shorts, YouTube, and ads: editing from ${usd(SHORT_FORM.perVideoFrom)} per video, weekly plans delivered in ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMin} to ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMax} hours, English and Spanish.`,
  path: content.path,
  locale: "en",
});

export default function VideoEditorFortLauderdalePage() {
  return <GeoServicePage content={content} foldDetail />;
}
