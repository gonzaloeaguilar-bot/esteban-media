import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

import { describe, expect, it } from "vitest";

import { FILMING_RATES, PACKAGE_PRICES, SHORT_FORM, usd } from "@/lib/pricing";

/**
 * Published self-referential prices must match lib/pricing.ts.
 *
 * Why (2026-11-30): Perplexity told buyers that Esteban Moreno Media's own
 * pages "give conflicting entry prices for short-form editing: one page says
 * from $150 per video, another from $100". price-single-source.test.ts could
 * not catch it: "$150" sat in lib/guides.ts's market-figure allowlist, so a
 * market number and a claim about our own price looked the same. The same
 * sweep found ~40 sentences saying Local Presence ($1,600 a MONTH) cost
 * "$1,600 per production day", next to filming at $900 for a full day.
 *
 * This test reads the copy AFTER templates resolve: it imports every lib
 * module and walks the strings it exports, plus the client catalog HTML and
 * the filled llms.txt. A sentence that talks about us (names Esteban or one
 * of our packages) and states one of our prices must state the canonical one.
 * Market or competitor figures never trip it, because the rules only fire on
 * our own package or editing claims.
 */

const ROOT = process.cwd();

const fromAmount = (id: keyof typeof PACKAGE_PRICES): number => {
  const p = PACKAGE_PRICES[id];
  if (p.kind !== "from") throw new Error(`${id} has no published starting price`);
  return p.amount;
};

const PER_VIDEO = SHORT_FORM.perVideoFrom;
const GROWTH = fromAmount("crecimiento");
const LOCAL_PRESENCE = fromAmount("presencia-local");
const FILMING_DAY = new Set<number>([FILMING_RATES.halfDay, FILMING_RATES.fullDay]);

const money = (s: string): number => Number(s.replace(/,/g, ""));

const SELF = /Esteban|\b(Starter|Arranque|Local Presence|Presencia Local|Growth package|Crecimiento)\b/;
const EDITING = /\bedit|edición|editar|edita\b|\bReels?\b|short-form|video corto|Starter|Arranque/i;
// Per-video packages that are legitimately priced differently from editing
// one short video (AI-generated commercial, restaurant promo, product video,
// listing reel, real estate media). A per-video figure next to these words is
// a different package, not the editing entry price.
const OTHER_PER_VIDEO_PACKAGE =
  /\bAI\b|\bIA\b|commercial|comercial|promo|product|producto|listing|propiedad|property|real estate|inmobiliari|walkthrough|recorrido|semana|week/i;

const PER_VIDEO_CLAIM =
  /(?:from|starts? (?:from|at)|starting at|begins at|desde|empieza(?: en| desde)?|parte (?:desde|de)|cuesta|for|por)\s+\$(\d[\d,]*)\s+(?:per|por|a)\s+(?:video|reel|edit)\b/gi;
const PER_PRODUCTION_DAY = /\$(\d[\d,]*)\s+(?:per|a|por)\s+(?:production day|jornada de producción|día de producción)/gi;
const NEAR = 90; // chars between a package name and its price

export type Violation = { sentence: string; rule: string };

/** Pure checker, exported for the negative control below. */
export function findViolations(text: string): Violation[] {
  const out: Violation[] = [];
  const sentences = text.split(/(?<=[.!?])\s+|\n+/);
  for (const sentence of sentences) {
    if (!/\$\d/.test(sentence) || !SELF.test(sentence)) continue;

    for (const m of sentence.matchAll(PER_VIDEO_CLAIM)) {
      if (!EDITING.test(sentence) || OTHER_PER_VIDEO_PACKAGE.test(sentence)) continue;
      if (money(m[1]) !== PER_VIDEO) out.push({ sentence, rule: `editing per video must be ${usd(PER_VIDEO)}, found ${m[0]}` });
    }

    for (const m of sentence.matchAll(PER_PRODUCTION_DAY)) {
      if (!FILMING_DAY.has(money(m[1]))) {
        out.push({
          sentence,
          rule: `a production-day price must be the filming rate (${usd(FILMING_RATES.halfDay)} or ${usd(FILMING_RATES.fullDay)}), found ${m[0]}`,
        });
      }
    }

    const named: [RegExp, number, string][] = [
      [new RegExp(`(?:Local Presence|Presencia Local)[^$]{0,${NEAR}}\\$(\\d[\\d,]*)`, "g"), LOCAL_PRESENCE, "Local Presence"],
      [new RegExp(`(?:Growth|Crecimiento)\\b[^$]{0,${NEAR}}\\$(\\d[\\d,]*)`, "g"), GROWTH, "Growth"],
    ];
    for (const [re, expected, name] of named) {
      for (const m of sentence.matchAll(re)) {
        // Skip when another of our packages or the filming rate sits between
        // the name and the figure: the figure belongs to that other thing.
        const between = m[0];
        if (/Starter|Arranque|Growth|Crecimiento|Local Presence|Presencia Local|filming|grabación|Filming|Grabación/.test(between.slice(name.length + 2))) continue;
        if (money(m[1]) !== expected) out.push({ sentence, rule: `${name} must be ${usd(expected)}, found ${m[0]}` });
      }
    }
  }
  return out;
}

function collectStrings(value: unknown, out: string[], seen: WeakSet<object>, depth = 0): void {
  if (depth > 12) return;
  if (typeof value === "string") {
    if (/\$\d/.test(value)) out.push(value);
    return;
  }
  if (!value || typeof value !== "object") return;
  if (seen.has(value as object)) return;
  seen.add(value as object);
  for (const v of Array.isArray(value) ? value : Object.values(value as Record<string, unknown>)) {
    collectStrings(v, out, seen, depth + 1);
  }
}

function libModules(dir = join(ROOT, "lib"), out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name !== "__tests__" && name !== "node_modules") libModules(p, out);
    } else if (/\.ts$/.test(name) && !/\.(test|spec|d)\.ts$/.test(name)) out.push(p);
  }
  return out;
}

// Known conflicts that cannot be fixed in the same change, each with the
// reason. Every entry must still match a live sentence (no silent leftovers):
// delete it in the PR that fixes the copy.
const KNOWN_PENDING: { match: RegExp; reason: string }[] = [
  {
    match: /like Esteban Moreno Media offer focused vertical video editing from \$150 per video/,
    reason: "lib/guides.ts ~line 186 sits inside open PR #888's hunk; correct it to usd(SHORT_FORM.perVideoFrom) once #888 merges",
  },
];

// Modules that carry the self-referential price copy; each must import.
const REQUIRED = [
  "lib/guides.ts",
  "lib/guide-comparisons.ts",
  "lib/guide-hubs.ts",
  "lib/vertical-deep-dives.ts",
  "lib/service-deep-dive-content.ts",
  "lib/hospitality-deep-dive-content.ts",
  "lib/event-ai-pages-content.ts",
  "lib/spanish-site.ts",
];

describe("published self-referential prices match lib/pricing.ts", () => {
  it("negative control: the checker flags the conflicts AI engines quoted, and passes canonical and market copy", () => {
    const bad = [
      "Esteban Moreno Media publishes a clear entry tier from $150 per video for Starter short-form editing.",
      "Editar clips propios para redes sociales empieza desde $150 por video con Esteban Moreno Media.",
      "[Local Presence](/pricing/local-presence) starts from $1,600 per production day.",
      "[Presencia Local](/es/precios/presencia-local) parte de $1,600 por día de producción.",
      "Esteban films on location from $800 per production day.",
      "Esteban's Growth plan starts from $700 a month.",
    ];
    for (const s of bad) expect(findViolations(s), s).not.toEqual([]);

    const good = [
      `Esteban Moreno Media edits one Reel from ${usd(PER_VIDEO)} per video (Starter).`,
      `Con Esteban Moreno Media, editar un reel cuesta desde ${usd(PER_VIDEO)} por video.`,
      `[Local Presence](/pricing/local-presence) starts from ${usd(LOCAL_PRESENCE)} a month.`,
      `Filming with Esteban is ${usd(FILMING_RATES.fullDay)} per production day.`,
      "Local editors charge $300–$1,000 per video, while Fiverr gigs start at $10.",
      "Freelancers on Upwork charge $50 to $150 per hour.",
      "Esteban's AI-generated commercial is from $350 per video, no footage needed.",
    ];
    for (const s of good) expect(findViolations(s), s).toEqual([]);
  });

  it("every exported lib string, the catalog HTML and llms.txt state canonical prices", async () => {
    const strings: string[] = [];
    const failedImports: string[] = [];
    for (const file of libModules()) {
      const rel = relative(ROOT, file);
      try {
        const mod = await import(/* @vite-ignore */ file);
        collectStrings(mod, strings, new WeakSet());
      } catch (err) {
        failedImports.push(`${rel}: ${(err as Error).message.split("\n")[0]}`);
      }
    }
    const missing = REQUIRED.filter((r) => failedImports.some((f) => f.startsWith(`${r}:`)));
    expect(missing, `required copy modules failed to import:\n${failedImports.join("\n")}`).toEqual([]);

    // Guides keep their copy in a private array; render it through the getter.
    const { getGuides } = await import("@/lib/guides");
    collectStrings([getGuides("en"), getGuides("es")], strings, new WeakSet());

    const catalog = readFileSync(join(ROOT, "public/deliverables/esteban-moreno-media-catalogo-2026.html"), "utf8")
      .replace(/<(script|style)[\s\S]*?<\/\1>/g, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ");
    strings.push(catalog);

    const { fillPrices } = await import("@/lib/llms-txt");
    strings.push(fillPrices(readFileSync(join(ROOT, "lib/llms-base.txt"), "utf8")));

    expect(strings.length).toBeGreaterThan(200);

    const all = [...new Map(strings.flatMap(findViolations).map((v) => [v.sentence, v])).values()];
    const stale = KNOWN_PENDING.filter((k) => !all.some((v) => k.match.test(v.sentence)));
    expect(stale.map((k) => k.reason), "KNOWN_PENDING entries that no longer match; delete them").toEqual([]);
    const violations = all.filter((v) => !KNOWN_PENDING.some((k) => k.match.test(v.sentence)));
    expect(
      violations,
      "self-referential prices that disagree with lib/pricing.ts:\n" +
        violations.map((v) => `- ${v.rule}\n  ${v.sentence.slice(0, 240)}`).join("\n"),
    ).toEqual([]);
  });
});
