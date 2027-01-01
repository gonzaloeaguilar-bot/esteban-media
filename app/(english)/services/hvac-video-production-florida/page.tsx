import { GeoServicePage, type GeoServicePageContent } from "@/components/geo-service-page";
import { buildPageMetadata } from "@/lib/site-metadata";
import { SHORT_FORM, usd } from "@/lib/pricing";

const content: GeoServicePageContent = {
  path: "/services/hvac-video-production-florida",
  eyebrow: "HVAC video production in Florida",
  title: "HVAC video production for Florida contractors, service teams, and local ads.",
  description: `Show your HVAC work clearly with filmed service footage, customer stories, and short social edits. Editing starts from ${usd(SHORT_FORM.perVideoFrom)} per video; filming is quoted separately.`,
  locationLabel: "South Florida / Remote",
  proofTitle: "Show the work customers need to trust",
  proofText: "A useful HVAC video can show the technician, the problem, the repair, the equipment, and the result without making a homeowner decode a technical sales pitch.",
  proofHref: "/services/video-production-fort-lauderdale",
  proofLabel: "See South Florida video production",
  primaryCta: "Ask about HVAC video",
  secondaryHref: "/services/short-form-video-editor-miami",
  secondaryLabel: "See short-form editing",
  serviceName: "HVAC video production Florida",
  pricingQuestion: "How much does HVAC video production cost in Florida?",
  serviceDescription: "Video production and editing for HVAC contractors, maintenance plans, installations, and local service advertising.",
  serviceType: "HVAC video production",
  areaServed: "Florida / Broward / Miami-Dade / Palm Beach / Remote",
  answerService: "HVAC video production in Florida",
  answerQuestion: "Who makes HVAC videos for Florida contractors?",
  answerFirst: "Esteban Moreno Media creates HVAC service videos for Florida contractors: technician introductions, repair explainers, installation footage, customer testimonials, and short social ads. Existing footage can be edited from a starting price, while filming is quoted according to location, scenes, and deliverables.",
  craftHeading: "What a useful HVAC video should explain.",
  depthHeading: "HVAC video production questions, answered.",
  craft: [
    { title: "Make the service visible", detail: "Show the technician, equipment, work area, and result so a homeowner can understand what the company actually does." },
    { title: "Translate technical work", detail: "Explain the problem and repair in plain language, using captions and close-ups without overstating a diagnosis." },
    { title: "Create several useful cuts", detail: "One service visit can produce a customer story, a short answer to a common question, and a local ad version when the footage supports each purpose." },
  ],
  depth: [
    { question: "What can an HVAC contractor film for social media?", body: "A contractor can film a technician explaining a common problem, a clean installation walkthrough, a maintenance checklist, a customer-approved before-and-after, or a short introduction to the service team. The strongest footage shows real work and names the customer problem it solves. Avoid filming private information, unsafe work, or a result that cannot be supported by the actual job." },
    { question: "Can existing HVAC footage be edited?", body: "Yes. Original phone or camera footage can be shaped into a short vertical video, testimonial, explainer, or ad when the subject is visible and the audio is usable. Send the original files, the service area, the intended platform, the message, and the deadline so the editor can quote the edit accurately." },
    { question: "Does the quote include filming and editing?", body: "The quote should state whether it includes filming, editing, captions, revisions, and final exports. Esteban can scope a filming session separately from editing supplied footage so a contractor can choose the smaller starting point." },
  ],
  faqHeading: "Questions before hiring an HVAC video producer.",
  faqs: [
    { question: "Do you film HVAC jobs in Florida?", answer: "Filming can be scoped for South Florida locations. The quote depends on location, scenes, people, schedule, and final deliverables." },
    { question: "Can HVAC videos be bilingual?", answer: "Yes. English, Spanish, or planned bilingual captions and versions can be included when the audience and message are defined before editing." },
    { question: "Can one job create several social videos?", answer: "Often, yes, when the footage contains separate useful ideas. Each video still needs its own opening, one main point, and a clear close." },
  ],
  relatedHeading: "Related contractor video services.",
  related: [
    { title: "Fort Lauderdale video production", detail: "Local filming and editing for South Florida businesses.", href: "/services/video-production-fort-lauderdale" },
    { title: "Short-form video editor Miami", detail: "Turn supplied footage into Reels, TikToks, and Shorts.", href: "/services/short-form-video-editor-miami" },
    { title: "Monthly video content", detail: "Plan recurring social video for a local service business.", href: "/services/monthly-video-content-small-business-south-florida" },
  ],
  inquiry: { serviceId: "hvac_video_production_florida", serviceName: "HVAC video production Florida", goalPrompt: "show HVAC services clearly in local videos and social ads", assetPrompt: "service area, job footage, customer permissions, offer, and deadline", proofHref: "/portfolio", proofLabel: "View the portfolio" },
};

export const metadata = buildPageMetadata({ title: "HVAC Video Production Florida | Esteban Moreno Media", description: content.description, path: content.path, locale: "en" });
export default function HvacVideoProductionFloridaPage() { return <GeoServicePage content={content} />; }
