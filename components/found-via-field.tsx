"use client";

import { useState } from "react";

import {
  FOUND_QUERY_MAX,
  FOUND_VIA_ASKS_QUERY,
  FOUND_VIA_QUICK_CHOICES,
  isFoundVia,
  type FoundVia,
} from "@/lib/lead-responder";

type FoundViaFieldProps = {
  locale: "en" | "es";
  /** Prefix for the input ids, unique per form on the page. */
  idPrefix: string;
  foundVia: FoundVia | "";
  foundQuery: string;
  onFoundViaChange: (value: FoundVia | "") => void;
  onFoundQueryChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
  labelClassName?: string;
  controlClassName?: string;
  /** "dark" for the ink-background forms (home contact, hero intake, funnel). */
  tone?: "light" | "dark";
  /** Overrides the question text, e.g. the first-person "How did you find me?". */
  question?: string;
  /**
   * 2026-12-14: required by default. found_via was empty on all 4 real web
   * leads (Oct 14-Dec 9) while it was an optional select; one tap is the ask.
   */
  required?: boolean;
};

type Copy = {
  question: string;
  required: string;
  optional: string;
  queryQuestion: string;
  queryPlaceholder: string;
  labels: Record<FoundVia, string>;
};

const COPY: Record<"en" | "es", Copy> = {
  en: {
    question: "How did you find us?",
    required: "Pick one so Esteban knows where you came from.",
    optional: "optional",
    queryQuestion: "What did you type or ask?",
    queryPlaceholder: "e.g. video editor for restaurants in Miami",
    labels: {
      chatgpt: "ChatGPT",
      muse: "Muse",
      grok: "Grok",
      gemini: "Gemini",
      perplexity: "Perplexity",
      claude: "Claude",
      other_ai: "Another AI",
      google_search: "Google",
      google_maps: "Google Maps",
      instagram: "Instagram",
      linkedin: "LinkedIn",
      tiktok: "TikTok",
      directory: "Yelp or a directory",
      referral: "Someone recommended you",
      other: "Something else",
    },
  },
  es: {
    question: "¿Cómo nos encontraste?",
    required: "Elige una para que Esteban sepa de dónde llegaste.",
    optional: "opcional",
    queryQuestion: "¿Qué escribiste o preguntaste?",
    queryPlaceholder: "ej. editor de video para restaurantes en Miami",
    labels: {
      chatgpt: "ChatGPT",
      muse: "Muse",
      grok: "Grok",
      gemini: "Gemini",
      perplexity: "Perplexity",
      claude: "Claude",
      other_ai: "Otra IA",
      google_search: "Google",
      google_maps: "Google Maps",
      instagram: "Instagram",
      linkedin: "LinkedIn",
      tiktok: "TikTok",
      directory: "Yelp o un directorio",
      referral: "Me lo recomendaron",
      other: "Otro",
    },
  },
};

const TONE = {
  light: {
    legend: "text-sm font-medium text-[#101214]",
    chip:
      "border-[#cfc4b7] bg-[#fbf6ef] text-[#252a2d] hover:border-[#9f3c27] has-[:checked]:border-[#101214] has-[:checked]:bg-[#101214] has-[:checked]:text-white has-[:focus-visible]:ring-[#9f3c27]",
    error: "text-[#9f3c27]",
  },
  dark: {
    legend: "text-sm font-medium text-white",
    chip:
      "border-white/25 bg-white/5 text-white hover:border-white/60 has-[:checked]:border-[#f6f1ea] has-[:checked]:bg-[#f6f1ea] has-[:checked]:text-[#101214] has-[:focus-visible]:ring-[#f6f1ea]",
    error: "text-[#f7b9aa]",
  },
} as const;

export function foundViaAsksQuery(foundVia: FoundVia | ""): boolean {
  return foundVia !== "" && FOUND_VIA_ASKS_QUERY.has(foundVia);
}

/**
 * Lead-payload fields for the answer. The typed words only ride to /api/lead
 * (and the lead summary); GA4 gets the slug alone via trackLeadSubmit.
 */
export function foundViaPayload(foundVia: FoundVia | "", foundQuery: string) {
  return {
    ...(foundVia ? { foundVia } : {}),
    ...(foundViaAsksQuery(foundVia) && foundQuery.trim()
      ? { foundQuery: foundQuery.trim().slice(0, FOUND_QUERY_MAX) }
      : {}),
  };
}

/**
 * "How did you find us?" as one tap: a radio group drawn as chips, required by
 * default (native `required` on the group, so the browser blocks the submit and
 * the inline message explains why). For an AI or Google answer it also offers
 * an optional box for the words typed.
 */
export function FoundViaField({
  locale,
  idPrefix,
  foundVia,
  foundQuery,
  onFoundViaChange,
  onFoundQueryChange,
  disabled = false,
  className,
  labelClassName,
  controlClassName,
  tone = "light",
  question,
  required = true,
}: FoundViaFieldProps) {
  const copy = COPY[locale];
  const styles = TONE[tone];
  const [missing, setMissing] = useState(false);
  const groupId = `${idPrefix}-found-via-${locale}`;
  const errorId = `${groupId}-error`;
  const queryId = `${idPrefix}-found-query-${locale}`;

  return (
    <div className={className}>
      <fieldset
        aria-describedby={missing ? errorId : undefined}
        disabled={disabled}
      >
        <legend className={labelClassName ?? styles.legend}>
          {question ?? copy.question}
          {required ? null : (
            <> <span className="font-normal opacity-80">({copy.optional})</span></>
          )}
        </legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {FOUND_VIA_QUICK_CHOICES.map((value, index) => (
            <label
              key={value}
              className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm font-medium transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-offset-1 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-70 ${styles.chip}`}
            >
              <input
                type="radio"
                name="foundVia"
                value={value}
                checked={foundVia === value}
                required={required && index === 0}
                onChange={(event) => {
                  onFoundViaChange(isFoundVia(event.target.value) ? event.target.value : "");
                  onFoundQueryChange("");
                  setMissing(false);
                }}
                onInvalid={(event) => {
                  // Replace the browser bubble (it points at a hidden input)
                  // with the inline message below; the submit stays blocked.
                  event.preventDefault();
                  setMissing(true);
                  if (index === 0) event.currentTarget.focus();
                }}
                className="sr-only"
              />
              {copy.labels[value]}
            </label>
          ))}
        </div>
        {missing && !foundVia ? (
          <p id={errorId} role="alert" className={`mt-2 text-sm ${styles.error}`}>
            {copy.required}
          </p>
        ) : null}
      </fieldset>
      {foundViaAsksQuery(foundVia) && (
        <>
          <label htmlFor={queryId} className={`mt-3 block ${labelClassName ?? styles.legend}`}>
            {copy.queryQuestion} <span className="font-normal opacity-80">({copy.optional})</span>
          </label>
          <input
            id={queryId}
            name="foundQuery"
            type="text"
            maxLength={FOUND_QUERY_MAX}
            value={foundQuery}
            disabled={disabled}
            onChange={(event) => onFoundQueryChange(event.target.value)}
            placeholder={copy.queryPlaceholder}
            className={controlClassName}
          />
        </>
      )}
    </div>
  );
}
