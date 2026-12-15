import { describe, expect, it } from "vitest";
import { changedPages, freezeActive, loadFreeze, todayInMiami } from "../../scripts/page-freeze.mjs";

describe("page freeze until 2027-01-11 (config/page-freeze.json)", () => {
  it("knows the Miami date and when the freeze ends", () => {
    const freeze = { until: "2027-01-11", pages: {}, releases: [] };
    expect(todayInMiami(new Date("2027-01-11T04:59:00Z"))).toBe("2027-01-10");
    expect(freezeActive(freeze, new Date("2027-01-11T04:59:00Z"))).toBe(true);
    expect(freezeActive(freeze, new Date("2027-01-11T05:00:00Z"))).toBe(false);
  });

  it("keeps every frozen page unchanged while the freeze is on", async () => {
    const freeze = await loadFreeze();
    expect(Object.keys(freeze.pages).length).toBeGreaterThan(30);
    if (!freezeActive(freeze)) return;
    const changed = await changedPages(freeze);
    expect(
      changed,
      "These pages are frozen until 2027-01-11 so the Dec 28 and Jan 11 checks measure the Dec 12-14 changes cleanly. " +
        "If a change is really needed (broken link, wrong price, content Esteban sent), run " +
        "`node scripts/page-freeze.mjs release \"<file>\" \"<reason>\"` and commit config/page-freeze.json.",
    ).toEqual([]);
  });
});
