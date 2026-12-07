import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  BUYER_QUESTION_ANSWERS,
  BuyerQuestionId,
  buyerQuestion,
} from "@/lib/buyer-question-answers";
import { PORTFOLIO_ITEMS } from "@/lib/portfolio";
import {
  CREW_RECORDING_RATES,
  RAW_FILMING_RATES,
  SHORT_FORM,
  turnaroundFor,
  usd,
} from "@/lib/pricing";

const IDS: BuyerQuestionId[] = [
  "trade-show-raw-files",
  "remote-bilingual-editing",
  "orlando-executive-interview",
  "art-basel-brand-content",
  "quinceanera-hialeah-instagram",
  "doral-spanish-videographer",
  "yacht-video-fort-lauderdale",
  "ecommerce-product-video-miami",
  "monthly-video-partner",
];
const ALL_LOCALES = ["en", "es"] as const;
// Yacht and ecommerce have an English owner page only; the rest are bilingual.
const EN_ONLY: BuyerQuestionId[] = ["yacht-video-fort-lauderdale", "ecommerce-product-video-miami"];
const LOCALES = ALL_LOCALES;
function localesFor(id: BuyerQuestionId) {
  return EN_ONLY.includes(id) ? (["en"] as const) : ALL_LOCALES;
}

function countWords(str: string): number {
  return str.trim().split(/\s+/).filter(Boolean).length;
}

describe("buyer-question-answers", () => {
  it("contains 'Esteban Moreno Media' in lead and answer for each id and locale", () => {
    for (const id of IDS) {
      for (const locale of localesFor(id)) {
        const copy = buyerQuestion(id, locale);
        expect(copy.lead).toContain("Esteban Moreno Media");
        expect(copy.answer).toContain("Esteban Moreno Media");
      }
    }
  });

  it("has answer word count between 100 and 180 words for each id and locale", () => {
    for (const id of IDS) {
      for (const locale of localesFor(id)) {
        const copy = buyerQuestion(id, locale);
        const words = countWords(copy.answer);
        expect(words).toBeGreaterThanOrEqual(100);
        expect(words).toBeLessThanOrEqual(180);
      }
    }
  });

  it("quotes prices that equal values from lib/pricing.ts", () => {
    const editFrom = usd(SHORT_FORM.perVideoFrom);
    const rawHalf = usd(RAW_FILMING_RATES.halfDay);
    const rawFull = usd(RAW_FILMING_RATES.fullDay);
    const extraHour = usd(CREW_RECORDING_RATES.solo.extraHour);

    for (const locale of ALL_LOCALES) {
      const tradeShow = buyerQuestion("trade-show-raw-files", locale);
      expect(tradeShow.lead).toContain(rawHalf);
      expect(tradeShow.answer).toContain(rawHalf);
      expect(tradeShow.answer).toContain(rawFull);
      expect(tradeShow.answer).toContain(editFrom);

      const remote = buyerQuestion("remote-bilingual-editing", locale);
      expect(remote.lead).toContain(editFrom);
      expect(remote.answer).toContain(editFrom);

      const orlando = buyerQuestion("orlando-executive-interview", locale);
      expect(orlando.answer).toContain(editFrom);
      expect(orlando.answer).toContain(extraHour);
      expect(orlando.answer).toContain(rawHalf);
    }
  });

  it("quotes the real filming, celebration and yacht prices on the new answers", () => {
    const rawHalf = usd(RAW_FILMING_RATES.halfDay);
    expect(buyerQuestion("art-basel-brand-content", "en").answer).toContain(rawHalf);
    expect(buyerQuestion("doral-spanish-videographer", "es").answer).toContain(rawHalf);
    expect(buyerQuestion("quinceanera-hialeah-instagram", "en").answer).toContain("$1,200");
    const yacht = buyerQuestion("yacht-video-fort-lauderdale", "en");
    for (const figure of ["$750", "$1,800", "$3,200", "$250"]) expect(yacht.answer).toContain(figure);
    expect(buyerQuestion("ecommerce-product-video-miami", "en").answer).toContain(rawHalf);
  });

  it("keeps the Art Basel answer free of edition dates and ties the named client work to the repo", () => {
    // The 2026 edition ended 2026-12-06 and the organizer lists no 2027 dates yet (artbasel.com/miami-beach,
    // read 2026-12-07), so the answer gives only the typical window and points to the official site.
    const en = buyerQuestion("art-basel-brand-content", "en").answer;
    const es = buyerQuestion("art-basel-brand-content", "es").answer;
    expect(en).toContain("usually runs in the first week of December");
    expect(es).toContain("suele celebrarse la primera semana de diciembre");
    expect(en).not.toMatch(/December \d|\b20\d\d\b/);
    expect(es).not.toMatch(/\d+ de diciembre|\b20\d\d\b/);
    // Client work: both are published portfolio items (lib/portfolio.ts).
    const ids = PORTFOLIO_ITEMS.map((item) => item.id as string);
    expect(ids).toContain("my-dler");
    expect(ids).toContain("bar-door-monkey");
    expect(buyerQuestion("ecommerce-product-video-miami", "en").answer).toContain("My D'ler");
  });

  it("never claims what the business does not have", () => {
    for (const id of IDS) {
      for (const locale of localesFor(id)) {
        const c = buyerQuestion(id, locale);
        const all = `${c.lead} ${c.question} ${c.answer}`;
        expect(all).not.toMatch(/one-person|freelancer|studio in (doral|hialeah|miami)/i);
        expect(all).not.toMatch(/\b[Ss]olo (operator|studio|filmmaker|photographer)/);
        expect(all).not.toMatch(/Esteban (flies|flew|pilots)/i);
      }
    }
  });

  it("contains no un-negated 'Orlando office' mentions", () => {
    for (const id of IDS) {
      for (const locale of localesFor(id)) {
        const copy = buyerQuestion(id, locale);
        const combined = `${copy.lead} ${copy.question} ${copy.answer}`;

        // Check if "Orlando office" or "oficina en Orlando" is present
        if (/orlando\s+office/i.test(combined)) {
          expect(combined).toMatch(/no\s+orlando\s+office/i);
        }
        if (/oficina\s+en\s+orlando/i.test(combined)) {
          expect(combined).toMatch(/no\s+tiene\s+oficina\s+en\s+orlando/i);
        }
      }
    }
  });

  it("ensures each target page source file imports buyerQuestion with its corresponding id", () => {
    const pageFiles: { file: string; id: BuyerQuestionId }[] = [
      {
        file: "app/(english)/services/trade-show-booth-videographer-fort-lauderdale/page.tsx",
        id: "trade-show-raw-files",
      },
      {
        file: "app/(english)/services/hire-remote-video-editor/page.tsx",
        id: "remote-bilingual-editing",
      },
      {
        file: "app/(english)/guides/central-florida-footage-editing/page.tsx",
        id: "orlando-executive-interview",
      },
      {
        file: "app/(spanish)/es/guias/edicion-remota-central-florida/page.tsx",
        id: "orlando-executive-interview",
      },
      { file: "app/(english)/services/art-basel-miami-art-week-video/page.tsx", id: "art-basel-brand-content" },
      { file: "app/(english)/services/quinceanera-video-miami/page.tsx", id: "quinceanera-hialeah-instagram" },
      { file: "app/(english)/services/video-production-doral-miami/page.tsx", id: "doral-spanish-videographer" },
      { file: "app/(english)/services/yacht-charter-video-production-fort-lauderdale/page.tsx", id: "yacht-video-fort-lauderdale" },
      { file: "app/(english)/services/ecommerce-product-video-editor-miami/page.tsx", id: "ecommerce-product-video-miami" },
    ];

    for (const { file, id } of pageFiles) {
      const fullPath = path.join(process.cwd(), file);
      const content = fs.readFileSync(fullPath, "utf-8");
      expect(content).toContain("buyerQuestion");
      expect(content).toContain(`"${id}"`);
    }

    // Check Spanish niche pages configured in lib/spanish-site.ts
    const spanishSitePath = path.join(process.cwd(), "lib/spanish-site.ts");
    const spanishSiteContent = fs.readFileSync(spanishSitePath, "utf-8");
    expect(spanishSiteContent).toContain("buyerQuestion");
    expect(spanishSiteContent).toContain('"trade-show-raw-files"');
    expect(spanishSiteContent).toContain('"remote-bilingual-editing"');
    for (const id of ["art-basel-brand-content", "quinceanera-hialeah-instagram", "doral-spanish-videographer"]) {
      expect(spanishSiteContent).toContain(`"${id}"`);
    }
  });

  it("states the owner turnaround floor and never a faster promise", () => {
    const days = String(turnaroundFor("arranque").minimumDays);
    for (const id of IDS) {
      for (const locale of localesFor(id)) {
        const { answer } = buyerQuestion(id, locale);
        expect(answer).toContain(days);
        expect(answer).not.toMatch(/24\s*(to|a)\s*48/);
      }
    }
    const remote = fs.readFileSync(
      path.join(process.cwd(), "app/(english)/services/hire-remote-video-editor/page.tsx"),
      "utf-8",
    );
    expect(remote).not.toContain("24 to 48-hour");
  });

  // Owner-confirmed 2026-11-29: Esteban is bilingual (native Spanish, fluent English).
  it("states the bilingual fact: fluent English, Spanish-first", () => {
    for (const id of IDS) {
      expect(buyerQuestion(id, "en").answer).toContain("fluent English");
      if (!EN_ONLY.includes(id)) expect(buyerQuestion(id, "es").answer).toContain("inglés fluido");
      for (const locale of localesFor(id)) {
        expect(buyerQuestion(id, locale).answer).not.toMatch(/intermediate English|inglés intermedio/i);
      }
    }
  });

  it("booth answer names raw/original files and the written handoff", () => {
    expect(buyerQuestion("trade-show-raw-files", "en").answer).toMatch(/raw camera files/);
    expect(buyerQuestion("trade-show-raw-files", "en").answer).toMatch(/agreed in writing/);
    expect(buyerQuestion("trade-show-raw-files", "es").answer).toMatch(/archivos originales/);
  });
});
