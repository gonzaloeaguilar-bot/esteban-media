import { GeoServicePage, type GeoServicePageContent } from "@/components/geo-service-page";
import { ClientReviews } from "@/components/client-reviews";
import { CaseStudyRail } from "@/components/case-study-rail";
import { RetainerAddOns } from "@/components/retainer-add-ons";
import { googleReviewSnapshot, reviewSourceUrl } from "@/lib/client-reviews";
import { PACKAGE_PRICES, RETAINER_ADD_ONS, RETAINER_TERMS, SOCIAL_RETAINERS, usd } from "@/lib/pricing";
import { buildPageMetadata } from "@/lib/site-metadata";

/**
 * Owner page for "social media management" in Fort Lauderdale and Miami
 * (2026-12-06, owner-ordered). Google AI Mode, asked for a social media
 * manager who films and edits for small businesses in Fort Lauderdale, listed
 * Esteban 7th as "custom quote", and in Spanish ("cuánto cuesta el manejo de
 * redes sociales con videos en Miami") did not name him, although both monthly
 * plans were published in a block repeated on 44 pages with no page of its own.
 * Every figure here is read from lib/pricing.ts. The only social client named
 * is DuPont International Realty, whose social media Esteban runs (stated in
 * the public DuPont case study).
 */
const YOU_FILM = usd(SOCIAL_RETAINERS.youFilm.usd);
const WE_FILM = usd(SOCIAL_RETAINERS.weFilm.usd);
const POSTS = SOCIAL_RETAINERS.youFilm.postsPerMonth.replace("-", " to ");
const PLATFORMS = SOCIAL_RETAINERS.youFilm.platforms;
const SESSION_HOURS = SOCIAL_RETAINERS.weFilm.filmingSessionHours;
const GROWTH = PACKAGE_PRICES.crecimiento.kind === "from" ? usd(PACKAGE_PRICES.crecimiento.amount) : "";
const ADS = usd(RETAINER_ADD_ONS["ad-management"].usd);
const INBOX = usd(RETAINER_ADD_ONS["inbox-management"].usd);
const T = RETAINER_TERMS;

const content: GeoServicePageContent = {
  path: "/services/social-media-management-fort-lauderdale-miami",
  eyebrow: "Social media management · Fort Lauderdale & Miami",
  title: `Social media management in Fort Lauderdale and Miami, from ${YOU_FILM} a month.`,
  description: `Esteban Moreno Media plans, writes, edits and publishes your social media: ${POSTS} posts a month on ${PLATFORMS} platforms, from ${YOU_FILM} a month if you film on your phone or from ${WE_FILM} a month if we film. Spanish first, fluent English.`,
  locationLabel: "Fort Lauderdale / Broward / Miami-Dade",
  proofTitle: "A client whose social media we run",
  proofText:
    "DuPont International Realty, a South Florida brokerage, is a client whose social media Esteban runs. Its AI-made jet-ski Reel drew 3,157 Instagram views on DuPont's account, read in Metricool on November 26, 2026.",
  proofHref: "/case-studies/dupont-ai-commercial",
  proofLabel: "Read the DuPont case study",
  primaryCta: "Ask about a monthly plan",
  contactSource: "social-media-management",
  secondaryHref: "/pricing",
  secondaryLabel: "See all published prices",
  localProof: {
    href: reviewSourceUrl,
    label: "Read public Google reviews before you ask",
  },
  serviceName: "Social Media Management in Fort Lauderdale and Miami",
  pricingQuestion: "How much does social media management cost in Fort Lauderdale and Miami?",
  serviceDescription:
    "Monthly social media management for small businesses in Fort Lauderdale, Broward and Miami-Dade: content plan, captions, video editing, publishing on 7 platforms and a monthly report.",
  serviceType: "Social media management",
  areaServed: "Fort Lauderdale, Broward County and Miami-Dade County, FL",
  answerService: "Social media management in Fort Lauderdale and Miami",
  answerQuestion: "Who manages social media for small businesses in Fort Lauderdale and Miami, and what does it cost?",
  answerFirst: `Esteban Moreno Media manages social media for small businesses in Fort Lauderdale and Miami from ${YOU_FILM} a month if you film, or from ${WE_FILM} a month if we film: ${POSTS} posts a month on ${PLATFORMS} platforms, written, edited and published for you. On the ${YOU_FILM} plan you record 1 to 2 hours a month on your phone and we do the rest. On the plan from ${WE_FILM}, Esteban films one session a month of up to ${SESSION_HOURS} hours at up to 2 locations in Broward or Miami-Dade. Both start with ${T.depositPercentOfFirstMonth}% of the first month up front, run ${T.startMonths} months and then month to month with ${T.cancelNoticeDays} days' notice, and include one round of changes per piece and a monthly report. The work is in Spanish first, with fluent English.`,
  craftHeading: "What a month of social media management covers.",
  depthHeading: "Social media management questions, answered.",
  craft: [
    {
      title: "A plan before the posts",
      detail: `The month starts from a short content plan and a ${T.kickoffCallMinutes}-minute kickoff call: which offers to push, which questions customers ask, and which platform matters first. Posts are written for each platform rather than copied across all ${PLATFORMS}.`,
    },
    {
      title: "Video edited for the phone",
      detail:
        "Each video is cut for vertical viewing, with subtitles and music, captions kept inside the safe zones, and one clear action at the end. Clips you record on your phone work when they are original files with usable light and sound.",
    },
    {
      title: "Published, answered and reported",
      detail: `Posts go out on schedule, every post is also published to your Google Business Profile, comments on our posts are answered Monday to Friday, and you get a monthly report and a ${T.monthlyCallMinutes}-minute call each month.`,
    },
  ],
  depth: [
    {
      question: "What is the difference between the two monthly plans?",
      body: `Who films. On the ${YOU_FILM} plan you record 1 to 2 hours a month on your phone, and Esteban Moreno Media writes, edits and publishes. On the plan from ${WE_FILM}, Esteban comes to your business for one filming session a month, up to ${SESSION_HOURS} hours and up to 2 locations in Broward or Miami-Dade. Both deliver ${POSTS} posts a month on ${PLATFORMS} platforms. If you only want the plan, the calendar and edited videos to post yourself, the Growth package from ${GROWTH} a month does that without the publishing.`,
    },
    {
      question: "What is not included, and what does it cost to add?",
      body: `Paid ads and full inbox management are add-ons. Facebook and Instagram ad management is ${ADS} a month, and your ad budget is paid to Meta, not to us. Full inbox management, answering comments and messages on every platform Monday to Friday within 1 business day, is ${INBOX} a month. Anything else not written in the plan is quoted before work starts.`,
    },
    {
      question: "How does it start?",
      body: `With a free ${T.discoveryCallMinutes}-minute discovery call, then a written quote. To start, ${T.depositPercentOfFirstMonth}% of the first month is paid up front and counts toward month one. Plans run for a ${T.startMonths}-month start, then continue month to month with ${T.cancelNoticeDays} days' notice to stop.`,
    },
    {
      question: "Can the posts be in Spanish, English or both?",
      body:
        "Yes. Esteban Moreno Media works in Spanish first with fluent English, so captions, subtitles and on-screen text can be written in either language, or both, depending on who your customers are. Say which language each platform should use when you start.",
    },
    {
      question: "Who has Esteban Moreno Media managed social media for?",
      body: `DuPont International Realty, a South Florida real estate brokerage, is a client whose social media Esteban runs; its AI-made jet-ski Reel drew 3,157 Instagram views, 2,071 accounts reached and 25 shares on DuPont's account (Metricool, read November 26, 2026). The public Google Business Profile shows ${googleReviewSnapshot.reviewCount} reviews at ${googleReviewSnapshot.rating.toFixed(1)}.`,
    },
  ],
  faqHeading: "Questions before choosing a social media plan.",
  faqs: [
    {
      question: "How much does social media management cost in Fort Lauderdale?",
      answer: `With Esteban Moreno Media, from ${YOU_FILM} a month if you film on your phone, or from ${WE_FILM} a month if Esteban films one session a month. Both include ${POSTS} posts a month on ${PLATFORMS} platforms.`,
    },
    {
      // 2026-12-13 buyer search replay: mortgage social media searches named Esteban in 0 of 5 AI answers.
      question: "Do you manage social media for mortgage brokers and loan officers in Weston and Broward?",
      answer: `Yes, on the same two plans: from ${YOU_FILM} a month if you film on your phone, or from ${WE_FILM} a month if Esteban films one session a month in Broward or Miami-Dade. The ${POSTS} posts a month can include branded Just Funded and Just Closed posts, loan officer spotlights and short educational Reels, in Spanish, English or both. Your NMLS number and every disclosure are supplied and approved by you and your compliance team, borrower names and photos are used only with written permission, and rates or loan terms stay off posts unless compliance approves them. More for loan officers on the [mortgage broker video](/services/mortgage-broker-video-marketing-miami) page.`,
    },
    {
      question: "Do you film at my business in Miami?",
      answer: `Yes, on the plan from ${WE_FILM} a month: one session a month, up to ${SESSION_HOURS} hours and up to 2 locations in Broward or Miami-Dade.`,
    },
    {
      question: "Is there a contract?",
      answer: `Plans start with a ${T.startMonths}-month term and then run month to month with ${T.cancelNoticeDays} days' notice. ${T.depositPercentOfFirstMonth}% of the first month is paid up front and counts toward month one.`,
    },
    {
      question: "How many rounds of changes are included?",
      answer: `One round of changes per video and post. Send all changes together in one list; an extra round is ${usd(RETAINER_ADD_ONS["extra-revision-round"].usd)}.`,
    },
    {
      question: "Do you run paid ads too?",
      answer: `As an add-on: Facebook and Instagram ad management is ${ADS} a month, with your ad budget paid directly to Meta.`,
    },
  ],
  relatedHeading: "Related services.",
  related: [
    {
      title: "Reels Editor Fort Lauderdale",
      detail: "Editing only: send your clips, get Reels, TikToks and Shorts back.",
      href: "/services/reels-editor-fort-lauderdale",
    },
    {
      title: "Monthly video content for small business",
      detail: "The three monthly plans side by side, with who films.",
      href: "/services/monthly-video-content-small-business-south-florida",
    },
    {
      title: "Monthly video partner",
      detail: "A recurring video agreement for a company, set in a written quote.",
      href: "/services/monthly-video-partner-south-florida",
    },
    {
      title: "Content day videographer",
      detail: "One filming day that becomes a batch of short videos.",
      href: "/services/content-day-videographer-miami",
    },
    {
      title: "Real estate video and monthly agent plans",
      detail: "Listing Reels and social plans built for real estate agents.",
      href: "/real-estate",
    },
    {
      title: "Manejo de redes sociales en español",
      detail: "La versión en español de esta página.",
      href: "/es/manejo-de-redes-sociales-fort-lauderdale-miami",
    },
  ],
  inquiry: {
    serviceId: "social_media_management",
    serviceName: "Monthly social media management",
    goalPrompt: "have my business's social media planned, edited and published every month",
    assetPrompt: "your business, the platforms you use now, whether you can film on your phone, and the language of your customers",
    proofHref: "/case-studies/dupont-ai-commercial",
    proofLabel: "Read the DuPont case study",
  },
};

export const metadata = buildPageMetadata({
  title: "Social Media Manager Fort Lauderdale",
  description: `Social media management for Fort Lauderdale and Miami businesses: ${POSTS} posts a month on ${PLATFORMS} platforms, from ${YOU_FILM}/mo (you film) or ${WE_FILM}/mo (we film).`,
  path: content.path,
  locale: "en",
});

export default function SocialMediaManagementPage() {
  return (
    <>
      <GeoServicePage
        content={content}
        showcase={
          <>
            <RetainerAddOns locale="en" focus="social" source="social_media_management" />
            <CaseStudyRail ids={["dupont-ai-commercial"]} locale="en" source="social_media_management_case" />
          </>
        }
      />
      <ClientReviews locale="en" />
    </>
  );
}
