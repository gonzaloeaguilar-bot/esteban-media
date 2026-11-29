import { describe, expect, it } from "vitest";
import {
  CENTRAL_FLORIDA_CAPTURE_SOURCES,
  formatLeadSummary,
  generateLeadId,
  validateLeadPayload,
} from "../lead-responder";

describe("lead-responder", () => {
  it("accepts a lead without a phone (email is the required channel)", () => {
    expect(validateLeadPayload({ name: "Client", email: "client@example.com", source: "home-path-funnel" })).toEqual({ valid: true });
    expect(validateLeadPayload({ name: "Client", email: "nope", source: "home-path-funnel" }).valid).toBe(false);
  });

  it("validates lead payload required fields", () => {
    expect(validateLeadPayload({})).toEqual({
      valid: false,
      error: "A name is required.",
    });

    expect(validateLeadPayload({ name: "Client", phone: "5550100", email: "invalid-email" })).toEqual({
      valid: false,
      error: "A valid email address is required.",
    });

    expect(validateLeadPayload({ name: "Client", phone: "5550100", email: "client@example.com" })).toEqual({
      valid: false,
      error: "Lead source identifier is required.",
    });

    expect(
      validateLeadPayload({
        name: "Client",
        phone: "5550100",
        email: "client@example.com",
        source: "brief-builder",
      })
    ).toEqual({ valid: true });

    expect(validateLeadPayload({
      name: "Event lead", phone: "5550100", email: "event@example.com", source: "event-attendee-interview",
    })).toEqual({ valid: true });

    expect(
      validateLeadPayload({
        name: "Client",
        phone: "5550100",
        email: "client@example.com",
        source: "caption-safe-zone",
      })
    ).toEqual({ valid: true });

    expect(
      validateLeadPayload({
        name: "Client",
        phone: "5550100",
        email: "client@example.com",
        source: "pembroke-pines-small-business-video",
      })
    ).toEqual({ valid: true });

    expect(
      validateLeadPayload({
        name: "Client",
        phone: "5550100",
        email: "client@example.com",
        source: "website-design-intake",
      })
    ).toEqual({ valid: true });

    expect(
      validateLeadPayload({
        name: "Client",
        phone: "5550100",
        email: "client@example.com",
        source: "unknown-source" as "brief-builder",
      })
    ).toEqual({
      valid: false,
      error: "Lead source identifier is invalid.",
    });
  });

  it("generates a unique lead ID with lead_ prefix", () => {
    const id1 = generateLeadId();
    const id2 = generateLeadId();

    expect(id1).toMatch(/^lead_/);
    expect(id2).toMatch(/^lead_/);
    expect(id1).not.toBe(id2);
  });

  it("formats lead summary text containing key project parameters", () => {
    const summary = formatLeadSummary({
      source: "budget-estimator",
      email: "test@company.com",
      name: "Alex Smith",
      priceRange: "$400 - $750 USD per project",
      locale: "en",
    });

    expect(summary).toContain("test@company.com");
    expect(summary).toContain("Alex Smith");
    expect(summary).toContain("$400 - $750 USD per project");
  });

  it("shows how the lead found Esteban and the words they typed", () => {
    const summary = formatLeadSummary({
      source: "contact",
      email: "chef@example.com",
      foundVia: "chatgpt",
      foundQuery: "  videographer for restaurants in miami  ",
    });
    expect(summary).toContain("Found via: ChatGPT");
    expect(summary).toContain('What they typed: "videographer for restaurants in miami"');
  });

  it("ignores an unknown found-via code and caps the typed words", () => {
    const summary = formatLeadSummary({
      source: "contact",
      email: "a@example.com",
      foundVia: "<script>" as never,
      foundQuery: "x".repeat(500),
    });
    expect(summary).not.toContain("Found via");
    expect(summary).toContain(`"${"x".repeat(200)}"`);
    expect(summary).not.toContain("x".repeat(201));
  });

  it("formats TikTok as a distinct discovery source", () => {
    const summary = formatLeadSummary({
      source: "contact",
      email: "tiktok@example.com",
      foundVia: "tiktok",
    });
    expect(summary).toContain("Found via: TikTok");
  });

  it("formats the selected event delivery preference for the private lead summary", () => {
    expect(formatLeadSummary({
      source: "event-attendee-interview", email: "event@example.com", eventDeliveryPreference: "both",
    })).toContain("Event delivery: Both");
  });

  it("keeps the typed words on one line so they cannot forge summary lines", () => {
    const summary = formatLeadSummary({
      source: "contact",
      email: "a@example.com",
      foundVia: "chatgpt",
      foundQuery: "restaurants\nEmail: forged@example.com",
    });
    expect(summary).not.toMatch(/^Email: forged/m);
    expect(summary).toContain('"restaurants Email: forged@example.com"');
  });

  it("leaves the summary unchanged when the question was skipped", () => {
    const summary = formatLeadSummary({ source: "contact", email: "a@example.com" });
    expect(summary).not.toContain("Found via");
    expect(summary).not.toContain("What they typed");
  });

  it.each(CENTRAL_FLORIDA_CAPTURE_SOURCES)("accepts %s as an attributable Central Florida source", (source) => {
    expect(
      validateLeadPayload({
        name: "Central Florida test",
        email: "test@example.com",
        phone: "5550100",
        source,
      }),
    ).toEqual({ valid: true });
  });
});
