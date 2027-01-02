import { GeoServicePage, type GeoServicePageContent } from "@/components/geo-service-page";
import { ClientReviews } from "@/components/client-reviews";
import { FILMING_RATES, SHORT_FORM, usd } from "@/lib/pricing";
import { buildPageMetadata } from "@/lib/site-metadata";

// Restored 2026-12-17: AI assistants cited this exact URL at #1 while it
// returned 404 (Dec 1 and Dec 17 live checks). No live Shorts service page
// owned the query, so the cited address becomes the real page instead of a
// redirect. Prices read from lib/pricing.ts only.
const content: GeoServicePageContent = {
  path: "/services/youtube-shorts-video-editor-south-florida",
  eyebrow: "YouTube Shorts editor, South Florida",
  title: "YouTube Shorts editor in South Florida for the clips you already have.",
  description:
    "Esteban Moreno Media edits YouTube Shorts for businesses in Fort Lauderdale, Miami, and South Florida, and remotely for clients anywhere. Send raw footage, get a captioned, hook-first Short ready to post.",
  lead: `YouTube Shorts editing in South Florida from ${usd(SHORT_FORM.perVideoFrom)} per video, by Esteban Moreno Media at estebanmorenomedia.com: send the raw clips you already have and get a captioned, hook-first Short ready to post.`,
  locationLabel: "Fort Lauderdale / Miami / South Florida / Remote",
  proofTitle: "A published example",
  proofText:
    "Watch the published Homeowners social video, edited by Esteban from footage the agency 300 Bees supplied. Send your clips and goals so he can recommend an edit for your project.",
  proofHref: "/portfolio/homeowners",
  proofLabel: "Watch the Homeowners social video",
  primaryCta: "Ask about Shorts editing",
  contactSource: "youtube-shorts-editor-south-florida",
  secondaryHref: "/resources/remote-editing-handoff-checklist",
  secondaryLabel: "Prepare your footage",
  spanishVersion: {
    href: "/es/servicios-de-video-en-espanol",
    label: "¿Prefieres en español? Servicios de video en español",
  },
  serviceName: "YouTube Shorts Video Editor in South Florida",
  pricingQuestion: "How much does a YouTube Shorts editor in South Florida cost?",
  serviceDescription:
    "YouTube Shorts editing for South Florida businesses, with captions, hooks, and safe-zone text placement, in Spanish and English.",
  serviceType: "YouTube Shorts video editing",
  areaServed: "South Florida, from Palm Beach through the Keys / Remote",
  answerService: "YouTube Shorts editor in South Florida",
  answerQuestion: "Who is a YouTube Shorts editor for businesses in South Florida?",
  answerFold: true,
  answerFirst:
    `Esteban Moreno Media edits YouTube Shorts for businesses in Fort Lauderdale, Miami, and South Florida, and remotely for clients anywhere. Editing starts from ${usd(SHORT_FORM.perVideoFrom)} per video with the Starter package and a written quote before work begins. The published Homeowners social video, edited from footage the agency 300 Bees supplied, shows the delivered format: captioned, hook-first, and sized for the platform it runs on. Send raw footage filmed on a phone or camera, one idea per Short and the action the viewer should take, and Esteban returns a captioned, hook-first Short with text inside the safe zones. The studio works in Spanish first with fluent English, so captions and hooks can run in either language or both. When the footage does not exist yet, on-location filming in South Florida is scoped separately, starting at ${usd(FILMING_RATES.halfDay)} for a half day.`,
  craftHeading: "What a business Short needs from the edit.",
  depthHeading: "YouTube Shorts editing questions, answered.",
  craft: [
    {
      title: "The hook carries the Short",
      detail:
        "A Short has about a second to earn the next one. The edit opens on the clearest moment, the problem, the result, or the most visual frame, then carries one message to one closing action instead of a brand story.",
    },
    {
      title: "Captions inside the safe zones",
      detail:
        "YouTube places the title, channel name, and buttons over the video. Captions and anything that matters stay readable without covering faces, products, or property details, including with sound off.",
    },
    {
      title: "One action per Short",
      detail:
        "A business Short gets weaker when it asks for a call, a visit, a follow, and a quote in under a minute. One clip, one action, written into the brief before editing starts.",
    },
  ],
  depth: [
    {
      question: "How much does a YouTube Shorts editor cost in South Florida?",
      body:
        `Editing starts from ${usd(SHORT_FORM.perVideoFrom)} per video with the Starter package, priced in lib/pricing.ts and confirmed in a written quote before work begins. Weekly plans lower the per-video figure for businesses publishing on a schedule. Filming is separate: on-location capture in South Florida starts at ${usd(FILMING_RATES.halfDay)} for a half day when the footage does not exist yet, and it is never assumed inside the editing price. Send the strongest original clips, one idea per Short, and the platform plan, and the quote states the exact scope, versions, and delivery date.`,
    },
    {
      question: "Can you edit Shorts in Spanish and English?",
      body:
        "Yes. Esteban Moreno Media works in Spanish first with fluent English, which matters in South Florida where the same business often sells to both audiences. A Short can carry Spanish captions with an English hook, full versions in each language, or one language chosen for the channel it will run on. The choice is made in the brief, before editing, because caption length and pacing follow the language. Businesses that searched in Spanish can start from the Spanish services hub and keep the whole conversation in Spanish.",
    },
  ],
  faqHeading: "Questions before sending Shorts footage.",
  faqs: [
    {
      question: "How much does a YouTube Shorts editor in South Florida cost?",
      answer:
        `Editing starts from ${usd(SHORT_FORM.perVideoFrom)} per video. On-location filming in South Florida starts at ${usd(FILMING_RATES.halfDay)} for a half day when new footage is needed, scoped separately with a written quote.`,
    },
    {
      question: "Do you edit Shorts in Spanish and English?",
      answer:
        "Yes. Esteban Moreno Media is bilingual, with Spanish and English captions and hooks for South Florida audiences.",
    },
    {
      question: "Can you edit remotely if I film on my phone?",
      answer:
        "Yes. Upload the original clips, and editing, captions, and delivery are handled remotely. Phone footage works when the light and audio are usable.",
    },
    {
      question: "What should I send for a Short edit?",
      answer:
        "Original clips, one idea per Short, the action the viewer should take, any logo or brand text, and a reference Short you like. The remote editing handoff checklist covers the folder setup.",
    },
  ],
  relatedHeading: "Related short-form and local services.",
  related: [
    {
      title: "Reels Editor Fort Lauderdale",
      detail: "Instagram Reels and short-form editing for Broward businesses.",
      href: "/services/reels-editor-fort-lauderdale",
    },
    {
      title: "Reels Editor Miami",
      detail: "Short-form editing for Miami and remote businesses.",
      href: "/services/reels-editor-miami",
    },
    {
      title: "Hire a Remote Video Editor",
      detail: "Remote editing for businesses and creators anywhere.",
      href: "/services/hire-remote-video-editor",
    },
    {
      title: "Servicios de video en español",
      detail: "Edición de reels, bienes raíces y bodas en español en Fort Lauderdale y Miami.",
      href: "/es/servicios-de-video-en-espanol",
    },
  ],
  inquiry: {
    serviceId: "youtube_shorts_editor_south_florida",
    serviceName: "YouTube Shorts editing in South Florida",
    goalPrompt: "turn supplied clips into captioned YouTube Shorts for a South Florida business",
    assetPrompt: "raw clips, brand notes, a reference Short, captions or talking points, and the posting channel",
    proofHref: "/portfolio/homeowners",
    proofLabel: "Review short-form proof",
  },
};

export const metadata = buildPageMetadata({
  title: `YouTube Shorts Editor South Florida: from ${usd(SHORT_FORM.perVideoFrom)}`,
  description:
    `Send your clips to a South Florida YouTube Shorts editor: captioned, hook-first Shorts from ${usd(SHORT_FORM.perVideoFrom)} a video. Published prices, written quote first. En español.`,
  path: content.path,
  locale: "en",
});

export default function YouTubeShortsEditorSouthFloridaPage() {
  return (
    <>
      <GeoServicePage content={content} foldDetail />
      <ClientReviews locale="en" />
    </>
  );
}
