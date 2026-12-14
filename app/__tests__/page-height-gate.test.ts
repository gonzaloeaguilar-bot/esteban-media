import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Art pass 5 (2026-12-14): the five money pages are held to 11.5 phone screens
// at 390x844. The browser measurement lives in scripts/page-height-gate.mjs
// (run against the build in CI); this keeps the gate wired and its limit honest.
const root = path.resolve(__dirname, "../..");

describe("page-height gate", () => {
  it("measures the five pages against 11.5 x 844px", async () => {
    const gate = await import("../../scripts/page-height-gate.mjs");
    expect(gate.VIEWPORT).toEqual({ width: 390, height: 844 });
    expect(gate.MAX_HEIGHT).toBe(9706);
    expect(gate.ROUTES).toEqual([
      "/",
      "/es",
      "/pricing",
      "/es/contenido-instantaneo-para-eventos",
      "/services/reels-editor-fort-lauderdale",
    ]);
  });

  it("runs in CI after the build, with its negative control", () => {
    const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
    expect(pkg.scripts["page-height:check"]).toContain("--self-test");
    const ci = readFileSync(path.join(root, ".github/workflows/ci.yml"), "utf8");
    const build = ci.indexOf("- run: pnpm build");
    const gate = ci.indexOf("- run: pnpm page-height:check");
    expect(build).toBeGreaterThan(-1);
    expect(gate).toBeGreaterThan(build);
  });
});
