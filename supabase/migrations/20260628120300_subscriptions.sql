-- ─────────────────────────────────────────────────────────────
--  RANGE · Feature: Newsletter Subscriptions
--  Inserted (upserted on email) via the service-role client from
--  the newsletter form; read & managed by authenticated admins.
-- ─────────────────────────────────────────────────────────────

create extension if not exists pgcrypto;

create table if not exists public.subscriptions (
  id          uuid primary key default gen_random_uuid(),
  email       text not null unique,
  source      text,
  created_at  timestamptz not null default now()
);

create index if not exists subscriptions_created_at_idx on public.subscriptions (created_at desc);

alter table public.subscriptions enable row level security;

drop policy if exists "Admins read subscriptions"   on public.subscriptions;
drop policy if exists "Admins delete subscriptions" on public.subscriptions;

create policy "Admins read subscriptions"
  on public.subscriptions for select to authenticated using (true);

create policy "Admins delete subscriptions"
  on public.subscriptions for delete to authenticated using (true);
