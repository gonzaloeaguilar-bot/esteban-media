import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { metadata as ftlEn } from "@/app/(english)/services/reels-editor-fort-lauderdale/page";
import { metadata as miamiEn } from "@/app/(english)/services/short-form-video-editor-miami/page";
import { metadata as yachtWinner } from "@/app/(english)/services/yacht-charter-video-production-fort-lauderdale/page";
import { getGuides } from "@/lib/guides";
import { getPortfolioWatchCopy, getPortfolioWatchItem } from "@/lib/portfolio-watch";
import { priorityLinksFor } from "@/lib/priority-links";
import { YACHT_DEPTH, YACHT_HOSPITALITY_DEPTH } from "@/lib/service-depth-content";
import { SHORT_FORM, usd } from "@/lib/pricing";
import { getSpanishNichePage } from "@/lib/spanish-site";

const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");
const price = usd(SHORT_FORM.perVideoFrom);
const titleOf = (t: unknown) =>
  typeof t === "string" ? t : String((t as { absolute?: string }).absolute);

describe("wave 3 (2026-12-07): rewrites, links and blocks on existing pages only", () => {
  it("answers first in the snippet of the top-impression pages", () => {
    // 2026-12-13 (gap #2): "Bilingual" replaced "Captioned" after 126 impr, 0 clicks.
    expect(titleOf(ftlEn.title)).toBe(`Reels Editor in Fort Lauderdale: Bilingual Reels from ${price}`);
    expect(String(ftlEn.description)).toMatch(/^Send your clips to a Fort Lauderdale Reels editor/);
    expect(titleOf(miamiEn.title)).toBe("Short-Form Video Editor Miami: Clips to Finished Shorts");
    expect(String(miamiEn.description)).toMatch(/^Send raw clips to a Miami short-form video editor/);
    for (const d of [ftlEn.description, miamiEn.description]) expect(String(d).length).toBeLessThanOrEqual(160);

    for (const slug of ["editor-de-video-corto-para-redes-miami", "editor-de-reels-miami"]) {
      const page = getSpanishNichePage(slug)!;
      expect(page.description).toMatch(/^Envía tus clips a un editor de/);
      expect(page.description).toContain(price);
      expect(page.description.length).toBeLessThanOrEqual(160);
    }
  });

  it("makes the caption guide question-shaped and links the safe-zone tool", () => {
    const en = getGuides("en").find(({ id }) => id === "caption-styles-reels-guide")!;
    expect(en.metadataTitle).toMatch(/^How Do You Style Captions/);
    expect(en.metadataTitle.endsWith("?")).toBe(true);
    const body = en.sections.flatMap(({ paragraphs }) => paragraphs).join(" ");
    expect(body).toContain("(/instagram-tiktok-youtube-shorts-safe-zone-template)");
    const es = getGuides("es").find(({ id }) => id === "caption-styles-reels-guide")!;
    expect(es.sections.flatMap(({ paragraphs }) => paragraphs).join(" ")).toContain(
      "(/es/plantilla-zona-segura-instagram-tiktok-youtube-shorts)",
    );
  });

  it("gives /es/editor-de-reels-fort-lauderdale one inbound link from the Spanish guides, tools and Boca page", () => {
    for (const path of [
      "/es/guias/mejores-estilos-de-subtitulos-para-reels",
      "/es/guias/editor-de-video-vs-videografo",
      "/es/calculadora-de-ritmo-de-video",
      "/es/editor-de-reels-boca-raton",
      "/es/editor-de-reels-miami",
      "/es/editor-de-video-corto-para-redes-miami",
    ]) {
      expect(priorityLinksFor(path).map((l) => l.href), path).toContain("/es/editor-de-reels-fort-lauderdale");
    }
  });

  it("adds an answer-first Gains From Geebs brand block to the Shorts page, EN and ES, linking the case study", () => {
    const item = getPortfolioWatchItem("gains-from-geebs-shorts")!;
    const en = getPortfolioWatchCopy(item, "en").brandAnswer!;
    const es = getPortfolioWatchCopy(item, "es").brandAnswer!;
    expect(en.heading).toBe("Who edits the Gains From Geebs Shorts?");
    expect(en.text).toMatch(/^Esteban Moreno Media edited the two vertical Gains From Geebs Shorts/);
    expect(es.text).toMatch(/^Esteban Moreno Media editó los dos Shorts verticales/);
    // Only facts already on the page: 31 and 36 seconds, published by Kris Oddo | Geebs Method.
    expect(en.text).toContain("31 and 36 seconds");
    expect(es.text).toContain("31 y 36 segundos");
    const component = read("components/portfolio-watch-page.tsx");
    expect(component).toContain("copy.brandAnswer");
    expect(component).toContain("getCaseStudyPath(item.id as CaseStudyId, locale)");
  });

  it("adds a 100-180 word HVAC and home-service section with no unsourced figure", () => {
    const text = read("app/(english)/services/contractor-video-marketing-florida/page.tsx");
    const block = text.split('data-section="contractor_home_service_edit"')[1].split("</section>")[0];
    expect(block).toContain("Can an HVAC or home-service company get its jobsite clips edited into Reels?");
    const para = block.split('<p className="mt-4 text-base leading-7 text-[#252a2d]">')[1].split("</p>")[0];
    const words = para.replace(/\{[^}]*\}/g, "$100").split(/\s+/).filter(Boolean).length;
    expect(words).toBeGreaterThanOrEqual(100);
    expect(words).toBeLessThanOrEqual(180);
    expect(para).toContain("usd(SHORT_FORM.perVideoFrom)");
    expect(para).not.toMatch(/\bturnaround\b|\b\d+ (days|hours)\b/i);
  });

  it("routes yacht cross-links to one winner and keeps every yacht page", () => {
    const W = "/services/yacht-charter-video-production-fort-lauderdale";
    expect(titleOf(yachtWinner.title)).toBe("Yacht Videography Miami & Fort Lauderdale | Charter Video");
    expect(YACHT_DEPTH.related.map((r) => r.href)).toContain(W);
    expect(YACHT_DEPTH.related.map((r) => r.href)).not.toContain("/services/yacht-hospitality-video-fort-lauderdale");
    const hosp = YACHT_HOSPITALITY_DEPTH.related.map((r) => r.href);
    expect(hosp.filter((h) => h === W)).toHaveLength(1);
    expect(hosp).not.toContain("/services/yacht-charter-video-marketing-miami");
    const party = read("app/(english)/services/yacht-party-videographer-miami/page.tsx");
    expect(party).not.toContain("/services/yacht-event-videographer-miami");
    expect(party).toContain(W);
    expect(read("lib/packages.ts")).toContain(`href: "${W}", icon: "camera"`);
    for (const page of [
      "yacht-charter-video-marketing-miami",
      "yacht-event-videographer-miami",
      "yacht-party-videographer-miami",
      "yacht-hospitality-video-fort-lauderdale",
    ]) {
      expect(read(`app/(english)/services/${page}/page.tsx`)).toContain("export default");
    }
  });

  it("adds a five-line quote checklist to the price guide (EN and ES) and a what-to-send line to /contact", () => {
    for (const locale of ["en", "es"] as const) {
      const guide = getGuides(locale).find(({ id }) => id === "reels-price-index-guide")!;
      const section = guide.sections.find(({ heading }) => /quote|cotización/i.test(heading))!;
      expect(section.bullets).toHaveLength(5);
    }
    const contact = read("app/(english)/contact/page.tsx");
    expect(contact).toContain('data-section="contact_what_to_send"');
    expect(contact).toContain("Text the link on WhatsApp or email it.");
    // "no call needed" is not stated anywhere on the site, so it is not asserted here.
    expect(contact).not.toMatch(/no call needed/i);
  });
});
