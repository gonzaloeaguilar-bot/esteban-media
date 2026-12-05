import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { getSpanishNichePage } from "@/lib/spanish-site";

/**
 * GSC 2026-11-03..12-01: the near-win Fort Lauderdale editor queries.
 * Owners: reel / short-form queries -> /services/reels-editor-fort-lauderdale;
 * Spanish "editor de reels|video fort lauderdale" -> /es/editor-de-reels-fort-lauderdale.
 */
const src = (p: string) => readFileSync(resolve(process.cwd(), p), "utf8");
const words = (t: string) => t.trim().split(/\s+/).length;

describe("Fort Lauderdale editor query owners", () => {
  it("English owner carries the exact phrases in H1 and a 100-180 word answer block", () => {
    const page = src("app/(english)/services/reels-editor-fort-lauderdale/page.tsx");
    expect(page).toMatch(/title: "Reel editor and short-form video editor in Fort Lauderdale/);
    const m = page.match(/question: "Who is a reel editor and short-form video editor in Fort Lauderdale\?",\s*body:\s*`([^`]+)`/);
    expect(m).not.toBeNull();
    // strip template expressions to a short placeholder (price, count, rating)
    const plain = m![1].replace(/\$\{[^}]+\}/g, "X");
    expect(words(plain)).toBeGreaterThanOrEqual(100);
    expect(words(plain)).toBeLessThanOrEqual(180);
  });

  it("Spanish owner answers 'editor de video fort lauderdale' with a 100-180 word block", () => {
    const owner = getSpanishNichePage("editor-de-reels-fort-lauderdale");
    expect(owner).toBeDefined();
    expect(owner!.metadataTitle).toContain("Editor de Reels en Fort Lauderdale");
    expect(owner!.description).toContain("Edición de video");
    const section = owner!.sections?.find((s) => /editor de video en Fort Lauderdale\?$/.test(s.heading));
    expect(section).toBeDefined();
    const text = section!.paragraphs.join(" ");
    expect(text).toContain("editor de video en Fort Lauderdale");
    expect(words(text)).toBeGreaterThanOrEqual(100);
    expect(words(text)).toBeLessThanOrEqual(180);
    expect(text).not.toMatch(/one-person|freelanc|una sola persona|solo operador/i);
  });

  it("links to the owners from /services and /es/servicios", () => {
    const en = src("app/(english)/services/page.tsx");
    expect(en).toContain('href: "/services/reels-editor-fort-lauderdale"');
    expect(en).toContain("Short-form video editor in Fort Lauderdale");
    const es = src("app/(spanish)/es/servicios/page.tsx");
    expect(es).toContain('href="/es/editor-de-reels-fort-lauderdale"');
    expect(es).toContain("editor de video y de Reels en Fort Lauderdale");
  });
});
