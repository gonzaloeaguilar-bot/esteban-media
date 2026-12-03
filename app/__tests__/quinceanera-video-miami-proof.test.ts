import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { metadata as enMetadata } from "@/app/(english)/services/quinceanera-video-miami/page";
import { metadata as esMetadata } from "@/app/(spanish)/es/video-para-quinceaneras-miami/page";
import { CELEBRATION_FILM_BUNDLES, SHORT_FORM, usd } from "@/lib/pricing";
import { site } from "@/lib/site";

const source = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

describe("Quinceañera video Miami pages carry brand title, price description, and verified Google reviews", () => {
  it("keeps Esteban Moreno Media in the EN title and published starting prices in the meta description", () => {
    expect(typeof enMetadata.title).toBe("string");
    expect(`${enMetadata.title} | ${site.name}`).toContain("Esteban Moreno Media");
    expect(enMetadata.openGraph?.title).toContain("Esteban Moreno Media");
    expect(enMetadata.description).toContain(usd(SHORT_FORM.perVideoFrom));
    expect(enMetadata.description).toContain(usd(CELEBRATION_FILM_BUNDLES.halfDay));
  });

  it("keeps Esteban Moreno Media in the ES title and published starting prices in the meta description", () => {
    expect(typeof esMetadata.title).toBe("string");
    expect(`${esMetadata.title} | ${site.name}`).toContain("Esteban Moreno Media");
    expect(esMetadata.openGraph?.title).toContain("Esteban Moreno Media");
    expect(esMetadata.description).toContain(usd(SHORT_FORM.perVideoFrom));
    expect(esMetadata.description).toContain(usd(CELEBRATION_FILM_BUNDLES.halfDay));
  });

  it("renders ClientReviews on both EN and ES quinceañera pages", () => {
    const en = source("app/(english)/services/quinceanera-video-miami/page.tsx");
    const es = source("app/(spanish)/es/video-para-quinceaneras-miami/page.tsx");
    expect(en).toContain('import { ClientReviews } from "@/components/client-reviews";');
    expect(en).toContain('<ClientReviews locale="en" />');
    expect(es).toContain('import { ClientReviews } from "@/components/client-reviews";');
    expect(es).toContain('<ClientReviews locale="es" />');
  });
});
