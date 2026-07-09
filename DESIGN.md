# RANGE — Design System

Reference: client-supplied "Atelier Soleil" screenshot (high-end editorial Squarespace
aesthetic). Warm cream + tan + off-white palette, uppercase editorial serif headlines,
letterspaced sans labels, overlapping image collages with thin line-art squiggles,
scroll reveals and parallax drift. This document is the contract — every color, font
size and spacing in the UI traces back to a token here.

## 1. Identity

- **Product**: RANGE (rangebymarz.com) — luxury clothing e-commerce. Quiet luxury:
  fewer, finer things.
- **Audience**: design-literate shoppers used to The Row / Toteme / COS tier brands.
- **Single job of the homepage**: make the brand feel expensive and editorial, then
  route to `/collection`.

## 2. Color tokens (`@theme` in `app/globals.css`)

| Token | Value | Role |
|---|---|---|
| `--color-paper` | `#EFE8DA` | Page background (warm cream) |
| `--color-cloud` | `#F8F4EA` | Cards, light panels, buttons over imagery |
| `--color-sand` | `#D8CAB4` | Tan feature sections (collage, testimonials) |
| `--color-sand-deep` | `#CBBA9E` | Deeper tan — image placeholders, hovers |
| `--color-ink` | `#211D16` | Primary text, dark footer (warm near-black) |
| `--color-charcoal` | `#2E2820` | Elevated dark surfaces |
| `--color-stone` | `#7C7060` | Secondary text (warm gray-brown) |
| `--color-mist` | `#AC9F8A` | Tertiary text, placeholders |
| `--color-line` | `#DBD0BC` | Hairlines on cream |
| `--color-line-dark` | `#3A332A` | Hairlines on ink |
| `--color-bronze` | `#8B7357` | Accent — marks, icons, active states. Sparing. |
| `--color-bronze-deep` | `#6E5A42` | Accent hover |
| `--color-accent` | = bronze | Alias |

Rules: no other colors. Dark sections use `ink`; light sections alternate
`paper` → `sand` → `cloud`. The old wine accent is retired.

## 3. Typography

- **Display**: Cormorant Garamond (`--font-display`, weight 300–500).
  - `.display-hero` — hero lines, `clamp` vw sizing, uppercase, `tracking 0.04em`.
  - `.section-title` — centered uppercase serif section headings, weight 400,
    `tracking 0.06em`, 2xl–4xl.
  - Editorial overlay text on collages: uppercase serif in `--color-cloud`.
- **Sans**: Jost (`--font-sans`, weight 300/400) for body, labels, buttons.
  - `.eyebrow` — 0.7rem uppercase `tracking 0.22em` stone.
  - Body: 0.95–1rem, weight 300, `leading-relaxed`.

## 4. Component primitives

- `.btn` (base): uppercase 0.72rem, `tracking 0.18em`, `1rem × 2.25rem` padding,
  1px border, 0.5s luxe ease. States: hover (invert), focus-visible (2px outline
  offset), disabled (0.4 opacity).
- `.btn-solid` ink→transparent, `.btn-ghost` transparent→ink,
  `.btn-white` cloud bg + ink text (for use over imagery; hover → transparent +
  cloud text/border).
- `.link-underline` — 1px draw-in underline, also used as the reference's
  "EXPLORE" underlined CTA.
- `.field` — borderless input with bottom hairline; focus darkens to ink.
- Cards: flat `cloud` panels, no radius, no shadow — elevation via tone only.

## 5. Spacing & layout

- Content max-widths: 1300px (prose), 1600px (grids/full sections).
- Section rhythm: `py-24 md:py-32` (standard), `py-28 md:py-40` (statement).
- Gutters: `px-6 md:px-10`. Grid gaps: 5/7 (products), 8 (editorial).
- No border radius anywhere. Hairline borders only.

## 6. Motion

- Engine: GSAP + ScrollTrigger (`lib/gsap.ts`). Ease: `power3.out` / `--ease-luxe`
  `cubic-bezier(0.22,1,0.36,1)`.
- **Reveals** (`components/animations/Reveal.tsx`): rise (34px), mask (clip-path),
  line. Trigger `top 85%`, play once.
- **Word scrub** (`ScrollTextReveal`): opacity 0.12→1 per word, scrub 1.6.
- **Parallax** (`components/animations/Parallax.tsx`): scrub-linked `yPercent`
  drift. `speed` −1…1 (positive = slower/background feel). `bleed` mode for
  fill-images inside `overflow-hidden` (inner bleeds ±12% so no gaps).
- **Squiggles**: thin (1.5px) ink stroke SVG paths, `pathLength=1` dash trick,
  drawn by scroll scrub at low opacity (≤0.5) over tan sections.
- GPU-composited props only (`transform`, `opacity`, `clip-path`). Never layout props.
- `prefers-reduced-motion`: every animation no-ops; CSS fallback forces
  `[data-anim]` visible.

## 7. Accessibility

- Contrast: ink/paper 13+:1; stone on paper ≥ 4.5:1 for body; bronze is decorative
  only (icons/marks with text labels beside them).
- Focus visible on all interactive elements; carousel arrows are real buttons with
  `aria-label`; testimonial region `aria-live="polite"`.
- Touch targets ≥ 44px. Uppercase display text keeps real sentence text in the DOM
  (CSS `text-transform`, not typed caps) for screen readers.
