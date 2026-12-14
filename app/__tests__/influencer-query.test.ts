import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { pageQuestionsFor } from "@/lib/page-questions";
import { spanishNichePages } from "@/lib/spanish-site";
import { CREATOR_DEPTH } from "@/lib/service-depth-content";
import { SHORT_FORM, usd } from "@/lib/pricing";

// 2026-12-14 influencer reverse funnel: ChatGPT (temporary chat, no memory)
// named Esteban 8th for "video editor for influencers in Miami" and 5th for a
// beauty and lifestyle influencer. The creator page never said "influencer" in
// its title, H1 or an answer. These pins keep the buyer's words on both pages,
// prices from lib/pricing.ts, and the honest note that no beauty influencer
// account is in the portfolio yet.
const en = "/services/content-creator-video-editing-miami";
const enSource = readFileSync(`app/(english)${en}/page.tsx`, "utf8");
const es = spanishNichePages.find((p) => p.slug === "edicion-de-video-para-creadores-de-contenido-miami")!;
const price = usd(SHORT_FORM.perVideoFrom);

describe("influencer query on the content creator pages", () => {
  it("names the buyer in the English title, H1 and schema", () => {
    expect(enSource).toContain('title: "Video Editor for Influencers in Miami"');
    expect(enSource).toContain("Video editor for influencers in Miami\n");
    expect(enSource).toContain('audienceType: "Influencers and content creators"');
    expect(enSource).toContain("<PageQuestions path={path} />");
  });

  it("answers who edits for influencers first, with published prices and published work", () => {
    const [first, beauty] = pageQuestionsFor(en);
    expect(first.heading).toBe("Who edits videos for influencers in Miami?");
    const text = first.paragraphs.join(" ");
    expect(text).toContain(price);
    for (const href of ["/portfolio/gains-from-geebs-shorts", "/portfolio/great-reviewer-iphone-18"]) expect(text).toContain(`](${href})`);
    expect(beauty.heading).toBe("Who edits Reels for beauty and lifestyle influencers in Miami?");
    expect(beauty.paragraphs.join(" ")).toContain("does not include a beauty influencer account yet");
    expect(CREATOR_DEPTH.faqs.some((f) => f.question.includes("influencers in Miami"))).toBe(true);
  });

  it("mirrors it in Spanish with the words people type", () => {
    expect(es.h1).toBe("Editor de video para influencers en Miami");
    expect(es.metadataTitle).toBe("Editor de Reels para Influencers");
    expect(es.description.startsWith("¿Buscas editor de reels en Miami?")).toBe(true);
    expect(es.description.length).toBeLessThanOrEqual(160);
    expect(es.sections![0].heading).toBe("¿Buscas editor de reels para tu contenido de influencer en Miami?");
    expect(es.sections![0].paragraphs.join(" ")).toContain(price);
    expect(es.sections![1].paragraphs.join(" ")).toContain("todavía no incluye una cuenta de influencer de belleza");
    expect(es.faqs!.some((f) => f.question.includes("influencers en Miami"))).toBe(true);
  });

  it("lists the page for the query in llms.txt", () => {
    expect(readFileSync("lib/llms-base.txt", "utf8")).toContain("Who edits videos for influencers in Miami?");
  });
});
