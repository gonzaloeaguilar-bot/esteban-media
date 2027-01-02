import { GeoServicePage, type GeoServicePageContent } from "@/components/geo-service-page";
import { buildPageMetadata } from "@/lib/site-metadata";
import { SHORT_FORM, usd } from "@/lib/pricing";

// Live on production after the 2027-01-01 deploy. Copy matches the currently
// served page so this restore keeps the Jan 1 HVAC URL instead of the earlier
// draft PR #1092 wording.
const content: GeoServicePageContent = {
  path: "/services/hvac-video-production-florida",
  eyebrow: "HVAC video production in Florida",
  title: "HVAC video production in Florida for job sites, technicians, and customer trust.",
  description:
    "Create clear job-site videos, technician walkthroughs, customer testimonials, and short social clips for HVAC companies across Florida.",
  lead: "Create clear job-site videos, technician walkthroughs, customer testimonials, and short social clips for HVAC companies across Florida.",
  locationLabel: "Florida / South Florida / Miami / Fort Lauderdale",
  proofTitle: "Show the work homeowners need to trust",
  proofText:
    "A real technician explaining an installation, repair, maintenance visit, or customer result gives a service company useful footage for its website, social channels, and sales follow-up.",
  proofHref: "/services/contractor-video-marketing-florida",
  proofLabel: "See contractor video marketing",
  primaryCta: "Ask about HVAC video production",
  secondaryHref: "/services/short-form-video-editor-miami",
  secondaryLabel: "Compare short-form editing",
  serviceName: "HVAC video production Florida",
  pricingQuestion: "How much does HVAC video production in Florida cost?",
  serviceDescription:
    "On-location HVAC video production for technician walkthroughs, customer testimonials, job-site updates, recruiting, and social content.",
  serviceType: "HVAC video production",
  areaServed: "Florida / South Florida / Miami / Fort Lauderdale",
  answerService: "HVAC video production in Florida",
  answerQuestion: "Who produces HVAC videos in Florida?",
  answerFirst: `Esteban Moreno Media produces HVAC videos in Florida for contractors that need technician walkthroughs, customer testimonials, job-site footage, recruiting videos, or short social clips. Existing footage can also be edited into finished videos; short-form editing starts from ${usd(SHORT_FORM.perVideoFrom)} per video, while on-location production is quoted by project.`,
  craftHeading: "What an HVAC video should make clear.",
  depthHeading: "HVAC video production questions, answered.",
  craft: [
    {
      title: "Show the real work",
      detail:
        "Film the equipment, crew, process, and finished result so homeowners can see what the company actually does.",
    },
    {
      title: "Explain without jargon",
      detail:
        "A technician can explain the problem, repair, replacement, or maintenance step in language a homeowner understands.",
    },
    {
      title: "Reuse each visit",
      detail:
        "One job can produce a customer story, a short tip, a website clip, and recruiting material when the shot list is planned well.",
    },
  ],
  depth: [
    {
      question: "What HVAC videos can be filmed on location?",
      body: "Useful options include technician walkthroughs, installation and replacement videos, maintenance tips, customer testimonials, before-and-after job stories, team culture clips, and recruiting videos. The crew can plan around dispatch schedules and safe access to the work area.",
    },
    {
      question: "Can existing HVAC footage be edited instead of filming?",
      body: "Yes. Original phone footage, technician clips, customer testimonials, and job-site recordings can be edited into short videos with captions, pacing, and platform-specific exports. Send the original files, service area, audience, desired length, and reference style.",
    },
    {
      question: "Does HVAC video production include customer testimonials?",
      body: "A customer testimonial can be planned as part of an on-location project. The interview should stay conversational, explain the customer's problem and result, and be recorded with permission.",
    },
  ],
  faqHeading: "Questions before hiring an HVAC video producer in Florida.",
  faqs: [
    {
      question: "Can you film HVAC technicians at a job site?",
      answer:
        "Yes. Job-site filming can be planned around the crew and customer schedule, with safe access and a clear shot list.",
    },
    {
      question: "Can HVAC videos be made in English and Spanish?",
      answer:
        "Yes. English, Spanish, or bilingual captions and versions can be planned for the customers and service areas you want to reach.",
    },
    {
      question: "Do you serve HVAC companies outside Miami?",
      answer:
        "Florida coverage depends on the project and location. Existing footage can also be edited remotely; request a written quote with the job locations and deliverables.",
    },
  ],
  relatedHeading: "Related Florida contractor video services.",
  related: [
    {
      title: "Contractor video marketing Florida",
      detail: "Video content for HVAC, roofing, solar, and other field-service companies.",
      href: "/services/contractor-video-marketing-florida",
    },
    {
      title: "Short-form video editor Miami",
      detail: "Turn job-site footage into captioned Reels, TikToks, and Shorts.",
      href: "/services/short-form-video-editor-miami",
    },
    {
      title: "Video production Fort Lauderdale",
      detail: "Plan on-location filming for South Florida businesses and teams.",
      href: "/services/video-production-fort-lauderdale",
    },
  ],
  inquiry: {
    serviceId: "hvac_video_production_florida",
    serviceName: "HVAC video production Florida",
    goalPrompt: "create HVAC job-site, technician, testimonial, or social video content",
    assetPrompt: "service area, job type, existing footage or filming location, desired formats, and deadline",
    proofHref: "/portfolio",
    proofLabel: "View the portfolio",
  },
};

export const metadata = buildPageMetadata({
  title: "HVAC Video Production Florida | Esteban Moreno Media",
  description: content.description,
  path: content.path,
  locale: "en",
});

export default function HvacVideoProductionFloridaPage() {
  return <GeoServicePage content={content} />;
}
