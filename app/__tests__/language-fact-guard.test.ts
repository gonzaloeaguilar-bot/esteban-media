import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Owner-confirmed 2026-11-29: Esteban is bilingual, native Spanish and fluent
// English. #875 replaced "intermediate English" in 48 files but missed 7; on
// 2026-11-29 Perplexity still told a Miami buyer he "has only intermediate
// English" and ranked another editor first for the bilingual question.
const ROOTS = ["app", "lib", "components", "public"];
const BANNED = /intermediate English|English (?:is |at an )?intermediate|inglés (?:es )?intermedio|nivel intermedio de inglés|inglés a nivel intermedio|with intermediate\s+English/i;

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (name === "__tests__" || name === "node_modules" || name.startsWith(".")) return [];
    return statSync(p).isDirectory() ? files(p) : /\.(tsx?|mdx?|txt|json)$/.test(name) ? [p] : [];
  });
}

describe("language fact guard", () => {
  it("never describes Esteban's English as intermediate in public copy", () => {
    const offenders = ROOTS.flatMap((r) => files(join(process.cwd(), r))).filter((f) =>
      BANNED.test(readFileSync(f, "utf8").replace(/&apos;/g, "'")),
    );
    expect(offenders).toEqual([]);
  });
});
