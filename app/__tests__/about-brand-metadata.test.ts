import { metadata } from "../(english)/about/page";
import { describe, expect, it } from "vitest";

describe("English About page brand metadata", () => {
  it("keeps the observed personal-name query and business entity together", () => {
    expect(metadata).toMatchObject({
      // The studio name leads so the "esteban media" query (pos 36.8, GSC
      // 2026-11) lands on a page whose title carries it; the founder name stays.
      title: { absolute: "Esteban Moreno Media | About Founder Esteban Moreno" },
      description:
        "Meet Esteban Moreno, founder of Esteban Moreno Media in Fort Lauderdale. Spanish-first video editing, AI-assisted content, social planning, and scoped projects.",
    });
  });

  it("keeps the search description within the site's snippet limit", () => {
    expect(metadata.description).toHaveLength(160);
  });
});
