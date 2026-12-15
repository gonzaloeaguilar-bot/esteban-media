import { isEventDeliveryPreference, isFoundVia, type LeadPayload } from "@/lib/lead-responder";
import { formatFirstTouch, sanitizeFirstTouch } from "@/lib/first-touch";

/**
 * Slugs the found_via CHECK allows once 20261215_found_via_linkedin_directory.sql
 * is applied. Before that, linkedin/directory hit the old CHECK and insertLead
 * retries once with "other", so the lead is never lost.
 */
const DB_FOUND_VIA = new Set([
  "chatgpt", "muse", "grok", "gemini", "perplexity", "claude", "other_ai",
  "google_search", "google_maps", "instagram", "linkedin", "tiktok", "directory", "referral", "other",
]);

/**
 * One short provenance line placed FIRST in the stored notes. It needs no new
 * column, so it works today, and the lead-notify text (which prints the first
 * 140 characters of notes) shows it without any change to the notifier.
 */
export function sourceTag(payload: LeadPayload): string {
  const parts: string[] = [];
  if (isFoundVia(payload.foundVia)) parts.push(`said: ${payload.foundVia}`);
  const touch = formatFirstTouch(sanitizeFirstTouch(payload.firstTouch));
  if (touch) parts.push(`first touch: ${touch}`);
  return parts.length ? `[${parts.join(" | ")}]` : "";
}

interface StoreOptions {
  fetchImpl?: typeof fetch;
  env?: NodeJS.ProcessEnv;
}

type InsertResult =
  | { ok: true; id: string }
  | { ok: false; reason: "not_configured" | "http_error" | "network_error"; status?: number };

function text(value: unknown, limit = 2000): string | null {
  if (typeof value !== "string") return null;
  return value.trim().slice(0, limit) || null;
}

export function buildLeadRow(
  payload: LeadPayload,
  meta: { leadRef: string; userAgent: string; isTest: boolean; outcomeSchemaV1?: boolean },
): Record<string, unknown> {
  const row: Record<string, unknown> = {
    lead_ref: text(meta.leadRef),
    source: text(payload.source),
    locale: payload.locale === "es" ? "es" : "en",
    name: text(payload.name),
    email: text(payload.email, 200),
    phone: text(payload.phone),
    company: text(payload.company),
    project_type: text(payload.projectType),
    footage_status: text(payload.footageStatus),
    format_needs: text(payload.formatNeeds),
    price_range: text(payload.priceRange),
    score: Number.isInteger(payload.score) ? payload.score : null,
    notes: text([sourceTag(payload), typeof payload.notes === "string" ? payload.notes.trim() : ""].filter(Boolean).join(" ")),
    user_agent: text(meta.userAgent, 200),
    is_test: meta.isTest,
  };

  // The production table predates this column. Do not make an un-applied
  // migration turn a valid public inquiry into a failed insert. Operators turn
  // this on only after migrations/20261109_lead_outcomes.sql is applied.
  if (meta.outcomeSchemaV1) {
    // The exact slug also stays in the notes tag (sourceTag), so nothing is
    // lost even when the database falls back to "other".
    row.found_via = isFoundVia(payload.foundVia)
      ? (DB_FOUND_VIA.has(payload.foundVia) ? payload.foundVia : "other")
      : null;
    row.event_delivery_preference = isEventDeliveryPreference(payload.eventDeliveryPreference)
      ? payload.eventDeliveryPreference
      : null;
  }
  return row;
}

function configuration(env: NodeJS.ProcessEnv) {
  const url = env.SUPABASE_URL?.trim().replace(/\/+$/, "");
  const key = env.SUPABASE_SERVICE_KEY?.trim();
  if (!url || !key) return null;
  return {
    url: `${url}/rest/v1/esteban_leads`,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
  };
}

export async function insertLead(
  row: Record<string, unknown>,
  opts: StoreOptions = {},
): Promise<InsertResult> {
  const config = configuration(opts.env ?? process.env);
  if (!config) return { ok: false, reason: "not_configured" };

  try {
    const response = await (opts.fetchImpl ?? fetch)(config.url, {
      method: "POST",
      headers: { ...config.headers, prefer: "return=representation" },
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      // A database whose found_via CHECK is older than the form's choices
      // rejects linkedin/directory. Keep the lead: retry once as "other".
      if (
        response.status === 400 &&
        typeof row.found_via === "string" &&
        row.found_via !== "other" &&
        /found_via_check/.test(await response.text().catch(() => ""))
      ) {
        return insertLead({ ...row, found_via: "other" }, opts);
      }
      return { ok: false, reason: "http_error", status: response.status };
    }

    // A successful HTTP status alone does not prove a lead was returned.
    const rows: unknown = await response.json().catch(() => null);
    const id = Array.isArray(rows) ? rows[0]?.id : undefined;
    if (typeof id !== "string" || !id.trim()) {
      return { ok: false, reason: "http_error", status: response.status };
    }
    return { ok: true, id };
  } catch {
    return { ok: false, reason: "network_error" };
  }
}

export async function markEmailSent(id: string, opts: StoreOptions = {}): Promise<void> {
  // Notification bookkeeping must not turn an already received lead into a failure.
  try {
    const config = configuration(opts.env ?? process.env);
    if (!config) return;
    await (opts.fetchImpl ?? fetch)(`${config.url}?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: config.headers,
      body: JSON.stringify({ email_sent: true }),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    // Best effort only; the persisted lead remains available for follow-up.
  }
}
