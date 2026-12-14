import { MessageCircle } from "lucide-react";

import type { PortfolioItem } from "@/lib/portfolio";
import {
  portfolioOfferPrice,
  portfolioOfferWhatsapp,
  type PortfolioOfferLocale,
} from "@/lib/portfolio-offers";

type PortfolioItemOfferProps = {
  item: PortfolioItem;
  title: string;
  locale: PortfolioOfferLocale;
  /** Where it renders, so GA4 can tell the grid, the featured piece and the watch page apart. */
  placement: "grid" | "featured" | "watch";
  /** "dark" on the ink hero of the watch page. */
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Starting price for the matching service plus a WhatsApp button that names
 * the piece. Server-rendered so the site's first-touch script can add the
 * "(vía X)" source tag to the link on load.
 */
export function PortfolioItemOffer({ item, title, locale, placement, tone = "light", className }: PortfolioItemOfferProps) {
  const es = locale === "es";
  const dark = tone === "dark";
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 ${className ?? ""}`}
      data-section="portfolio-item-offer"
    >
      <p className={`text-sm font-medium leading-6 ${dark ? "text-[#f6f1ea]" : "text-[#252a2d]"}`}>{portfolioOfferPrice(item, locale)}</p>
      <a
        href={portfolioOfferWhatsapp(title, locale)}
        target="_blank"
        rel="noopener noreferrer"
        data-cta={`portfolio_${placement}_whatsapp`}
        data-portfolio-item={item.id}
        aria-label={es ? `Pedir algo parecido a ${title} por WhatsApp` : `Ask for something like ${title} on WhatsApp`}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 ${
          dark
            ? "bg-[#f6f1ea] text-[#101214] hover:bg-white focus-visible:outline-[#f6f1ea]"
            : "bg-[#101214] text-white hover:bg-[var(--em-accent-ink)] focus-visible:outline-[#9f3c27]"
        }`}
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        {es ? "Quiero algo así" : "I want something like this"}
      </a>
    </div>
  );
}
