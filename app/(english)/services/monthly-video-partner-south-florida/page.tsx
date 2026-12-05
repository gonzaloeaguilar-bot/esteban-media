import { MonthlyPartnerPage, monthlyPartnerJsonLd } from "@/components/monthly-video-partner-page";
import { buildServicePageNodes } from "@/components/service-depth";
import { MONTHLY_PARTNER_EN, MONTHLY_PARTNER_PATHS } from "@/lib/monthly-video-partner-content";
import { buildPageMetadata } from "@/lib/site-metadata";

// Intent gap: "ongoing video production partner in South Florida" for a company-level
// monthly agreement. No existing page answers it (2026-12-03).
export const metadata = buildPageMetadata({
  title: MONTHLY_PARTNER_EN.metaTitle,
  description: MONTHLY_PARTNER_EN.metaDescription,
  path: MONTHLY_PARTNER_PATHS.en,
  locale: "en",
});

const base = monthlyPartnerJsonLd("en");
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    ...base["@graph"].filter((node) => node["@type"] !== "WebPage" && node["@type"] !== "BreadcrumbList"),
    ...buildServicePageNodes({
      path: MONTHLY_PARTNER_PATHS.en,
      name: MONTHLY_PARTNER_EN.metaTitle,
      description: MONTHLY_PARTNER_EN.metaDescription,
      crumb: MONTHLY_PARTNER_EN.crumb,
    }),
  ],
};

export default function MonthlyVideoPartnerSouthFloridaPage() {
  return <MonthlyPartnerPage locale="en" jsonLd={jsonLd} />;
}
