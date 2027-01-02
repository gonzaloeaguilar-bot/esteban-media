import { GeoServicePage, type GeoServicePageContent } from "@/components/geo-service-page";
import { buildPageMetadata } from "@/lib/site-metadata";
import { FILMING_RATES, SHORT_FORM, filmingPriceText, turnaroundFor, usd } from "@/lib/pricing";

// Wave 2 GEO hub (2026-12-17): the generic "video production company"
// query had no exact-match page; the closest page is the location service
// page /services/video-production-fort-lauderdale. This hub owns the
// company query. Every price reads from lib/pricing.ts (FILMING_RATES is
// the canonical filming source; owner decision 2026-12-18 keeps the
// code values, so those are what this page publishes).
const content: GeoServicePageContent = {
  path: "/services/video-production-company-fort-lauderdale",
  eyebrow: "Video production company, Fort Lauderdale",
  title: "Video production company in Fort Lauderdale for brands that post every week.",
  description:
    `Esteban Moreno Media is a Fort Lauderdale video production company for South Florida brands, realtors, and creators. Editing starts at ${usd(SHORT_FORM.perVideoFrom)} per video, filming and editing packages are quoted by scope, and Spanish and English versions are produced from the same shoot.`,
  lead: `Esteban Moreno Media is a video production company in Fort Lauderdale for South Florida brands, realtors, and creators: it plans, films, and edits brand video, real estate video, wedding video, and short-form content. Editing starts at ${usd(SHORT_FORM.perVideoFrom)} per video, on-location filming is ${filmingPriceText("en")}, and Spanish and English versions are produced from the same shoot. Based in Fort Lauderdale, serving Miami, Brickell, Doral, and Broward County.`,
  locationLabel: "Fort Lauderdale / Miami / Brickell / Doral / Broward County",
  proofTitle: "See a finished business video",
  proofText:
    "Watch the published Bar Door Monkey project to see a finished business video. Share the kind of video you need, your location, and the footage you already have so Esteban can quote filming and editing separately.",
  proofHref: "/portfolio/bar-door-monkey",
  proofLabel: "Watch the Bar Door Monkey video",
  primaryCta: "Ask about a production project",
  contactSource: "video-production-company-fort-lauderdale",
  secondaryHref: "/services/video-production-fort-lauderdale",
  secondaryLabel: "See Fort Lauderdale video production services",
  spanishVersion: {
    href: "/es/servicios-de-video-en-espanol",
    label: "¿Prefieres en español? Servicios de video en español",
  },
  serviceName: "Video Production Company in Fort Lauderdale",
  pricingQuestion: "How much does a video production company in Fort Lauderdale cost?",
  serviceDescription:
    "Video production company in Fort Lauderdale for brand video, real estate video, wedding video, and short-form content, with filming, editing, and bilingual subtitling in English and Spanish.",
  serviceType: "Video production",
  areaServed: "South Florida, from Palm Beach through the Keys / Remote",
  answerService: "video production company in Fort Lauderdale",
  answerQuestion: "What is a video production company in Fort Lauderdale for brands that post every week?",
  answerFold: true,
  answerFirst:
    `Esteban Moreno Media is a video production company in Fort Lauderdale for brands, realtors, and creators who publish every week. Editing starts from ${usd(SHORT_FORM.perVideoFrom)} per video when footage already exists. When it does not, on-location filming in South Florida starts at ${usd(FILMING_RATES.halfDay)} for a half day (up to ${FILMING_RATES.halfDayHours} hours) and ${usd(FILMING_RATES.fullDay)} for a full day, quoted in writing before any date is set. One shoot is planned for every format it has to feed, website video, Reels, Shorts, and ads, and the same shoot produces Spanish and English versions with bilingual subtitles. Send the goal, the location, the deadline, and the footage you already have, and the quote separates filming from editing.`,
  craftHeading: "What a weekly production rhythm needs from the company behind it.",
  craft: [
    {
      title: "One shoot, every format planned",
      detail:
        "A brand that posts every week cannot afford a shoot that only produces one video. The shot list covers the website cut, vertical Reels and Shorts, and still frames before filming starts, so faces, products, signs, and captions survive the crop from horizontal to vertical.",
    },
    {
      title: "Filming and editing priced separately",
      detail:
        "Most weekly content starts from footage the business already has, so editing carries its own published starting price. Filming is added only when the footage does not exist yet, at the published half-day and full-day rates, instead of being bundled into a quote nobody can compare.",
    },
    {
      title: "Spanish and English from the same shoot",
      detail:
        "South Florida brands sell to both audiences. Captions, hooks, and full versions are planned in Spanish and English from the start, because caption length and pacing follow the language, and a translated afterthought reads like one.",
    },
  ],
  depthHeading: "Video production company questions, answered.",
  depth: [
    {
      question: "Brand video in South Florida: what does a brand video cover?",
      body:
        "A brand video shows the offer, the people behind it, and the action the viewer should take, in that order. For South Florida brands that usually means the location and the service filmed where they actually happen, cut into one website version plus short vertical versions for Instagram, TikTok, and Shorts. Brand video is scoped from the same published rates as everything else here: editing from the per-video starting price when footage exists, or a filming half day or full day when it has to be created.",
    },
    {
      question: "Content creator in Brickell and Doral: can one company cover both?",
      body:
        "Yes. Esteban Moreno Media is based in Fort Lauderdale and films on location across Broward and Miami-Dade, including Brickell and Doral, while editing is handled remotely from Fort Lauderdale. A creator or business in Brickell or Doral can book one filming day, then receive weekly edits from that footage without another visit. Communication is Spanish-first, with fluent English for bilingual projects.",
    },
    {
      question: "Video de bodas Miami: do you film and edit wedding video in Spanish?",
      body:
        "Yes. Wedding video in Miami and Fort Lauderdale is filmed and edited with the whole conversation available in Spanish, from the first call to the delivered film. The Spanish wedding pages carry the packages and the questions couples ask before booking, and wedding filming is quoted from the same published half-day and full-day rates. Couples who already have footage from their own cameras can also hire editing only, at the published per-video starting price.",
    },
    {
      question: "Real estate video: what does a listing video cost?",
      body:
        `Listing Reels start from the ${usd(SHORT_FORM.perVideoFrom)} per video editing rate when the agent provides the footage, and filmed packages are quoted by property size and travel. The edit keeps rooms in a sensible order and protects the features that sell when wide footage is cropped vertical. Spanish voiceover, captions, and bilingual versions are available for Latin buyers, from the same footage. The dedicated real estate Reels page carries the full breakdown of what to send.`,
    },
    {
      question: "Subtitling and remote editing: what can be done without a shoot?",
      body:
        "Almost everything after filming. Editing, bilingual subtitling in English and Spanish, color, sound cleanup, and vertical cutdowns are all handled remotely: you send footage, photos, and references through a shared link, and finished videos come back with captions and the sizes each platform needs. That is how the weekly rhythm holds between filming days, and it is also the whole service for clients outside South Florida.",
    },
  ],
  faqHeading: "Questions before hiring a video production company in Fort Lauderdale.",
  faqs: [
    {
      question: "How much does a video production company in Fort Lauderdale cost?",
      answer:
        `Editing starts at ${usd(SHORT_FORM.perVideoFrom)} per video. Filming plus editing is quoted by scope: on-location filming is ${filmingPriceText("en")}, and every project gets a written quote before work begins.`,
    },
    {
      question: "Do you produce Spanish and English versions?",
      answer:
        "Yes. Bilingual edits and subtitles in Spanish and English are produced from the same shoot, planned in the brief so caption length and pacing follow each language.",
    },
    {
      question: "How fast is turnaround?",
      answer:
        `Starter editing carries a ${turnaroundFor("arranque").minimumDays}-day minimum turnaround floor, stated as a floor and never as a promised delivery date. Filming projects confirm their delivery dates in the written quote, by scope.`,
    },
    {
      question: "What should a brand send before asking for a quote?",
      answer:
        "Send the goal, the deadline, where the finished videos will run, any footage that already exists, logo or brand files, and a reference video. If filming is needed, add the city and the people or areas that must be on camera. That lets the quote separate what can be edited now from what needs a filming day.",
    },
  ],
  relatedHeading: "Related production and editing services.",
  related: [
    {
      title: "Video Production Fort Lauderdale",
      detail: "Location service page for Fort Lauderdale business video, filming, and editing.",
      href: "/services/video-production-fort-lauderdale",
    },
    {
      title: "Reels Editor Fort Lauderdale",
      detail: "Turn local business footage into vertical clips for Instagram, TikTok, and Shorts.",
      href: "/services/reels-editor-fort-lauderdale",
    },
    {
      title: "YouTube Shorts Editor South Florida",
      detail: "Captioned, hook-first Shorts edited from the clips you already have.",
      href: "/services/youtube-shorts-video-editor-south-florida",
    },
    {
      title: "Real Estate Reels Video Editor",
      detail: "Listing Reels and property video editing for South Florida agents and teams.",
      href: "/services/real-estate-reels-video-editor-south-florida",
    },
    {
      title: "Video de bodas Miami",
      detail: "Wedding videography in Miami with the full process available in Spanish.",
      href: "/es/videografo-de-bodas-miami",
    },
    {
      title: "Hire a Remote Video Editor",
      detail: "Send footage from anywhere and get editing, captions, and delivery handled remotely.",
      href: "/services/hire-remote-video-editor",
    },
  ],
  inquiry: {
    serviceId: "video_production_company_fort_lauderdale",
    serviceName: "video production company in Fort Lauderdale",
    goalPrompt: "plan a filming day or set up weekly editing for a South Florida brand",
    assetPrompt: "the goal, location, deadline, existing footage, and where the finished videos will be published",
    proofHref: "/portfolio",
    proofLabel: "Review portfolio examples",
  },
};

export const metadata = buildPageMetadata({
  title: "Video Production Company in Fort Lauderdale",
  description:
    `Fort Lauderdale video production company for brands, realtors, and creators: editing from ${usd(SHORT_FORM.perVideoFrom)} per video, filming ${filmingPriceText("en")}, Spanish and English versions from the same shoot.`,
  path: content.path,
  locale: "en",
});

export default function VideoProductionCompanyFortLauderdalePage() {
  return <GeoServicePage content={content} foldDetail />;
}
