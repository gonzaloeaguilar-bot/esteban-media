#!/usr/bin/env node
// Publish the Mac's latest Search Console snapshot to Supabase so routines
// that run in the cloud can read it.
//
// WHY (2026-12-15): scripts/esteban-seo-measurement-report.mjs already pulls
// Search Console every morning on the Mac and writes
// ~/.local/state/esteban-media-seo-measurement/latest.json, but nothing outside
// the Mac can read that file. The weekly report to Esteban runs in the cloud,
// so it kept repeating the last hand-pulled numbers (Dec 13). This script reads
// latest.json, reduces it to totals + top 25 queries/pages, and upserts one row
// into public.esteban_search_metrics (migrations/20261215_esteban_search_metrics.sql).
//
// Usage:
//   node scripts/esteban-metrics-publish.mjs dry-run   # default: print the row, send nothing
//   node scripts/esteban-metrics-publish.mjs run       # upsert into Supabase
//
// Needs SUPABASE_URL and SUPABASE_SERVICE_KEY (same names the site uses). When
// they are not in the environment, they are read from .env.local in the working
// directory. Nothing secret is ever printed.

import { readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export const DEFAULT_STATE_PATH = join(homedir(), ".local/state/esteban-media-seo-measurement/latest.json");
export const TOP_N = 25;
const BRAND_PATTERNS = [/esteban\s*moreno/i, /estebanmorenomedia/i];

export function isBranded(query) {
  return BRAND_PATTERNS.some((pattern) => pattern.test(String(query || "")));
}

function sum(rows, key) {
  return rows.reduce((total, row) => total + (Number(row[key]) || 0), 0);
}

function round(value, digits) {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

function top(rows, n = TOP_N) {
  return [...rows]
    .sort((a, b) => b.impressions - a.impressions || b.clicks - a.clicks)
    .slice(0, n)
    .map((row) => ({
      term: String(row.keys?.[0] ?? ""),
      clicks: Number(row.clicks) || 0,
      impressions: Number(row.impressions) || 0,
      position: round(Number(row.position) || 0, 1),
    }));
}

/**
 * Reduce a seo-measurement snapshot to one table row. Totals come from the
 * page rows: Google hides many low-volume queries, so query rows undercount
 * clicks, while page rows add up close to the property total.
 */
export function summarizeSnapshot(snapshot) {
  if (!snapshot || snapshot.schema !== "esteban-media.seo-measurement.v1") {
    throw new Error("Not an esteban-media.seo-measurement.v1 snapshot");
  }
  const pages = snapshot.rows?.page ?? [];
  const queries = snapshot.rows?.query ?? [];
  const clicks = sum(pages, "clicks");
  const impressions = sum(pages, "impressions");
  const weightedPosition = pages.reduce((total, row) => total + (Number(row.position) || 0) * (Number(row.impressions) || 0), 0);
  const branded = queries.filter((row) => isBranded(row.keys?.[0]));
  const nonBranded = queries.filter((row) => !isBranded(row.keys?.[0]));
  return {
    run_date: snapshot.runDate,
    window_start: snapshot.window.startDate,
    window_end: snapshot.window.endDate,
    window_days: snapshot.window.days,
    clicks,
    impressions,
    ctr: impressions ? round(clicks / impressions, 6) : null,
    avg_position: impressions ? round(weightedPosition / impressions, 2) : null,
    branded_clicks: sum(branded, "clicks"),
    nonbranded_clicks: sum(nonBranded, "clicks"),
    nonbranded_impressions: sum(nonBranded, "impressions"),
    query_count: queries.length,
    page_count: pages.length,
    top_queries: top(queries),
    top_pages: top(pages),
    source: "search-console-final",
    generated_at: snapshot.generatedAt,
  };
}

export function parseDotEnv(text) {
  const values = {};
  for (const line of String(text).split(/\r?\n/)) {
    const match = line.match(/^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    values[match[1]] = match[2].replace(/^(['"])(.*)\1$/, "$2");
  }
  return values;
}

async function supabaseConfig(env, cwd) {
  let url = env.SUPABASE_URL;
  let key = env.SUPABASE_SERVICE_KEY;
  if (!url || !key) {
    try {
      const local = parseDotEnv(await readFile(join(cwd, ".env.local"), "utf8"));
      url ||= local.SUPABASE_URL;
      key ||= local.SUPABASE_SERVICE_KEY;
    } catch {
      // fall through to the error below
    }
  }
  if (!url || !key) throw new Error("SUPABASE_URL and SUPABASE_SERVICE_KEY are required (env or .env.local)");
  return { url: url.trim().replace(/\/+$/, ""), key: key.trim() };
}

export async function publish(row, { env = process.env, cwd = process.cwd(), fetchImpl = fetch } = {}) {
  const { url, key } = await supabaseConfig(env, cwd);
  const response = await fetchImpl(`${url}/rest/v1/esteban_search_metrics?on_conflict=run_date,window_days`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=minimal",
    },
    body: JSON.stringify(row),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Supabase upsert failed with HTTP ${response.status}`);
  return { status: "PUBLISHED", run_date: row.run_date, window_days: row.window_days };
}

async function main() {
  const mode = process.argv[2] || "dry-run";
  const statePath = process.env.ESTEBAN_MEDIA_SEO_MEASUREMENT_LATEST || DEFAULT_STATE_PATH;
  const row = summarizeSnapshot(JSON.parse(await readFile(statePath, "utf8")));
  if (mode === "dry-run") {
    console.log(JSON.stringify({ status: "DRY_RUN", row }, null, 2));
    return;
  }
  if (mode !== "run") throw new Error(`Unknown mode ${mode}; use dry-run or run`);
  console.log(JSON.stringify(await publish(row), null, 2));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((error) => {
    console.error(String(error?.message || error));
    process.exit(1);
  });
}
