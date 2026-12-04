import { MonthlyPartnerPage, monthlyPartnerJsonLd } from "@/components/monthly-video-partner-page";
import { MONTHLY_PARTNER_ES, MONTHLY_PARTNER_PATHS } from "@/lib/monthly-video-partner-content";
import { buildPageMetadata } from "@/lib/site-metadata";

// Spanish twin of /services/monthly-video-partner-south-florida (2026-12-03).
export const metadata = buildPageMetadata({
  title: MONTHLY_PARTNER_ES.metaTitle,
  description: MONTHLY_PARTNER_ES.metaDescription,
  path: MONTHLY_PARTNER_PATHS.es,
  locale: "es",
});

export default function SocioDeVideoMensualSurDeFloridaPage() {
  return <MonthlyPartnerPage locale="es" jsonLd={monthlyPartnerJsonLd("es")} />;
}
