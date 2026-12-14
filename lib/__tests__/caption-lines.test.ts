import { readFileSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { CaptionLineSplitter } from "@/components/caption-line-splitter";
import {
  CAPTION_LINE_LENGTHS,
  captionsToSrt,
  splitCaptions,
  timeCaptions,
} from "@/lib/caption-lines";
import { SUBTITLING_PRICES, usd } from "@/lib/pricing";

describe("caption line splitter (free tool on the caption-styles guides)", () => {
  it("splits the guide's own restaurant example into short captions", () => {
    const cards = splitCaptions("We open at five, and Thursday is half-price oysters.", 32);
    expect(cards.map((c) => c.lines)).toEqual([["We open at five,"], ["and Thursday is", "half-price oysters."]]);
  });

  it("never puts more than two lines on a caption or a line over the limit", () => {
    const text =
      "Esteban edita Reels en Fort Lauderdale con el material que envías, pone subtítulos legibles y cierra con una sola acción. ¿Quieres probar con un video? Escríbele por WhatsApp.";
    for (const max of CAPTION_LINE_LENGTHS) {
      for (const card of splitCaptions(text, max)) {
        expect(card.lines.length).toBeLessThanOrEqual(2);
        for (const line of card.lines) expect(line.length).toBeLessThanOrEqual(max);
      }
    }
  });

  it("starts a new caption after each sentence and keeps 5:30 or $1.50 whole", () => {
    const cards = splitCaptions("Open at 5:30. Coffee is $1.50 today!", 32);
    expect(cards.map((c) => c.lines.join(" "))).toEqual(["Open at 5:30.", "Coffee is $1.50 today!"]);
  });

  it("keeps the Spanish opening question mark", () => {
    expect(splitCaptions("¿Buscas un editor? Escríbenos.", 32)[0].lines[0]).toBe("¿Buscas un editor?");
  });

  it("returns nothing for empty text", () => {
    expect(splitCaptions("   ")).toEqual([]);
  });

  it("times the captions over the video length and writes SRT", () => {
    const timed = timeCaptions(splitCaptions("One. Two words here."), 4);
    expect(timed[0].start).toBe(0);
    expect(timed[timed.length - 1].end).toBe(4);
    const srt = captionsToSrt(timed);
    expect(srt).toContain("1\n00:00:00,000 --> ");
    expect(srt).toContain(" --> 00:00:04,000\nTwo words here.");
    expect(captionsToSrt(splitCaptions("No timing."))).toBe("");
  });

  it("renders in both languages with the subtitling price and a WhatsApp link", () => {
    const sub = usd(SUBTITLING_PRICES.perShortVideo);
    for (const locale of ["en", "es"] as const) {
      const html = renderToStaticMarkup(React.createElement(CaptionLineSplitter, { locale }));
      expect(html).toContain('data-section="caption_line_splitter"');
      expect(html).toContain(sub);
      expect(html).toContain('href="https://wa.me/');
    }
  });

  it("is embedded on the caption-styles guide pair", () => {
    expect(readFileSync("components/guide-pages.tsx", "utf8")).toContain("<CaptionLineSplitter locale={locale} />");
  });
});

describe("caption tool links the Fort Lauderdale Reels pages", () => {
  it("points EN to the English page and ES to the Spanish page", () => {
    const en = renderToStaticMarkup(React.createElement(CaptionLineSplitter, { locale: "en" }));
    const es = renderToStaticMarkup(React.createElement(CaptionLineSplitter, { locale: "es" }));
    expect(en).toContain('href="/services/reels-editor-fort-lauderdale"');
    expect(es).toContain('href="/es/editor-de-reels-fort-lauderdale"');
  });
});
