import type { LucideIcon } from "lucide-react";
import {
  CalendarRange,
  Laptop,
  Languages,
  MapPin,
  BadgeCheck,
  Scissors,
  WandSparkles,
  Video,
} from "lucide-react";

import { socialImageAlt, socialImageSize } from "@/lib/social-image";
import { AI_COMMERCIAL, PACKAGE_PRICES, usd } from "@/lib/pricing";

/** The Arranque / Starter package floor — the ONE figure, from lib/pricing.ts. */
const startingPackagePrice = usd(
  PACKAGE_PRICES.arranque.kind === "from" ? PACKAGE_PRICES.arranque.amount : 0,
);

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://estebanmorenomedia.com";

export const site = {
  name: "Esteban Moreno Media",
  shortName: "Esteban Moreno",
  founder: {
    name: "Esteban Moreno",
    fullName: "Esteban Moreno López",
  },
  domain: "estebanmorenomedia.com",
  // Public business inbox. Name, phone, location, and service area remain the
  // canonical NAP values below; only the customer-facing email is centralized.
  email: "info@estebanmorenomedia.com",
  booking: "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ3mpFYiKvhJEh9RI6e-hFk2OYc3aYbrYrt2ycrLmFRRsvccRVXXnVKvIjIYWSCIr1z5djyik60q",
  // Live Stripe Payment Link for customer payments (customer-set amount,
  // $25 minimum), created 2026-10-29. The /pay route redirects here so
  // printed QR codes never have to change when the Stripe link does.
  pay: "https://buy.stripe.com/6oU7sLe5lfcT8InflRgUM00",
  phone: {
    display: "(305) 497-4478",
    e164: "+13054974478",
    href: "tel:+13054974478",
  },
  // The brand account. The old personal handle was retired from public pages
  // 2026-12-08 (owner direction); the brand account answers HTTP 200.
  instagram: "https://www.instagram.com/estebanmorenomedia/",
  youtube: "https://www.youtube.com/@estebanmorenomedia",
  // Esteban's personal LinkedIn. The duplicate profile
  // /in/esteban-moreno-l%C3%B3pez-a95290377/ was closed 2026-12-07; this is the
  // one kept. LinkedIn's bot wall returns 999 to scripted fetches, which is
  // expected. Person sameAs only, never the business (PR #301, #436).
  linkedin: "https://www.linkedin.com/in/esteban-moreno-lopez/",
  // Verified Google Business Profile (place ChIJz5tunn0FmqERd6F9Q9Irxao, cid
  // 12305289738935181687). Read live from the Business Information API
  // 2026-08-14. This is the entity link between the site and the profile that
  // carries the reviews; it is NOT a licence to emit aggregateRating here.
  googleBusinessProfile: "https://maps.google.com/?cid=12305289738935181687",
  // The same profile's public reviews page. metadata.placeId read live from the
  // Business Information API 2026-11-30. Unlike the Maps link, this URL returns
  // server HTML that names the business (curl_cffi impersonate=chrome: 200), so
  // an AI engine that cannot run Maps' JavaScript can still open the reviews.
  googlePlaceId: "ChIJz5tunn0FmqERd6F9Q9Irxao",
  googleReviewsPage:
    "https://search.google.com/local/reviews?placeid=ChIJz5tunn0FmqERd6F9Q9Irxao",
  // Bing imported the Google profile; verified live 2026-10-07.
  bingPlaces: "https://www.bing.com/maps?ypid=YN6BD50BCE86C81774",
  // Yelp business profile added at the owner's direction on 2026-11-09. This
  // is an identity link only; it does not substantiate reviews or a rating.
  // The live consumer listing is the -plantation slug: the Yelp for Business
  // owner panel links to it (vault esteban-geo-profile-status-2026-10-16) and
  // the owner re-confirmed it live 2026-11-26. The earlier -fort-lauderdale
  // slug was never the listing. Yelp answers 403 to every scripted client, so
  // a curl status here proves nothing either way.
  yelp: "https://www.yelp.com/biz/esteban-moreno-media-plantation",
  // Same brand account as `instagram` above. Verified live
  // 2026-10-07: display name "Esteban Moreno Media", bio lists video editing and
  // the Fort Lauderdale / Broward / Miami-Dade / Palm Beach area, links this site.
  instagramBusiness: "https://www.instagram.com/estebanmorenomedia/",
  // Public business account verified on 2026-11-08. It belongs to the business
  // entity (not Esteban's personal Person profile); its public bio names the
  // South Florida service area and the account currently has one published video.
  tiktok: "https://www.tiktok.com/@estebanmorenomedia",
  // Directory and portfolio profiles. Each returned HTTP 200 to curl_cffi
  // (impersonate=chrome) on 2026-10-14. Nextdoor 301s /page/... to the
  // canonical /pages/.../ form, which is the one stored here. Business sameAs
  // only, never the person (same rule as Bing Places, PR #301).
  behance: "https://www.behance.net/estebanmoreno15",
  vimeo: "https://vimeo.com/user175241719",
  nextdoor: "https://nextdoor.com/pages/esteban-moreno-media-fort-lauderdale-fl/",
  // Public company profile verified in the authenticated Clutch UI on 2026-10-18.
  // This is an identity reference only; it does not substantiate a rate, review,
  // crew size, or project scope on this site.
  clutch: "https://clutch.co/profile/esteban-moreno-media",
  theManifest: "https://themanifest.com/company/esteban-moreno-media",
  youtubeChannel: "https://www.youtube.com/@estebanmorenomedia",
  // Both directory identities were directly public-read on 2026-11-27. Shoots
  // now links to the canonical Fort Lauderdale Reels service page; Twine's
  // public profile remains a verified identity source while its owner login is
  // recovered. These links identify the business only, never the Person.
  shootsVideo: "https://www.shoots.video/video-production/esteban-moreno-media/",
  twine: "https://www.twine.net/estebanmorenomedia",
  // The business Facebook page ("Esteban.media") and the LinkedIn COMPANY page,
  // both verified live 2026-11-26 (curl_cffi impersonate=chrome: 200; Facebook
  // redirects to /people/Estebanmedia/61583136001307/). Business sameAs only:
  // the company page is not Esteban's personal profile, which stays on the
  // Person entity as `linkedin` above.
  facebook: "https://www.facebook.com/profile.php?id=61583136001307",
  linkedinCompany: "https://www.linkedin.com/company/esteban-moreno-media/",
  // Third-party directory listings for the business. Each returned HTTP 200
  // with the business name in the body to curl_cffi (impersonate=chrome) on
  // 2026-11-30 (vault esteban-account-catalog). Business sameAs only.
  sortlist: "https://www.sortlist.com/agency/esteban-moreno-media",
  manta: "https://www.manta.com/c/m1hdz1k/esteban-moreno-media",
  bbb: "https://www.bbb.org/us/fl/fort-lauderdale/profile/video-production-services/esteban-moreno-media-0633-92090446",
  eventective: "https://www.eventective.com/fort-lauderdale-fl/esteban-moreno-media-807861.html",
  chamberOfCommerce:
    "https://www.chamberofcommerce.com/business-directory/florida/fort-lauderdale/video-production-service/2034608767-esteban-moreno-media",
  productionHelp: "https://productionhelp.io/vendor/esteban-moreno-media/",
  // Marketplace profiles held in Esteban's own name, so they identify the
  // Person, never the business. Same 200 check, 2026-11-30. Contra's bare
  // profile URL redirects to its /services tab; the bare form is canonical.
  upwork: "https://www.upwork.com/freelancers/~01dcf32b51ccc525d9",
  contra: "https://contra.com/esteban_moreno_lopez_69qn8dv6",
  fiverr: "https://www.fiverr.com/estebanmoreno_m",
  // Not listed yet (2026-11-30): DesignRush 404 (under review), GigSalad
  // redirects to a category page (pending approval), Hotfrog has no public URL.
  // TODO(gigsalad): add the GigSalad profile here and to the business sameAs
  // once it is public. Esteban owns the signup; no public URL exists yet
  // (2026-11-26). Do not guess a slug.
  googleSiteVerification: "I70vr7LMsVyZc_VO4grb6fDxQXPTbhB7LIIFjJUlvUs",
  googleAnalyticsMeasurementId: "G-W9CM4CE2MQ",
  // Deliberately unset in source. See docs/microsoft-clarity-activation.md.
  // A value is only supplied by Vercel's Production environment after the
  // owner has approved the privacy disclosure and created the real project.
  microsoftClarityProjectId: process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID,
  location: "Fort Lauderdale, FL",
  description:
    "Esteban Moreno Media: bilingual video editor in Fort Lauderdale for Reels, events and real estate. Editor de video en español e inglés. Fast written quote.",
};

export type Service = {
  id: string;
  name: string;
  shortName: string;
  description: string;
  detail: string;
  icon: LucideIcon;
  tags: string[];
  /**
   * Owner-authorized "Starts at" price (fair-market Florida rate less 20%,
   * approved 2026-08-28 — see docs/pricing-basis.md). Always a floor, never a
   * fixed quote. Omit for services without an authorized starting price.
   */
  startingPrice?: string;
};

export const services: Service[] = [
  {
    id: "editing",
    name: "Video editing",
    shortName: "Editing",
    description:
      "Remote video editing services for entrepreneurs, businesses, agencies, and teams that already have footage to shape.",
    detail:
      "Scoping starts with the source footage, publishing goal, and format needs for the project.",
    icon: Scissors,
    tags: ["Remote", "Supplied footage", "Post-production"],
    startingPrice: `Starts at ${startingPackagePrice} per video`,
  },
  {
    id: "ai-content",
    name: "AI-assisted content",
    shortName: "AI content",
    description:
      "Creative support using AI-assisted methods, scoped around a confirmed content goal.",
    detail:
      "Scoping questions clarify where AI-assisted methods may fit, which references guide the direction, and how the content will be used.",
    icon: WandSparkles,
    tags: ["AI-assisted", "Creative direction", "Project-specific"],
    startingPrice: `AI-generated commercials from ${usd(AI_COMMERCIAL.from)} per ${AI_COMMERCIAL.lengthSeconds} second video`,
  },
  {
    id: "social-planning",
    name: "Social media planning",
    shortName: "Social plan",
    description:
      "A practical content plan for brands that need consistency, not another folder of disconnected assets.",
    detail:
      "Scoping questions cover the audience, publishing goal, channels, and content needs.",
    icon: CalendarRange,
    tags: ["Strategy", "Cadence", "Content plan"],
    startingPrice: `Monthly packages start at ${usd(PACKAGE_PRICES.crecimiento.kind === "from" ? PACKAGE_PRICES.crecimiento.amount : 0)}/mo`,
  },
  {
    id: "on-location",
    name: "On-location content capture",
    shortName: "Capture",
    description:
      "Selectively scoped local video production services for entrepreneurs, businesses, and brands.",
    detail:
      "Availability and scope are considered project by project after learning the location, goal, and capture needs.",
    icon: Video,
    tags: ["South Florida", "On location", "Project-specific"],
    startingPrice: `Local Presence from ${usd(PACKAGE_PRICES["presencia-local"].kind === "from" ? PACKAGE_PRICES["presencia-local"].amount : 0)}/mo`,
  },
  {
    id: "website-design",
    name: "Website Design & AI Chatbots",
    shortName: "Web Design & AI",
    description:
      "Website designer solutions for high-converting custom websites, interactive web applications, and AI lead-capture chatbots built for local businesses.",
    detail:
      "Scoping covers brand goals, custom web architecture, AI lead bot requirements, and media content integration.",
    icon: Laptop,
    tags: ["Web Design", "AI Chatbots", "Conversion Systems"],
  },
];

export const serviceAreas = [
  {
    name: "Fort Lauderdale",
    county: "Broward County, FL",
    schemaType: "City" as const,
    // The base-city page; it had zero inbound links before 2026-10-10.
    href: "/fort-lauderdale",
    description:
      "Home base for entrepreneurs, restaurants, real estate, and local business content.",
  },
  {
    name: "Broward County",
    county: "Broward County, FL",
    schemaType: "AdministrativeArea" as const,
    href: "/areas",
    description:
      "Broward County is part of the normal local market for selectively scoped projects.",
  },
  {
    name: "Miami-Dade",
    county: "Miami-Dade County, FL",
    schemaType: "AdministrativeArea" as const,
    href: "/areas",
    description:
      "On-location and editing projects for entrepreneurs, restaurants, brands, and real estate across Miami-Dade.",
  },
  {
    name: "Palm Beach County",
    county: "Palm Beach County, FL",
    schemaType: "AdministrativeArea" as const,
    href: "/areas/palm-beach-county",
    description:
      "On-location and editing projects across Palm Beach County, scoped from Esteban's Fort Lauderdale base.",
  },
];

export const scopingQuestions = [
  {
    name: "What is the goal?",
    detail:
      "What should the content communicate, and where will it be published?",
  },
  {
    name: "What already exists?",
    detail:
      "Is there source footage to edit, or would the idea require newly captured material?",
  },
  {
    name: "Does location matter?",
    detail:
      "For a local idea, which county and type of location would be involved?",
  },
  {
    name: "What needs confirmation?",
    detail:
      "Ask about availability, scope, timing, and format needs for the individual project.",
  },
];

export const trustSignals = [
  { label: "Based in", value: "Fort Lauderdale", icon: MapPin },
  { label: "Proof", value: "Real portfolio", icon: BadgeCheck },
  { label: "Service", value: "Spanish-first", icon: Languages },
  { label: "Workflow", value: "Remote + local", icon: Laptop },
];

export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString();
}

export const socialImage = {
  url: absoluteUrl("/social-card"),
  ...socialImageSize,
  alt: socialImageAlt,
};
