import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const read = (rel: string) => readFileSync(resolve(root, rel), "utf8");

describe("demand-wave 2026-12-14: contact EN/ES depth, pricing FAQ, and All-In links", () => {
  const en = read("app/(english)/contact/page.tsx");
  const es = read("app/(spanish)/es/contacto/page.tsx");

  it("includes the starting-prices FAQ in both EN and ES contact pages using canonical pricing constants", () => {
    expect(en).toContain("What are the starting prices for video editing and South Florida filming?");
    expect(en).toContain("usd(SHORT_FORM.perVideoFrom)");
    expect(en).toContain("usd(FILMING_RATES.halfDay)");
    expect(en).toContain("usd(FILMING_RATES.fullDay)");

    expect(es).toContain("¿Cuáles son los precios base de edición de video y grabación en South Florida?");
    expect(es).toContain("usd(SHORT_FORM.perVideoFrom)");
    expect(es).toContain("usd(FILMING_RATES.halfDay)");
    expect(es).toContain("usd(FILMING_RATES.fullDay)");
    expect(es).toContain("material suministrado por el cliente");
  });

  it("links contextually to /pricing/all-in and /es/precios/todo-incluido from contact guides disclosure", () => {
    expect(en).toContain('href="/pricing"');
    expect(en).toContain('href="/pricing/all-in"');
    expect(es).toContain('href="/es/precios"');
    expect(es).toContain('href="/es/precios/todo-incluido"');
  });

  it("keeps EN/ES parity on what-to-send and verified client reviews", () => {
    expect(en).toContain('data-section="contact_what_to_send"');
    expect(es).toContain('data-section="contact_what_to_send"');
    expect(en).toContain('<ClientReviews locale="en" />');
    expect(es).toContain('<ClientReviews locale="es" />');
  });
});
