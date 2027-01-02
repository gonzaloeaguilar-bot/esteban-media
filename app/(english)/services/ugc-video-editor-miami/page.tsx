import { GeoServicePage, type GeoServicePageContent } from "@/components/geo-service-page";
import { buildPageMetadata } from "@/lib/site-metadata";
import { SHORT_FORM, usd } from "@/lib/pricing";

// Folded from the 2027-01-01 production deploy. Copy matches the live page and
// draft PR #1092. Price reads from lib/pricing.ts.
const content: GeoServicePageContent = {
  path: "/services/ugc-video-editor-miami",
  eyebrow: "UGC video editor in Miami",
  title: "UGC video editing in Miami for phone footage, product clips, and social ads.",
  description: `Send original phone footage or creator clips and get a clear, captioned UGC edit for social media. Editing starts from ${usd(SHORT_FORM.perVideoFrom)} per video.`,
  locationLabel: "Miami / Miami-Dade / Remote",
  proofTitle: "A practical starting point",
  proofText:
    "You do not need a full production day to test a product message. Esteban can shape supplied footage into a short UGC-style edit, then quote any additional filming or versions separately.",
  proofHref: "/services/reels-editor-miami",
  proofLabel: "See Miami Reels editing",
  primaryCta: "Ask about UGC editing",
  secondaryHref: "/services/short-form-video-editor-miami",
  secondaryLabel: "Compare short-form editing",
  serviceName: "UGC video editing Miami",
  pricingQuestion: "How much does UGC video editing in Miami cost?",
  serviceDescription:
    "UGC-style editing for product demos, testimonials, local businesses, and social ads from supplied footage.",
  serviceType: "UGC video editing",
  areaServed: "Miami / Miami-Dade / South Florida / Remote",
  answerService: "UGC video editing in Miami",
  answerQuestion: "Who can edit UGC videos in Miami?",
  answerFirst: `Esteban Moreno Media edits UGC-style videos in Miami from original phone footage, creator clips, product shots, testimonials, or a recorded talking head. Editing starts from ${usd(SHORT_FORM.perVideoFrom)} per video, with captions and a written quote before work begins.`,
  craftHeading: "What a useful UGC edit keeps clear.",
  depthHeading: "UGC video editing questions, answered.",
  craft: [
    {
      title: "Keep the real voice",
      detail:
        "UGC works when the person, product, and problem remain believable. The edit removes pauses and repetition without making the speaker sound like a commercial.",
    },
    {
      title: "Show the product early",
      detail:
        "The first seconds should make clear what is being shown, who it helps, or what changed. Supporting details can follow once the viewer understands the point.",
    },
    {
      title: "Make captions readable",
      detail:
        "Captions and on-screen text are sized for a phone and timed to the speaker. English, Spanish, or a planned bilingual version can be quoted.",
    },
  ],
  depth: [
    {
      question: "Can phone footage be enough for a UGC video?",
      body: "Often, yes. Original phone footage can work when the subject is visible, the message is understandable, and the files have not been repeatedly compressed by social apps. The edit can improve pacing, trim pauses, add captions, clean reasonable audio, and export a vertical version. If the footage has a missing product angle, weak lighting, or unusable sound, the quote should say what additional footage would help rather than promise that editing can fix everything.",
    },
    {
      question: "What should I send before asking for a UGC editing quote?",
      body: "Send the original clips, the product or service name, the platform, the desired length, the audience, any required wording, and the date you need the file. If you have a reference video, include it and explain what you want to borrow: pacing, captions, opening, or tone. That gives the editor enough context to quote the edit instead of guessing from one short clip.",
    },
    {
      question: "Does UGC editing include filming in Miami?",
      body: "The editing quote starts from supplied footage. Filming can be scoped separately when you need a product demonstration, testimonial, talking head, or several social videos captured in one session. The written quote should identify whether it includes filming, editing, captions, revisions, and final exports.",
    },
  ],
  faqHeading: "Questions before hiring a UGC video editor in Miami.",
  faqs: [
    {
      question: "How much does one UGC edit cost?",
      answer: `Editing starts from ${usd(SHORT_FORM.perVideoFrom)} per video. The final quote depends on footage length, edit complexity, captions, revisions, and the number of versions.`,
    },
    {
      question: "Can you edit Spanish UGC videos?",
      answer:
        "Yes. Spanish captions and bilingual versions can be planned from the original footage and audience before editing begins.",
    },
    {
      question: "Do I need to film in a studio?",
      answer:
        "No. Supplied phone or creator footage can be edited remotely. A filming session is a separate option when you need new footage.",
    },
  ],
  relatedHeading: "Related Miami video services.",
  related: [
    {
      title: "Miami Reels editing",
      detail: "Turn supplied footage into captioned Reels for local businesses and creators.",
      href: "/services/reels-editor-miami",
    },
    {
      title: "Short-form video editor Miami",
      detail: "Create versions for Reels, TikTok, and YouTube Shorts.",
      href: "/services/short-form-video-editor-miami",
    },
    {
      title: "Product video production Miami",
      detail: "Plan product demonstrations and brand videos when new filming is needed.",
      href: "/services/product-demo-video-production-miami",
    },
  ],
  inquiry: {
    serviceId: "ugc_video_editor_miami",
    serviceName: "UGC video editing Miami",
    goalPrompt: "edit supplied phone or creator footage into a UGC-style social video",
    assetPrompt: "original clips, product or service details, platform, reference video, and deadline",
    proofHref: "/portfolio",
    proofLabel: "View the portfolio",
  },
};

export const metadata = buildPageMetadata({
  title: `UGC Video Editor Miami | Editing from ${usd(SHORT_FORM.perVideoFrom)}`,
  description: content.description,
  path: content.path,
  locale: "en",
});

export default function UGCVideoEditorMiamiPage() {
  return <GeoServicePage content={content} />;
}
