#!/usr/bin/env node
// Page freeze until 2027-01-11 (asked by Gonzalo, 2026-12-15: "tu haz los 4").
//
// WHY: PRs 1013-1046 (Dec 12-14) changed titles and copy on ~40 pages. Google
// needs weeks to re-crawl and re-rank them, and the measurement checks are set
// for Dec 28 and Jan 11. If those pages keep changing, nobody can tell which
// change moved the numbers. The reels editor Fort Lauderdale page alone was
// retitled on Oct 28, Nov 30, Dec 7 (twice) and Dec 14.
//
// config/page-freeze.json stores the sha256 of each frozen page file. The test
// app/__tests__/page-freeze.test.ts fails while the freeze is on if a frozen
// file changes. A real fix (a broken link, a wrong price, content Esteban sent)
// is allowed: release the file with a reason, which re-records the hash and
// keeps the reason in the log so the Jan 11 read knows what moved.
//
//   node scripts/page-freeze.mjs status
//   node scripts/page-freeze.mjs release "app/(english)/about/page.tsx" "Esteban sent his founder story"

import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
export const FREEZE_PATH = join(ROOT, "config/page-freeze.json");

export async function sha256File(relativePath) {
  return createHash("sha256").update(await readFile(join(ROOT, relativePath))).digest("hex");
}

export function todayInMiami(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(now);
}

export function freezeActive(freeze, now = new Date()) {
  return todayInMiami(now) < freeze.until;
}

export async function loadFreeze() {
  return JSON.parse(await readFile(FREEZE_PATH, "utf8"));
}

export async function changedPages(freeze) {
  const changed = [];
  for (const [file, hash] of Object.entries(freeze.pages)) {
    let current;
    try {
      current = await sha256File(file);
    } catch {
      current = "missing";
    }
    if (current !== hash) changed.push(file);
  }
  return changed;
}

async function main() {
  const [mode = "status", file, ...reasonParts] = process.argv.slice(2);
  const freeze = await loadFreeze();
  if (mode === "status") {
    console.log(JSON.stringify({ active: freezeActive(freeze), until: freeze.until, frozen: Object.keys(freeze.pages).length, changed: await changedPages(freeze) }, null, 2));
    return;
  }
  if (mode === "release") {
    const reason = reasonParts.join(" ").trim();
    if (!file || !(file in freeze.pages)) throw new Error("Give a frozen file path exactly as listed in config/page-freeze.json");
    if (reason.length < 10) throw new Error("Give a reason (why this page has to change before the freeze ends)");
    freeze.pages[file] = await sha256File(file);
    freeze.releases.push({ date: todayInMiami(), file, reason });
    await writeFile(FREEZE_PATH, `${JSON.stringify(freeze, null, 2)}\n`);
    console.log(`Released ${file}: ${reason}`);
    return;
  }
  throw new Error(`Unknown mode ${mode}; use status or release`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((error) => {
    console.error(String(error?.message || error));
    process.exit(1);
  });
}
