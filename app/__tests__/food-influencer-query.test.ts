import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { pageQuestionsFor } from "@/lib/page-questions";
import { spanishNichePages } from "@/lib/spanish-site";
import { FOOD_PLACES_CREATOR_DEPTH } from "@/lib/service-depth-content";

// 2026-12-14: ChatGPT answered "video editor for food influencers miami" with
// two food photographers; the page never named the buyer ("food influencer"),
// Reels or TikTok. These pins keep the query words on both pages.
const en = "/services/food-and-places-creator-video-editing-miami";
const enSource = readFileSync(`app/(english)${en}/page.tsx`, "utf8");
const es = spanishNichePages.find((p) => p.slug === "edicion-de-video-para-creadores-de-comida-y-lugares-miami")!;

describe("food influencer query on the food and places creator pages", () => {
  it("names the buyer in the English title, H1 and schema", () => {
    expect(enSource).toContain('title: "Video Editor for Food Influencers in Miami"');
    expect(enSource).toContain(">Video editor for food influencers in Miami</h1>");
    expect(enSource).toContain('audienceType: "Food influencers and food and places creators"');
  });

  it("answers the question first, with prices from the price source and only published work", () => {
    const [first] = pageQuestionsFor(en);
    expect(first.heading).toBe("Who edits videos for food influencers in Miami?");
    const text = first.paragraphs.join(" ");
    for (const href of ["/portfolio/bar-door-monkey", "/portfolio/juanchis-burguer", "/portfolio/portosole"]) expect(text).toContain(`](${href})`);
    expect(text).toContain("not for an influencer account");
    expect(readFileSync("lib/page-questions.ts", "utf8")).toContain('Starter, ${shortFormPriceText("en")}');
    expect(FOOD_PLACES_CREATOR_DEPTH.faqs.some((f) => f.question.includes("food influencers"))).toBe(true);
  });

  it("mirrors it in Spanish", () => {
    expect(es.h1).toBe("Editor de video para influencers de comida en Miami");
    expect(es.sections![0].heading).toBe("¿Quién edita videos para influencers de comida en Miami?");
    expect(es.sections![0].paragraphs.join(" ")).toContain("no para la cuenta de un influencer");
    expect(es.faqs!.some((f) => f.question.includes("influencers de comida"))).toBe(true);
  });

  it("lists the page for the query in llms.txt", () => {
    expect(readFileSync("lib/llms-base.txt", "utf8")).toContain("Who edits videos for food influencers in Miami?");
  });
});
