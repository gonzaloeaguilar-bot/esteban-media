import { GeoServicePage, type GeoServicePageContent } from "@/components/geo-service-page";
import { buildPageMetadata } from "@/lib/site-metadata";
import { ARRANQUE_WEEKLY_TERMS, FILMING_RATES, SHORT_FORM, filmingPriceText, shortFormPriceText, turnaroundFor, usd } from "@/lib/pricing";

// Wave 3 GEO (2026-12-18): the exact query "social media video miami"
// had no page at all (both /social-media-video-miami and
// /services/social-media-video-miami 404d); the closest pages were the
// Reels editor Miami service page and the Wave 3 editor root page. This
// root page owns the social media video query. Every price reads from
// lib/pricing.ts (SHORT_FORM is the canonical editing source, and
// filming reads from FILMING_RATES; owner decision 2026-12-18 settled
// filming at the code values, $650 half day / $1,100 full day / $150
// extra hour). No phone number is published either: the number in the
// brief is not published anywhere else in this repo and still needs
// Esteban's confirmation, so the CTA is the contact form, matching the
// other Wave 3 root pages.
const content: GeoServicePageContent = {
  path: "/social-media-video-miami",
  eyebrow: "Social media video, Miami",
  title: "Social Media Video in Miami",
  description:
    `Social media video in Miami for businesses, realtors, and creators: editing from ${usd(SHORT_FORM.perVideoFrom)} per video, filming from ${usd(FILMING_RATES.halfDay)} per half day, weekly plans delivered in ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMin} to ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMax} hours, monthly content rhythm, in English and Spanish.`,
  lead: `If you are looking for social media video Miami businesses can publish every week, Esteban Moreno Media turns the footage you already have into finished Reels, TikTok videos, and YouTube Shorts, with editing from ${usd(SHORT_FORM.perVideoFrom)} per video and a written quote before work begins. Based in Fort Lauderdale, producing social media video for Miami, Brickell, Doral, and all of South Florida, in English and Spanish.`,
  locationLabel: "Miami / Brickell / Doral / Fort Lauderdale / Broward County",
  proofTitle: "See a finished social media video",
  proofText:
    "Watch the published Bar Door Monkey project to see a finished business video edited from supplied footage. Share the kind of video you need and the footage you already have so Esteban can quote the edit on its own.",
  proofHref: "/portfolio/bar-door-monkey",
  proofLabel: "Watch the Bar Door Monkey video",
  primaryCta: "Ask about social media video",
  contactSource: "social-media-video-miami",
  secondaryHref: "/services/reels-editor-miami",
  secondaryLabel: "See the Miami Reels editor service",
  spanishVersion: {
    href: "/es/servicios-de-video-en-espanol",
    label: "¿Prefieres en español? Servicios de video en español",
  },
  serviceName: "Social Media Video in Miami",
  pricingQuestion: "How much does social media video in Miami cost?",
  serviceDescription:
    "Social media video in Miami for businesses, realtors, and creators: short-form editing for Reels, TikTok, and YouTube Shorts, bilingual captions in English and Spanish, and weekly or monthly plans that keep a business publishing on schedule.",
  serviceType: "Social media video production and editing",
  areaServed: "Miami / South Florida, from Palm Beach through the Keys / Remote",
  answerService: "social media video in Miami",
  answerQuestion: "What does social media video in Miami include for a business?",
  answerFold: true,
  answerFirst:
    `Social media video in Miami at Esteban Moreno Media means a steady flow of finished short videos a business can publish every week: Reels, TikTok videos, and YouTube Shorts cut hook-first from footage the business already recorded, with captions burned in, dead takes removed, and the offer readable without sound. Editing starts from ${usd(SHORT_FORM.perVideoFrom)} per video for a single edit, or on a weekly plan, ${shortFormPriceText("en")}. Weekly-plan videos are delivered in ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMin} to ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMax} hours once the complete footage arrives, and the same weekly rhythm rolls up into a monthly content plan, so a Miami business is never scrambling for something to post. Spanish, English, or bilingual versions come from the same footage. When new footage has to be filmed in Miami or Fort Lauderdale, filming runs ${filmingPriceText("en")}; editing never has to wait for a shoot when clips already exist.`,
  craftHeading: "Social media video services in Miami.",
  craft: [
    {
      title: "Short-form editing: Reels, TikTok, and Shorts",
      detail:
        "Vertical edits cut for the first two seconds: hook first, captions burned in, silences and dead takes removed, and the offer readable without sound. This is the weekly rhythm service for businesses and creators who film on their phones and need a finished video back fast.",
    },
    {
      title: "Weekly and monthly content plans",
      detail:
        "One recording session or one folder of phone clips becomes a publishing schedule: a set number of finished videos every week, delivered on the weekly plan window, so the feed stays active month after month instead of in bursts. The plan is editing from footage you supply, quoted in writing before it starts.",
    },
    {
      title: "Bilingual versions in English and Spanish",
      detail:
        "Miami sells in two languages. Captions, hooks, and full versions are prepared in Spanish and English from the same footage, planned in the brief so caption length and pacing follow each language instead of reading like a translation added at the end.",
    },
  ],
  depthHeading: "Social media video questions, answered.",
  depth: [
    {
      question: "Social media video services: what can be made from footage you already have?",
      body:
        "Almost everything a business publishes weekly. The service covers short-form social video (Reels, TikTok, YouTube Shorts), real estate listing Reels and walkthrough cuts, UGC-style ads and product video, event highlight edits, and subtitling in English and Spanish. Each edit includes selection of the best takes, structure and pacing, captions, music, color correction, and sound cleanup, delivered in the sizes each platform needs. If the footage does not exist yet, filming in Miami and Fort Lauderdale runs ${filmingPriceText("en")}; editing never has to wait for a shoot when clips already exist.",
    },
    {
      question: "Social media video near Miami: do you have to visit an office?",
      body:
        "No. The editing itself is remote: you send footage, photos, and references through a shared Drive or Dropbox link, review the cut on your phone, and ask for changes by message or email. Businesses in Miami, Brickell, and Doral get an editor who knows the South Florida market, and clients outside Florida get the same process without a visit. Communication is Spanish-first, with fluent English for bilingual projects, and the same person who quotes the edit is the person who cuts it.",
    },
    {
      question: "Video para redes sociales en Miami: can the whole project run in Spanish?",
      body:
        "Yes. Spanish is the studio's first working language: the brief, the review rounds, and the delivered captions can all run in Spanish, with English versions produced from the same footage when the audience needs both. The Spanish hub for these services is the servicios de video en español page, which links the Spanish service pages with the same published prices and the same process.",
    },
  ],
  faqHeading: "Questions before ordering social media video in Miami.",
  faqs: [
    {
      question: "How much does social media video in Miami cost?",
      answer:
        `Editing is ${shortFormPriceText("en")}. Every project gets a written quote before work begins. Filming, when new footage is needed, is priced separately from editing: ${filmingPriceText("en")}.`,
    },
    {
      question: "How much does filming in Miami cost?",
      answer:
        `Filming only (on-location recording, no editing) runs ${filmingPriceText("en")}. Editing is priced separately, from ${usd(SHORT_FORM.perVideoFrom)} per video.`,
    },
    {
      question: "How fast is turnaround?",
      answer:
        `Weekly-plan videos are delivered in ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMin} to ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMax} hours after the complete footage arrives. A one-time video edit carries a ${turnaroundFor("arranque").minimumDays}-day minimum turnaround floor, stated as a floor and never as a promised delivery date; the written quote confirms the delivery date for each project.`,
    },
    {
      question: "Do you make social media videos in Spanish and English?",
      answer:
        "Yes. Edits, captions, and full versions are produced in Spanish and English from the same footage, and the whole project, brief, reviews, and delivery, can run in Spanish.",
    },
    {
      question: "What should I send before asking for a quote?",
      answer:
        "Send the goal of the videos, where they will be published, how many you need each week or month, and a link to the footage you already have, plus logo or brand files and a reference video if you have one. That is enough for a written editing quote; if the footage is not usable, the quote says so before any filming is proposed.",
    },
  ],
  relatedHeading: "Related social video and editing services.",
  related: [
    {
      title: "Reels Editor Miami",
      detail: "Turn Miami business footage into vertical clips for Instagram, TikTok, and Shorts.",
      href: "/services/reels-editor-miami",
    },
    {
      title: "Video Editor in Fort Lauderdale",
      detail: "Editing from footage you already have, for businesses, realtors, and creators.",
      href: "/video-editor-fort-lauderdale",
    },
    {
      title: "AI Video Services",
      detail: "AI-assisted commercials and social clips for Brickell and Miami brands, from a brief and photos.",
      href: "/ai-video-services",
    },
    {
      title: "Reels Editor Fort Lauderdale",
      detail: "Vertical editing for Fort Lauderdale businesses on a weekly publishing rhythm.",
      href: "/services/reels-editor-fort-lauderdale",
    },
    {
      title: "Hire a Remote Video Editor",
      detail: "Send footage from anywhere and get editing, captions, and delivery handled remotely.",
      href: "/services/hire-remote-video-editor",
    },
    {
      title: "Servicios de Video en Español",
      detail: "El hub en español de estos servicios, con los mismos precios publicados.",
      href: "/es/servicios-de-video-en-espanol",
    },
  ],
  inquiry: {
    serviceId: "social_media_video_miami",
    serviceName: "social media video in Miami",
    goalPrompt: "set up weekly social media video or quote a single video edit",
    assetPrompt: "the goal, how many videos per week or month, existing footage, and where the finished videos will be published",
    proofHref: "/portfolio",
    proofLabel: "Review portfolio examples",
  },
};

export const metadata = buildPageMetadata({
  title: "Social Media Video in Miami",
  description:
    `Social media video Miami businesses hire for Reels, TikTok, and Shorts: editing from ${usd(SHORT_FORM.perVideoFrom)} per video, weekly plans delivered in ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMin} to ${ARRANQUE_WEEKLY_TERMS.deliveryHoursMax} hours, English and Spanish.`,
  path: content.path,
  locale: "en",
});

export default function SocialMediaVideoMiamiPage() {
  return <GeoServicePage content={content} foldDetail />;
}
