import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

import { SUBQUESTIONS, SOURCES } from "@/lib/geo-subquestions";

const words = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;

describe("geo sub-question sections", () => {
  for (const [page, entry] of Object.entries(SUBQUESTIONS)) {
    it(`${page}: Spanish twin has the same ids as English`, () => {
      expect(entry.es.map((q) => q.id)).toEqual(entry.en.map((q) => q.id));
    });
    for (const locale of ["en", "es"] as const) {
      for (const q of entry[locale]) {
        it(`${page}/${locale}/${q.id}: 100-180 words, question H2, brand-safe`, () => {
          const n = words(q.answer);
          expect(n).toBeGreaterThanOrEqual(100);
          expect(n).toBeLessThanOrEqual(180);
          expect(q.question).toMatch(/[?]$/);
          expect(q.answer).not.toMatch(/one-person|freelancer|single-operator/i);
          if (locale === "en") expect(q.answer).not.toMatch(/\bsolo\b/i);
          expect(q.answer).not.toMatch(/portugu/i);
          if (/drone|dron\b/i.test(q.answer)) {
            expect(q.answer).toMatch(/FAA Part 107/);
          }
        });
      }
    }
  }

  it("every linked source is recorded in docs/geo-sources-2026-12-08.md", () => {
    const doc = fs.readFileSync(path.join(process.cwd(), "docs/geo-sources-2026-12-08.md"), "utf8");
    for (const s of Object.values(SOURCES)) expect(doc).toContain(s.href);
  });
});
