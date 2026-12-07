import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import { LATAM_US_ENTRY_ES as c, LATAM_US_ENTRY_PATH } from "@/lib/latam-us-entry-content";
import {
  ARRANQUE_WEEKLY_OPTIONS,
  RAW_FILMING_RATES,
  SHORT_FORM,
  usd,
} from "@/lib/pricing";

/**
 * Spanish page for Latin American brands entering the US (2026-12-07).
 * Guards: numbers come from lib/pricing.ts, claim-restriction wording stays
 * out, sections are citable-sized, the page is wired into the sitemap and
 * linked from its neighbours.
 */
const words = (t: string) => t.split(/\s+/).filter(Boolean).length;
const [w1, w2, w3] = ARRANQUE_WEEKLY_OPTIONS;
const ALLOWED = [
  RAW_FILMING_RATES.halfDay,
  RAW_FILMING_RATES.fullDay,
  SHORT_FORM.perVideoFrom,
  w1.pricePerWeek,
  w2.pricePerWeek,
  w3.pricePerWeek,
].map(usd);

const text = [
  c.metaTitle, c.metaDescription, c.h1, c.lead, c.question, c.answer, c.proofText,
  ...c.needs.flatMap((n) => [n.title, n.detail]),
  ...c.plans.flatMap((p) => [p.label, p.price, p.detail]),
  ...c.sections.flatMap((s) => [s.question, ...s.paragraphs]),
  ...c.deepDive.flatMap((d) => [d.heading, ...d.paragraphs]),
  ...c.faqs.flatMap((f) => [f.question, f.answer]),
  ...c.related.flatMap((r) => [r.title, r.detail]),
].join("\n");

describe("LatAm brands entering the US page", () => {
  it("answer and sections are 100-180 words under question headings", () => {
    expect(words(c.answer)).toBeGreaterThanOrEqual(100);
    expect(words(c.answer)).toBeLessThanOrEqual(180);
    expect(c.question.endsWith("?")).toBe(true);
    for (const s of c.sections) {
      expect(s.question.endsWith("?")).toBe(true);
      expect(words(s.paragraphs.join(" ")), s.id).toBeGreaterThanOrEqual(100);
      expect(words(s.paragraphs.join(" ")), s.id).toBeLessThanOrEqual(180);
    }
  });

  it("first screen carries the price anchor and WhatsApp start", () => {
    expect(c.lead).toContain(usd(RAW_FILMING_RATES.halfDay));
    expect(c.lead).toContain("WhatsApp");
  });

  it("every price is a published figure from lib/pricing.ts", () => {
    for (const m of text.match(/\$\d+(?:,\d{3})*/g) ?? []) expect(ALLOWED, m).toContain(m);
    const src = readFileSync(join(process.cwd(), "lib/latam-us-entry-content.ts"), "utf8");
    expect(src.replace(/^\s*\*.*$/gm, "").replace(/\/\/.*$/gm, "")).not.toMatch(/\$\d/);
  });

  it("keeps claim-restriction wording out", () => {
    expect(text).not.toMatch(/freelance|unipersonal|one-person|Gonzalo|trabajador independiente/i);
    expect(text).not.toMatch(/Esteban (vuela|voló|pilotea|es piloto)/i);
    expect(text).not.toMatch(/garantiz|reseñ|opiniones de clientes/i);
    expect(text).not.toMatch(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u);
    expect(c.faqs.find((f) => /dron/i.test(f.question))?.answer).toMatch(
      /piloto aliado con licencia FAA Part 107/,
    );
  });

  it("is in the sitemap and every related link resolves", () => {
    const live = new Set(sitemap().map((e) => new URL(e.url).pathname));
    expect(live.has(LATAM_US_ENTRY_PATH)).toBe(true);
    for (const h of [c.proofHref, ...c.related.map((r) => r.href)]) expect(live.has(h), h).toBe(true);
  });

  it("is linked from the trade-show page, the Colombia editing page and the areas hub", () => {
    const site = readFileSync(join(process.cwd(), "lib/spanish-site.ts"), "utf8");
    const areas = readFileSync(join(process.cwd(), "app/(spanish)/es/areas/page.tsx"), "utf8");
    expect(site.split(`](${LATAM_US_ENTRY_PATH})`).length - 1).toBeGreaterThanOrEqual(2);
    expect(areas).toContain(LATAM_US_ENTRY_PATH);
    for (const back of ["/es/videografo-para-ferias-comerciales-fort-lauderdale", "/es/edicion-de-video-remota-colombia"]) {
      expect(c.related.some((r) => r.href === back), back).toBe(true);
    }
  });
});
