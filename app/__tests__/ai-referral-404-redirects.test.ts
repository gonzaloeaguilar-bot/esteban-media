import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import nextConfig from "../../next.config";
import sitemap from "../sitemap";
import config from "../../config/ai-referral-404-redirects.json";

type Redirect = { source: string; destination: string; statusCode?: number };

describe("redirects for dead addresses that AI assistants and Bing send people to", () => {
  const redirects = config.redirects as { from: string; to: string }[];

  it("301s /restaurant-video-production to the live restaurant service page", async () => {
    const all = (await nextConfig.redirects!()) as Redirect[];
    const rule = all.find((r) => r.source === "/restaurant-video-production");
    expect(rule?.destination).toBe("/services/restaurant-promo-video-editing-miami");
    expect(rule?.statusCode).toBe(301);
  });

  it("every destination is a sitemap page and is not itself redirected", async () => {
    const live = new Set((await sitemap()).map((e) => new URL(e.url).pathname.replace(/\/$/, "") || "/"));
    const all = (await nextConfig.redirects!()) as Redirect[];
    for (const r of redirects) {
      expect(live.has(r.to), r.to).toBe(true);
      expect(all.filter((x) => x.source === r.from), r.from).toHaveLength(1);
      expect(all.some((x) => x.source === r.to), `${r.to} redirected`).toBe(false);
    }
  });

  it("keeps the 404 bucket observable and stops filing live pages under it", () => {
    const script = readFileSync(join(process.cwd(), "lib/google-analytics-script.ts"), "utf8");
    expect(script).toContain("'/not-found'");
    const component = readFileSync(join(process.cwd(), "components/google-analytics.tsx"), "utf8");
    for (const path of ["/card", "/content-opportunities", "/es/ideas-de-contenido", "/unsubscribe"]) {
      expect(component, path).toContain(`"${path}"`);
    }
  });
});
