-- ─────────────────────────────────────────────────────────────
--  RANGE · Feature: Journal (blog posts)
--  Public visitors can read PUBLISHED posts (anon). Authenticated
--  admins can create, edit, publish and delete all posts.
-- ─────────────────────────────────────────────────────────────

create extension if not exists pgcrypto;

create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.blog_posts (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  title       text not null,
  excerpt     text,
  body        text not null,
  cover_image text,
  author      text,
  published   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists blog_posts_published_idx  on public.blog_posts (published);
create index if not exists blog_posts_created_at_idx  on public.blog_posts (created_at desc);

drop trigger if exists blog_posts_set_updated_at on public.blog_posts;
create trigger blog_posts_set_updated_at
  before update on public.blog_posts
  for each row execute function public.handle_updated_at();

alter table public.blog_posts enable row level security;

drop policy if exists "Public can read published posts" on public.blog_posts;
drop policy if exists "Admins manage posts"             on public.blog_posts;

-- Anyone (including anonymous visitors) can read published posts.
create policy "Public can read published posts"
  on public.blog_posts for select
  using (published = true);

-- Authenticated admins have full control (including drafts).
create policy "Admins manage posts"
  on public.blog_posts for all to authenticated
  using (true) with check (true);
