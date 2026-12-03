import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/lead/route";
import { detectLeadSpam } from "@/lib/lead-spam";

const BROWSER_UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.7 Mobile/15E148 Safari/604.1";
// Shape of the 17 scripted submissions measured 2026-12-01 to 2026-12-03:
// the user agent begins with a literal double quote.
const BOT_UA = '"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"';

describe("detectLeadSpam", () => {
  it.each([
    ["random-letter name", { name: "giLphqEOTGRCxnba" }, BROWSER_UA, "random_name"],
    ["another random-letter name", { name: "sEROSaFCLWIYObSRcuFhHy" }, BROWSER_UA, "random_name"],
    ["url as name", { name: "https://wvburmo.com" }, BROWSER_UA, "url_as_name"],
    ["www as name", { name: "www.example.com" }, BROWSER_UA, "url_as_name"],
    ["quoted user agent", { name: "Yxflnvow Nalywap" }, BOT_UA, "script_user_agent"],
    ["empty user agent", { name: "Pat Smith" }, "", "script_user_agent"],
    ["python client", { name: "Pat Smith" }, "python-requests/2.31", "script_user_agent"],
    ["filled honeypot", { name: "Pat Smith", hp: "x" }, BROWSER_UA, "honeypot"],
  ])("blocks %s", (_label, body, ua, reason) => {
    expect(detectLeadSpam(body, ua)).toBe(reason);
  });

  // Negative control: the real lead and unusual-but-real names must pass.
  it.each([
    "Alan Mattone",
    "DeAndre Washington",
    "McDonald-Smith",
    "Maria de los Angeles Fernandez",
    "Krzysztof",
    "Esteban",
  ])("lets the real name %s through", (name) => {
    expect(detectLeadSpam({ name }, BROWSER_UA)).toBeNull();
  });

  it("ignores an empty honeypot", () => {
    expect(detectLeadSpam({ name: "Alan Mattone", hp: "  " }, BROWSER_UA)).toBeNull();
  });
});

describe("POST /api/lead spam handling", () => {
  const fetchMock = vi.fn<typeof fetch>();
  const realBody = { source: "home-path-funnel", email: "client@example.com", name: "Alan Mattone", phone: "305-555-0100" };

  function request(body: unknown, ua: string) {
    return new Request("https://site.example.com/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json", "User-Agent": ua },
      body: JSON.stringify(body),
    });
  }

  beforeEach(() => {
    fetchMock.mockReset();
    fetchMock.mockImplementation(async (input) =>
      String(input).includes("esteban_leads")
        ? Response.json([{ id: "11111111-1111-4111-8111-111111111111" }], { status: 201 })
        : new Response("{}", { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("SUPABASE_URL", "https://store.example.com");
    vi.stubEnv("SUPABASE_SERVICE_KEY", "test-service-key");
    vi.stubEnv("RESEND_API_KEY", "test-resend-key");
    vi.stubEnv("LEAD_NOTIFY_EMAIL", "owner@example.com");
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "info").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("answers a scripted submission with success but stores nothing and emails nobody", async () => {
    const response = await POST(
      request({ ...realBody, name: "giLphqEOTGRCxnba", source: "daily-hook-planner" }, BOT_UA),
    );
    expect(response.status).toBe(200);
    expect((await response.json()).success).toBe(true);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(console.warn).toHaveBeenCalledWith("[LEAD_SPAM_BLOCKED]", expect.stringContaining("random_name"));
  });

  it("still stores a real lead and emails the owner (negative control)", async () => {
    const response = await POST(request(realBody, BROWSER_UA));
    expect(response.status).toBe(200);
    const urls = fetchMock.mock.calls.map((call) => String(call[0]));
    expect(urls.some((url) => url.includes("esteban_leads"))).toBe(true);
    expect(urls.some((url) => url.includes("api.resend.com"))).toBe(true);
  });
});
