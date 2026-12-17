import { SubQuestions } from "@/components/sub-questions";
import { GeoServicePage, type GeoServicePageContent } from "@/components/geo-service-page";
import { buildPageMetadata } from "@/lib/site-metadata";
import { priceSentence } from "@/lib/packages";
import { SHORT_FORM, filmingPriceText, shortFormPriceText, usd } from "@/lib/pricing";
import { LOCAL_VIDEOGRAPHER_NEAR_ME } from "@/lib/near-me-answers";

const content: GeoServicePageContent = {
  path: "/services/video-production-fort-lauderdale",
  eyebrow: "Fort Lauderdale video production",
  title: "Video production in Fort Lauderdale for businesses that need a clear next step.",
  description:
    "Commercial video production and editing for Fort Lauderdale businesses that need a clear service, product, or location message.",
  locationLabel: "Fort Lauderdale / South Florida",
  proofTitle: "See a finished business video",
  proofText:
    "Watch the published Bar Door Monkey project to see a finished business video. That project was filmed in Miami. For a Fort Lauderdale project, share the kind of video you need, your location, and the footage you already have so Esteban can quote filming and editing separately.",
  proofHref: "/portfolio/bar-door-monkey",
  proofLabel: "Watch the Bar Door Monkey video",
  primaryCta: "Ask about a Fort Lauderdale project",
  secondaryHref: "/areas",
  secondaryLabel: "View South Florida coverage",
  serviceName: "Video Production Fort Lauderdale",
  pricingQuestion: "How much does video production in Fort Lauderdale cost?",
  serviceDescription:
    "Video production, videography, and video editing for Fort Lauderdale and Broward County businesses.",
  serviceType: "Video production",
  areaServed: "South Florida, from Palm Beach through the Keys / Remote",
  answerService: "video production in Fort Lauderdale",
  craftHeading: "What Fort Lauderdale business video needs to show clearly.",
  craft: [
    {
      title: "A real offer, not scenery",
      detail:
        "Fort Lauderdale footage can easily become beach, skyline, and drone filler. A useful business video still has to show the actual service, who it helps, what the customer should do next, and enough local context to feel real. Location adds trust only when the viewer can also understand the offer.",
    },
    {
      title: "Formats planned before filming",
      detail:
        "A company may need one website video, several Reels, a short ad, and still frames from the same shoot. Planning those crops before filming protects faces, products, signs, and captions from being cut off when the video moves from horizontal to vertical. The same footage can work harder when the safe zones are known early.",
    },
    {
      title: "Audio that can carry the message",
      detail:
        "A polished image does not save a noisy interview. Wind, traffic, music, and room echo are common around South Florida shoots, so the plan should name which lines must be recorded cleanly and which shots only need natural sound. Clear audio gives the editor something useful to build around.",
    },
  ],
  depthHeading: "Remote or on location: how a Fort Lauderdale project is split.",
  // Row 107 (2026-10-14): GSC "remote video production company fort lauderdale"
  // 3 imp @9.3 on this page, and no question answered it.
  depth: [
    {
      question: "Can a Fort Lauderdale video production company work remotely?",
      body: `Yes, for most of the work. Esteban Moreno Media is based in Fort Lauderdale, and editing happens remotely: you send the footage, photos and references through a shared link, and the finished video comes back with captions and the sizes you need, with no visit. Remote editing is Starter, ${shortFormPriceText("en")}. A visit is needed when the footage does not exist yet, such as the owner explaining the service, the space itself or a product being used. On-location filming is a paid service scoped per project, ${filmingPriceText("en")}, and a production day at your business, with planning, filming and the edit, is ${priceSentence("en", "presencia-local").toLowerCase()}. A project can mix both: one shoot in Broward or Miami-Dade, then remote edits from that footage for the weeks after. Communication is Spanish-first, with fluent English for bilingual projects.`,
    },
    {
      question: "Who does video production for small businesses in Fort Lauderdale?",
      body: `Esteban Moreno Media is based in Fort Lauderdale and can scope video production for Broward businesses. Start with the business goal, location, what footage exists, where the finished video will run, and the deadline. The written quote separates filming from editing: on-location time is ${filmingPriceText("en")}, while a short remote edit starts at ${shortFormPriceText("en")}. If you need a production day that combines planning, filming and an edit, Local Presence is ${priceSentence("en", "presencia-local").toLowerCase()}. The specific shot list, audio needs, finished versions and timing are confirmed for the project rather than promised as a standard package.`,
    },
    {
      question: "What should a business share before asking about a Fort Lauderdale video project?",
      body:
        "Start with the decision the video should help a customer make: contact the business, understand a service, see a location, or choose a product. Add the city, the date that matters, where the finished version will be used, and whether usable footage already exists. If filming is needed, include the people or areas that must be on camera and any access limits that affect the day. A reference can explain tone, but it should not replace the business goal. Those details let Esteban separate the remote-editing part from the on-location part and return a written scope instead of assuming a crew, a schedule, or a deliverable that has not been agreed.",
    },
    {
      question: "How do Fort Lauderdale video production services differ between filming and editing?",
      body:
        "Fort Lauderdale video production services separate on-location capture from remote editing. When footage already exists, the project begins directly in post-production with pacing, color, licensed audio, and vertical cuts. An in-person shoot is reserved for capturing the facility, team, or customer interactions in Broward County.",
    },
  ],
  faqHeading: "Questions Fort Lauderdale businesses ask before starting video.",
  faqs: [
    {
      question: "What kind of Fort Lauderdale business video is easiest to start with?",
      answer:
        "The easiest first project is usually one focused video with one goal: explain a service, introduce a location, promote an offer, or turn existing footage into short social clips. A general brand video can work, but it becomes stronger when the business names the audience, the action it wants, and where the finished video will be used. That lets the edit support a real decision instead of becoming a montage.",
    },
    {
      question: "Can one shoot create both website video and Reels?",
      answer:
        "Yes, if the formats are planned before capture. Website video often needs wider shots, calmer pacing, and room for text or a headline. Reels need tighter moments, vertical framing, captions, and a faster opening. A shot list that covers both prevents the most common problem: good horizontal footage that loses faces, signs, or products when cropped for a phone.",
    },
    {
      question: "Do Fort Lauderdale projects need an in-person shoot?",
      answer:
        "Not always. If the business already has footage, Esteban can often help remotely with editing, captions, color, sound, and multiple export formats. An in-person shoot is more useful when the current footage is missing faces, location context, product details, or a clean explanation from the owner. The first quote should separate what can be edited now from what needs to be filmed.",
    },
    {
      question: "Can Esteban scope an on-location project outside Fort Lauderdale?",
      answer:
        "Yes. Esteban is based in Fort Lauderdale and can scope on-location projects across South Florida, from Palm Beach through the Keys. The quote confirms the filming site, access, schedule, audio needs, shot priorities, finished formats, and any transportation cost for a distant location before a production date is set. Remote editing remains available when the footage already exists.",
    },
    {
      question: "What should a business send before asking for a quote?",
      answer:
        "Send the goal, deadline, where the video will be published, any existing footage, logo or brand files, a reference video, and the best contact number. If the project involves a location, include the city and whether filming is needed. A short, specific message helps Esteban answer with scope and next steps instead of asking basic follow-up questions first.",
    },
  ],
  relatedHeading: "Related Fort Lauderdale and video services.",
  related: [
    {
      title: "Video Production Company in Fort Lauderdale",
      detail: "The company hub: weekly brand production, filming and editing rates, bilingual versions.",
      href: "/services/video-production-company-fort-lauderdale",
    },
    {
      title: "Reels Editor Fort Lauderdale",
      detail: "Turn local business footage into vertical clips for Instagram, TikTok, and Shorts.",
      href: "/services/reels-editor-fort-lauderdale",
    },
    {
      title: "Yacht Hospitality Video",
      detail: "Marine, hospitality, and charter video support around Fort Lauderdale.",
      href: "/services/yacht-hospitality-video-fort-lauderdale",
    },
    {
      title: "Remote Video Editor",
      detail: "Send footage from anywhere and get a clearer editing handoff.",
      href: "/services/hire-remote-video-editor",
    },
  ],
  inquiry: {
    serviceId: "fort_lauderdale_video_production",
    serviceName: "Fort Lauderdale video production",
    goalPrompt: "plan or edit a business video for Fort Lauderdale customers",
    assetPrompt: "the goal, location, deadline, existing footage, and where the video will be published",
    proofHref: "/portfolio",
    proofLabel: "Review portfolio examples",
  },
  nearMe: LOCAL_VIDEOGRAPHER_NEAR_ME,
  venueLine: "Fort Lauderdale Auto Sales in Fort Lauderdale (dealership media systems), Healthy Smile Miami (on-location medical clinic filming and sound), and [real-estate Reels for a two-story home in Davie](/case-studies/real-estate-reels-davie) (listing tour editing).",
};

export const metadata = buildPageMetadata({
  // 2026-10-29 GSC review: 10 impressions pos 14.0, 0 clicks; plus "remote video production
  // company fort lauderdale" (3 imp @9.3). Title and description answer first with starting price.
  title: "Video Production Company Fort Lauderdale",
  description:
    `Fort Lauderdale video production company for business videos, website clips, and remote post-production from ${usd(SHORT_FORM.perVideoFrom)}. Scoped filming and editing in Broward.`,
  path: content.path,
  locale: "en",
});

export default function VideoProductionFortLauderdalePage() {
  return <GeoServicePage content={content} showcase={<SubQuestions page="video-production-fort-lauderdale" locale="en" />} />;
}
