import { SubQuestions } from "@/components/sub-questions";
import { GeoServicePage, type GeoServicePageContent } from "@/components/geo-service-page";
import { RealEstateReels } from "@/components/real-estate-reels";
import { CaseStudyRail } from "@/components/case-study-rail";
import { buildPageMetadata } from "@/lib/site-metadata";
import { answerFirstLead } from "@/lib/answer-first-leads";
import { SHORT_FORM, usd } from "@/lib/pricing";

const content: GeoServicePageContent = {
  path: "/services/real-estate-reels-video-editor-south-florida",
  eyebrow: "Real estate reels",
  title: "Real estate Reels editor for South Florida listings, agents, and property brands.",
  description:
    "Editing for property walkthroughs, listing Reels, agent clips, drone footage, and short videos for Miami, Fort Lauderdale, Palm Beach, and remote real estate teams.",
  lead: answerFirstLead("/services/real-estate-reels-video-editor-south-florida"),
  locationLabel: "South Florida / Remote",
  proofTitle: "Property footage needs clarity",
  proofText:
    "Real estate buyers inspect details. This page focuses on short property video, not generic lifestyle edits, so agents can send footage with a clearer goal.",
  proofHref: "/pricing/real-estate",
  proofLabel: "See real estate rates",
  primaryCta: "Ask about listing Reels",
  secondaryHref: "/guides/instagram-reels-ideas-for-real-estate",
  secondaryLabel: "Read real estate Reel ideas",
  serviceName: "Real Estate Reels Video Editor South Florida",
  pricingQuestion: "How much does a real estate Reels editor in South Florida cost?",
  serviceDescription:
    "Real estate Reels, listing video editing, property walkthrough cuts, and social clips for South Florida and remote real estate teams.",
  serviceType: "Real estate video editing",
  areaServed: "Miami / Fort Lauderdale / Palm Beach / Remote",
  answerService: "real estate Reels editing",
  answerFirst:
    "Real estate Reels editing turns footage an agent already has (walkthroughs, drone clips, exteriors and short agent pieces to camera) into short listing videos a buyer can actually inspect: rooms in a sensible order, vertical crops that protect the features that sell, and the agent guiding the tour instead of starring in it. Esteban Moreno Media edits remotely from Fort Lauderdale for agents and teams across South Florida and beyond, in Spanish first with fluent English available. Send the original clips, the listing-safe facts and the must-show features; per-shoot rates are published, and every project gets a written quote before editing starts.",
  craftHeading: "What property Reels need from the edit.",
  craft: [
    {
      title: "Rooms in an order that makes sense",
      detail:
        "A listing Reel should not feel like random attractive shots. The viewer needs to understand entrance, main living space, kitchen, bedrooms, outdoor areas, views, and neighborhood context. A clear sequence helps the property feel inspectable even when the finished video is short.",
    },
    {
      title: "Vertical crops that preserve the property",
      detail:
        "Real estate footage is often filmed wide, then posted vertically. Cropping can hide ceilings, windows, built-ins, water views, or room flow if it is not planned. The edit has to protect the feature that makes each shot valuable, not simply center the frame and hope the phone crop works.",
    },
    {
      title: "Agent presence without stealing the listing",
      detail:
        "An agent clip can add trust, but it should not bury the property. Short introductions, voiceover, and quick on-camera transitions usually work better than long talking sections. The viewer came to inspect a space; the agent's job is to guide that inspection and offer the next step.",
    },
  ],
  faqHeading: "Questions before sending property footage.",
  faqs: [
    {
      question: "How much does real estate video editing cost?",
      answer:
        `Real estate video editing starts from the ${usd(SHORT_FORM.perVideoFrom)} per video editing rate when the agent provides the footage, for a listing Reel cut from walkthrough, drone, and exterior clips with captions and a clear room order. Monthly plans and filmed packages are quoted in writing from the published real estate rates before work begins.`,
    },
    {
      question: "What footage should an agent send for listing Reels?",
      answer:
        "Send original walkthrough footage, drone clips if available, exterior shots, the rooms or features that must be shown, listing-safe facts, agent branding, and the call to action. If the home has a standout feature such as water, a view, renovation, outdoor space, or location, name it in the brief so the edit does not treat every room equally.",
    },
    {
      question: "Can drone footage be used in short real estate videos?",
      answer:
        "Yes, but it should support the listing instead of becoming the whole video. Aerial footage can establish water, lot size, neighborhood, or exterior presence. Interior clips and human-scale details usually do more to help a buyer understand the property. The strongest short edit combines both when the footage is available.",
    },
    {
      question: "Should real estate Reels include prices or listing details?",
      answer:
        "Use only details the agent or brokerage confirms are safe and current. Price, availability, square footage, bedroom count, and association details can change, so the edit should not invent or guess. A safer approach is to keep time-sensitive details in the caption or landing page unless the agent confirms the exact text for the video.",
    },
    {
      question: "Can property footage be edited remotely?",
      answer:
        "Yes. Real estate editing is a strong remote fit when the agent sends original files, listing notes, preferred order, brand assets, and any restrictions from the brokerage or seller. A remote editor can create vertical Reels, website clips, drone trims, and social cutdowns without needing to be at the property.",
    },
    {
      question: "How much does a real estate listing video cost in South Florida?",
      answer:
        `Listing Reels start from the ${usd(SHORT_FORM.perVideoFrom)} per video editing rate when the agent provides the footage. Filmed packages are quoted by property size and travel, in writing, before any date is set. The published real estate rates page carries the per-shoot figures for photos, video, and drone work.`,
    },
    {
      question: "Can you film and edit in Spanish for Latin buyers?",
      answer:
        "Yes. Spanish voiceover, captions, and bilingual versions are produced from the same footage, so a listing can run in English for the MLS audience and in Spanish for Latin buyers without a second shoot. Esteban Moreno Media works in Spanish first, with fluent English available.",
    },
  ],
  relatedHeading: "Related real estate and property services.",
  related: [
    {
      title: "Video production company in Fort Lauderdale",
      detail: "The company hub for agents and brands who need filming and editing planned together.",
      href: "/services/video-production-company-fort-lauderdale",
    },
    {
      title: "Real Estate Photo Pricing",
      detail: "Published rates for listing photos, video, drone, and package work.",
      href: "/pricing/real-estate",
    },
    {
      title: "Real Estate Drone Video",
      detail: "Drone video editing for properties, exteriors, and neighborhood views.",
      href: "/services/real-estate-drone-video-editing-miami",
    },
    {
      title: "AI Real Estate Photo Enhancement",
      detail: "Photo preparation and enhancement guidance for listing visuals.",
      href: "/services/ai-real-estate-photo-enhancement",
    },
  ],
  inquiry: {
    serviceId: "real_estate_reels",
    serviceName: "real estate Reels editing",
    goalPrompt: "turn property footage into listing Reels or short social clips",
    assetPrompt: "original property clips, listing-safe facts, agent branding, must-show features, and a deadline",
    proofHref: "/pricing/real-estate",
    proofLabel: "Review real estate service rates",
  },
};

export const metadata = buildPageMetadata({
  title: "Real Estate Reels Video Editor South Florida",
  description:
    "Real estate Reels editor for South Florida listing videos, agent clips, drone footage, property walkthroughs, and remote editing.",
  path: content.path,
  locale: "en",
});

export default function RealEstateReelsVideoEditorSouthFloridaPage() {
  return (
    <GeoServicePage
      content={content}
      showcase={
        <>
          <RealEstateReels locale="en" />
          <CaseStudyRail ids={["real-estate-reels-davie"]} locale="en" source="real_estate_service_case" />
          <SubQuestions page="real-estate-listing-south-florida" locale="en" />
        </>
      }
    />
  );
}
