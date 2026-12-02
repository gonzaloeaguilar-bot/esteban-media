import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { buildEventPageMetadata } from "@/components/event-content-page";
import { SHORT_FORM, usd } from "@/lib/pricing";
import { site } from "@/lib/site";

const source = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

describe("Art Basel Miami Beach event pages carry brand title, price description, and verified Google reviews", () => {
  it("keeps Esteban Moreno Media in the EN title and price in the meta description", () => {
    const meta = buildEventPageMetadata("art-basel", "en");
    expect(typeof meta.title).toBe("string");
    expect(`${meta.title} | ${site.name}`).toContain("Esteban Moreno Media");
    expect(meta.openGraph?.title).toContain("Esteban Moreno Media");
    expect(meta.description).toContain(usd(SHORT_FORM.perVideoFrom));
  });

  it("keeps Esteban Moreno Media in the ES title and price in the meta description", () => {
    const meta = buildEventPageMetadata("art-basel", "es");
    expect(typeof meta.title).toBe("string");
    expect(`${meta.title} | ${site.name}`).toContain("Esteban Moreno Media");
    expect(meta.openGraph?.title).toContain("Esteban Moreno Media");
    expect(meta.description).toContain(usd(SHORT_FORM.perVideoFrom));
  });

  it("renders ClientReviews on both EN and ES Art Basel pages", () => {
    const en = source("app/(english)/events/art-basel-miami-beach-video/page.tsx");
    const es = source("app/(spanish)/es/eventos/video-para-art-basel-miami-beach/page.tsx");
    expect(en).toContain('import { ClientReviews } from "@/components/client-reviews";');
    expect(en).toContain('<ClientReviews locale="en" />');
    expect(es).toContain('import { ClientReviews } from "@/components/client-reviews";');
    expect(es).toContain('<ClientReviews locale="es" />');
  });
});
