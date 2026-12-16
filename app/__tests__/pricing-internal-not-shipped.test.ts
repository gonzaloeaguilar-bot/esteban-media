import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import * as pricing from "@/lib/pricing";

/**
 * 2026-12-16, owner's rule: clients and AI engines must not see internal
 * pricing notes (where a price came from, our effort hours, the hourly floor).
 * lib/pricing.ts is imported by client components, so anything in it ships in
 * the site's JavaScript. Those notes live in lib/pricing-internal.ts, which
 * only tests import.
 */
function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const rel = join(dir, name);
    if (name === "node_modules" || name.startsWith(".")) return [];
    if (statSync(rel).isDirectory()) return files(rel);
    return /\.(ts|tsx|js|mjs)$/.test(name) ? [rel] : [];
  });
}

function keysDeep(value: unknown, seen = new Set<unknown>()): string[] {
  if (!value || typeof value !== "object" || seen.has(value)) return [];
  seen.add(value);
  return Object.entries(value as Record<string, unknown>).flatMap(([k, v]) => [k, ...keysDeep(v, seen)]);
}

describe("internal pricing notes stay out of the browser", () => {
  it("lib/pricing.ts carries no source notes, effort hours or hourly floor", () => {
    const keys = keysDeep(pricing);
    expect(keys).not.toContain("source");
    expect(Object.keys(pricing)).not.toContain("RETAINER_RATE_FLOOR_PER_HOUR");
    for (const plan of Object.values(pricing.SOCIAL_RETAINERS)) expect(plan).not.toHaveProperty("hours");
    for (const addOn of Object.values(pricing.RETAINER_ADD_ONS)) expect(addOn).not.toHaveProperty("hours");
  });

  it("only tests import lib/pricing-internal", () => {
    const importers = ["app", "components", "lib", "scripts"]
      .flatMap((dir) => files(join(process.cwd(), dir)).map((f) => f.slice(process.cwd().length + 1)))
      .filter((f) => !f.includes("__tests__") && f !== "lib/pricing-internal.ts")
      .filter((f) => /from ["'](@\/lib|\.{1,2}(\/\.\.)*(\/lib)?)\/pricing-internal["']/.test(readFileSync(f, "utf8")));
    expect(importers).toEqual([]);
  });
});
