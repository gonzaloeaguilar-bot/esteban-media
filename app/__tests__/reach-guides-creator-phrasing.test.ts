import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// 2026-12-14 influencer reverse funnel: before looking for an editor, creators
// type about views, not editing. Google autocomplete: "why are my reels not
// getting views", "por que mis reels no tienen alcance"; YouTube Help threads:
// "stopped getting views on YouTube shorts", "Mis Shorts Están Recibiendo CERO
// Views". The platform reach guides now carry those words in their titles.
const en = readFileSync("lib/platform-hub.ts", "utf8");
const es = readFileSync("lib/platform-hub-es.ts", "utf8");

describe("reach guides use the creator's own question", () => {
  it("titles the English Reels and Shorts guides with the question creators type", () => {
    expect(en).toContain('metadataTitle: "Why Are My Reels Not Getting Views?"');
    expect(en).toContain('metadataTitle: "Why Are My Shorts Not Getting Views?"');
  });

  it("titles the Spanish twins the same way", () => {
    expect(es).toContain('metadataTitle: "¿Por Qué Mis Reels No Tienen Alcance?"');
    expect(es).toContain('metadataTitle: "¿Por Qué Mis Shorts No Tienen Vistas?"');
  });
});
