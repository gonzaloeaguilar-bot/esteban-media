import { readFileSync, statSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import { ToolAnswerPage } from "@/components/tool-answer-page";
import { languageAlternates } from "@/lib/spanish-site";
import {
  SAFE_ZONE,
  SAFE_ZONE_FILES,
  TOOL_EN_PATHS,
  TOOL_ES_PATHS,
  TOOL_PAGE_PAIRS,
  TOOL_LINKS_BY_GUIDE_ID,
  fmtDuration,
  fmtSize,
  sizeMb,
  toolPages,
  uploadSeconds,
  wordsFor,
} from "@/lib/tool-answer-pages";

/** Tool-answer pages (2026-12-07): answer first, sections 100-180 words, served formula, no unsourced stat. */
const words = (t: string) => t.trim().split(/\s+/).length;
const copies = toolPages.flatMap((p) => [p.en, p.es]);

describe("tool answer pages", () => {
  it("are in the sitemap once each and paired with hreflang", () => {
    const urls = sitemap().map((e) => e.url);
    for (const p of [...TOOL_EN_PATHS, ...TOOL_ES_PATHS]) expect(urls.filter((u) => u.endsWith(p)), p).toHaveLength(1);
    for (const [en, es] of Object.entries(TOOL_PAGE_PAIRS)) {
      expect(languageAlternates[en]).toMatchObject({ "en-US": en, "es-US": es });
      expect(languageAlternates[es]).toMatchObject({ "en-US": en, "es-US": es });
    }
  });

  it("keeps every citable section 100-180 words under a question heading", () => {
    for (const c of copies) {
      for (const s of c.sections) {
        const n = words(s.paragraphs.join(" "));
        expect(s.heading.endsWith("?"), s.heading).toBe(true);
        expect(n, `${c.path} :: ${s.heading}`).toBeGreaterThanOrEqual(100);
        expect(n, `${c.path} :: ${s.heading}`).toBeLessThanOrEqual(180);
      }
      expect(words(c.answer), c.path).toBeLessThanOrEqual(90);
    }
  });

  it("computes the arithmetic the page states", () => {
    expect(wordsFor(10, 150)).toBe(1500);
    expect(wordsFor(10, 130)).toBe(1300);
    expect(wordsFor(10, 170)).toBe(1700);
    const mb = sizeMb(10, 8, 384);
    expect(mb).toBeCloseTo(628.8, 5);
    expect(fmtSize(mb)).toBe("629 MB");
    expect(fmtDuration(uploadSeconds(mb, 20))).toBe("4 min 12 s");
    expect(fmtDuration(uploadSeconds(sizeMb(45, 8, 384), 20))).toBe("18 min 52 s");
  });

  it("serves the answer, formula and tables in the raw HTML (no JS needed)", () => {
    const html = (path: string) => renderToStaticMarkup(createElement(ToolAnswerPage, { path }));
    const words10 = html("/how-many-words-is-a-10-minute-video");
    expect(words10).toContain("1,500 words");
    expect(words10).toContain("<details");
    expect(words10).toContain("FAQPage");
    const up = html("/video-file-size-and-upload-time-calculator");
    expect(up).toContain("629 MB");
    expect(up).toContain("4 min 12 s");
    expect(up).toContain("/ 8");
    const th = html("/es/tamano-de-miniatura-de-youtube");
    expect(th).toContain("3840 x 2160");
    expect(th).toContain("support.google.com/youtube/answer/72431");
    const sz = html("/instagram-tiktok-youtube-shorts-safe-zone-template");
    for (const f of SAFE_ZONE_FILES) {
      expect(sz).toContain(`href="${f.file}"`);
      expect(sz).toMatch(new RegExp(`alt="[^"]{40,}"`));
    }
  });

  it("puts FAQ JSON-LD text on the page visibly", () => {
    for (const p of toolPages) {
      for (const c of [p.en, p.es]) {
        const html = renderToStaticMarkup(createElement(ToolAnswerPage, { path: c.path }));
        for (const f of c.faqs) {
          const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;").replace(/</g, "&lt;");
          expect(html, `${c.path} :: ${f.question}`).toContain(esc(f.answer));
        }
      }
    }
  });

  it("ships overlay PNGs at 1080 x 1920 matching the margin the page states", () => {
    for (const f of SAFE_ZONE_FILES) {
      const buf = readFileSync(`public${f.file}`);
      expect(buf.subarray(1, 4).toString()).toBe("PNG");
      expect(buf.readUInt32BE(16)).toBe(SAFE_ZONE.width);
      expect(buf.readUInt32BE(20)).toBe(SAFE_ZONE.height);
      expect(buf[25]).toBe(6); // RGBA, so the middle is see-through
      expect(statSync(`public${f.file}`).size).toBeLessThan(400_000);
    }
    const py = readFileSync("scripts/generate-safe-zone-overlays.py", "utf8");
    expect(py).toContain(`TOP, BOTTOM, SIDE = ${SAFE_ZONE.top}, ${SAFE_ZONE.bottom}, ${SAFE_ZONE.side}`);
  });

  it("claims no platform pixel figure for safe zones and no unsourced statistic", () => {
    const sz = JSON.stringify(toolPages.find((p) => p.id === "safe-zone-template"));
    expect(sz).toMatch(/not a platform measurement|no es una medida de la plataforma|own working margin/);
    const all = JSON.stringify(toolPages);
    expect(all).not.toMatch(/\d+\s?%\s+(of|more|higher)/i);
    expect(JSON.stringify(toolPages.map((x) => x.en))).not.toMatch(/\bsolo\b|one-person|one person|freelancer/i);
    expect(JSON.stringify(toolPages.map((x) => x.es))).not.toMatch(/un solo (hombre|editor)|una sola persona|freelance/i);
    expect(all).not.toMatch(/guarantee|garantiz|#1\b|best in/i);
    expect(all).not.toMatch(/\p{Extended_Pictographic}/u);
    expect(readFileSync("lib/tool-answer-pages.ts", "utf8").match(/\$\d/g) ?? []).toEqual([]);
  });

  it("is linked from the creator guides and from the script timer pages", () => {
    expect(Object.keys(TOOL_LINKS_BY_GUIDE_ID)).toContain("edit-time-ten-minute-video-guide");
    expect(readFileSync("components/guide-pages.tsx", "utf8")).toContain("ToolLinks");
    expect(readFileSync("components/script-length-answer.tsx", "utf8")).toContain("ToolLinks");
    expect(readFileSync("components/creator-lane-page.tsx", "utf8")).toContain("ToolLinks");
  });
});
