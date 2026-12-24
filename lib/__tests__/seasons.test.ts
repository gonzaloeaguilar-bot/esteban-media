import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { SEASON_BOOT_SCRIPT, SEASON_IDS, SEASON_RESOLVER_JS, SEASONS } from "@/lib/seasons";

const css = readFileSync(join(process.cwd(), "app/seasons.css"), "utf8");
const emSeason = new Function(`${SEASON_RESOLVER_JS};return emSeason;`)() as (
  y: number,
  m: number,
  d: number,
) => string;

/** Run the inline boot against a fake page and return the attribute it set. */
function boot({
  search = "",
  stored = null as string | null,
  now = "2026-12-14T15:00:00Z",
}: { search?: string; stored?: string | null; now?: string } = {}) {
  const attrs: Record<string, string> = {};
  const store: Record<string, string> = stored ? { "em-season-preview": stored } : {};
  const RealDate = Date;
  class FakeDate extends RealDate {
    constructor(...args: unknown[]) {
      if (args.length === 0) super(now);
      else super(...(args as [string]));
    }
  }
  const run = new Function(
    "document",
    "location",
    "sessionStorage",
    "Date",
    SEASON_BOOT_SCRIPT,
  );
  run(
    { documentElement: { setAttribute: (k: string, v: string) => (attrs[k] = v) } },
    { search },
    {
      getItem: (k: string) => store[k] ?? null,
      setItem: (k: string, v: string) => (store[k] = v),
      removeItem: (k: string) => delete store[k],
    },
    FakeDate,
  );
  return { season: attrs["data-season"], store };
}

describe("season calendar", () => {
  it.each([
    [2026, 12, 14, "christmas"],
    [2026, 12, 1, "christmas"],
    [2026, 12, 25, "christmas"],
    [2026, 12, 26, "christmas"],
    [2026, 12, 27, "new-year"],
    [2027, 1, 6, "new-year"],
    [2027, 1, 7, ""],
    [2027, 2, 14, "valentines"],
    [2027, 2, 15, ""],
    // Easter Sunday 2027 is Mar 28; 2026 is Apr 5.
    [2027, 3, 21, "easter"],
    [2027, 3, 28, "easter"],
    [2027, 3, 29, ""],
    [2026, 4, 5, "easter"],
    // Mother's Day 2027 is May 9, Father's Day Jun 20.
    [2027, 5, 9, "mothers-day"],
    [2027, 5, 10, ""],
    [2027, 6, 20, "fathers-day"],
    [2027, 7, 4, "independence-day"],
    [2027, 7, 5, ""],
    [2027, 9, 15, "hispanic-heritage"],
    [2027, 10, 15, "hispanic-heritage"],
    [2027, 10, 16, "halloween"],
    [2027, 10, 31, "halloween"],
    [2027, 11, 1, ""],
    // Thanksgiving 2027 is Nov 25; its week ends Sunday Nov 28.
    [2027, 11, 25, "thanksgiving"],
    [2027, 11, 28, "thanksgiving"],
    // Thanksgiving 2030 is Nov 28, so its week would reach Dec 1, which
    // stays Christmas (first match wins).
    [2030, 11, 30, "thanksgiving"],
    [2030, 12, 1, "christmas"],
    [2027, 8, 10, ""],
  ])("%i-%i-%i is %s", (y, m, d, expected) => {
    expect(emSeason(y, m, d)).toBe(expected);
  });

  it("leaves most of the year plain", () => {
    let plain = 0;
    for (let t = Date.UTC(2027, 0, 1); t < Date.UTC(2028, 0, 1); t += 86_400_000) {
      const day = new Date(t);
      if (!emSeason(2027, day.getUTCMonth() + 1, day.getUTCDate())) plain += 1;
    }
    expect(plain).toBeGreaterThan(200);
  });

  it("has unique ids and a plain-language range for every season", () => {
    expect(new Set(SEASON_IDS).size).toBe(SEASONS.length);
    for (const s of SEASONS) {
      expect(s.when.length).toBeGreaterThan(3);
      expect(s.es.length).toBeGreaterThan(1);
    }
  });
});

describe("season boot script", () => {
  it("uses today's date in Miami", () => {
    expect(boot().season).toBe("christmas");
    // 03:00 UTC on Dec 26 is still Dec 25 in Miami.
    expect(boot({ now: "2026-12-26T03:00:00Z" }).season).toBe("christmas");
    // 03:00 UTC on Dec 28 is still Dec 27 in Miami.
    expect(boot({ now: "2026-12-28T03:00:00Z" }).season).toBe("new-year");
    expect(boot({ now: "2027-08-10T12:00:00Z" }).season).toBeUndefined();
  });

  it("previews a season with ?season= and keeps it for the tab", () => {
    const first = boot({ search: "?season=halloween" });
    expect(first.season).toBe("halloween");
    expect(first.store["em-season-preview"]).toBe("halloween");
    expect(boot({ stored: "halloween" }).season).toBe("halloween");
    expect(boot({ search: "?season=off" }).season).toBeUndefined();
    expect(boot({ search: "?season=auto", stored: "halloween" }).season).toBe("christmas");
  });

  it("ignores unknown preview values", () => {
    expect(boot({ search: "?season=%3Cscript%3E" }).season).toBe("christmas");
  });
});

describe("season styles", () => {
  it("styles every season in the calendar", () => {
    for (const id of SEASON_IDS) {
      expect(css).toContain(`html[data-season="${id}"] .em-season-band {`);
      expect(css).toContain(`html[data-season="${id}"] .em-site-header {`);
    }
  });

  it("only changes the page when a season is set", () => {
    const selectors = [...css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}@]+)\{/g)]
      .map((m) => m[1].trim())
      .filter((sel) => sel && !/^(from|to)$/.test(sel) && !/^(media|keyframes)/.test(sel));
    for (const sel of selectors) {
      if (sel === ".em-season-band" || sel === ".em-season-snow") continue; // hidden defaults
      for (const part of sel.split(/,(?![^(]*\))/)) {
        expect(part.trim()).toMatch(/^html\[data-season/);
      }
    }
  });

  it("animates only without a reduced-motion preference", () => {
    const motion = css.indexOf("@media (prefers-reduced-motion: no-preference)");
    expect(motion).toBeGreaterThan(-1);
    const animations = [...css.matchAll(/animation:/g)].map((m) => m.index ?? 0);
    expect(animations.length).toBeGreaterThan(0);
    for (const at of animations) {
      const media = css.lastIndexOf("@media", at);
      expect(css.slice(media, media + 46)).toBe("@media (prefers-reduced-motion: no-preference)");
    }
  });

  it("keeps the white logo letter readable on every chip colour", () => {
    const chips = [...css.matchAll(/\.em-season-badge \{\s*background-color: (#[0-9a-f]{6});/g)].map(
      (m) => m[1],
    );
    expect(chips.length).toBeGreaterThanOrEqual(7);
    const lum = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => {
        const c = parseInt(hex.slice(i, i + 2), 16) / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    for (const hex of chips) {
      expect(1.05 / (lum(hex) + 0.05)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("snows only at Christmas, over the hero footage and under its text", () => {
    const hero = readFileSync(join(process.cwd(), "components/hero-video.tsx"), "utf8");
    const frame = hero.indexOf('className="em-cine__frame"');
    const snow = hero.indexOf('className="em-season-snow"');
    expect(snow).toBeGreaterThan(frame);
    expect(snow).toBeLessThan(hero.indexOf('className="em-cine__hud"'));
    expect(snow).toBeLessThan(hero.indexOf('className="em-cine__credit"'));
    const shown = [...css.matchAll(/html\[data-season="([a-z-]+)"\] \.em-season-snow \{/g)].map((m) => m[1]);
    expect(shown.join()).toBe("christmas");
  });

  it("gives every season a small mark for the shortcut bar and eyebrows", () => {
    for (const id of SEASON_IDS) {
      expect(css).toContain(`html[data-season="${id}"] {\n  --em-season-mark: url("data:image/svg+xml,`);
    }
    expect(css).toContain("html[data-season] .em-appnav .rail-bottomnav__icon::after {");
    expect(css).toContain("html[data-season] :is(.em-eyebrow, .rail-eyebrow, .rail__eyebrow, .em-season-eyebrow)::before {");
    const footer = readFileSync(join(process.cwd(), "components/site-footer-client.tsx"), "utf8");
    expect(footer).toContain('className="em-season-band em-season-band--footer" aria-hidden="true"');
  });

  it("loads no image files", () => {
    expect(css).not.toMatch(/url\((?!"data:image\/svg\+xml)/);
  });
});
