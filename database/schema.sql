-- Optional persistent online lead inbox. Apply only in your selected project.
create table if not exists public.portfolio_leads (
 id uuid primary key,
 idempotency_key text unique not null,
 created_at timestamptz not null default now(),
 status text not null default 'new' check (status in ('new','contacting','closed')),
 payload jsonb not null
);
alter table public.portfolio_leads enable row level security;
revoke all on public.portfolio_leads from anon, authenticated;
-- Server-only service role handles validated inserts; never ship its key to the browser.
