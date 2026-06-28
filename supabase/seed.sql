-- ─────────────────────────────────────────────────────────────
--  RANGE · Optional seed data
--  A few published journal posts so the store doesn't launch empty.
--  Run after the migrations:  supabase db reset   (or paste in SQL editor)
-- ─────────────────────────────────────────────────────────────

insert into public.blog_posts (slug, title, excerpt, body, cover_image, author, published)
values
(
  'the-case-for-fewer-finer-things',
  'The Case for Fewer, Finer Things',
  'Why a smaller wardrobe of considered pieces serves you better than a closet full of compromise.',
  'There is a quiet confidence that comes from owning less. Not less for its own sake, but less of the things that do not serve us — and more of the few that do.

At RANGE, we design with this principle at the centre. Every piece must earn its place. It must work across seasons, pair effortlessly with what you already own, and improve with age rather than apologise for it.

The result is a wardrobe that feels lighter, yet somehow fuller. One where getting dressed is simple, because everything belongs.',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=85',
  'The RANGE Studio',
  true
),
(
  'a-note-on-cashmere',
  'A Note on Cashmere',
  'How to recognise — and care for — truly exceptional cashmere.',
  'Not all cashmere is created equal. The finest grades come from the soft underbelly of goats raised in the high, cold plateaus of Mongolia, where longer, finer fibres develop to withstand the winter.

Length matters. Longer fibres resist pilling and hold their shape, which is why our knitwear is made exclusively from grade-A, long-staple cashmere.

To care for it: fold, never hang. Wash by hand in cool water with a gentle soap, and lay flat to dry. Cared for well, a RANGE cashmere piece will be with you for decades.',
  'https://images.unsplash.com/photo-1492447166138-50c3889fccb1?auto=format&fit=crop&w=1600&q=85',
  'The RANGE Studio',
  true
),
(
  'inside-the-atelier',
  'Inside the Atelier',
  'A morning with the makers who bring each RANGE piece to life.',
  'We work with a small number of family-run ateliers across Italy, Portugal and Scotland — partners we have chosen not for scale, but for mastery.

In a sunlit workshop outside Florence, a single coat can take the better part of a day to finish by hand. The pace is deliberate. Nothing is rushed, because nothing of quality ever is.

This is the savoir-faire behind every seam: generations of knowledge, applied quietly, one garment at a time.',
  'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1600&q=85',
  'The RANGE Studio',
  true
)
on conflict (slug) do nothing;
