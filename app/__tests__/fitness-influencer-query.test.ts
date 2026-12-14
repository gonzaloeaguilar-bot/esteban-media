import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { pageQuestionsFor } from "@/lib/page-questions";
import { spanishNichePages } from "@/lib/spanish-site";
import { SHORT_FORM, usd } from "@/lib/pricing";

// 2026-12-14 influencer reverse funnel: ChatGPT already names Esteban first for
// a fitness influencer in Fort Lauderdale (citing Gains From Geebs), but no
// indexed fitness page said "fitness influencer". These pins keep the words.
const path = "/services/fitness-gym-video-marketing-miami";
const source = readFileSync(`app/(english)${path}/page.tsx`, "utf8");
const es = spanishNichePages.find((p) => p.slug === "produccion-de-video-para-entrenadores-personales-miami")!;
const price = usd(SHORT_FORM.perVideoFrom);

describe("fitness influencer words on the fitness pages", () => {
  it("renders the answer and names fitness influencers in the schema audience", () => {
    expect(source).toContain(`<PageQuestions path="${path}" />`);
    expect(source).toContain('audienceType: "Gyms, personal trainers, fitness coaches and fitness influencers"');
  });

  it("answers with the published price and the published fitness work", () => {
    const q = pageQuestionsFor(path).find((e) => e.id === "who-films-and-edits-reels-for-fitness-influencers")!;
    const text = q.paragraphs.join(" ");
    expect(q.heading).toContain("fitness influencers");
    expect(text).toContain(price);
    expect(text).toContain("](/portfolio/gains-from-geebs-shorts)");
    expect(text).toContain("nobody can promise followers");
  });

  it("mirrors it on the Spanish trainer page", () => {
    const [first] = es.sections!;
    expect(first.heading).toContain("influencers de fitness");
    expect(first.paragraphs.join(" ")).toContain(price);
    expect(first.paragraphs.join(" ")).toContain("](/es/portafolio/gains-from-geebs-shorts)");
  });
});
