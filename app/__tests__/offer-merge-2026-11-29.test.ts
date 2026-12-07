import { describe, expect, it } from "vitest";

import nextConfig from "../../next.config";
import sitemap from "../sitemap";
import { MERGE_DECISIONS, isMergedPath, resolveMergedPath } from "@/lib/consolidation";

/**
 * 2026-11-29 offer merge, ordered by Gonzalo ("Direct do it"). Both halves of
 * two language pairs had 0 GSC impressions/clicks, 0 GA4 sessions and 0
 * contact/lead events 2026-08-29..2026-11-27, were indexed and older than 35
 * days, so they 301 to the closest same-intent page that earns. Evidence:
 * config/cohort-consolidation.json#prune20261129 and the vault page
 * client-esteban-media/wiki/esteban-60-gaps-from-data-2026-11-29.md.
 *
 * Negative control: drop any of these rows from
 * config/cohort-consolidation.json#merges and this file goes red.
 */
const MERGES: Record<string, string> = {
  "/services/growth-funnel-audit": "/services/landing-page-design",
  "/es/auditoria-de-funnel-y-datos": "/es/landing-page-para-negocios",
  "/services/custom-operations-automation": "/services/ai-lead-capture-automation",
  "/es/automatizacion-de-operaciones": "/es/captura-y-automatizacion-de-clientes-con-ia",
};

describe("offer merge 2026-11-29", () => {
  it("records each merge to its same-language target", () => {
    for (const [from, to] of Object.entries(MERGES)) {
      expect(isMergedPath(from), from).toBe(true);
      expect(resolveMergedPath(from), from).toBe(to);
      expect(from.startsWith("/es/"), from).toBe(to.startsWith("/es/"));
      expect(MERGE_DECISIONS.find((m) => m.from === from)?.reason ?? "", from).toMatch(/0 Google impressions/);
    }
  });

  it("serves each merge as a 301 and never chains into another merge", async () => {
    const redirects = await nextConfig.redirects!();
    for (const [from, to] of Object.entries(MERGES)) {
      const rule = redirects.find((r) => r.source === from);
      expect(rule, from).toBeDefined();
      expect(rule?.destination, from).toBe(to);
      expect((rule as { statusCode?: number })?.statusCode, from).toBe(301);
      expect(isMergedPath(to), to).toBe(false);
    }
  });

  it("drops the sources from the sitemap and keeps the targets", () => {
    const paths = new Set(sitemap().map((entry) => new URL(entry.url).pathname));
    for (const [from, to] of Object.entries(MERGES)) {
      expect(paths.has(from), from).toBe(false);
      expect(paths.has(to), to).toBe(true);
    }
  });
});
