import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { PortfolioItemOffer } from "@/components/portfolio-item-offer";
import { PORTFOLIO_ITEMS } from "@/lib/portfolio";
import {
  PORTFOLIO_OFFER_KIND,
  portfolioOfferPrice,
  portfolioOfferWhatsapp,
} from "@/lib/portfolio-offers";
import {
  CHATBOT_PRICE,
  LANDING_PAGE_PRICE,
  RESTAURANT_PROMO,
  SHORT_FORM,
  YOUTUBE_LENGTH_LADDER,
  usd,
} from "@/lib/pricing";

const byId = (id: string) => {
  const item = PORTFOLIO_ITEMS.find((i) => i.id === id);
  if (!item) throw new Error(`missing ${id}`);
  return item;
};

describe("portfolio price + WhatsApp per piece (2026-12-14)", () => {
  it("maps every portfolio item to a service, and nothing else", () => {
    const ids = PORTFOLIO_ITEMS.map((i) => i.id).sort();
    expect(Object.keys(PORTFOLIO_OFFER_KIND).sort()).toEqual(ids);
  });

  it("reads every figure from lib/pricing.ts", () => {
    expect(portfolioOfferPrice(byId("gains-from-geebs-shorts"), "en")).toContain(usd(SHORT_FORM.perVideoFrom));
    expect(portfolioOfferPrice(byId("bar-door-monkey"), "es")).toContain(usd(RESTAURANT_PROMO.from));
    expect(portfolioOfferPrice(byId("caro-sells-miami"), "en")).toContain(usd(LANDING_PAGE_PRICE.from));
    expect(portfolioOfferPrice(byId("front-line-auto"), "es")).toContain(usd(CHATBOT_PRICE.from));
    // 8:54 lands on the 5-10 minute rung of the YouTube ladder.
    const rung = YOUTUBE_LENGTH_LADDER.find((r) => r.minMinutes === 5);
    expect(portfolioOfferPrice(byId("great-reviewer-iphone-18"), "en")).toContain(usd(rung!.usd));
  });

  it("never invents a price for work with no published one", () => {
    for (const id of ["my-dler", "la-huelga", "punto-de-giro"]) {
      expect(portfolioOfferPrice(byId(id), "en")).not.toMatch(/\$/);
      expect(portfolioOfferPrice(byId(id), "es")).toContain("cotiza");
    }
  });

  it("writes every line in both languages", () => {
    for (const item of PORTFOLIO_ITEMS) {
      expect(portfolioOfferPrice(item, "en")).not.toEqual(portfolioOfferPrice(item, "es"));
    }
  });

  it("prefills a WhatsApp message that names the piece, ready for the (vía X) tag", () => {
    const href = portfolioOfferWhatsapp("Healthy Smile Miami", "es");
    expect(href.startsWith("https://wa.me/")).toBe(true);
    const text = new URL(href).searchParams.get("text") ?? "";
    expect(text).toContain("Healthy Smile Miami");
    expect(text).toContain("portafolio");
    expect(text).not.toContain("(vía");
  });

  it("renders the price and a tracked WhatsApp link", () => {
    const html = renderToStaticMarkup(
      React.createElement(PortfolioItemOffer, {
        item: byId("homeowners"),
        title: "Homeowners",
        locale: "en",
        placement: "grid",
      }),
    );
    expect(html).toContain('data-cta="portfolio_grid_whatsapp"');
    expect(html).toContain('href="https://wa.me/');
    expect(html).toContain(usd(SHORT_FORM.perVideoFrom));
  });

  it("is placed on the grid, both featured blocks and the watch page", () => {
    const read = (p: string) => readFileSync(p, "utf8");
    expect(read("components/portfolio-grid.tsx")).toContain('placement="grid"');
    expect(read("app/(english)/portfolio/page.tsx")).toContain('placement="featured"');
    expect(read("app/(spanish)/es/portafolio/page.tsx")).toContain('placement="featured"');
    expect(read("components/portfolio-watch-page.tsx")).toContain('placement="watch"');
  });
});
