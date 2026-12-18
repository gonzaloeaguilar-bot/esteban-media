import { GeoServicePage, type GeoServicePageContent } from "@/components/geo-service-page";
import { buildPageMetadata } from "@/lib/site-metadata";
import { SHORT_FORM, shortFormPriceText, usd } from "@/lib/pricing";

// Wave 3 GEO (2026-12-18): root page for the "ai video brickell" query,
// which had no exact-match page (/ai-video-services 404d). Price anchor is
// the editing value from lib/pricing.ts only; AI scope is quoted in writing.
const content: GeoServicePageContent = {
  path: "/ai-video-services",
  eyebrow: "AI video, Brickell / Miami",
  title: "AI Video Content for Brands",
  description:
    `AI video services for Brickell and Miami brands: AI-assisted commercials, product and social clips built from your brief, photos, and logo, edited and captioned in English and Spanish. Editing from ${usd(SHORT_FORM.perVideoFrom)} per video.`,
  lead: `Looking for AI video Brickell brands can publish without a shoot? Esteban Moreno Media builds AI-assisted commercials, product clips, and social videos from your brief, photos, logo, and offer, then edits and captions them in English and Spanish. Editing starts from ${usd(SHORT_FORM.perVideoFrom)} per video, and every AI project is scoped and quoted in writing before work begins.`,
  locationLabel: "Brickell / Miami / Fort Lauderdale / Remote",
  proofTitle: "See AI-assisted brand work",
  proofText:
    "Review the AI commercial and AI content service pages for examples of the formats brands order, then send your offer, logo, and product photos so Esteban can scope the right AI video for your campaign.",
  proofHref: "/services/ai-commercial-video-reels-miami",
  proofLabel: "See AI commercial video examples",
  primaryCta: "Ask about AI video",
  contactSource: "ai-video-services",
  secondaryHref: "/services/ai-video-content-small-business-miami",
  secondaryLabel: "See AI video for small business",
  spanishVersion: {
    href: "/es/servicios-de-video-en-espanol",
    label: "¿Prefieres en español? Servicios de video en español",
  },
  serviceName: "AI Video Services in Brickell and Miami",
  pricingQuestion: "How much does AI video in Brickell cost?",
  serviceDescription:
    "AI video content for brands in Brickell, Miami, and South Florida: AI-assisted commercials, product video, and social clips from a brief, photos, and logo, with editing and bilingual captions in English and Spanish.",
  serviceType: "AI video production and editing",
  areaServed: "Brickell / Miami / South Florida / Remote",
  answerService: "AI video in Brickell",
  answerQuestion: "What does an AI video service in Brickell include for a brand?",
  answerFold: true,
  answerFirst:
    `An AI video service at Esteban Moreno Media turns a brand brief, product photos, logo, and offer into finished short videos: AI-generated scenes and motion, voiceover, music, captions, and editing, delivered vertical for Reels, TikTok, and Shorts or horizontal for a website and ads. It fits Brickell and Miami brands that need campaign creative without scheduling a shoot, and it also combines with real footage when a product or space has to be shown exactly as it is. Editing starts from ${usd(SHORT_FORM.perVideoFrom)} per video (${shortFormPriceText("en")}), and the AI scope, number of concepts, and revisions are confirmed in a written quote before production. Spanish and English versions come from the same concept.`,
  craftHeading: "What AI video includes.",
  craft: [
    {
      title: "Concept and script from your brief",
      detail:
        "The offer, audience, and call to action are written first, so the AI scenes serve a message instead of decorating one. Hook, on-screen text, and voiceover are planned for sound-off viewing.",
    },
    {
      title: "AI scenes, voice, and motion",
      detail:
        "Generated visuals built from your product photos, logo, and brand colors, with voiceover and music matched to the campaign. Real footage can be mixed in where accuracy matters.",
    },
    {
      title: "Editing, captions, and formats",
      detail:
        "Every AI clip is edited like any other video: pacing, captions in English, Spanish, or both, color, sound, and exports sized for Reels, TikTok, Shorts, and ads.",
    },
  ],
  depthHeading: "AI video questions, answered.",
  depth: [
    {
      question: "AI video examples: what do brands actually order?",
      body:
        "The common orders are short product and offer commercials for social ads, launch and announcement clips, real estate and hospitality promos built from listing photos, and batches of vertical social videos from one campaign concept. The AI commercial Reels page and the AI video for small business page show the formats in detail. Each example starts from material the brand already has, a brief, photos, logo, and offer, which is why AI video works for Brickell businesses that cannot close a location or schedule talent for a shoot. When a scene must show the real product, space, or person exactly, that part is filmed or supplied and the AI work builds around it.",
    },
    {
      question: "AI video vs filming: when is each the right tool?",
      body:
        "AI video is the right tool for concepts that are expensive, slow, or impossible to stage: a product in a setting you do not have, a seasonal campaign on a short deadline, or several creative variations to test. Filming is the right tool when trust depends on seeing the real place, product, or person. Many brands combine both, real footage for proof and AI scenes for reach, edited into one piece. The written quote states which parts are AI-generated and which are real, so nothing is misrepresented to the audience.",
    },
  ],
  faqHeading: "Questions before ordering AI video in Brickell.",
  faqs: [
    {
      question: "How much does AI video in Brickell cost?",
      answer:
        `Editing starts from ${usd(SHORT_FORM.perVideoFrom)} per video, and AI production scope (concepts, scenes, voiceover, revisions) is confirmed in a written quote before work begins, based on the number of videos and how much is generated versus edited from your material.`,
    },
    {
      question: "What do I need to send to start an AI video?",
      answer:
        "Send the offer, logo and brand colors, product or location photos, any footage you already have, where the video will run, and the deadline. A reference video helps set the style.",
    },
    {
      question: "Can AI video be delivered in Spanish and English?",
      answer:
        "Yes. Voiceover, captions, and on-screen text are produced in Spanish, English, or both from the same concept, planned in the brief so pacing follows each language.",
    },
    {
      question: "Is the AI content disclosed as AI-generated?",
      answer:
        "The quote and delivery note state which scenes are AI-generated. Brands publishing ads should follow each platform's AI disclosure rules, and the edit can include an on-screen disclosure when the platform requires one.",
    },
  ],
  relatedHeading: "Related AI and editing services.",
  related: [
    {
      title: "AI Commercial Video Reels Miami",
      detail: "AI-generated commercial Reels built from your brief, photos, and offer.",
      href: "/services/ai-commercial-video-reels-miami",
    },
    {
      title: "AI Video Content for Small Business",
      detail: "AI social video batches for small businesses that post every week.",
      href: "/services/ai-video-content-small-business-miami",
    },
    {
      title: "Video Editor in Fort Lauderdale",
      detail: "Editing for Reels, Shorts, YouTube, and ads from footage you already have.",
      href: "/video-editor-fort-lauderdale",
    },
    {
      title: "Hire a Remote Video Editor",
      detail: "Send footage from anywhere and get editing, captions, and delivery handled remotely.",
      href: "/services/hire-remote-video-editor",
    },
  ],
  inquiry: {
    serviceId: "ai_video_services",
    serviceName: "AI video content for brands",
    goalPrompt: "scope an AI commercial or social video batch for a Brickell or Miami brand",
    assetPrompt: "the offer, logo, product photos, existing footage, deadline, and where the videos will run",
    proofHref: "/portfolio",
    proofLabel: "Review portfolio examples",
  },
};

export const metadata = buildPageMetadata({
  title: "AI Video Brickell: AI Video Content for Brands",
  description:
    `AI video Brickell and Miami brands publish without a shoot: AI commercials, product and social clips from your brief and photos, edited and captioned in English and Spanish. Editing from ${usd(SHORT_FORM.perVideoFrom)} per video.`,
  path: content.path,
  locale: "en",
});

export default function AiVideoServicesPage() {
  return <GeoServicePage content={content} foldDetail />;
}
