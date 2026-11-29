/**
 * Typed portfolio source of truth.
 *
 * Facts in this file are limited to Esteban's curated portfolio and the public
 * YouTube uploads selected for this site. Local poster images keep the cards
 * fast while each canonical watch URL preserves the original public source.
 */

// -----------------------------------------------------------------------------
// Categories
// -----------------------------------------------------------------------------

/** Keep in sync with `Portfolio.categories.*` in both message files. */
export const PORTFOLIO_CATEGORY_IDS = [
  "social-content",
  "web-design",
  "business-promos",
  "events",
  "editing",
  "animation",
  "narrative",
] as const;

export type PortfolioCategoryId = (typeof PORTFOLIO_CATEGORY_IDS)[number];

export interface PortfolioCategory {
  id: PortfolioCategoryId;
  slug: PortfolioCategoryId;
  i18nKey: PortfolioCategoryId;
}

export const PORTFOLIO_CATEGORIES: readonly PortfolioCategory[] =
  PORTFOLIO_CATEGORY_IDS.map((id) => ({ id, slug: id, i18nKey: id }));

// -----------------------------------------------------------------------------
// Media source discriminated union
// -----------------------------------------------------------------------------

export interface InstagramEmbedSource {
  kind: "instagram";
  url: string;
  /** Local approved still; no signed Instagram CDN URL is persisted. */
  poster: `/portfolio/${string}.jpg`;
  embedHtml?: string;
  aspect?: "1:1" | "4:5" | "9:16" | "16:9";
}

export interface SelfHostedVideoSource {
  kind: "video";
  src: string;
  poster: string;
  durationSeconds?: number;
  aspect?: "1:1" | "4:5" | "9:16" | "16:9";
}

/**
 * A selected video from Esteban's public YouTube portfolio.
 *
 * `url` is always the canonical watch URL for `videoId`. `poster` is a local
 * approved still. Most portfolio films are landscape (16:9); a Short is
 * vertical (9:16). Verified 2026-10-28 per id: `https://www.youtube.com/shorts/<id>`
 * answers 200 for a real Short and 303-redirects to `/watch` for a landscape
 * film. The player sizes its stage from this value, so it must be right.
 */
export interface YouTubeSource {
  kind: "youtube";
  videoId: string;
  url: `https://www.youtube.com/watch?v=${string}`;
  poster: `/portfolio/${string}.jpg`;
  /** Public YouTube upload timestamp, verified from the watch page metadata. */
  uploadDate: string;
  /** Public YouTube duration in ISO 8601 format. */
  duration: string;
  aspect: "16:9" | "9:16";
  /** Public YouTube title for source-specific schema and sitemap entries. */
  title?: string;
}

export interface ImageSource {
  kind: "image";
  src: string;
  alt: string;
  aspect?: "1:1" | "4:5" | "9:16" | "16:9";
}

export interface PlaceholderSource {
  kind: "placeholder";
  note: string;
  aspect?: "1:1" | "4:5" | "9:16" | "16:9";
}

export type MediaSource =
  | InstagramEmbedSource
  | SelfHostedVideoSource
  | YouTubeSource
  | ImageSource
  | PlaceholderSource;

// -----------------------------------------------------------------------------
// Portfolio items
// -----------------------------------------------------------------------------

export type PortfolioItemStatus = "live" | "placeholder";

export type PortfolioItemI18nKey =
  | "my-dler"
  | "banacol"
  | "bar-door-monkey"
  | "healthy-smile"
  | "homeowners"
  | "diana-jack"
  | "la-huelga"
  | "ml-colombia"
  | "great-reviewer-iphone-18"
  | "titanforge"
  | "gains-from-geebs"
  | "caro-sells-miami"
  | "dupont-realty-international"
  | "great-reviewer-website"
  | "front-line-auto"
  | "flas-concierge"
  | "ai-lead-automation"
  | "gains-from-geebs-shorts"
  | "exatlon"
  | "juanchis-burguer"
  | "portosole"
  | "punto-de-giro";

export interface PortfolioItem {
  /** Stable URL-safe id, also used by the local poster filename. */
  id: string;
  category: PortfolioCategoryId;
  /** Language-neutral fallback used outside an i18n context. */
  title: string;
  /** Namespace key resolved as `Portfolio.items.<key>.title`. */
  titleI18nKey: PortfolioItemI18nKey;
  /** Namespace key resolved as `Portfolio.items.<key>.summary`. */
  descriptionI18nKey: PortfolioItemI18nKey;
  /** Namespace key resolved as `Portfolio.items.<key>.credits`. */
  creditsI18nKey: PortfolioItemI18nKey;
  /** Verified portfolio year only; omitted when the source gives no year. */
  year?: number;
  /** Verified location context only; omitted when not specified. */
  location?: string;
  websiteUrl?: string;
  media: MediaSource;
  /** Additional public YouTube footage for the same project (for example BTS). */
  companionVideos?: readonly YouTubeSource[];
  featured?: boolean;
  status: PortfolioItemStatus;
}

/**
 * Eight selected, live projects from Esteban's curated earlier portfolio.
 * Order is intentional: featured and category views preserve it.
 */
export const PORTFOLIO_ITEMS: readonly PortfolioItem[] = [
  {
    id: "great-reviewer-iphone-18",
    category: "social-content",
    title: "The Great Reviewer: iPhone 18 Pro Max Content Reel",
    titleI18nKey: "great-reviewer-iphone-18",
    descriptionI18nKey: "great-reviewer-iphone-18",
    creditsI18nKey: "great-reviewer-iphone-18",
    year: 2026,
    featured: true,
    status: "live",
    media: {
      kind: "youtube",
      videoId: "BDRru8eXaj4",
      url: "https://www.youtube.com/watch?v=BDRru8eXaj4",
      // Exact YouTube preview, mirrored locally so cards, social previews,
      // JSON-LD, and the video sitemap all use the same stable image.
      poster: "/portfolio/great-reviewer-iphone-18.jpg",
      uploadDate: "2026-10-06T00:00:00-07:00",
      duration: "PT8M54S",
      aspect: "16:9",
    },
  },
  {
    id: "gains-from-geebs-shorts",
    category: "social-content",
    title: "Gains From Geebs Short-Form Videos",
    titleI18nKey: "gains-from-geebs-shorts",
    descriptionI18nKey: "gains-from-geebs-shorts",
    creditsI18nKey: "gains-from-geebs-shorts",
    status: "live",
    media: {
      kind: "youtube",
      videoId: "Hm-mI-RgvUY",
      url: "https://www.youtube.com/watch?v=Hm-mI-RgvUY",
      poster: "/portfolio/gains-from-geebs-shorts.jpg",
      uploadDate: "2026-08-24T00:00:00-07:00",
      duration: "PT0M31S",
      aspect: "9:16",
    },
    companionVideos: [
      {
        kind: "youtube",
        videoId: "B4d_bFQV6T0",
        url: "https://www.youtube.com/watch?v=B4d_bFQV6T0",
        poster: "/portfolio/gains-from-geebs-shorts.jpg",
        uploadDate: "2026-06-14T00:00:00-07:00",
        duration: "PT0M36S",
        aspect: "9:16",
        title: "Your workout plan has to fit your actual week",
      },
    ],
  },
  {
    id: "ml-colombia",
    category: "social-content",
    title: "ML Colombia",
    titleI18nKey: "ml-colombia",
    descriptionI18nKey: "ml-colombia",
    creditsI18nKey: "ml-colombia",
    status: "live",
    media: {
      kind: "youtube",
      videoId: "poIo-VCBeAw",
      url: "https://www.youtube.com/watch?v=poIo-VCBeAw",
      poster: "/portfolio/ml-colombia.jpg",
      uploadDate: "2022-08-31T17:10:32-07:00",
      duration: "PT0M24S",
      aspect: "9:16",
    },
  },
  {
    id: "exatlon",
    category: "social-content",
    title: "Exatlón Intro Video",
    titleI18nKey: "exatlon",
    descriptionI18nKey: "exatlon",
    creditsI18nKey: "exatlon",
    status: "live",
    media: {
      kind: "instagram",
      url: "https://www.instagram.com/p/CBT9gcdgJnX/",
      poster: "/portfolio/exatlon.jpg",
      aspect: "16:9",
    },
  },
  {
    id: "flas-concierge",
    category: "web-design",
    title: "Fort Lauderdale Auto Sales (FLAS AI Concierge)",
    titleI18nKey: "flas-concierge",
    descriptionI18nKey: "flas-concierge",
    creditsI18nKey: "flas-concierge",
    year: 2026,
    location: "Fort Lauderdale",
    websiteUrl: "https://www.fortlauderdaleautosales.com",
    featured: true,
    status: "live",
    media: {
      kind: "image",
      src: "/portfolio/flas-concierge.jpg",
      alt: "Fort Lauderdale Auto Sales BHPH Dealership Web System & AI Concierge Bot",
      aspect: "16:9",
    },
  },
  {
    id: "gains-from-geebs",
    category: "web-design",
    title: "Gains From Geebs Coaching Website",
    titleI18nKey: "gains-from-geebs",
    descriptionI18nKey: "gains-from-geebs",
    creditsI18nKey: "gains-from-geebs",
    year: 2026,
    websiteUrl: "https://gainsfromgeebs.com",
    featured: true,
    status: "live",
    media: {
      kind: "image",
      src: "/portfolio/gains-from-geebs-current-ui.png",
      alt: "Current Gains From Geebs 1:1 online fitness coaching website",
      aspect: "16:9",
    },
  },
  {
    id: "caro-sells-miami",
    category: "web-design",
    title: "Caro Sells Miami Real Estate Website",
    titleI18nKey: "caro-sells-miami",
    descriptionI18nKey: "caro-sells-miami",
    creditsI18nKey: "caro-sells-miami",
    year: 2026,
    location: "Miami / Broward",
    websiteUrl: "https://carosellsmiami.com/",
    featured: true,
    status: "live",
    media: {
      kind: "image",
      src: "/portfolio/caro-sells-miami-current-ui.png",
      alt: "Caro Sells Miami real estate website for Brickell and Miami buyers",
      aspect: "16:9",
    },
  },
  {
    id: "dupont-realty-international",
    category: "web-design",
    title: "DuPont International Realty Florida Website",
    titleI18nKey: "dupont-realty-international",
    descriptionI18nKey: "dupont-realty-international",
    creditsI18nKey: "dupont-realty-international",
    year: 2026,
    location: "South Florida",
    websiteUrl: "https://dupontrealtysouthflorida.com/",
    featured: true,
    status: "live",
    media: {
      kind: "image",
      src: "/portfolio/dupont-realty-international-current-ui.png",
      alt: "Current DuPont International Realty Florida website interface",
      aspect: "16:9",
    },
  },
  {
    id: "great-reviewer-website",
    category: "web-design",
    title: "The Great Reviewer Website & Product Library",
    titleI18nKey: "great-reviewer-website",
    descriptionI18nKey: "great-reviewer-website",
    creditsI18nKey: "great-reviewer-website",
    year: 2026,
    websiteUrl: "https://thegreatreviewer.com/",
    featured: true,
    status: "live",
    media: {
      kind: "image",
      src: "/portfolio/great-reviewer-current-ui.png",
      alt: "Current The Great Reviewer product-review website interface",
      aspect: "16:9",
    },
  },
  {
    id: "titanforge",
    category: "web-design",
    title: "TitanForge Platform & AI Bot",
    titleI18nKey: "titanforge",
    descriptionI18nKey: "titanforge",
    creditsI18nKey: "titanforge",
    year: 2026,
    location: "South Florida",
    websiteUrl: "https://titanforgefit.com/",
    featured: true,
    status: "live",
    media: {
      kind: "image",
      src: "/portfolio/titanforge.jpg",
      alt: "TitanForge Web Design & AI Chatbot System",
      aspect: "16:9",
    },
  },
  {
    id: "front-line-auto",
    category: "web-design",
    title: "Frontline Auto Repair & AI Service Concierge",
    titleI18nKey: "front-line-auto",
    descriptionI18nKey: "front-line-auto",
    creditsI18nKey: "front-line-auto",
    year: 2026,
    location: "Miami / Broward",
    websiteUrl: "https://frontlineautosfl.com/",
    featured: true,
    status: "live",
    media: {
      kind: "image",
      src: "/portfolio/front-line-auto.jpg",
      alt: "Frontline Auto Repair Platform & AI Service Concierge Bot",
      aspect: "16:9",
    },
  },
  {
    id: "ai-lead-automation",
    category: "web-design",
    title: "Conversational AI Lead Chatbots (Geebs & FLAS)",
    titleI18nKey: "ai-lead-automation",
    descriptionI18nKey: "ai-lead-automation",
    creditsI18nKey: "ai-lead-automation",
    year: 2026,
    location: "South Florida",
    websiteUrl: "https://www.fortlauderdaleautosales.com",
    featured: true,
    status: "live",
    media: {
      kind: "image",
      src: "/portfolio/ai-lead-automation.jpg",
      alt: "Custom AI Conversational Lead Bots for Geebs & FLAS",
      aspect: "16:9",
    },
  },
  {
    id: "banacol",
    category: "business-promos",
    title: "Banacol",
    titleI18nKey: "banacol",
    descriptionI18nKey: "banacol",
    creditsI18nKey: "banacol",
    year: 2021,
    featured: true,
    status: "live",
    media: {
      kind: "youtube",
      videoId: "DgeKWR8s80M",
      url: "https://www.youtube.com/watch?v=DgeKWR8s80M",
      poster: "/portfolio/banacol.jpg",
      uploadDate: "2022-08-31T16:15:23-07:00",
      duration: "PT1M48S",
      aspect: "16:9",
    },
  },
  {
    id: "healthy-smile",
    category: "business-promos",
    title: "Healthy Smile Miami",
    titleI18nKey: "healthy-smile",
    descriptionI18nKey: "healthy-smile",
    creditsI18nKey: "healthy-smile",
    year: 2021,
    location: "Miami",
    featured: true,
    status: "live",
    media: {
      kind: "youtube",
      videoId: "YTJW6zn14S8",
      url: "https://www.youtube.com/watch?v=YTJW6zn14S8",
      poster: "/portfolio/healthy-smile.jpg",
      uploadDate: "2022-08-31T16:01:17-07:00",
      duration: "PT0M18S",
      aspect: "9:16",
    },
  },
  {
    id: "bar-door-monkey",
    category: "business-promos",
    title: "Bar Door Monkey Miami",
    titleI18nKey: "bar-door-monkey",
    descriptionI18nKey: "bar-door-monkey",
    creditsI18nKey: "bar-door-monkey",
    year: 2020,
    location: "Miami",
    featured: true,
    status: "live",
    media: {
      kind: "youtube",
      videoId: "m1PZOcutQHg",
      url: "https://www.youtube.com/watch?v=m1PZOcutQHg",
      poster: "/portfolio/bar-door-monkey.jpg",
      uploadDate: "2022-08-31T17:06:40-07:00",
      duration: "PT0M55S",
      aspect: "16:9",
    },
  },
  {
    id: "juanchis-burguer",
    category: "business-promos",
    title: "Juanchis Burguer Social Media Campaign",
    titleI18nKey: "juanchis-burguer",
    descriptionI18nKey: "juanchis-burguer",
    creditsI18nKey: "juanchis-burguer",
    status: "live",
    media: {
      kind: "instagram",
      url: "https://www.instagram.com/p/CBT8pOZgk2a/",
      poster: "/portfolio/juanchis-burguer.jpg",
      aspect: "16:9",
    },
  },
  {
    id: "portosole",
    category: "business-promos",
    title: "Portosole Social Media Campaign",
    titleI18nKey: "portosole",
    descriptionI18nKey: "portosole",
    creditsI18nKey: "portosole",
    status: "live",
    media: {
      kind: "instagram",
      url: "https://www.instagram.com/p/CBT88jEAHY0/",
      poster: "/portfolio/portosole.jpg",
      aspect: "16:9",
    },
  },
  {
    id: "diana-jack",
    category: "events",
    title: "Diana & Jack",
    titleI18nKey: "diana-jack",
    descriptionI18nKey: "diana-jack",
    creditsI18nKey: "diana-jack",
    featured: true,
    status: "live",
    media: {
      kind: "youtube",
      videoId: "3tjLDtVrhG4",
      url: "https://www.youtube.com/watch?v=3tjLDtVrhG4",
      poster: "/portfolio/diana-jack.jpg",
      uploadDate: "2022-08-31T17:21:29-07:00",
      duration: "PT1M12S",
      aspect: "16:9",
    },
  },
  {
    id: "homeowners",
    category: "editing",
    title: "Homeowners",
    titleI18nKey: "homeowners",
    descriptionI18nKey: "homeowners",
    creditsI18nKey: "homeowners",
    year: 2021,
    status: "live",
    media: {
      kind: "youtube",
      videoId: "2m3iHq0JrLM",
      url: "https://www.youtube.com/watch?v=2m3iHq0JrLM",
      poster: "/portfolio/homeowners.jpg",
      uploadDate: "2022-08-31T16:04:51-07:00",
      duration: "PT0M23S",
      aspect: "16:9",
    },
  },
  {
    id: "my-dler",
    category: "animation",
    title: "My D'ler",
    titleI18nKey: "my-dler",
    descriptionI18nKey: "my-dler",
    creditsI18nKey: "my-dler",
    status: "live",
    media: {
      kind: "youtube",
      videoId: "vMvbC5yOzgs",
      url: "https://www.youtube.com/watch?v=vMvbC5yOzgs",
      poster: "/portfolio/my-dler.jpg",
      uploadDate: "2024-01-23T14:21:54-08:00",
      duration: "PT0M11S",
      aspect: "16:9",
    },
  },
  {
    id: "la-huelga",
    category: "narrative",
    title: "La Huelga",
    titleI18nKey: "la-huelga",
    descriptionI18nKey: "la-huelga",
    creditsI18nKey: "la-huelga",
    year: 2017,
    status: "live",
    media: {
      kind: "youtube",
      videoId: "hsfQ4aKx0B8",
      url: "https://www.youtube.com/watch?v=hsfQ4aKx0B8",
      poster: "/portfolio/la-huelga.jpg",
      uploadDate: "2017-05-29T16:53:52-07:00",
      duration: "PT0M57S",
      aspect: "16:9",
    },
  },
  {
    id: "punto-de-giro",
    category: "narrative",
    title: "Punto de Giro Documentary",
    titleI18nKey: "punto-de-giro",
    descriptionI18nKey: "punto-de-giro",
    creditsI18nKey: "punto-de-giro",
    status: "live",
    media: {
      kind: "youtube",
      videoId: "jSKjcamLIG0",
      url: "https://www.youtube.com/watch?v=jSKjcamLIG0",
      poster: "/portfolio/punto-de-giro.jpg",
      uploadDate: "2016-05-04T00:00:00-07:00",
      duration: "PT1M11S",
      aspect: "16:9",
    },
    companionVideos: [
      {
        kind: "youtube",
        videoId: "gZGY9xNqCCY",
        url: "https://www.youtube.com/watch?v=gZGY9xNqCCY",
        poster: "/portfolio/punto-de-giro.jpg",
        uploadDate: "2016-05-06T00:00:00-07:00",
        duration: "PT4M37S",
        aspect: "16:9",
        title: "Detrás de cámara - Documental Punto de Giro",
      },
    ],
  },
];

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

export function getPortfolioCategories(): readonly PortfolioCategory[] {
  return PORTFOLIO_CATEGORIES;
}

export function getPortfolioItemsByCategory(
  category: PortfolioCategoryId,
): readonly PortfolioItem[] {
  return PORTFOLIO_ITEMS.filter((item) => item.category === category);
}

/** Featured surfaces must never promote placeholders. */
export function getFeaturedPortfolioItems(limit?: number): readonly PortfolioItem[] {
  const liveFeatured = PORTFOLIO_ITEMS.filter(
    (item) => item.featured && item.status === "live",
  );
  return typeof limit === "number"
    ? liveFeatured.slice(0, Math.max(0, limit))
    : liveFeatured;
}

export function getPortfolioItemById(id: string): PortfolioItem | undefined {
  return PORTFOLIO_ITEMS.find((item) => item.id === id);
}

export function getPortfolioCategoryBySlug(
  slug: string,
): PortfolioCategory | undefined {
  return PORTFOLIO_CATEGORIES.find((category) => category.slug === slug);
}

export function getPlaceholderItemCount(): number {
  return PORTFOLIO_ITEMS.filter((item) => item.status === "placeholder").length;
}

export function getLivePortfolioItemCount(): number {
  return PORTFOLIO_ITEMS.filter((item) => item.status === "live").length;
}

/** How a film is framed, which decides the shape of every stage that plays it. */
export type MediaOrientation = "portrait" | "landscape";

/**
 * Portrait when the source says so (9:16 or 4:5); a Short, a Reel or a TikTok
 * is portrait by nature, so the data must carry that fact rather than let a
 * 16:9 default crop it. Stills and unknown shapes count as landscape.
 */
export function mediaOrientation(media: MediaSource): MediaOrientation {
  const aspect = "aspect" in media ? media.aspect : undefined;
  return aspect === "9:16" || aspect === "4:5" ? "portrait" : "landscape";
}

export function isInstagramSource(
  media: MediaSource,
): media is InstagramEmbedSource {
  return media.kind === "instagram";
}

export function isSelfHostedVideoSource(
  media: MediaSource,
): media is SelfHostedVideoSource {
  return media.kind === "video";
}

export function isYouTubeSource(
  media: MediaSource,
): media is YouTubeSource {
  return media.kind === "youtube";
}

export function isPlaceholderSource(
  media: MediaSource,
): media is PlaceholderSource {
  return media.kind === "placeholder";
}

export function getPoster(item: PortfolioItem): string | undefined {
  if (item.media.kind === "youtube") return item.media.poster;
  if (item.media.kind === "instagram") return item.media.poster;
  if (item.media.kind === "image") return item.media.src;
  return undefined;
}
