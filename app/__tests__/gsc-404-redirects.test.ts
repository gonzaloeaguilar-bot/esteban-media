import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import nextConfig from "../../next.config";
import sitemap from "../sitemap";
import gsc404 from "../../config/gsc-404-redirects.json";

/**
 * Search Console "Not found (404)" cleanup, report dated 2026-11-29 (125 URLs).
 *
 * 118 were `<live page>-<number>`. Links in page copy were rendered with
 * `key={`${href}-${match.index}`}`; React writes element keys into the RSC
 * payload, so the page HTML carried strings like "/contact-317" and Googlebot
 * crawled them as links. 4 came from copy links to slugs that never existed.
 * 3 were CSS files of old deployments and stay 404 on purpose.
 *
 * Every reported URL now 301s in one hop to a page that is in the sitemap, and
 * no link key starts with a path any more.
 */
const ROOT = join(__dirname, "..", "..");
const redirects = gsc404.redirects as { from: string; to: string; cause: string }[];

type Redirect = { source: string; destination: string; statusCode?: number; permanent?: boolean };

describe("Search Console 404 redirects", () => {
  it("covers the 122 page URLs from the report, once each", () => {
    expect(redirects).toHaveLength(122);
    expect(new Set(redirects.map((r) => r.from)).size).toBe(122);
    expect(redirects.filter((r) => r.cause === "link-key")).toHaveLength(118);
  });

  it("sends every URL straight to a page in the sitemap", async () => {
    const live = new Set(
      (await sitemap()).map((entry) => new URL(entry.url).pathname.replace(/\/$/, "") || "/"),
    );
    const missing = redirects.filter((r) => !live.has(r.to)).map((r) => `${r.from} -> ${r.to}`);
    expect(missing).toEqual([]);
  });

  it("is served as 301 with no chain and no clash", async () => {
    const all = (await nextConfig.redirects!()) as Redirect[];
    const sources = new Map<string, number>();
    for (const r of all) sources.set(r.source, (sources.get(r.source) ?? 0) + 1);
    for (const r of redirects) {
      expect(sources.get(r.from), r.from).toBe(1);
      expect(sources.has(r.to), `${r.to} is itself redirected`).toBe(false);
      const rule = all.find((x) => x.source === r.from)!;
      expect(rule.destination).toBe(r.to);
      expect(rule.statusCode).toBe(301);
    }
  });
});

describe("link keys never look like URLs", () => {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (name === "node_modules" || name === "__tests__") continue;
      if (statSync(path).isDirectory()) walk(path);
      else if (/\.tsx?$/.test(name)) files.push(path);
    }
  };
  walk(join(ROOT, "components"));
  walk(join(ROOT, "app"));

  it("no element key starts with an href", () => {
    const offenders = files.flatMap((file) =>
      [...readFileSync(file, "utf8").matchAll(/key=\{`\$\{[\w.]*(?:href|path|url)\}[^`]*`\}/gi)].map(
        (m) => `${file.replace(ROOT, "")}: ${m[0]}`,
      ),
    );
    expect(offenders).toEqual([]);
  });
});
