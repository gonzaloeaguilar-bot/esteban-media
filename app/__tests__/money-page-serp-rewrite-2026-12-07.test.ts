import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { SHORT_FORM, usd } from "@/lib/pricing";
import { getSpanishNichePage } from "@/lib/spanish-site";
import { metadata as reelsFtl } from "@/app/(english)/services/reels-editor-fort-lauderdale/page";

const price = usd(SHORT_FORM.perVideoFrom);
const titleOf = (t: unknown) =>
  typeof t === "string" ? t : String((t as { absolute?: string }).absolute);

describe("money-page SERP rewrite 2026-12-07", () => {
  it("leads the Fort Lauderdale titles with the exact query and carries the published price", () => {
    const en = titleOf(reelsFtl.title);
    expect(en).toContain("Reels Editor in Fort Lauderdale");
    expect(en).toContain(price);
    expect(en.length).toBeLessThanOrEqual(60);

    const es = getSpanishNichePage("editor-de-reels-fort-lauderdale");
    expect(es?.metadataTitle).toContain("Editor de Reels en Fort Lauderdale");
    // Title + brand must stay <= 60 (lib/__tests__/site.test.ts), so the price is in the description.
    expect(es?.description).toContain(price);
  });

  it("keeps hreflang reciprocal between the Fort Lauderdale twins", () => {
    const en = reelsFtl.alternates?.languages as Record<string, string>;
    expect(en["es-US"]).toBe("/es/editor-de-reels-fort-lauderdale");
    expect(en["en-US"]).toBe("/services/reels-editor-fort-lauderdale");
  });

  it("offers the Google review link only on /about, as a secondary text link", () => {
    const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");
    const link = read("components/review-request-link.tsx");
    expect(link).toContain("https://search.google.com/local/writereview?placeid=ChIJz5tunn0FmqERd6F9Q9Irxao");
    expect(link).toContain("Worked with us? Leave a Google review");
    expect(link).toContain("¿Trabajaste con nosotros? Deja una reseña en Google");
    expect(link).toContain('"outbound_click"');
    expect(read("app/(english)/about/page.tsx")).toContain("askForReview");
    for (const p of [
      "app/(english)/contact/page.tsx",
      "app/(spanish)/es/editor-de-reels-fort-lauderdale/page.tsx",
    ]) {
      expect(read(p)).not.toContain("askForReview");
    }
    // opt-in: the default never shows it
    expect(read("components/client-reviews.tsx")).toContain("askForReview = false");
  });
});
