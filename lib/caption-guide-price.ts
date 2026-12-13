import { SHORT_FORM, SUBTITLING_PRICES, usd } from "@/lib/pricing";

/**
 * The one price line on the caption-styles guides (2026-12-13, gap #7): the
 * guide drew 586 impressions and 6 clicks in 90 days (GSC 2026-09-13..12-11)
 * with no price and no lead path. Figures read from lib/pricing.ts only.
 */
export function captionGuidePriceLine(locale: "en" | "es"): string {
  const sub = usd(SUBTITLING_PRICES.perShortVideo);
  const secs = SUBTITLING_PRICES.maxShortSeconds;
  const edit = usd(SHORT_FORM.perVideoFrom);
  return locale === "es"
    ? `Subtítulos en español e inglés: ${sub} por video corto de hasta ${secs} segundos. ¿También hay que editar el Reel? Desde ${edit} por video.`
    : `Spanish and English captions: ${sub} per short video up to ${secs} seconds. Need the Reel edited too? From ${edit} per video.`;
}
