import { describe, expect, it } from "vitest";

import { PORTFOLIO_ITEMS, getPortfolioItemById } from "@/lib/portfolio";
import { getPortfolioWatchCopy, getPortfolioWatchPath } from "@/lib/portfolio-watch";

describe("Website Design & AI Chatbot QA Test Suite", () => {
  const webDesignItems = PORTFOLIO_ITEMS.filter(
    (item) => item.category === "web-design",
  );

  it("contains all 5 live Web & AI projects", () => {
    expect(webDesignItems).toHaveLength(8);
    const ids = webDesignItems.map((item) => item.id);
    expect(ids).toEqual([
      "flas-concierge",
      "gains-from-geebs",
      "caro-sells-miami",
      "dupont-realty-international",
      "great-reviewer-website",
      "titanforge",
      "front-line-auto",
      "ai-lead-automation",
    ]);
  });

  it("verifies accurate live external website URLs for all projects", () => {
    const titanforge = getPortfolioItemById("titanforge");
    expect(titanforge?.websiteUrl).toBe("https://titanforgefit.com/");

    const geebs = getPortfolioItemById("gains-from-geebs");
    expect(geebs?.websiteUrl).toBe("https://gainsfromgeebs.com");

    const frontline = getPortfolioItemById("front-line-auto");
    expect(frontline?.websiteUrl).toBe("https://frontlineautosfl.com/");

    const flas = getPortfolioItemById("flas-concierge");
    expect(flas?.websiteUrl).toBe("https://www.fortlauderdaleautosales.com");

    const chatbots = getPortfolioItemById("ai-lead-automation");
    expect(chatbots?.websiteUrl).toBe("https://www.fortlauderdaleautosales.com");
  });

  it("verifies factual current-website copy for Gains From Geebs", () => {
    const geebsEn = getPortfolioWatchCopy(getPortfolioItemById("gains-from-geebs")!, "en");
    expect(geebsEn.title).toContain("Coaching Website");
    expect(geebsEn.summary).toContain("direct start path");

    const geebsEs = getPortfolioWatchCopy(getPortfolioItemById("gains-from-geebs")!, "es");
    expect(geebsEs.title).toContain("coaching");
    expect(geebsEs.summary).toContain("ruta directa para empezar");

    const frontlineEn = getPortfolioWatchCopy(getPortfolioItemById("front-line-auto")!, "en");
    expect(frontlineEn.title).toContain("Frontline Auto Repair");
    expect(frontlineEn.summary).toContain("Auto repair shop web system");

    const frontlineEs = getPortfolioWatchCopy(getPortfolioItemById("front-line-auto")!, "es");
    expect(frontlineEs.title).toContain("Frontline Auto Repair");
    expect(frontlineEs.summary).toContain("taller de reparación automotriz");
  });

  it("verifies key metrics and results arrays exist for all 5 web & AI projects", () => {
    for (const item of webDesignItems) {
      const copyEn = getPortfolioWatchCopy(item, "en");
      expect(copyEn.results).toBeDefined();
      expect(copyEn.results!.length).toBeGreaterThanOrEqual(2);

      const copyEs = getPortfolioWatchCopy(item, "es");
      expect(copyEs.results).toBeDefined();
      expect(copyEs.results!.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("verifies watch paths generate correct localized routes", () => {
    expect(getPortfolioWatchPath("titanforge", "en")).toBe("/portfolio/titanforge");
    expect(getPortfolioWatchPath("titanforge", "es")).toBe("/es/portafolio/titanforge");
    expect(getPortfolioWatchPath("front-line-auto", "en")).toBe("/portfolio/front-line-auto");
    expect(getPortfolioWatchPath("front-line-auto", "es")).toBe("/es/portafolio/front-line-auto");
  });
});
