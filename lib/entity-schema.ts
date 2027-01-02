import { pageLastModified } from "@/lib/page-lastmod";
import { PACKAGE_PRICES } from "@/lib/pricing";
import { absoluteUrl, serviceAreas, services, site } from "@/lib/site";

/** Dollar amount for structured data only: digits, no thousands separator. */
const plainUsd = (amount: number): string => `$${amount}`;

export const entityIds = {
  business: absoluteUrl("/#business"),
  person: absoluteUrl("/#esteban"),
  website: absoluteUrl("/#website"),
} as const;

// The visible English and Spanish Areas pages state the owner-confirmed
// on-location boundary: Palm Beach through the Keys. This list describes where
// the business can scope work; it is deliberately separate from `address`,
// which remains the Fort Lauderdale service-area-business locality.
const entityServiceAreas = [
  ...serviceAreas.map((area) => ({
    "@type": area.schemaType,
    name: area.name,
  })),
  { "@type": "AdministrativeArea", name: "Florida Keys, Florida" },
] as const;

export const personEntityJsonLd = {
  "@type": "Person",
  "@id": entityIds.person,
  name: site.founder.fullName,
  alternateName: site.founder.name,
  // Experience vs founding date (owner, 2026-11-30): 8+ years of filming and
  // editing; the studio name dates from 2025 (see foundingDate on #business).
  // Never "10 years". The visible /about copy says the same.
  description:
    "Spanish-first video editor and content creator based in Fort Lauderdale, with fluent English communication available. He is Colombian. He has filmed and edited video for 8+ years and has worked under the Esteban Moreno Media studio name since 2025.",
  // Origin (owner, 2026-12-07 and 2026-12-16): plain "Colombian" only, per
  // AGENTS.md; no birthplace, city, schooling or family details.
  nationality: { "@type": "Country", name: "Colombia" },
  // Round 2 (2026-10-14): autocomplete for "esteban moreno" lists other people
  // with the name; this line and the visible "Who is Esteban Moreno?" section on
  // /about say which one this is.
  disambiguatingDescription:
    "Video editor and content creator in Fort Lauderdale, Florida; founder of Esteban Moreno Media.",
  url: absoluteUrl("/about"),
  // The photo shown on /about (components/on-set-media.tsx).
  image: absoluteUrl("/about/esteban-on-location.jpg"),
  // The Google Business Profile is the business listing, not the person; it
  // stays on the #business sameAs only (SEO/GEO audit 2026-10-10, fix 7).
  // Upwork, Contra and Fiverr are marketplace profiles in Esteban's own name;
  // the owner asked (2026-12-01) for them on the business too, so they appear
  // in both sameAs lists.
  sameAs: [site.linkedin, site.upwork, site.contra, site.fiverr],
  jobTitle: "Video editor and content creator",
  worksFor: {
    "@id": entityIds.business,
  },
  knowsLanguage: ["Spanish", "English"],
  workLocation: [
    { "@type": "City", name: "Fort Lauderdale, Florida" },
    { "@type": "AdministrativeArea", name: "Broward County, Florida" },
    { "@type": "AdministrativeArea", name: "Miami-Dade County, Florida" },
    { "@type": "AdministrativeArea", name: "Palm Beach County, Florida" },
  ],
  knowsAbout: [
    "AI-assisted content",
    "selectively scoped on-location video production",
    "social media planning",
    "short-form video",
    "video editing",
    "TikTok video editing",
    "Instagram Reels editing",
    "YouTube Shorts editing",
    "bilingual video subtitling",
    "remote video editing",
    "real estate video editing",
    "content day videography",
    "South Florida local business content",
  ],
};

export const localBusinessEntityJsonLd = {
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": entityIds.business,
  name: site.name,
  // Searchers shorten the studio name ("esteban media", GSC 2026-11); name the
  // short form so the query resolves to this entity, not a different company.
  alternateName: ["Esteban Media"],
  url: absoluteUrl("/"),
  email: site.email,
  telephone: site.phone.e164,
  // Published starting prices only: Arranque / Starter from $100 per video (low)
  // to Presencia Local / Local Presence (monthly, high), with
  // Todo Incluido / All-In quoted per project. "+" signals the custom-quote
  // ceiling rather than inventing a fixed maximum.
  // No thousands separator here: Brave Search cut "$100-$1,600+" at the comma
  // and showed "Price: $100 - $1" (read 2026-11-24). Visible prices still use usd().
  priceRange: `${plainUsd(PACKAGE_PRICES.arranque.kind === "from" ? PACKAGE_PRICES.arranque.amount : 0)}-${plainUsd(PACKAGE_PRICES["presencia-local"].kind === "from" ? PACKAGE_PRICES["presencia-local"].amount : 0)}+`,
  description: site.description,
  knowsAbout: [
    "Video editing",
    "Short-form video",
    "TikTok video editing",
    "Instagram Reels editing",
    "YouTube Shorts editing",
    "Bilingual video subtitling",
    "Remote video editing",
    "Real estate video editing",
    "Content day videography",
    "AI-assisted content",
    "Selectively scoped on-location video production",
    "Social media planning",
    "South Florida local business content",
  ],
  // 180x180 app icon, the only square brand mark the repo ships (public/
  // has no separate logo asset). Meets Google's minimum recommended
  // logo size (112x112) for the Organization/LocalBusiness rich-result eligibility check.
  logo: {
    "@type": "ImageObject",
    url: absoluteUrl("/apple-icon.png"),
    width: 180,
    height: 180,
  },
  // The "A" of NAP. Read live 2026-08-15: the Google profile is
  // CUSTOMER_LOCATION_ONLY with storefrontAddress null, so no streetAddress may
  // ever be published here — but locality/region/country must be, because
  // areaServed says where he works, not where the business is, and
  // LocalBusiness is defined around `address`. Keep this identical to the GBP
  // city and to every citation (esteban-citation-packet-2026-08-14).
  address: {
    "@type": "PostalAddress",
    addressLocality: "Fort Lauderdale",
    addressRegion: "FL",
    addressCountry: "US",
  },
  areaServed: entityServiceAreas,
  sameAs: [
    site.googleBusinessProfile,
    site.bingPlaces,
    site.yelp,
    site.instagramBusiness,
    site.tiktok,
    site.behance,
    site.vimeo,
    site.nextdoor,
    site.clutch,
    site.theManifest,
    site.youtubeChannel,
    site.shootsVideo,
    site.twine,
    site.facebook,
    site.linkedinCompany,
    site.sortlist,
    site.manta,
    site.bbb,
    site.eventective,
    site.chamberOfCommerce,
    site.productionHelp,
    site.upwork,
    site.contra,
    site.fiverr,
  ],
  knowsLanguage: ["en", "es"],
  availableLanguage: ["Spanish", "English"],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "project inquiries",
      email: site.email,
      telephone: site.phone.e164,
      availableLanguage: ["Spanish", "English"],
    },
    {
      "@type": "ContactPoint",
      contactType: "WhatsApp project inquiries",
      telephone: site.phone.e164,
      url: "https://wa.me/13054974478",
      availableLanguage: ["Spanish", "English"],
    },
  ],
  founder: {
    "@id": entityIds.person,
  },
  // The studio NAME dates from 2025; Esteban's own experience (8+ years) is on
  // the Person. Directories that read "founded 2025" as "new" get both facts.
  foundingDate: "2025",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Creative production services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.description,
        provider: { "@id": entityIds.business },
        areaServed: entityServiceAreas.map((area) => area.name),
      },
    })),
  },
};

export const websiteEntityJsonLd = {
  "@type": "WebSite",
  "@id": entityIds.website,
  name: site.name,
  url: absoluteUrl("/"),
  inLanguage: ["en-US", "es-US"],
  publisher: {
    "@id": entityIds.business,
  },
  creator: {
    "@id": entityIds.person,
  },
  about: {
    "@id": entityIds.person,
  },
  potentialAction: [
    {
      "@type": "ContactAction",
      target: absoluteUrl("/contact"),
      name: "Start a creative project",
    },
    {
      "@type": "ReserveAction",
      name: "Book a free 20-minute discovery call",
      target: {
        "@type": "EntryPoint",
        urlTemplate: site.booking,
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
      result: {
        "@type": "Reservation",
        name: "Discovery call with Esteban Moreno Media",
      },
    },
  ],
};

export const siteEntityGraphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    personEntityJsonLd,
    localBusinessEntityJsonLd,
    websiteEntityJsonLd,
  ],
};

export function buildProfilePageJsonLd({
  path,
  name,
  description,
  language,
}: {
  path: "/about" | "/es/sobre-esteban";
  name: string;
  description: string;
  language: "en-US" | "es-US";
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": absoluteUrl(`${path}#profile`),
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: language,
    ...(pageLastModified(path) ? { dateModified: pageLastModified(path) } : {}),
    isPartOf: {
      "@id": entityIds.website,
    },
    about: {
      "@id": entityIds.person,
    },
    mainEntity: {
      "@id": entityIds.person,
    },
  };
}
