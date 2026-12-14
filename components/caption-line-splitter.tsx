"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Copy, MessageCircle } from "lucide-react";

import {
  CAPTION_LINE_LENGTHS,
  CAPTION_TEXT_MAX,
  DEFAULT_CAPTION_LINE_LENGTH,
  captionsToSrt,
  splitCaptions,
  timeCaptions,
  type CaptionLineLength,
} from "@/lib/caption-lines";
import { captionGuidePriceLine } from "@/lib/caption-guide-price";
import { whatsappHref } from "@/lib/packages";
import { site } from "@/lib/site";

type Locale = "en" | "es";

const COPY = {
  en: {
    eyebrow: "Free tool",
    title: "Split your script into readable Reel captions",
    intro:
      "Paste what is said in the video. The tool breaks it into captions of two short lines at most, starting a new caption where a sentence ends, as the guide above recommends.",
    textLabel: "What is said in the video",
    placeholder: "We open at five, and Thursday is half-price oysters.",
    lengthLabel: "Most characters per line",
    lengthChoices: { 24: "24 (big text)", 32: "32", 42: "42 (small text)" } as Record<CaptionLineLength, string>,
    secondsLabel: "Video length in seconds (optional, for timing)",
    result: (n: number) => (n === 1 ? "1 caption" : `${n} captions`),
    empty: "Your captions appear here as you type.",
    copySrt: "Copy as SRT",
    copied: "Copied",
    srtHint: "Add the video length to get an SRT file with rough timings to fine-tune in your editor.",
    ctaTitle: "Rather have Esteban caption it?",
    whatsapp: "Send it on WhatsApp",
    reelsHref: "/services/reels-editor-fort-lauderdale",
    reelsLabel: "Reels editor in Fort Lauderdale",
    reelsLead: "Need the whole Reel edited, not only the captions? See the",
    // Static on purpose: the site script adds "(via X)" to the link once on load,
    // and a message that changed with every keystroke would drop that tag.
    message: "Hi Esteban, I split my script with your caption tool and I want you to subtitle the video.",
  },
  es: {
    eyebrow: "Herramienta gratis",
    title: "Divide tu guion en subtítulos legibles para Reels",
    intro:
      "Pega lo que se dice en el video. La herramienta lo parte en subtítulos de dos líneas cortas como máximo y empieza uno nuevo donde termina cada frase, como recomienda la guía de arriba.",
    textLabel: "Lo que se dice en el video",
    placeholder: "Abrimos a las cinco, y el jueves hay ostras a mitad de precio.",
    lengthLabel: "Máximo de caracteres por línea",
    lengthChoices: { 24: "24 (texto grande)", 32: "32", 42: "42 (texto pequeño)" } as Record<CaptionLineLength, string>,
    secondsLabel: "Duración del video en segundos (opcional, para los tiempos)",
    result: (n: number) => (n === 1 ? "1 subtítulo" : `${n} subtítulos`),
    empty: "Tus subtítulos aparecen aquí mientras escribes.",
    copySrt: "Copiar como SRT",
    copied: "Copiado",
    srtHint: "Agrega la duración del video para obtener un archivo SRT con tiempos aproximados que ajustas en tu editor.",
    ctaTitle: "¿Prefieres que Esteban lo subtitule?",
    whatsapp: "Enviarlo por WhatsApp",
    reelsHref: "/es/editor-de-reels-fort-lauderdale",
    reelsLabel: "editor de Reels en Fort Lauderdale",
    reelsLead: "¿Necesitas editar el Reel completo, no solo los subtítulos? Mira el",
    message: "Hola Esteban, dividí mi guion con tu herramienta de subtítulos y quiero que subtitules el video.",
  },
} as const;

function formatSeconds(value: number): string {
  return value.toFixed(1);
}

/**
 * Free caption tool on the caption-styles guides (EN 587 impressions, ES 112,
 * GSC 90d to 2026-12-11), the pages that draw the most search traffic after the
 * home page. Runs entirely in the browser: nothing typed is sent anywhere.
 */
export function CaptionLineSplitter({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const [text, setText] = useState("");
  const [maxChars, setMaxChars] = useState<CaptionLineLength>(DEFAULT_CAPTION_LINE_LENGTH);
  const [seconds, setSeconds] = useState("");
  const [copied, setCopied] = useState(false);

  const cards = useMemo(() => {
    const split = splitCaptions(text, maxChars);
    return timeCaptions(split, Number(seconds));
  }, [text, maxChars, seconds]);
  const srt = captionsToSrt(cards);
  const idBase = `caption-splitter-${locale}`;

  async function copySrt() {
    if (!srt || typeof navigator === "undefined" || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(srt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      data-section="caption_line_splitter"
      aria-labelledby={`${idBase}-title`}
      className="rounded-2xl border border-[#d6ccc0] bg-[#fbf6ef] p-6 shadow-sm sm:p-8"
    >
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9f3c27]">{c.eyebrow}</p>
      <h2 id={`${idBase}-title`} className="mt-2 max-w-2xl font-serif text-3xl leading-tight text-[#101214] sm:text-4xl">
        {c.title}
      </h2>
      <p className="mt-3 max-w-2xl leading-7 text-[#3f4548]">{c.intro}</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_minmax(0,22rem)]">
        <div className="space-y-4">
          <div>
            <label htmlFor={`${idBase}-text`} className="text-sm font-semibold text-[#101214]">
              {c.textLabel}
            </label>
            <textarea
              id={`${idBase}-text`}
              rows={5}
              maxLength={CAPTION_TEXT_MAX}
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder={c.placeholder}
              className="mt-2 w-full rounded-xl border border-[#b9afa2] bg-white px-4 py-3 text-base text-[#101214] placeholder:text-[#5a6066] focus:border-[#c84a2c] focus:outline-none"
            />
          </div>
          <fieldset>
            <legend className="text-sm font-semibold text-[#101214]">{c.lengthLabel}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {CAPTION_LINE_LENGTHS.map((value) => (
                <label
                  key={value}
                  className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-[#cfc4b7] bg-white px-4 text-sm font-medium text-[#252a2d] has-[:checked]:border-[#101214] has-[:checked]:bg-[#101214] has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#9f3c27]"
                >
                  <input
                    type="radio"
                    name={`${idBase}-length`}
                    value={value}
                    checked={maxChars === value}
                    onChange={() => setMaxChars(value)}
                    className="sr-only"
                  />
                  {c.lengthChoices[value]}
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor={`${idBase}-seconds`} className="text-sm font-semibold text-[#101214]">
              {c.secondsLabel}
            </label>
            <input
              id={`${idBase}-seconds`}
              type="number"
              inputMode="decimal"
              min={1}
              max={600}
              value={seconds}
              onChange={(event) => setSeconds(event.target.value)}
              className="mt-2 min-h-11 w-32 rounded-xl border border-[#b9afa2] bg-white px-3 text-base text-[#101214] focus:border-[#c84a2c] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-[#101214]" aria-live="polite">
            {cards.length ? c.result(cards.length) : c.empty}
          </p>
          <ol className="mt-3 max-h-96 space-y-3 overflow-y-auto rounded-2xl bg-[#101214] p-4">
            {cards.map((card, index) => (
              <li key={`${index}-${card.lines.join("|")}`} className="text-center">
                <span className="inline-block rounded-lg bg-black/60 px-3 py-1.5 text-base font-extrabold leading-snug text-white">
                  {card.lines.map((line, lineIndex) => (
                    <span key={lineIndex} className="block">
                      {line}
                    </span>
                  ))}
                </span>
                {card.start !== undefined && card.end !== undefined ? (
                  <span className="mt-1 block font-mono text-xs text-[#d8d0c7]">
                    {formatSeconds(card.start)}s – {formatSeconds(card.end)}s
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={copySrt}
            disabled={!srt}
            data-cta="caption_splitter_copy_srt"
            className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#101214] px-4 text-sm font-semibold text-[#101214] transition hover:bg-[#101214] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            {copied ? c.copied : c.copySrt}
          </button>
          {!srt ? <p className="mt-2 text-xs leading-5 text-[#5a6066]">{c.srtHint}</p> : null}
        </div>
      </div>

      <div className="mt-8 border-t border-[#ddd4c8] pt-6">
        <h3 className="font-serif text-2xl leading-tight text-[#101214]">{c.ctaTitle}</h3>
        <p className="mt-2 max-w-2xl font-medium leading-7 text-[#101214]">{captionGuidePriceLine(locale)}</p>
        <p className="mt-2 max-w-2xl leading-7 text-[#3f4548]">
          {c.reelsLead}{" "}
          <Link
            href={c.reelsHref}
            data-cta="caption_splitter_reels_ftl"
            className="font-medium text-[#9f3c27] underline decoration-[#e85d3e] underline-offset-4 hover:text-[var(--em-accent-ink)]"
          >
            {c.reelsLabel}
          </Link>
          .
        </p>
        <a
          href={whatsappHref(site.phone.e164, c.message)}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="caption_splitter_whatsapp"
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1faa55] px-5 text-sm font-semibold text-white hover:bg-[#178a44]"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          {c.whatsapp}
        </a>
      </div>
    </section>
  );
}
