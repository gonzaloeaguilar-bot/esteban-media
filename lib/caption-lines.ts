/**
 * Caption line splitter used by the free tool on the caption-styles guides
 * (2026-12-14). The guide's own rule: "keep each caption to two short lines of
 * a few words" and break lines where the sentence breaks. The visitor picks the
 * line length; nothing here claims a platform limit.
 */

export const CAPTION_LINE_LENGTHS = [24, 32, 42] as const;
export type CaptionLineLength = (typeof CAPTION_LINE_LENGTHS)[number];
export const DEFAULT_CAPTION_LINE_LENGTH: CaptionLineLength = 32;
export const CAPTION_TEXT_MAX = 1500;

export type CaptionCard = {
  lines: string[];
  /** Start and end in seconds, only when the visitor gave the video length. */
  start?: number;
  end?: number;
};

/** Split after commas, semicolons, colons and sentence ends, keeping the mark. */
function phrases(text: string): { text: string; endsSentence: boolean }[] {
  const clean = text.replace(/\s+/g, " ").trim().slice(0, CAPTION_TEXT_MAX);
  if (!clean) return [];
  // Only a mark followed by a space ends a phrase, so "5:30" or "$1.50" stay whole.
  return clean
    .split(/(?<=[,;:.!?…])\s+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => ({ text: part, endsSentence: /[.!?…]$/.test(part) }));
}

/** Greedy word wrap; a single word longer than the limit stays whole on its own line. */
function greedy(words: string[], max: number): string[] {
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= max) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/** Same number of lines as the greedy wrap, but evened out so no line is a lone word. */
function wrap(phrase: string, max: number): string[] {
  const words = phrase.split(" ");
  const lines = greedy(words, max);
  if (lines.length < 2) return lines;
  for (let width = Math.ceil(phrase.length / lines.length); width < max; width += 1) {
    const balanced = greedy(words, width);
    if (balanced.length === lines.length) return balanced;
  }
  return lines;
}

/**
 * Two lines per card at most. A short phrase joins the line before it when it
 * fits; a phrase that would straddle two cards starts a new one; a new card
 * starts after a sentence ends.
 */
export function splitCaptions(text: string, maxChars: number = DEFAULT_CAPTION_LINE_LENGTH): CaptionCard[] {
  const cards: CaptionCard[] = [];
  let card: string[] = [];
  const flush = () => {
    if (card.length) cards.push({ lines: card });
    card = [];
  };

  for (const phrase of phrases(text)) {
    const lines = wrap(phrase.text, maxChars);
    const last = card[card.length - 1];
    if (lines.length === 1 && last && last.length + 1 + lines[0].length <= maxChars) {
      card[card.length - 1] = `${last} ${lines[0]}`;
    } else {
      if (card.length + lines.length > 2) flush();
      for (const line of lines) {
        if (card.length === 2) flush();
        card.push(line);
      }
    }
    if (phrase.endsSentence) flush();
  }
  flush();
  return cards;
}

/** Spread the video length over the cards by character count. */
export function timeCaptions(cards: CaptionCard[], seconds: number): CaptionCard[] {
  if (!Number.isFinite(seconds) || seconds <= 0 || cards.length === 0) return cards;
  const weights = cards.map((c) => Math.max(1, c.lines.join(" ").length));
  const total = weights.reduce((a, b) => a + b, 0);
  let cursor = 0;
  return cards.map((c, i) => {
    const start = cursor;
    cursor = i === cards.length - 1 ? seconds : cursor + (seconds * weights[i]) / total;
    return { ...c, start, end: cursor };
  });
}

function srtTime(seconds: number): string {
  const ms = Math.round(seconds * 1000);
  const h = Math.floor(ms / 3_600_000);
  const m = Math.floor((ms % 3_600_000) / 60_000);
  const s = Math.floor((ms % 60_000) / 1000);
  const rest = ms % 1000;
  const pad = (n: number, w = 2) => String(n).padStart(w, "0");
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(rest, 3)}`;
}

/** SubRip text for timed cards; empty when the cards have no times. */
export function captionsToSrt(cards: CaptionCard[]): string {
  if (!cards.length || cards.some((c) => c.start === undefined || c.end === undefined)) return "";
  return cards
    .map((c, i) => `${i + 1}\n${srtTime(c.start!)} --> ${srtTime(c.end!)}\n${c.lines.join("\n")}\n`)
    .join("\n");
}
