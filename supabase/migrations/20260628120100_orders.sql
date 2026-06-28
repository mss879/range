-- ─────────────────────────────────────────────────────────────
--  RANGE · Feature: Orders
--  Stores orders captured at checkout. Created via the service-role
--  client; read & stage-managed by authenticated admins.
-- ─────────────────────────────────────────────────────────────

create extension if not exists pgcrypto;

-- Shared trigger to keep updated_at fresh.
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.orders (
  id              uuid primary key default gen_random_uuid(),
  order_number    text unique not null,
  status          text not null default 'received'
                    check (status in ('received','ready','shipped','delivered','cancelled')),
  customer_name   text not null,
  customer_email  text not null,
  customer_phone  text,
  shipping_address  text not null,
  shipping_city     text not null,
  shipping_postcode text not null,
  shipping_country  text not null,
  notes           text,
  items           jsonb not null default '[]'::jsonb,
  subtotal        numeric(10,2) not null default 0,
  shipping_cost   numeric(10,2) not null default 0,
  total           numeric(10,2) not null default 0,
  currency        text not null default 'USD',
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists orders_status_idx     on public.orders (status);
create index if not exists orders_created_at_idx  on public.orders (created_at desc);

drop trigger if exists orders_set_updated_at on public.orders;
create trigger orders_set_updated_at
  before update on public.orders
  for each row execute function public.handle_updated_at();

-- Row Level Security
alter table public.orders enable row level security;

-- Orders are inserted from the server using the service-role key, which
-- bypasses RLS — so no public INSERT policy is granted here.
-- Authenticated admins may read and manage every order.
drop policy if exists "Admins can read orders"   on public.orders;
drop policy if exists "Admins can update orders" on public.orders;
drop policy if exists "Admins can delete orders" on public.orders;

create policy "Admins can read orders"
  on public.orders for select to authenticated using (true);

create policy "Admins can update orders"
  on public.orders for update to authenticated using (true) with check (true);

create policy "Admins can delete orders"
  on public.orders for delete to authenticated using (true);
