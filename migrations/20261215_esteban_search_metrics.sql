-- One compact row per Search Console run, written from the Mac
-- (scripts/esteban-metrics-publish.mjs) so cloud routines (the weekly report
-- to Esteban, the Dec 28 / Jan 11 checks) read fresh numbers instead of
-- repeating the last hand-pulled export. 2026-12-15: the weekly report sent
-- that morning still used the Dec 13 numbers because nothing in the cloud
-- could reach Search Console.
--
-- Totals only plus the top 25 queries and pages. No visitor data, no IPs.

create table if not exists public.esteban_search_metrics (
  run_date date not null,
  window_start date not null,
  window_end date not null,
  window_days integer not null check (window_days between 1 and 90),
  clicks integer not null check (clicks >= 0),
  impressions integer not null check (impressions >= 0),
  ctr numeric(8, 6),
  avg_position numeric(8, 2),
  branded_clicks integer not null default 0 check (branded_clicks >= 0),
  nonbranded_clicks integer not null default 0 check (nonbranded_clicks >= 0),
  nonbranded_impressions integer not null default 0 check (nonbranded_impressions >= 0),
  query_count integer not null default 0,
  page_count integer not null default 0,
  top_queries jsonb not null default '[]'::jsonb,
  top_pages jsonb not null default '[]'::jsonb,
  source text not null default 'search-console-final',
  generated_at timestamptz not null,
  published_at timestamptz not null default now(),
  primary key (run_date, window_days)
);

alter table public.esteban_search_metrics enable row level security;

-- No public policies: only the service-role key on the Mac writes, and the
-- Supabase connector (service role) reads. anon cannot see or write rows.
