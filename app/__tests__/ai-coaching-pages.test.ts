import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";
import { AI_COACHING } from "@/lib/pricing";
import { getWebAiPage } from "@/lib/web-ai-services";

describe("AI coaching pages", () => {
  const en = getWebAiPage("ai-coaching", "en");
  const es = getWebAiPage("ai-coaching", "es");

  it("is a bilingual pair that points at each other and is in the sitemap", () => {
    expect(en.alternatePath).toBe(es.path);
    expect(es.alternatePath).toBe(en.path);
    const urls = sitemap().map((e) => e.url);
    expect(urls.some((u) => u.endsWith(en.path))).toBe(true);
    expect(urls.some((u) => u.endsWith(es.path))).toBe(true);
  });

  it("reads every price from lib/pricing.ts and leaves no placeholder behind", () => {
    for (const page of [en, es]) {
      const text = JSON.stringify(page);
      expect(text).not.toMatch(/\{(coaching|assistants)[A-Za-z]*\}/);
      expect(text).toContain(`$${AI_COACHING.starterUsd}`);
      expect(text).toContain(`$${AI_COACHING.perHour}`);
      expect(page.answer.length).toBeGreaterThan(150);
    }
  });

  it("makes no result, income or credential claim and keeps the operator out", () => {
    for (const page of [en, es]) {
      const text = JSON.stringify(page);
      expect(text).not.toMatch(/guarantee|garantiza|certified|certificad[oa]/i);
      expect(text).not.toMatch(/gonzalo/i);
    }
  });

  it("every section is a question with a visible answer", () => {
    for (const page of [en, es]) {
      expect(page.sections.length).toBeGreaterThanOrEqual(6);
      for (const s of page.sections) {
        expect(s.question.trim().endsWith("?")).toBe(true);
        expect(s.paragraphs.join(" ").length).toBeGreaterThan(200);
      }
    }
  });
});
