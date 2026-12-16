import { pricesUpdatedLabel, updatedLabel } from "@/lib/content-dates";
import { pageLastModified } from "@/lib/page-lastmod";

/**
 * The visible "Updated <date>" line. Same date as the sitemap <lastmod> and the
 * JSON-LD dateModified (config/page-lastmod.json); renders nothing for a path
 * the ledger does not know, so no date is ever invented.
 */
export function PageUpdated({
  path,
  locale,
  className = "mt-6 text-xs text-[#5a6066]",
  kind = "page",
}: {
  path: string;
  locale: "en" | "es";
  className?: string;
  /** "prices" on the pricing pages: says the prices themselves carry this date. */
  kind?: "page" | "prices";
}) {
  const date = pageLastModified(path);
  // Every page under /pricing and /es/precios dates its prices, not just the page.
  const isPrices = kind === "prices" || /^\/(pricing|es\/precios)(\/|$)/.test(path);
  if (!date) return null;
  return (
    <p className={className} data-page-updated={date}>
      <time dateTime={date}>{isPrices ? pricesUpdatedLabel(date, locale) : updatedLabel(date, locale)}</time>
    </p>
  );
}
