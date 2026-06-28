# RANGE — Luxury E-Commerce Store

A considered, premium storefront for the clothing house **RANGE**, built with a
simplistic luxury aesthetic (think Louis Vuitton / Gucci / The Row). Monochrome +
cream palette, editorial serif display type, and subtle GSAP animations throughout.

## Stack

- **Next.js 16** (App Router, Turbopack) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (CSS-first `@theme` tokens)
- **GSAP** + ScrollTrigger for subtle scroll/entrance animations
- **Supabase** (Postgres + Auth) for the backend

## What's included

### Storefront (public)
- **Home** — full-screen GSAP hero, brand statement, featured edit, philosophy split, category tiles
- **Collection** — curated catalogue with category filtering
- **Product detail** — image gallery, size/quantity selection, add-to-bag, accordions
- **Cart** — slide-in drawer + full cart page (persisted in `localStorage`)
- **Checkout** — captures shipping/contact details and creates an order in Supabase (no payment gateway yet — your client-services team arranges payment)
- **About**, **Contact** (→ inquiries), **Journal** (blog, reads published posts)
- **Newsletter** signup in the footer (→ subscriptions)

### Admin (`/admin`) — exactly four sections, as specced
1. **Orders** — view every order and move it through stages: *Received → Ready → Shipped → Delivered* (or *Cancelled*) via a per-order dropdown
2. **Inquiries** — messages from the contact form; mark handled / reply / delete
3. **Subscribers** — newsletter sign-ups; export to CSV / remove
4. **Journal** — full blog CRUD: create, edit, publish/unpublish, delete

Admin is protected by Supabase Auth (`proxy.ts` + a server-side guard in the dashboard layout).

---

## Getting started

### 1. Install
```bash
npm install
```

### 2. Environment variables
Copy the example and fill in your Supabase keys (the app runs without them — public
pages work, and the admin shows a "connect Supabase" notice — but forms/admin need them):

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key   # server only — keep secret
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Find these in your Supabase project under **Settings → API**.

### 3. Database — run the migrations
There is one migration **per feature** in `supabase/migrations/`:

| File | Table |
|------|-------|
| `…_orders.sql`        | `orders` |
| `…_inquiries.sql`     | `inquiries` |
| `…_subscriptions.sql` | `subscriptions` |
| `…_blog_posts.sql`    | `blog_posts` |

**Option A — Supabase CLI**
```bash
supabase link --project-ref YOUR-PROJECT-REF
supabase db push
# optional sample journal posts:
psql "$DATABASE_URL" -f supabase/seed.sql
```

**Option B — Dashboard**
Open **SQL Editor**, paste each migration file (in order), and run. Optionally run
`supabase/seed.sql` for a few sample journal posts.

### 4. Create an admin user
In Supabase → **Authentication → Users → Add user** (email + password, auto-confirm).
Then sign in at `/admin/login`.

### 5. Run
```bash
npm run dev      # http://localhost:3000
npm run build    # production build
```

---

## How the backend is wired

- **Public writes** (checkout order, contact inquiry, newsletter) go through Next.js
  **server actions** using the **service-role** client (`lib/supabase/admin.ts`),
  which bypasses RLS. The service-role key never reaches the browser.
- **Admin reads/writes** use the **cookie-bound** server client
  (`lib/supabase/server.ts`) as the logged-in user. RLS grants the `authenticated`
  role full access to the four tables; anonymous users can only read *published*
  journal posts.
- **Order stages** live in the `orders.status` column with a CHECK constraint:
  `received · ready · shipped · delivered · cancelled`.

## Customising

- **Products** are a static, curated catalogue in `lib/products.ts` — swap the
  Unsplash placeholders for your own photography and edit copy/prices there.
- **Design tokens** (colours, fonts, easing) live in `app/globals.css` under `@theme`.
- **Fonts**: Cormorant Garamond (display) + Jost (sans), via `next/font`.

## Project structure
```
app/
  (site)/            # public storefront (Header + Footer)
    page.tsx         # home
    collection/      # listing + [slug] product detail
    cart/ checkout/ order-confirmation/
    about/ contact/ journal/
  admin/
    login/
    (dashboard)/     # auth-guarded: overview, orders, inquiries, subscribers, blog
components/          # cart, layout, product, admin, animations
lib/                 # products, types, actions, supabase clients, gsap
supabase/migrations/ # one SQL file per feature
```
