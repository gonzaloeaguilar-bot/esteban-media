import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { FoundViaField, foundViaPayload } from "@/components/found-via-field";
import { trackLeadSubmit } from "@/lib/analytics-events";
import {
  FIRST_TOUCH_KEY,
  buildFirstTouch,
  captureFirstTouch,
  classifyChannel,
  formatFirstTouch,
  installLeadFirstTouch,
  sanitizeFirstTouch,
} from "@/lib/first-touch";
import {
  FOUND_VIA_OPTIONS,
  FOUND_VIA_QUICK_CHOICES,
  formatLeadSummary,
  isFoundVia,
  type LeadPayload,
} from "@/lib/lead-responder";
import { buildLeadRow, sourceTag } from "@/lib/lead-store";

const base: LeadPayload = { source: "contact", name: "A", email: "a@b.co" };
const meta = { leadRef: "lead_x", userAgent: "ua", isTest: false, outcomeSchemaV1: true };

function fakeWindow(opts: { referrer?: string; search?: string; pathname?: string } = {}) {
  const store = new Map<string, string>();
  const fetchSpy = vi.fn(async () => new Response("{}"));
  return {
    store,
    fetchSpy,
    win: {
      fetch: fetchSpy as unknown as typeof fetch,
      document: { referrer: opts.referrer ?? "" },
      location: {
        search: opts.search ?? "",
        pathname: opts.pathname ?? "/",
        hostname: "estebanmorenomedia.com",
      },
      sessionStorage: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => void store.set(k, v),
      },
    },
  };
}

describe("self-reported source: how did you find us", () => {
  it("offers LinkedIn and a directory alongside the existing answers", () => {
    for (const slug of ["chatgpt", "other_ai", "google_search", "instagram", "linkedin", "referral", "directory", "other"]) {
      expect(isFoundVia(slug)).toBe(true);
    }
    expect(FOUND_VIA_OPTIONS).toContain("linkedin");
    expect(isFoundVia("made-up")).toBe(false);
  });

  it("an empty answer adds nothing to the payload", () => {
    expect(foundViaPayload("", "ignored")).toEqual({});
    expect(foundViaPayload("linkedin", "ignored")).toEqual({ foundVia: "linkedin" });
  });

  it("renders the question in English and Spanish as required one-tap chips", () => {
    const render = (locale: "en" | "es") =>
      renderToStaticMarkup(
        React.createElement(FoundViaField, {
          locale,
          idPrefix: "t",
          foundVia: "",
          foundQuery: "",
          onFoundViaChange: () => {},
          onFoundQueryChange: () => {},
        }),
      );
    const en = render("en");
    const es = render("es");
    expect(en).toContain("How did you find us?");
    expect(en).toContain("Yelp or a directory");
    expect(en).toContain("Gemini");
    expect(es).toContain("¿Cómo nos encontraste?");
    expect(es).toContain("Yelp o un directorio");
    // One radio per quick choice, every value valid, the group required once.
    const radios = en.match(/<input[^>]*type="radio"[^>]*>/g) ?? [];
    const values = radios.map((tag) => tag.match(/value="([a-z_]+)"/)?.[1]);
    expect(values).toEqual([...FOUND_VIA_QUICK_CHOICES]);
    expect(values.every(isFoundVia)).toBe(true);
    expect(radios.every((tag) => tag.includes('name="foundVia"'))).toBe(true);
    expect((en.match(/required=""/g) ?? []).length).toBe(1);
    expect(en).toContain("<fieldset");
    expect(en).toContain("<legend");
    expect(en).not.toContain("(optional)");
  });

  it("can still be rendered optional where a form opts out", () => {
    const html = renderToStaticMarkup(
      React.createElement(FoundViaField, {
        locale: "en",
        idPrefix: "t",
        foundVia: "",
        foundQuery: "",
        onFoundViaChange: () => {},
        onFoundQueryChange: () => {},
        required: false,
      }),
    );
    expect(html).not.toContain('required=""');
    expect(html).toContain("(optional)");
  });

  it("goes to the lead summary, the stored notes and the database column", () => {
    const payload: LeadPayload = {
      ...base,
      foundVia: "linkedin",
      notes: "Need reels",
      firstTouch: { channel: "linkedin", referrer_host: "linkedin.com", landing_page: "/services" },
    };
    expect(formatLeadSummary(payload)).toContain("Found via: LinkedIn");
    expect(formatLeadSummary(payload)).toContain("First touch: linkedin from linkedin.com landed /services");
    const row = buildLeadRow(payload, meta);
    expect(String(row.notes).startsWith("[said: linkedin | first touch: linkedin from linkedin.com")).toBe(true);
    expect(row.notes).toContain("Need reels");
    // 20261215_found_via_linkedin_directory.sql lets the column keep the exact
    // source; insertLead falls back to "other" if that CHECK is not applied yet.
    expect(row.found_via).toBe("linkedin");
    expect(buildLeadRow({ ...base, foundVia: "chatgpt" }, meta).found_via).toBe("chatgpt");
  });

  it("leaves notes untouched when nothing was answered or captured", () => {
    expect(sourceTag(base)).toBe("");
    expect(buildLeadRow({ ...base, notes: "hi" }, meta).notes).toBe("hi");
    expect(buildLeadRow(base, meta).notes).toBeNull();
  });
});

describe("first-touch capture", () => {
  it("classifies the channels a customer can arrive from", () => {
    expect(classifyChannel("chatgpt.com")).toBe("ai:chatgpt");
    expect(classifyChannel("www.google.com".replace("www.", ""))).toBe("google");
    expect(classifyChannel("linkedin.com")).toBe("linkedin");
    expect(classifyChannel("yelp.com")).toBe("directory");
    expect(classifyChannel("l.instagram.com")).toBe("instagram");
    expect(classifyChannel("example.org")).toBe("referral");
    expect(classifyChannel("")).toBe("direct");
    expect(classifyChannel("", "newsletter")).toBe("utm:newsletter");
  });

  it("keeps the referrer host and allowlisted utm only, never paths or other params", () => {
    const ft = buildFirstTouch({
      referrer: "https://chatgpt.com/c/secret-conversation-id?x=1",
      search: "?utm_source=ChatGPT&utm_medium=ai&email=a@b.co&token=abc",
      pathname: "/services",
      ownHost: "estebanmorenomedia.com",
    });
    expect(ft).toEqual({
      channel: "ai:chatgpt",
      referrer_host: "chatgpt.com",
      utm_source: "chatgpt",
      utm_medium: "ai",
      landing_page: "/services",
    });
    expect(JSON.stringify(ft)).not.toMatch(/secret|a@b\.co|token/);
  });

  it("stores once per session: a later page does not overwrite the first touch", () => {
    const { win, store } = fakeWindow({ referrer: "https://www.linkedin.com/feed/", pathname: "/a" });
    captureFirstTouch(win);
    win.document.referrer = "https://example.org/";
    win.location.pathname = "/b";
    captureFirstTouch(win);
    expect(JSON.parse(store.get(FIRST_TOUCH_KEY)!)).toMatchObject({ channel: "linkedin", landing_page: "/a" });
  });

  it("does not throw when storage is blocked", () => {
    const { win } = fakeWindow();
    win.sessionStorage = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    expect(captureFirstTouch(win)).toBeUndefined();
  });

  it("server re-sanitises a forged payload and drops junk", () => {
    expect(sanitizeFirstTouch("x")).toBeUndefined();
    expect(sanitizeFirstTouch({ channel: "" })).toBeUndefined();
    const clean = sanitizeFirstTouch({
      channel: "ai:chatgpt\nEmail: evil@x.co",
      referrer_host: "chatgpt.com/<script>",
      landing_page: "/x?email=a@b.co",
      utm_source: "a b<c>",
    })!;
    expect(formatFirstTouch(clean)).not.toMatch(/\n|@|<|>/);
  });

  it("attaches firstTouch to /api/lead POSTs only", async () => {
    const { win, fetchSpy } = fakeWindow({ referrer: "https://chatgpt.com/", pathname: "/guide" });
    captureFirstTouch(win);
    installLeadFirstTouch(win);
    await win.fetch("/api/lead", { method: "POST", body: JSON.stringify({ email: "a@b.co" }) });
    const sent = JSON.parse((fetchSpy.mock.calls[0] as unknown as [string, RequestInit])[1].body as string);
    expect(sent.firstTouch).toMatchObject({ channel: "ai:chatgpt", landing_page: "/guide" });
    expect(sent.email).toBe("a@b.co");

    await win.fetch("/api/other", { method: "POST", body: JSON.stringify({ a: 1 }) });
    expect(JSON.parse((fetchSpy.mock.calls[1] as unknown as [string, RequestInit])[1].body as string)).toEqual({ a: 1 });
  });
});

describe("analytics: closed contract only", () => {
  it("rides on the existing lead_submit (-> lead) as parameters, never a new event", () => {
    const gtag = vi.fn();
    const store = new Map<string, string>([
      [FIRST_TOUCH_KEY, JSON.stringify({ channel: "ai:chatgpt", referrer_host: "chatgpt.com", landing_page: "/" })],
    ]);
    (globalThis as { window?: unknown }).window = {
      gtag,
      sessionStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: () => {} },
    };
    trackLeadSubmit("contact", "es", "linkedin");
    delete (globalThis as { window?: unknown }).window;
    const names = gtag.mock.calls.map((c) => c[1]);
    expect(names).toEqual(["lead_submit", "contact_intent"]);
    expect(gtag.mock.calls[0][2]).toMatchObject({
      lead_source_self_reported: "linkedin",
      lead_source_first_touch: "ai:chatgpt",
      found_via: "linkedin",
    });
    expect(JSON.stringify(gtag.mock.calls)).not.toContain("chatgpt.com");
  });
});
