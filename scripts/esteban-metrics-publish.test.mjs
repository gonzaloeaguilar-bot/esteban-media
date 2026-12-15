import { describe, expect, it, vi } from "vitest";
import { isBranded, parseDotEnv, publish, summarizeSnapshot, TOP_N } from "./esteban-metrics-publish.mjs";

const snapshot = {
  schema: "esteban-media.seo-measurement.v1",
  runDate: "2026-12-15",
  generatedAt: "2026-12-15T13:15:00.000Z",
  window: { startDate: "2026-11-15", endDate: "2026-12-12", days: 28 },
  rows: {
    query: [
      { keys: ["esteban moreno media"], clicks: 5, impressions: 19, ctr: 0.26, position: 2.2 },
      { keys: ["editor de reels fort lauderdale"], clicks: 0, impressions: 60, ctr: 0, position: 17.3 },
      { keys: ["reel editor miami"], clicks: 1, impressions: 20, ctr: 0.05, position: 20 },
    ],
    page: [
      { keys: ["https://estebanmorenomedia.com/"], clicks: 10, impressions: 300, ctr: 0.033, position: 5 },
      { keys: ["https://estebanmorenomedia.com/about"], clicks: 4, impressions: 100, ctr: 0.04, position: 9 },
    ],
  },
};

describe("esteban-metrics-publish", () => {
  it("tells branded searches from the rest", () => {
    expect(isBranded("Esteban Moreno Media fort lauderdale")).toBe(true);
    expect(isBranded("estebanmorenomedia.com")).toBe(true);
    expect(isBranded("reel editor miami")).toBe(false);
  });

  it("reduces a snapshot to totals from pages and a branded split from queries", () => {
    const row = summarizeSnapshot(snapshot);
    expect(row).toMatchObject({
      run_date: "2026-12-15",
      window_start: "2026-11-15",
      window_end: "2026-12-12",
      window_days: 28,
      clicks: 14,
      impressions: 400,
      ctr: 0.035,
      avg_position: 6,
      branded_clicks: 5,
      nonbranded_clicks: 1,
      nonbranded_impressions: 80,
      query_count: 3,
      page_count: 2,
    });
    expect(row.top_queries[0]).toEqual({ term: "editor de reels fort lauderdale", clicks: 0, impressions: 60, position: 17.3 });
    expect(row.top_queries.length).toBeLessThanOrEqual(TOP_N);
  });

  it("refuses anything that is not a seo-measurement snapshot", () => {
    expect(() => summarizeSnapshot({ schema: "other" })).toThrow();
  });

  it("reads Supabase settings from .env.local syntax", () => {
    expect(parseDotEnv('SUPABASE_URL="https://x.supabase.co"\nexport SUPABASE_SERVICE_KEY=abc\n# note')).toEqual({
      SUPABASE_URL: "https://x.supabase.co",
      SUPABASE_SERVICE_KEY: "abc",
    });
  });

  it("upserts on run_date + window_days and never sends the key in the body", async () => {
    const fetchImpl = vi.fn(async () => new Response(null, { status: 201 }));
    const row = summarizeSnapshot(snapshot);
    const result = await publish(row, {
      env: { SUPABASE_URL: "https://x.supabase.co/", SUPABASE_SERVICE_KEY: "secret" },
      fetchImpl,
    });
    expect(result.status).toBe("PUBLISHED");
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe("https://x.supabase.co/rest/v1/esteban_search_metrics?on_conflict=run_date,window_days");
    expect(init.headers.Prefer).toContain("merge-duplicates");
    expect(init.body).not.toContain("secret");
  });

  it("fails loudly when Supabase refuses the row", async () => {
    const fetchImpl = vi.fn(async () => new Response("no", { status: 401 }));
    await expect(publish(summarizeSnapshot(snapshot), {
      env: { SUPABASE_URL: "https://x.supabase.co", SUPABASE_SERVICE_KEY: "k" },
      fetchImpl,
    })).rejects.toThrow("HTTP 401");
  });
});
