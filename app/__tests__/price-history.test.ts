import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import * as pricing from "@/lib/pricing";
import {
  HISTORY_MD_MARKER,
  diffSnapshots,
  flattenPrices,
  historyEntryMd,
  parseHistoryCsv,
  replayHistory,
  serializeHistoryCsv,
  snapshotAsText,
} from "@/lib/price-history";

// Price history for Esteban (Gonzalo, 2026-12-14): every price or product
// change in lib/pricing.ts is written down with what it was, what it is, when
// and why, in docs/historial-de-precios.csv + docs/historial-de-precios.md.
//
// Replaying the CSV from an empty start must give exactly the figures in
// lib/pricing.ts today. When you change a price, run
//   PRECIO_MOTIVO="why, one sentence" PRECIO_PR=1234 pnpm precios:registrar
// which appends the rows and a dated entry at the top of the .md. Never edit
// an old row: history is append-only.

const root = join(__dirname, "..", "..");
const CSV = join(root, "docs", "historial-de-precios.csv");
const MD = join(root, "docs", "historial-de-precios.md");
const UPDATE = process.env.PRICE_HISTORY_UPDATE === "1";
const PR_URL_BASE = "https://github.com/gonzaloeaguilar-bot/esteban-media/pull/";

function todayNewYork(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
}

const current = flattenPrices(pricing as unknown as Record<string, unknown>);

describe("price history (docs/historial-de-precios)", () => {
  if (UPDATE) {
    it("appends the missing rows and a dated entry", () => {
      const motivo = (process.env.PRECIO_MOTIVO ?? "").trim();
      const pr = (process.env.PRECIO_PR ?? "").replace(/^#/, "").trim();
      const rows = parseHistoryCsv(readFileSync(CSV, "utf8"));
      const replayed = replayHistory(rows);
      const added = diffSnapshots(replayed, current, { fecha: todayNewYork(), pr, commit: "", motivo });
      if (added.length === 0) {
        console.log("precios:registrar: no price changed, nothing to write");
        return;
      }
      if (!motivo) {
        throw new Error(
          `precios:registrar: ${added.length} price fields changed. Set PRECIO_MOTIVO="why it changed" (one sentence, from the owner's decision).`,
        );
      }
      expect(pr === "" || /^\d+$/.test(pr), "PRECIO_PR must be a PR number").toBe(true);
      writeFileSync(CSV, serializeHistoryCsv([...rows, ...added]));
      const md = readFileSync(MD, "utf8");
      if (!md.includes(HISTORY_MD_MARKER)) throw new Error("historial-de-precios.md lost its marker line");
      writeFileSync(MD, md.replace(HISTORY_MD_MARKER, `${HISTORY_MD_MARKER}\n\n${historyEntryMd(added, PR_URL_BASE).trimEnd()}`));
      console.log(`precios:registrar: ${added.length} rows added`);
    });
    return;
  }

  const rows = parseHistoryCsv(readFileSync(CSV, "utf8"));
  const md = readFileSync(MD, "utf8");

  it("replaying the CSV gives exactly the prices in lib/pricing.ts", () => {
    const replayed = replayHistory(rows);
    const missing = diffSnapshots(replayed, current, { fecha: "", pr: "", commit: "", motivo: "" }).map(
      (r) => `${r.campo}: ${r.anterior || "(none)"} -> ${r.nuevo || "(removed)"}`,
    );
    expect(
      missing,
      `lib/pricing.ts changed without a price-history entry. Run: PRECIO_MOTIVO="why" PRECIO_PR=<n> pnpm precios:registrar`,
    ).toEqual([]);
    expect(replayed).toEqual(snapshotAsText(current));
  });

  it("every row has a date, a known kind and a reason", () => {
    for (const row of rows) {
      expect(row.fecha, row.campo).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(["agregado", "cambiado", "quitado"], row.campo).toContain(row.tipo);
      expect(["USD", "condicion", "texto"], row.campo).toContain(row.unidad);
      expect(row.motivo.trim().length, `${row.fecha} ${row.campo}: motivo is empty`).toBeGreaterThan(0);
      expect(row.pr, row.campo).toMatch(/^\d*$/);
    }
  });

  it("history is in date order (append-only)", () => {
    const dates = rows.map((r) => r.fecha);
    expect(dates).toEqual([...dates].sort());
  });

  it("the .md has an entry for every change in the CSV", () => {
    expect(md).toContain(HISTORY_MD_MARKER);
    for (const pr of new Set(rows.map((r) => r.pr).filter(Boolean))) {
      expect(md, `historial-de-precios.md has no entry for #${pr}`).toContain(`[#${pr}](`);
    }
    for (const motivo of new Set(rows.filter((r) => !r.pr).map((r) => r.motivo))) {
      expect(md, "historial-de-precios.md has no entry for a change without PR").toContain(motivo);
    }
  });
});
