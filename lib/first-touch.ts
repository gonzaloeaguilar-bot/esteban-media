/**
 * First-touch channel for every lead path, at $0 and first-party only.
 *
 * Why: GA4 showed AI-referred leads = 0 while real customers arrived, because
 * a form lead carried no trace of how the visitor got here. On the first page
 * view of a session we keep the referrer HOST (never its path or query), an
 * allowlisted set of utm_* values and the landing path in sessionStorage, and
 * send them with the lead. Nothing here reads or stores any other query
 * parameter, so no PII can ride along.
 */

export const FIRST_TOUCH_KEY = "esteban-media:first-touch-lead";

export type FirstTouch = {
  /** Coarse channel: ai:chatgpt, google, bing, instagram, linkedin, directory, referral, direct. */
  channel: string;
  /** Referrer hostname only, "" when direct. */
  referrer_host: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  /** Path only, never a query string. */
  landing_page: string;
};

const AI_HOSTS: Array<[RegExp, string]> = [
  [/(^|\.)chatgpt\.com$|(^|\.)openai\.com$/, "chatgpt"],
  [/(^|\.)gemini\.google\.com$|(^|\.)bard\.google\.com$/, "gemini"],
  [/(^|\.)perplexity\.ai$/, "perplexity"],
  [/(^|\.)claude\.ai$/, "claude"],
  [/(^|\.)copilot\.microsoft\.com$/, "copilot"],
  [/(^|\.)grok\.com$|(^|\.)x\.ai$/, "grok"],
];
const DIRECTORY_HOSTS =
  /(^|\.)(yelp\.com|clutch\.co|thumbtack\.com|upwork\.com|fiverr\.com|bark\.com|angi\.com|goodfirms\.co|sortlist\.com)$/;

function token(value: unknown, limit = 40): string | undefined {
  if (typeof value !== "string") return undefined;
  const clean = value.toLowerCase().replace(/[^a-z0-9_.-]/g, "").slice(0, limit);
  return clean || undefined;
}

function host(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.toLowerCase().replace(/[^a-z0-9.-]/g, "").replace(/^www\./, "").slice(0, 60);
}

export function classifyChannel(referrerHost: string, utmSource?: string): string {
  const h = referrerHost;
  for (const [pattern, name] of AI_HOSTS) if (pattern.test(h)) return `ai:${name}`;
  if (/(^|\.)google\./.test(h)) return "google";
  if (/(^|\.)bing\.com$/.test(h)) return "bing";
  if (/(^|\.)instagram\.com$/.test(h)) return "instagram";
  if (/(^|\.)(linkedin\.com|lnkd\.in)$/.test(h)) return "linkedin";
  if (DIRECTORY_HOSTS.test(h)) return "directory";
  if (h) return "referral";
  if (utmSource) return `utm:${utmSource}`;
  return "direct";
}

/** Pure: build the first-touch record from the raw page inputs. */
export function buildFirstTouch(input: {
  referrer: string;
  search: string;
  pathname: string;
  ownHost: string;
}): FirstTouch {
  let referrerHost = "";
  try {
    if (input.referrer) referrerHost = host(new URL(input.referrer).hostname);
  } catch {
    referrerHost = "";
  }
  if (referrerHost === host(input.ownHost)) referrerHost = "";

  const params = new URLSearchParams(input.search || "");
  const utm_source = token(params.get("utm_source"));
  const utm_medium = token(params.get("utm_medium"));
  const utm_campaign = token(params.get("utm_campaign"));

  const out: FirstTouch = {
    channel: classifyChannel(referrerHost, utm_source),
    referrer_host: referrerHost,
    landing_page: (input.pathname || "/").split(/[?#]/)[0].slice(0, 120),
  };
  if (utm_source) out.utm_source = utm_source;
  if (utm_medium) out.utm_medium = utm_medium;
  if (utm_campaign) out.utm_campaign = utm_campaign;
  return out;
}

/** Server-side: accept only the known shape, re-sanitised. Anything else is dropped. */
export function sanitizeFirstTouch(value: unknown): FirstTouch | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const v = value as Record<string, unknown>;
  const channel =
    typeof v.channel === "string" ? v.channel.toLowerCase().replace(/[^a-z0-9:_.-]/g, "").slice(0, 40) : "";
  if (!channel) return undefined;
  const out: FirstTouch = {
    channel,
    referrer_host: host(v.referrer_host),
    landing_page:
      typeof v.landing_page === "string"
        ? v.landing_page.split(/[?#]/)[0].replace(/[^\w/.%-]/g, "").slice(0, 120)
        : "",
  };
  const s = token(v.utm_source);
  const m = token(v.utm_medium);
  const c = token(v.utm_campaign);
  if (s) out.utm_source = s;
  if (m) out.utm_medium = m;
  if (c) out.utm_campaign = c;
  return out;
}

/** One short line, safe to prepend to the stored notes and to read in a text message. */
export function formatFirstTouch(ft: FirstTouch | undefined): string {
  if (!ft) return "";
  const parts = [ft.channel];
  if (ft.referrer_host) parts.push(`from ${ft.referrer_host}`);
  const utm = [ft.utm_source, ft.utm_medium, ft.utm_campaign].filter(Boolean).join("/");
  if (utm) parts.push(`utm ${utm}`);
  if (ft.landing_page) parts.push(`landed ${ft.landing_page}`);
  return parts.join(" ");
}

type StorageLike = Pick<Storage, "getItem" | "setItem">;

/** Client: record the first touch once per session. Never throws. */
export function captureFirstTouch(win: {
  document: { referrer: string };
  location: { search: string; pathname: string; hostname: string };
  sessionStorage: StorageLike;
}): FirstTouch | undefined {
  try {
    const existing = win.sessionStorage.getItem(FIRST_TOUCH_KEY);
    if (existing) return sanitizeFirstTouch(JSON.parse(existing));
    const ft = buildFirstTouch({
      referrer: win.document.referrer,
      search: win.location.search,
      pathname: win.location.pathname,
      ownHost: win.location.hostname,
    });
    win.sessionStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(ft));
    return ft;
  } catch {
    return undefined;
  }
}

export function readFirstTouch(storage: StorageLike): FirstTouch | undefined {
  try {
    const raw = storage.getItem(FIRST_TOUCH_KEY);
    return raw ? sanitizeFirstTouch(JSON.parse(raw)) : undefined;
  } catch {
    return undefined;
  }
}

type FetchWindow = {
  fetch: typeof fetch;
  sessionStorage: StorageLike;
  document: { referrer: string };
  location: { search: string; pathname: string; hostname: string };
};

/**
 * Adds `firstTouch` to every same-origin POST to /api/lead. One place, so a
 * lead form added later cannot forget it. Wraps fetch once; any failure falls
 * through to the untouched request.
 */
export function installLeadFirstTouch(win: FetchWindow): void {
  const w = win as unknown as Record<string, unknown>;
  if (w.__estebanFirstTouchInstalled) return;
  w.__estebanFirstTouchInstalled = true;
  const original = win.fetch.bind(win);
  win.fetch = ((input: RequestInfo | URL, init?: RequestInit) => {
    try {
      const url = typeof input === "string" ? input : input instanceof URL ? input.pathname : input.url;
      if (url === "/api/lead" && init?.method?.toUpperCase() === "POST" && typeof init.body === "string") {
        const ft = readFirstTouch(win.sessionStorage) ?? captureFirstTouch(win);
        const body = JSON.parse(init.body) as Record<string, unknown>;
        if (ft && body && typeof body === "object" && !Array.isArray(body) && !body.firstTouch) {
          return original(input, { ...init, body: JSON.stringify({ ...body, firstTouch: ft }) });
        }
      }
    } catch {
      // fall through to the untouched request
    }
    return original(input, init);
  }) as typeof fetch;
}
