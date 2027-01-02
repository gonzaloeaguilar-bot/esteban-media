/**
 * AI work portfolio: the examples Esteban approved for public use on
 * 2026-12-23 (shared board) and green-lit on 2026-12-24.
 *
 * Titles and descriptions are the approved ones only. No client results,
 * reviews, prices, or turnaround claims live here. One restoration brand
 * is never named on this page: its piece runs as "Hidden Mold".
 *
 * Media is self-hosted under /portfolio/ai-work/ (web copies made from the
 * approved Drive files on 2026-12-24) because Drive preview embeds are not
 * reliable public players and the .MOV original does not play in browsers.
 * `driveId` keeps the source of each file traceable.
 */

export interface AiWorkVideo {
  kind: "video";
  id: string;
  title: string;
  description: string;
  src: `/portfolio/ai-work/${string}.mp4`;
  poster: `/portfolio/ai-work/${string}.jpg`;
  aspect: "16:9" | "9:16";
  durationSeconds: number;
  driveId: string;
}

export interface AiWorkImage {
  kind: "image";
  id: string;
  title: string;
  description: string;
  src: `/portfolio/ai-work/${string}.jpg`;
  alt: string;
  driveId: string;
}

export type AiWorkItem = AiWorkVideo | AiWorkImage;

export const AI_WORK_ITEMS: readonly AiWorkItem[] = [
  {
    kind: "video",
    id: "dupont-ai-commercial",
    title: "DuPont International Realty, AI Commercial",
    description:
      "Cinematic AI commercial for a South Florida real estate brand.",
    src: "/portfolio/ai-work/dupont-commercial.mp4",
    poster: "/portfolio/ai-work/dupont-commercial.jpg",
    aspect: "16:9",
    durationSeconds: 18,
    driveId: "1UHPCxo3-JsTywy9xOuuhV-HdtgoU2DgQ",
  },
  {
    kind: "video",
    id: "dupont-ai-listing-video",
    title: "DuPont International Realty, AI Listing Video",
    description:
      "AI property video that turns a listing into a scroll-stopping reel.",
    src: "/portfolio/ai-work/dupont-listing.mp4",
    poster: "/portfolio/ai-work/dupont-listing.jpg",
    aspect: "9:16",
    durationSeconds: 8,
    driveId: "1mkdrcYKz38spLT2giDcdlqu_v6CD24L_",
  },
  {
    kind: "video",
    id: "esteban-brand-reel",
    title: "Esteban Moreno Media, Brand Reel",
    description: "Own brand piece showing AI video style for clients.",
    src: "/portfolio/ai-work/esteban-brand.mp4",
    poster: "/portfolio/ai-work/esteban-brand.jpg",
    aspect: "9:16",
    durationSeconds: 33,
    driveId: "1qWrcG6HftzYXcW5GJct7eNnpiGNoEUxW",
  },
  {
    kind: "video",
    id: "gutter-ai-explainer",
    title: "Gutter Cleaning, AI Explainer Reel",
    description:
      "AI explainer reel for a home services company, no filming needed.",
    src: "/portfolio/ai-work/gutter.mp4",
    poster: "/portfolio/ai-work/gutter.jpg",
    aspect: "9:16",
    durationSeconds: 31,
    driveId: "1QIIze4C07SfttuYowMR9I5DqsI8MrRMl",
  },
  {
    kind: "image",
    id: "miracle-leaf-product-image",
    title: "Miracle Leaf, AI Product Image",
    description: "Studio-style AI product imagery for a wellness brand.",
    src: "/portfolio/ai-work/miracle-product.jpg",
    alt: "Miracle Leaf product held beside a model's face, studio-style AI product image",
    driveId: "1VWcNdramI3D7k4ZzNc124RcbZMZ2ll0O",
  },
  {
    kind: "image",
    id: "miracle-leaf-lifestyle-image",
    title: "Miracle Leaf, AI Lifestyle Image",
    description: "AI lifestyle product photography for social.",
    src: "/portfolio/ai-work/miracle-lifestyle.jpg",
    alt: "Miracle Leaf product in a lifestyle setting, AI product photography for social media",
    driveId: "1Wex8qd2wifV7IvQAzX3hy51KWZAAkcaR",
  },
  {
    kind: "image",
    id: "miracle-leaf-brand-image",
    title: "Miracle Leaf, AI Brand Image",
    description: "Branded AI imagery for product pages and ads.",
    src: "/portfolio/ai-work/miracle-brand.jpg",
    alt: "Branded Miracle Leaf product image for product pages and ads",
    driveId: "1dzfUj9JbXNiAB8RrhEXwoK9d531r1AaP",
  },
  {
    kind: "video",
    id: "hidden-mold-ai-reel",
    title: "Hidden Mold, AI Restoration Reel",
    description:
      "Behind-the-walls AI reel showing hidden mold growth for a restoration brand.",
    src: "/portfolio/ai-work/hidden-mold.mp4",
    poster: "/portfolio/ai-work/hidden-mold.jpg",
    aspect: "9:16",
    durationSeconds: 20,
    driveId: "1Dv6e5FD5el6nE0R_pa0sYeRWJb7wv7T2",
  },
  {
    kind: "video",
    id: "automotive-tips-ai-explainer",
    title: "Automotive Tips, AI Explainer",
    description:
      "Short AI explainer turning a car problem into a viral-style tip.",
    src: "/portfolio/ai-work/car-shakes.mp4",
    poster: "/portfolio/ai-work/car-shakes.jpg",
    aspect: "9:16",
    durationSeconds: 29,
    driveId: "1_BMy1QcqaESN-g1ZBpjTxekmcOHvLYO1",
  },
] as const;
