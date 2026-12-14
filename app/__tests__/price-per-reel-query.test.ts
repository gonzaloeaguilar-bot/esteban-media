import { describe, expect, it } from "vitest";
import { getGuideById } from "@/lib/guides";
import { SHORT_FORM, usd } from "@/lib/pricing";

// 2026-12-14 influencer reverse funnel: Google autocomplete (hl=es) suggests
// "cuanto cobra un editor de video por reel". The Spanish short-form cost guide
// answered "¿Cuánto cuesta editar un reel?" but never the creator's own words.
describe("price per reel question on the Spanish short-form cost guide", () => {
  it("answers in the words people type, with the price from lib/pricing.ts", () => {
    const faq = getGuideById("es", "short-form-editor-cost-guide")!.faqs?.find(
      (f) => f.question === "¿Cuánto cobra un editor de video por reel?",
    );
    expect(faq).toBeDefined();
    expect(faq!.answer).toContain(usd(SHORT_FORM.perVideoFrom));
    expect(faq!.answer).toContain(`${usd(SHORT_FORM.marketMin)}–${usd(SHORT_FORM.marketMax)}`);
  });
});
