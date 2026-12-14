import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi, afterEach } from "vitest";

import { foundViaPayload } from "@/components/found-via-field";
import { trackLeadSubmit, trackServiceInterest } from "@/lib/analytics-events";

function source(path: string) {
  return readFileSync(join(process.cwd(), path), "utf8");
}

const LEAD_FORMS = [
  "components/video-budget-estimator.tsx",
  "components/video-strategy-assessment.tsx",
  "components/video-brief-builder.tsx",
  "components/script-and-overlay-kit.tsx",
  "components/daily-publish-prompt.tsx",
  "components/daily-shot-list-planner.tsx",
  "components/daily-script-pacing-calculator.tsx",
  "components/contact-cta.tsx",
  "components/hero-project-intake.tsx",
  "components/website-project-intake.tsx",
  "components/home-path-funnel.tsx",
];

afterEach(() => {
  delete (globalThis as { window?: unknown }).window;
});

describe("confirmed lead instrumentation", () => {
  it("sends only the form identity and locale, never PII", () => {
    const gtag = vi.fn();
    (globalThis as { window?: unknown }).window = { gtag };

    trackLeadSubmit("budget-estimator", "es");

    expect(gtag).toHaveBeenCalledTimes(2);
    const [command, name, params] = gtag.mock.calls[0];
    expect(command).toBe("event");
    expect(name).toBe("lead_submit");
    expect(params).toEqual({ lead_source: "budget-estimator", locale: "es" });

    expect(gtag).toHaveBeenLastCalledWith("event", "contact_intent", {
      contact_method: "form_submit",
      lead_source: "budget-estimator",
      locale: "es",
    });

    // The PII the forms collect must never reach GA4.
    for (const event of gtag.mock.calls) {
      const eventParams = event[2] as Record<string, unknown>;
      for (const forbidden of ["email", "name", "phone", "company", "notes"]) {
        expect(Object.keys(eventParams)).not.toContain(forbidden);
      }
    }
  });

  it("adds only the found_via slug, never the visitor's typed words", () => {
    const gtag = vi.fn();
    (globalThis as { window?: unknown }).window = { gtag };

    trackLeadSubmit("contact", "en", "chatgpt");

    expect(gtag).toHaveBeenNthCalledWith(1, "event", "lead_submit", {
      lead_source: "contact",
      locale: "en",
      found_via: "chatgpt",
      lead_source_self_reported: "chatgpt",
    });
    expect(gtag).toHaveBeenNthCalledWith(2, "event", "contact_intent", {
      contact_method: "form_submit",
      lead_source: "contact",
      locale: "en",
      found_via: "chatgpt",
      lead_source_self_reported: "chatgpt",
    });
    for (const event of gtag.mock.calls) {
      expect(Object.keys(event[2] as object)).not.toContain("found_query");
    }
  });

  it("sends an event delivery preference only as a coarse, non-PII submit parameter", () => {
    const gtag = vi.fn();
    (globalThis as { window?: unknown }).window = { gtag };
    trackLeadSubmit("event-attendee-interview", "en", "gemini", "both");
    expect(gtag).toHaveBeenNthCalledWith(1, "event", "lead_submit", expect.objectContaining({
      lead_source: "event-attendee-interview", event_delivery_preference: "both",
    }));
    expect(gtag.mock.calls[0][2]).not.toHaveProperty("notes");
  });

  it("the homepage form asks how the visitor found Esteban, as a required one-tap choice, in both locales", () => {
    const contact = source("components/contact-cta.tsx");
    // ContactCta takes a locale prop (it renders on both "/" and "/es"); the
    // question text lives in its COPY table and is passed to the shared field.
    expect(contact).toContain("How did you find me?");
    expect(contact).toContain("¿Cómo nos encontró?");
    expect(contact).toContain("<FoundViaField");
    expect(contact).toContain("question={c.foundViaQuestion}");
    expect(contact).toContain("...foundViaPayload(foundVia, foundQuery)");
    expect(contact).toContain('trackLeadSubmit("contact", locale, foundVia || "not_answered")');
  });

  it("does nothing when gtag is unavailable rather than throwing", () => {
    expect(() => trackLeadSubmit("script-kit", "en")).not.toThrow();
  });

  it("records service interest without visitor or form data", () => {
    const gtag = vi.fn();
    (globalThis as { window?: unknown }).window = { gtag };

    trackServiceInterest("web-automation", "en");

    expect(gtag).toHaveBeenCalledWith("event", "service_interest", {
      service: "web-automation",
      locale: "en",
    });
  });

  it("every form that POSTs to /api/lead also reports lead_submit", () => {
    for (const path of LEAD_FORMS) {
      const contents = source(path);
      expect(contents, `${path} should POST to /api/lead`).toContain("/api/lead");
      expect(contents, `${path} is missing lead_submit tracking`).toContain(
        "trackLeadSubmit",
      );
    }
  });

  it("registers lead_source as a GA4 custom dimension so it is reportable", () => {
    expect(source("scripts/ga4-provision.mjs")).toContain('parameterName: "lead_source"');
    expect(source("scripts/ga4-provision.mjs")).toContain('parameterName: "service"');
  });

  it("provisions lead_submit as a GA4 key event", () => {
    const provisioning = source("scripts/ga4-provision.mjs");
    expect(provisioning).toContain("ensureLeadSubmitKeyEvent");
    expect(provisioning).toContain('eventName: "lead_submit"');
  });

  it("starts the homepage decision in the package chooser while preserving tracked intake components", () => {
    const hero = source("components/hero-video.tsx");
    const intake = source("components/hero-project-intake.tsx");
    const contact = source("components/contact-cta.tsx");

    expect(hero).not.toContain("<HeroProjectIntake locale={locale} />");
    expect(hero).toContain('href="#start"');
    expect(hero).toContain('data-cta="hero_choose_package"');
    expect(hero).toContain('{isSpanish ? "Elegir paquete" : "Choose a package"}');
    expect(intake).toContain('source: "hero-intake"');
    expect(intake).toContain('name="email"');
    expect(intake).toContain('name="projectNeed"');
    expect(intake).toContain('trackLeadSubmit("hero-intake", locale, foundVia || "not_answered")');
    expect(intake).toContain("<FoundViaField");
    expect(intake).toContain("...foundViaPayload(foundVia, foundQuery)");
    expect(contact).toContain('source: "contact"');
    expect(contact).toContain('trackLeadSubmit("contact", locale, foundVia');
  });

  it("places a tracked direct intake on both website-design commercial routes", () => {
    const intake = source("components/website-project-intake.tsx");

    expect(intake).toContain('source = "website-design-intake"');
    expect(intake).toContain('trackLeadSubmit(source, locale, foundVia || "not_answered")');
    expect(source("app/(english)/services/website-design-fort-lauderdale/page.tsx"))
      .toContain('<WebsiteProjectIntake locale="en" />');
    expect(source("app/(spanish)/es/diseno-web-fort-lauderdale/page.tsx"))
      .toContain('<WebsiteProjectIntake locale="es" />');
  });

  it("the /contact brief builder and the website intake ask how the visitor found Esteban", () => {
    const field = source("components/found-via-field.tsx");
    expect(field).toContain("How did you find us?");
    expect(field).toContain("¿Cómo nos encontraste?");
    expect(field).toContain("¿Qué escribiste o preguntaste?");
    expect(field).toContain('name="foundVia"');
    expect(field).toContain('name="foundQuery"');
    // 2026-12-14: the choice is required by default (found_via was empty on
    // every real web lead while it was optional); the typed words stay optional.
    expect(field).toContain("required = true");
    expect(field).toContain('type="radio"');
    expect(field).toContain("required={required && index === 0}");

    const brief = source("components/video-brief-builder.tsx");
    expect(brief).toContain("<FoundViaField");
    expect(brief).toContain("...foundViaPayload(foundVia, foundQuery)");
    expect(brief).toContain('trackLeadSubmit(source, locale, foundVia || "not_answered", eventDeliveryPreference || undefined)');

    const website = source("components/website-project-intake.tsx");
    expect(website).toContain("<FoundViaField");
    expect(website).toContain("...foundViaPayload(foundVia, foundQuery)");
  });

  it("sends the typed words only to the lead payload, and only for AI/search answers", () => {
    expect(foundViaPayload("", "anything")).toEqual({});
    expect(foundViaPayload("instagram", "ignored words")).toEqual({ foundVia: "instagram" });
    expect(foundViaPayload("chatgpt", "  ")).toEqual({ foundVia: "chatgpt" });
    expect(foundViaPayload("chatgpt", "  video editor miami  ")).toEqual({
      foundVia: "chatgpt",
      foundQuery: "video editor miami",
    });
    expect(foundViaPayload("muse", "  Fort Lauderdale conference video  ")).toEqual({
      foundVia: "muse",
      foundQuery: "Fort Lauderdale conference video",
    });
    expect(foundViaPayload("grok", "  Reels editor Miami  ")).toEqual({
      foundVia: "grok",
      foundQuery: "Reels editor Miami",
    });
    expect(foundViaPayload("google_search", "x".repeat(500)).foundQuery).toHaveLength(200);
  });

  it("fires lead event on success in home-path-funnel", () => {
    const funnel = source("components/home-path-funnel.tsx");
    expect(funnel).toContain('trackLeadSubmit("home-path-funnel", locale, foundVia || "not_answered")');
    expect(funnel).toContain("<FoundViaField");
    expect(funnel).toContain("...foundViaPayload(foundVia, foundQuery)");
    expect(funnel).toContain('trackFunnelEvent("lead"');
    expect(funnel).toContain('error_type: "persistence_failed"');
  });
});
