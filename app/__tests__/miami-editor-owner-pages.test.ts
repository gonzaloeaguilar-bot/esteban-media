import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import ReelsMiamiPage, { metadata as reelsMetadata } from "../(english)/services/reels-editor-miami/page";
import YoutubeMiamiPage, { metadata as youtubeMetadata } from "../(english)/services/youtube-video-editing-service-miami/page";
import ShortFormPage, { metadata as shortFormMetadata } from "../(english)/services/short-form-video-editor-miami/page";
import {
  MIAMI_EDITOR_ANSWERS,
  miamiEditorAnswer,
  type MiamiEditorAnswerId,
} from "@/lib/miami-editor-answers";
import { PRICING_BANDS, SHORT_FORM, turnaroundFor, usd } from "@/lib/pricing";
import { getSpanishNichePage } from "@/lib/spanish-site";

const IDS = Object.keys(MIAMI_EDITOR_ANSWERS) as MiamiEditorAnswerId[];
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const title = (t: unknown) =>
  typeof t === "string" ? t : String((t as { absolute?: string })?.absolute ?? t);

describe("Miami editor owner pages (GSC 2026-11-03..12-01)", () => {
  it("keeps every answer at 100-180 words, branded, with prices read from lib/pricing.ts", () => {
    for (const id of IDS) {
      const a = miamiEditorAnswer(id);
      expect(words(a.answer), id).toBeGreaterThanOrEqual(100);
      expect(words(a.answer), id).toBeLessThanOrEqual(180);
      expect(a.answer).toContain("Esteban Moreno Media");
      expect(a.answer).not.toMatch(/\bsolo\b|one-person|freelancer/i);
      expect(a.question.endsWith("?")).toBe(true);
    }
    const edit = usd(SHORT_FORM.perVideoFrom);
    expect(miamiEditorAnswer("reel-editor-miami").answer).toContain(edit);
    expect(miamiEditorAnswer("editor-de-video-miami").answer).toContain(edit);
    expect(miamiEditorAnswer("reel-editor-miami").answer).toContain(`${turnaroundFor("arranque").minimumDays} days`);
    for (const id of ["youtube-editor-miami", "editor-de-youtube-miami"] as const) {
      expect(miamiEditorAnswer(id).answer).toContain(usd(PRICING_BANDS.youtube.baseMin));
      expect(miamiEditorAnswer(id).answer).toContain(usd(PRICING_BANDS.youtube.baseMax));
    }
  });

  it("has exactly one owner path per query", () => {
    const queries = new Set<string>();
    const paths = new Set<string>();
    for (const id of IDS) {
      const a = MIAMI_EDITOR_ANSWERS[id];
      queries.add(a.query);
      paths.add(a.path);
    }
    expect(queries.size).toBe(IDS.length);
    expect(paths.size).toBe(IDS.length);
    for (const id of IDS) {
      expect(MIAMI_EDITOR_ANSWERS[id].path).not.toMatch(
        /editor-de-reels-miami|editor-de-video-corto|best-caption-styles|fort-lauderdale/,
      );
    }
  });

  it("renders the owner answers in the server HTML of the English owners", () => {
    const reels = renderToStaticMarkup(React.createElement(ReelsMiamiPage));
    expect(reels).toContain(miamiEditorAnswer("reel-editor-miami").question);
    expect(title(reelsMetadata.title)).toMatch(/Reels Editor Miami/);
    expect(title(reelsMetadata.title)).toMatch(/Reel Editor/);

    const yt = renderToStaticMarkup(React.createElement(YoutubeMiamiPage));
    expect(yt).toContain(miamiEditorAnswer("youtube-editor-miami").question);
    expect(yt).toMatch(/<h1[^>]*>\s*YouTube Editor in Miami/);
    expect(title(youtubeMetadata.title)).toContain("YouTube Editor Miami");
    expect(yt).toMatch(/href="\/services\/reels-editor-miami"[^>]*>\s*reel editor in Miami/);
  });

  it("stops the short-form hub competing for the Reels and YouTube queries", () => {
    expect(title(shortFormMetadata.title)).not.toMatch(/Reels/);
    const html = renderToStaticMarkup(React.createElement(ShortFormPage));
    expect(html).toMatch(/href="\/services\/youtube-video-editing-service-miami"[^>]*>\s*YouTube editor in Miami\s*</);
    expect(html).toMatch(/href="\/es\/servicio-de-edicion-de-video-para-youtube-miami"[^>]*>\s*editor de YouTube en Miami\s*</);
  });

  it("wires the Spanish owners and cross-links them", () => {
    const video = getSpanishNichePage("editor-de-video-miami");
    const yt = getSpanishNichePage("servicio-de-edicion-de-video-para-youtube-miami");
    expect(video?.answerFirst).toBe(miamiEditorAnswer("editor-de-video-miami").answer);
    expect(video?.answerQuestion).toBe(miamiEditorAnswer("editor-de-video-miami").question);
    expect(yt?.answerFirst).toBe(miamiEditorAnswer("editor-de-youtube-miami").answer);
    expect(yt?.h1).toContain("Editor de YouTube en Miami");
    expect(JSON.stringify(video)).toContain("(/es/servicio-de-edicion-de-video-para-youtube-miami)");
    expect(JSON.stringify(yt)).toContain("(/es/editor-de-video-miami)");
  });
});
