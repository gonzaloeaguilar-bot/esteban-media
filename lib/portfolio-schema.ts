import { absoluteUrl } from "@/lib/site";
import { pageLastModified } from "@/lib/page-lastmod";

export interface PortfolioSchemaItem {
  id: string;
  title: string;
  summary: string;
  credits: string;
  url: string;
  poster: string;
  videoId: string;
  uploadDate: string;
  duration: string;
  location?: string;
}

interface PortfolioCollectionSchemaOptions {
  path: "/portfolio" | "/es/portafolio";
  locale: "en-US" | "es-US";
  title: string;
  description: string;
  items: readonly PortfolioSchemaItem[];
}

interface PortfolioWatchSchemaOptions
  extends Omit<PortfolioSchemaItem, "id" | "videoId" | "uploadDate" | "duration"> {
  /**
   * The YouTube video this page plays. Omitted for a project shown as an
   * image (a website build): such a page has no video, and a VideoObject with
   * a placeholder date and an embed URL that plays nothing is a false claim
   * Google reports as invalid. Before 2026-10-14 five image projects shipped
   * one each, uploadDate "2026-01-01T00:00:00Z", duration PT0M0S.
   */
  video?: {
    videoId: string;
    uploadDate: string;
    duration: string;
    title?: string;
    summary?: string;
    url?: string;
    poster?: string;
  };
  companionVideos?: readonly { videoId: string; uploadDate: string; duration: string; title: string; summary: string; url: string; poster: string }[];
  path: string;
  locale: "en-US" | "es-US";
  breadcrumbs: readonly {
    name: string;
    path: string;
  }[];
  faqs?: readonly {
    question: string;
    answer: string;
  }[];
}

export function buildPortfolioCollectionSchema({
  path,
  locale,
  title,
  description,
  items,
}: PortfolioCollectionSchemaOptions) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": absoluteUrl(`${path}#collection`),
    url: absoluteUrl(path),
    name: title,
    ...(pageLastModified(path) ? { dateModified: pageLastModified(path) } : {}),
    description,
    inLanguage: locale,
    isPartOf: { "@id": absoluteUrl("/#website") },
    publisher: { "@id": absoluteUrl("/#business") },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => {
        const canonicalWorkUrl = absoluteUrl(`${path}/${item.id}`);

        return {
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "WebPage",
            "@id": `${canonicalWorkUrl}#webpage`,
            name: item.title,
            description: item.summary,
            url: canonicalWorkUrl,
            inLanguage: locale,
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: absoluteUrl(item.poster),
            },
          },
        };
      }),
    },
  };
}

export function buildPortfolioWatchSchema({
  path,
  locale,
  title,
  summary,
  credits,
  url,
  poster,
  video,
  companionVideos = [],
  location,
  breadcrumbs,
  faqs = [],
}: PortfolioWatchSchemaOptions) {
  const pageUrl = absoluteUrl(path);
  const videoIdUrl = `${pageUrl}#video`;
  const breadcrumbId = `${pageUrl}#breadcrumbs`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        ...(pageLastModified(path) ? { dateModified: pageLastModified(path) } : {}),
        description: summary,
        inLanguage: locale,
        isPartOf: { "@id": absoluteUrl("/#website") },
        publisher: { "@id": absoluteUrl("/#business") },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: absoluteUrl(poster),
        },
        breadcrumb: { "@id": breadcrumbId },
        ...(video ? { mainEntity: { "@id": videoIdUrl } } : {}),
      },
      ...(video
        ? [video, ...companionVideos].map((current, index) => (
            {
              "@type": "VideoObject",
              "@id": `${videoIdUrl}${index ? `-${index + 1}` : ""}`,
              name: index === 0 ? title : current.title,
              description: index === 0 ? summary : current.summary,
              creditText: credits,
              url: pageUrl,
              sameAs: index === 0 ? url : current.url,
              thumbnailUrl: absoluteUrl(index === 0 ? poster : current.poster),
              uploadDate: current.uploadDate,
              duration: current.duration,
              embedUrl: `https://www.youtube-nocookie.com/embed/${current.videoId}`,
              inLanguage: locale,
              ...(location
                ? {
                    locationCreated: {
                      "@type": "Place",
                      name: location,
                    },
                  }
                : {}),
            }
          ))
        : []),
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: breadcrumbs.map((breadcrumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: breadcrumb.name,
          item: absoluteUrl(breadcrumb.path),
        })),
      },
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}#faq`,
              url: pageUrl,
              inLanguage: locale,
              isPartOf: { "@id": `${pageUrl}#webpage` },
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };
}
