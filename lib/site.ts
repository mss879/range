// ─────────────────────────────────────────────────────────────
//  RANGE · Central site configuration (single source of truth)
// ─────────────────────────────────────────────────────────────

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://rangebymarz.com"
).replace(/\/$/, "");

export const SITE_NAME = "RANGE";
export const SITE_LEGAL_NAME = "Range by Marz";
export const SITE_TAGLINE = "Considered Luxury";

export const SITE_DESCRIPTION =
  "RANGE is a curated edit of timeless, considered pieces — refined tailoring, knitwear, outerwear and leather goods, made to last a lifetime.";

export const SITE_LOCALE = "en_US";

export const SOCIAL_LINKS = [
  "https://instagram.com",
  "https://pinterest.com",
];
