// Spam guard for POST /api/lead.
//
// Measured 2026-12-03: 17 scripted submissions in 48 h (Dec 1 to Dec 3), all
// with random-letter names or a URL as the name, and a user agent that begins
// with a literal double quote. Each one stored a row, emailed Esteban, and
// emailed the (harvested, real) address the bot typed in. Real leads in the
// prior 45 days: 1.
//
// The guard runs before any insert or email. A rejected submission gets the
// same success-looking answer as a real one, so the script has nothing to
// adapt to, but nothing is stored and nobody is emailed.

export type SpamReason =
  | "honeypot"
  | "url_as_name"
  | "random_name"
  | "script_user_agent";

const SCRIPT_UA = /^(curl|wget|python|node-fetch|axios|go-http|java|okhttp|libwww|httpclient|postman)/i;

function lettersOnly(value: string): string {
  return value.replace(/[^A-Za-z]/g, "");
}

// A single unbroken token of 10+ letters with two or more lower-to-upper case
// switches ("giLphqEOTGRCxnba"). Real names, including "McDonald-Smith" and
// "DeAndre", have at most one switch per token and contain spaces or hyphens.
function looksRandom(name: string): boolean {
  const trimmed = name.trim();
  if (/\s/.test(trimmed)) return false;
  // Hyphens and apostrophes separate real name parts, so judge each part alone.
  return trimmed.split(/[^A-Za-z]+/).some((part) => {
    const letters = lettersOnly(part);
    return letters.length >= 10 && (letters.match(/[a-z][A-Z]/g) ?? []).length >= 2;
  });
}

export function detectLeadSpam(
  body: Record<string, unknown>,
  userAgent: string,
): SpamReason | null {
  // Hidden field real people never see. Forms may add it later; any value
  // here is a bot.
  for (const key of ["website_url", "hp", "company_website"]) {
    const value = body[key];
    if (typeof value === "string" && value.trim()) return "honeypot";
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (/^(https?:\/\/|www\.)/i.test(name) || name.includes("://")) return "url_as_name";
  if (looksRandom(name)) return "random_name";

  const ua = userAgent.trim();
  // Browsers always send a user agent and never start it with a quote.
  if (!ua || ua.startsWith('"') || ua.startsWith("'") || SCRIPT_UA.test(ua)) {
    return "script_user_agent";
  }
  return null;
}
