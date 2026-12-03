import { describe, expect, it } from "vitest";

import {
  PACKAGE_PRICES,
  RETAINER_ADD_ONS,
  RETAINER_RATE_FLOOR_PER_HOUR,
  RETAINER_TERMS,
  REAL_ESTATE_PLAN_TERMS,
  SOCIAL_RETAINERS,
  retainerQuote,
} from "@/lib/pricing";

/**
 * The social retainer table (Rajkumar use case, 2026-12-01). Every price in a
 * proposal comes from lib/pricing.ts; these tests stop a proposal from being
 * priced under our cost, under a published package it overlaps, or out of
 * step with the published terms.
 */
describe("social retainers and add-ons", () => {
  it("never quotes under the published package it overlaps", () => {
    for (const plan of Object.values(SOCIAL_RETAINERS)) {
      expect(plan.usd).toBeGreaterThanOrEqual(plan.overlapsFloor);
      expect(plan.overlapsFloor).toBeGreaterThan(0);
    }
  });

  it("the we-film retainer starts exactly where Local Presence starts", () => {
    const lp = PACKAGE_PRICES["presencia-local"];
    expect(lp.kind).toBe("from");
    if (lp.kind === "from") expect(SOCIAL_RETAINERS.weFilm.usd).toBe(lp.amount);
  });

  it("every priced line clears the internal hourly floor", () => {
    const lines = [
      ...Object.entries(SOCIAL_RETAINERS).map(([k, v]) => [k, v.usd, v.hours] as const),
      ...Object.values(RETAINER_ADD_ONS)
        .filter((a) => a.usd > 0)
        .map((a) => [a.id, a.usd, a.hours] as const),
    ];
    for (const [id, usd, hours] of lines) {
      expect(hours, `${id} needs an hours basis`).toBeGreaterThan(0);
      expect(usd / hours, `${id} implied $/h`).toBeGreaterThanOrEqual(RETAINER_RATE_FLOOR_PER_HOUR);
    }
  });

  it("nothing is public until the owner confirms it", () => {
    const all = [...Object.values(SOCIAL_RETAINERS), ...Object.values(RETAINER_ADD_ONS)];
    expect(all.every((x) => x.status === "proposed" || x.status === "confirmed")).toBe(true);
    // Guard: flipping to confirmed is a deliberate edit that also updates this list.
    expect(all.filter((x) => x.status === "confirmed")).toHaveLength(0);
  });

  it("terms agree with the published real estate terms", () => {
    expect(RETAINER_TERMS.startMonths).toBe(REAL_ESTATE_PLAN_TERMS.minimumMonths);
    expect(RETAINER_TERMS.cancelNoticeDays).toBe(REAL_ESTATE_PLAN_TERMS.cancelNoticeDays);
    expect(RETAINER_TERMS.monthlyCallMinutes).toBeLessThanOrEqual(30);
    expect(RETAINER_TERMS.discoveryCallUsd).toBe(0);
  });

  it("reproduces the two worked examples from the 2026-12-01 email", () => {
    const small = retainerQuote({
      plan: "youFilm",
      addOns: [{ id: "ad-management" }, { id: "follow-up-boss-basic" }],
    });
    expect(small.monthly).toBe(1150);
    expect(small.total).toBe(3850);

    const full = retainerQuote({
      plan: "weFilm",
      addOns: [
        { id: "ad-management" },
        { id: "follow-up-boss-full" },
        { id: "seller-email-weekly" },
        { id: "market-update-twice-monthly" },
        { id: "long-youtube-video", qty: 2 },
        { id: "inbox-management" },
      ],
    });
    expect(full.monthly).toBe(3050);
    expect(full.oneTime).toBe(750);
    expect(full.total).toBe(9900);
  });

  it("flags the unpriced extra-platform line instead of inventing a number", () => {
    expect(RETAINER_ADD_ONS["extra-platform"].usd).toBe(0);
    expect(retainerQuote({ plan: "youFilm", addOns: [{ id: "extra-platform", qty: 2 }] }).monthly).toBe(
      SOCIAL_RETAINERS.youFilm.usd,
    );
  });
});
