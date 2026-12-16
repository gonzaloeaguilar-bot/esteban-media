import { describe, expect, it } from "vitest";

import {
  PACKAGE_PRICES,
  RETAINER_ADD_ONS,
  RETAINER_TERMS,
  REAL_ESTATE_PLAN_TERMS,
  SOCIAL_RETAINERS,
  retainerQuote,
} from "@/lib/pricing";
import { RETAINER_ADD_ON_HOURS, RETAINER_PLAN_HOURS, RETAINER_RATE_FLOOR_PER_HOUR, retainerEffort } from "@/lib/pricing-internal";
import { retainerAddOnRows, retainerAnswer, retainerPlanRows, retainerTermsLines } from "@/lib/retainer-copy";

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
      ...Object.entries(SOCIAL_RETAINERS).map(([k, v]) => [k, v.usd, RETAINER_PLAN_HOURS[k as keyof typeof SOCIAL_RETAINERS]] as const),
      ...Object.values(RETAINER_ADD_ONS)
        .filter((a) => a.usd > 0)
        .map((a) => [a.id, a.usd, RETAINER_ADD_ON_HOURS[a.id]] as const),
    ];
    for (const [id, usd, hours] of lines) {
      expect(hours, `${id} needs an hours basis`).toBeGreaterThan(0);
      expect(usd / hours, `${id} implied $/h`).toBeGreaterThanOrEqual(RETAINER_RATE_FLOOR_PER_HOUR);
    }
  });

  it("every priced line is confirmed for display and the unpriced one is never shown", () => {
    const priced = Object.values(RETAINER_ADD_ONS).filter((a) => a.usd > 0);
    expect(priced.every((a) => a.status === "confirmed")).toBe(true);
    expect(Object.values(SOCIAL_RETAINERS).every((p) => p.status === "confirmed")).toBe(true);
    for (const focus of ["all", "social", "real-estate", "youtube"] as const) {
      expect(retainerAddOnRows(focus, "en").some((r) => r.id === ("extra-platform" as string))).toBe(false);
    }
  });

  it("the shown price text matches pricing.ts in EN and ES, with no hours", () => {
    for (const locale of ["en", "es"] as const) {
      const text = [retainerAnswer(locale), ...retainerPlanRows(locale).map((r) => r.price + r.what), ...retainerAddOnRows("all", locale).map((r) => r.price + r.what), ...retainerTermsLines(locale)].join(" ");
      // 2026-12-16 price audit: $1,000 -> $1,500, $1,600 -> $2,200, add-ons raised.
      expect(text).toContain("$1,500");
      expect(text).toContain("$2,200");
      expect(text).toContain("$950");
      expect(text).toContain("$600");
      expect(text).not.toMatch(/\d+ (hours|horas) of (our )?work/i);
    }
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
    // 2026-12-16 price audit: the same examples at the raised prices.
    expect(small.monthly).toBe(1850);
    expect(small.total).toBe(6150);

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
    expect(full.monthly).toBe(4550);
    expect(full.oneTime).toBe(950);
    expect(full.total).toBe(14600);
    // Internal effort for the same quote (lib/pricing-internal.ts, never shipped).
    expect(retainerEffort({ plan: "youFilm", addOns: [{ id: "ad-management" }, { id: "follow-up-boss-basic" }] })).toEqual({ hoursPerMonth: 25, hoursOnce: 5 });
  });

  it("flags the unpriced extra-platform line instead of inventing a number", () => {
    expect(RETAINER_ADD_ONS["extra-platform"].usd).toBe(0);
    expect(retainerQuote({ plan: "youFilm", addOns: [{ id: "extra-platform", qty: 2 }] }).monthly).toBe(
      SOCIAL_RETAINERS.youFilm.usd,
    );
  });
});
