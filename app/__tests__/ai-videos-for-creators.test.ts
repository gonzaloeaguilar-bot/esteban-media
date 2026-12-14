import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { pageQuestionsFor } from "@/lib/page-questions";
import { AI_COMMERCIAL_REELS_ES_SECTIONS } from "@/lib/event-ai-pages-content";
import { AI_COMMERCIAL, usd } from "@/lib/pricing";

// 2026-12-14 influencer reverse funnel: YouTube autocomplete "how to make ai
// videos for youtube / tiktok / instagram"; "como crecer en instagram sin
// mostrar tu cara"; job posts for AI Reels and AI avatar editors. The AI page
// spoke only to small businesses. Price from AI_COMMERCIAL; no view promise.
const en = "/services/ai-commercial-video-reels-miami";
const price = usd(AI_COMMERCIAL.from);

describe("AI videos for creators on the AI commercial pages", () => {
  it("renders an answer for creators on the English page", () => {
    expect(readFileSync(`app/(english)${en}/page.tsx`, "utf8")).toContain(`<PageQuestions path="${en}" />`);
    const q = pageQuestionsFor(en).find((e) => e.id === "ai-videos-for-creators-without-showing-your-face")!;
    expect(q.heading).toBe("Who makes AI videos for creators, with or without showing your face?");
    const text = q.paragraphs.join(" ");
    expect(text).toContain(price);
    expect(text).toContain("nobody can promise views");
  });

  it("mirrors it first in the Spanish sections", () => {
    const [first] = AI_COMMERCIAL_REELS_ES_SECTIONS;
    expect(first.heading).toBe("¿Quién hace videos con IA para creadores, con o sin mostrar la cara?");
    expect(first.paragraphs.join(" ")).toContain(price);
    expect(first.paragraphs.join(" ")).toContain("nadie puede prometer vistas");
  });
});
