#!/usr/bin/env node
/**
 * Page-height gate: the five money pages must stay within 11.5 phone screens.
 *
 * Why (art direction pass 5, 2026-12-14): pass 4 brought /, /es and /pricing
 * under 12 screens of 844px with no margin at all (/es was 35px under), so the
 * next added sentence would have quietly undone it. This measures the BUILT
 * page in a real browser, the way a visitor gets it: 390x844, every <details>
 * closed as served, after one scroll through the page so lazy and
 * reveal-on-scroll content has laid out. Limit: 11.5 x 844 = 9,706px.
 *
 * Usage:
 *   node scripts/page-height-gate.mjs                 # starts `next start` on the build in .next
 *   PAGE_HEIGHT_BASE_URL=http://localhost:3000 node scripts/page-height-gate.mjs
 *   node scripts/page-height-gate.mjs --self-test     # proves the gate can fail
 *
 * Browser: CHROME_EXECUTABLE, else Google Chrome, else Playwright's cached
 * headless shell. No browser found = exit 2 (a gate that cannot run must not
 * read as a pass). $0, no LLM.
 */
import { spawn } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium } from "playwright-core";

export const VIEWPORT = { width: 390, height: 844 };
export const MAX_SCREENS = 11.5;
export const MAX_HEIGHT = Math.floor(MAX_SCREENS * VIEWPORT.height); // 9706
export const ROUTES = ["/", "/es", "/pricing", "/es/contenido-instantaneo-para-eventos", "/services/reels-editor-fort-lauderdale"];

function findBrowser() {
  const candidates = [
    process.env.CHROME_EXECUTABLE,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  const cache = path.join(os.homedir(), "Library/Caches/ms-playwright");
  const linuxCache = path.join(os.homedir(), ".cache/ms-playwright");
  for (const dir of [cache, linuxCache]) {
    if (!existsSync(dir)) continue;
    for (const d of readdirSync(dir).filter((x) => x.startsWith("chromium_headless_shell")).sort().reverse()) {
      candidates.push(
        `${dir}/${d}/chrome-headless-shell-mac-arm64/chrome-headless-shell`,
        `${dir}/${d}/chrome-headless-shell-linux64/chrome-headless-shell`,
      );
    }
  }
  return candidates.find((c) => existsSync(c));
}

async function waitFor(url, ms = 60_000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`server did not answer at ${url} within ${ms}ms`);
}

/** Height of one page as served, folds closed, after one scroll pass. */
export async function measure(page, url) {
  await page.goto(url, { waitUntil: "load", timeout: 60_000 });
  await page.evaluate(() => document.fonts?.ready);
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= H; y += 600) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(60);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  return page.evaluate(() => ({
    height: document.documentElement.scrollHeight,
    openDetails: document.querySelectorAll("details[open]").length,
  }));
}

async function main() {
  const selfTest = process.argv.includes("--self-test");
  const executablePath = findBrowser();
  if (!executablePath) {
    console.error("page-height-gate: no Chrome/Chromium found (set CHROME_EXECUTABLE). Refusing to pass blind.");
    process.exit(2);
  }

  let server;
  let base = process.env.PAGE_HEIGHT_BASE_URL;
  if (!base) {
    if (!existsSync(".next/BUILD_ID")) {
      console.error("page-height-gate: no production build in .next (run `pnpm build` first).");
      process.exit(2);
    }
    const port = String(process.env.PAGE_HEIGHT_PORT || 3217);
    server = spawn("pnpm", ["exec", "next", "start", "-p", port], { stdio: "ignore", detached: true });
    base = `http://localhost:${port}`;
    await waitFor(`${base}/`);
  }

  const browser = await chromium.launch({ executablePath });
  const context = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  let failed = 0;
  try {
    if (selfTest) {
      // Negative control: a page that is clearly too tall must fail.
      await page.setContent(`<div style="height:${MAX_HEIGHT + 500}px"></div>`);
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      if (h <= MAX_HEIGHT) throw new Error(`self-test: ${h}px did not exceed ${MAX_HEIGHT}px`);
      console.log(`self-test ok: a ${h}px page is over the ${MAX_HEIGHT}px limit and would fail`);
    }
    for (const route of ROUTES) {
      const { height, openDetails } = await measure(page, base + route);
      const screens = (height / VIEWPORT.height).toFixed(2);
      const ok = height <= MAX_HEIGHT;
      if (!ok) failed++;
      console.log(`${ok ? "PASS" : "FAIL"} ${route.padEnd(42)} ${String(height).padStart(6)}px  ${screens} screens  (limit ${MAX_HEIGHT}px = ${MAX_SCREENS})${openDetails ? `  [${openDetails} details open as served]` : ""}`);
    }
  } finally {
    await browser.close();
    if (server) {
      try {
        process.kill(-server.pid);
      } catch {
        // already gone
      }
    }
  }
  if (failed) {
    console.error(`page-height-gate: ${failed} page(s) over ${MAX_SCREENS} phone screens at 390x844.`);
    process.exit(1);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
