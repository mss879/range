-- ─────────────────────────────────────────────────────────────
--  RANGE · Feature: Inquiries (contact form)
--  Inserted via the service-role client from the public contact
--  form; read & managed by authenticated admins.
-- ─────────────────────────────────────────────────────────────

create extension if not exists pgcrypto;

create table if not exists public.inquiries (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null,
  subject     text,
  message     text not null,
  handled     boolean not null default false,
  created_at  timestamptz not null default now()
);

create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);
create index if not exists inquiries_handled_idx    on public.inquiries (handled);

alter table public.inquiries enable row level security;

drop policy if exists "Admins read inquiries"   on public.inquiries;
drop policy if exists "Admins update inquiries" on public.inquiries;
drop policy if exists "Admins delete inquiries" on public.inquiries;

create policy "Admins read inquiries"
  on public.inquiries for select to authenticated using (true);

create policy "Admins update inquiries"
  on public.inquiries for update to authenticated using (true) with check (true);

create policy "Admins delete inquiries"
  on public.inquiries for delete to authenticated using (true);
