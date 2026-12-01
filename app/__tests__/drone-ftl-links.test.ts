import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { caseStudyPairs } from "@/lib/case-studies";
import { DRONE_VIDEOGRAPHY_PATHS } from "@/lib/drone-videography-content";
import { DRONE_NEAR_ME } from "@/lib/near-me-answers";

/**
 * Follow-up to the drone videography pair (2026-11-30): inbound links, and the
 * owner rule that no page says or implies Esteban flies the drone.
 */
const read = (path: string) => readFileSync(join(process.cwd(), path), "utf8");
const IMPLIES_FLYING =
  /Esteban (captured|shot|flies|flew|often had to (launch|fly))|he (captured|often had to fly|flies|flew)|tuvo que (despegar|volar)|volando muchas|Esteban (vuela|voló|hizo las tomas)/i;

describe("drone videography inbound links", () => {
  it("is linked from the drone editing, services hub, real estate, yacht and event pages", () => {
    const en = DRONE_VIDEOGRAPHY_PATHS.en;
    const es = DRONE_VIDEOGRAPHY_PATHS.es;
    expect(read("app/(english)/services/drone-video-editing-service-miami/page.tsx")).toContain(en);
    expect(read("app/(spanish)/es/edicion-de-video-con-dron-miami/page.tsx")).toContain(es);
    expect(read("app/(english)/services/page.tsx")).toContain(en);
    expect(read("app/(spanish)/es/servicios/page.tsx")).toContain(es);
    expect(read("components/real-estate-hub-page.tsx")).toContain(en);
    expect(read("components/real-estate-hub-page.tsx")).toContain(es);
    expect(read("app/(english)/services/yacht-hospitality-video-fort-lauderdale/page.tsx")).toContain(en);
    expect(read("app/(english)/services/corporate-event-videographer-fort-lauderdale/page.tsx")).toContain(en);
  });

  it("every new inbound link carries a data-cta", () => {
    expect(read("app/(english)/services/page.tsx")).toContain("data-cta={`services_fast_path_${path.href.split(\"/\").pop()}`}");
    for (const [file, cta] of [
      ["app/(english)/services/drone-video-editing-service-miami/page.tsx", "drone_editing_to_drone_ftl"],
      ["app/(spanish)/es/edicion-de-video-con-dron-miami/page.tsx", "drone_editing_to_drone_ftl_es"],
      ["app/(spanish)/es/servicios/page.tsx", "servicios_drone_ftl"],
      ["components/real-estate-hub-page.tsx", "real_estate_hub_drone_ftl"],
      ["app/(english)/services/yacht-hospitality-video-fort-lauderdale/page.tsx", "yacht_hospitality_drone_ftl"],
      ["app/(english)/services/corporate-event-videographer-fort-lauderdale/page.tsx", "corporate_event_ftl_drone"],
    ] as const) {
      expect(read(file), file).toContain(`data-cta="${cta}"`);
    }
  });
});

describe("no copy implies Esteban flies the drone (owner rule 2026-11-30)", () => {
  it("drone editing page and near-me answer", () => {
    expect(read("app/(english)/services/drone-video-editing-service-miami/page.tsx")).not.toMatch(IMPLIES_FLYING);
    expect(DRONE_NEAR_ME.answer).not.toMatch(IMPLIES_FLYING);
  });

  it("Banacol case study, EN and ES", () => {
    const banacol = caseStudyPairs.find((p) => p.id === "banacol")!;
    const text = JSON.stringify(banacol);
    expect(text).not.toMatch(IMPLIES_FLYING);
    expect(text).toContain("flown by an FAA Part 107 licensed pilot partner");
    expect(text).toContain("volado por un piloto aliado con licencia FAA Part 107");
    // Negative control: the old wording is caught.
    expect("he often had to fly the drone from a boat").toMatch(IMPLIES_FLYING);
  });
});
