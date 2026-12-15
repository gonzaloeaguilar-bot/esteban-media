-- 2026-12-15: the lead forms offer "LinkedIn" and "Yelp/directory" as answers
-- to "how did you find us" (FOUND_VIA_OPTIONS in lib/lead-responder.ts), but
-- the CHECK from 20261109_lead_outcomes.sql predates them, so lib/lead-store.ts
-- had to store both as "other". Widen the CHECK so the exact source is kept.
--
-- Safe in either order with the code: lib/lead-store.ts retries once with
-- "other" if this constraint still rejects the value.

alter table public.esteban_leads
  drop constraint if exists esteban_leads_found_via_check;

alter table public.esteban_leads
  add constraint esteban_leads_found_via_check
  check (found_via is null or found_via in (
    'chatgpt', 'muse', 'grok', 'gemini', 'perplexity', 'claude', 'other_ai', 'google_search', 'google_maps', 'instagram', 'linkedin', 'tiktok', 'directory', 'referral', 'other'
  ));
