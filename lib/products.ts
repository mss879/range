import type { Product } from "./types";

/**
 * Builds an optimised Unsplash URL.
 * Swap these out for your own product photography when ready —
 * just keep the `images` arrays populated.
 */
function img(id: string, w = 1400) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
}

export const CURRENCY = "USD";

/**
 * The RANGE curated edit. A small, intentional catalogue — the way a
 * luxury house presents a season, not a marketplace.
 */
export const products: Product[] = [
  {
    id: "rng-01",
    slug: "the-atelier-coat",
    name: "The Atelier Coat",
    category: "outerwear",
    price: 1980,
    currency: CURRENCY,
    tagline: "Double-faced wool, cut to fall.",
    description:
      "An architectural overcoat in double-faced virgin wool. Unlined and hand-finished so the silhouette moves as one with the body. A piece designed to be lived in for decades.",
    details: [
      "100% virgin wool, double-faced",
      "Hand-finished raw edges",
      "Concealed front placket",
      "Made in Italy",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorName: "Camel",
    images: [img("photo-1539109136881-3be0616acf4b"), img("photo-1496747611176-843222e1e57c")],
    featured: true,
    look: "Look 01",
  },
  {
    id: "rng-02",
    slug: "cashmere-crewneck",
    name: "Cashmere Crewneck",
    category: "knitwear",
    price: 690,
    currency: CURRENCY,
    tagline: "Grade-A Mongolian cashmere.",
    description:
      "The quiet luxury of a perfect crewneck. Knitted from grade-A Mongolian cashmere with a fully-fashioned shoulder for a clean, considered line.",
    details: [
      "100% grade-A Mongolian cashmere",
      "Fully-fashioned shoulders",
      "Ribbed collar, cuffs and hem",
      "Dry clean only",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorName: "Oatmeal",
    images: [img("photo-1492447166138-50c3889fccb1"), img("photo-1515886657613-9f3515b0c78f")],
    featured: true,
    look: "Look 02",
  },
  {
    id: "rng-03",
    slug: "the-structured-blazer",
    name: "The Structured Blazer",
    category: "tailoring",
    price: 1450,
    currency: CURRENCY,
    tagline: "Soft tailoring, sharp line.",
    description:
      "A single-breasted blazer with a lightly structured shoulder and a softly tapered waist. Tailored from a wool–mohair blend that holds its shape from day to evening.",
    details: [
      "Wool–mohair blend",
      "Half-canvas construction",
      "Horn buttons",
      "Made in Italy",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorName: "Charcoal",
    images: [img("photo-1487222477894-8943e31ef7b2"), img("photo-1488161628813-04466f872be2")],
    featured: true,
    look: "Look 03",
  },
  {
    id: "rng-04",
    slug: "tailored-wool-trousers",
    name: "Tailored Wool Trousers",
    category: "tailoring",
    price: 540,
    currency: CURRENCY,
    tagline: "A clean, fluid drape.",
    description:
      "High-rise trousers with a pressed crease and a fluid, slightly relaxed leg. Cut from a fine Italian wool that drapes without weight.",
    details: ["Fine Italian wool", "Hook-and-bar closure", "Pressed crease", "Unfinished hem"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorName: "Black",
    images: [img("photo-1521572163474-6864f9cf17ab"), img("photo-1507003211169-0a1dd7228f2d")],
    look: "Look 04",
  },
  {
    id: "rng-05",
    slug: "the-trench",
    name: "The Trench",
    category: "outerwear",
    price: 1690,
    currency: CURRENCY,
    tagline: "A modern take on a classic.",
    description:
      "The trench, reconsidered. A relaxed silhouette in a water-resistant cotton gabardine, with a removable belt and a clean, minimal hardware.",
    details: [
      "Water-resistant cotton gabardine",
      "Removable belt",
      "Storm flap and back yoke",
      "Made in Portugal",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorName: "Stone",
    images: [img("photo-1434389677669-e08b4cac3105"), img("photo-1591047139829-d91aecb6caea")],
    featured: true,
    look: "Look 05",
  },
  {
    id: "rng-06",
    slug: "merino-roll-neck",
    name: "Merino Roll Neck",
    category: "knitwear",
    price: 420,
    currency: CURRENCY,
    tagline: "Extra-fine, next to the skin.",
    description:
      "A featherweight roll neck in extra-fine merino. A foundational layer that sits softly under tailoring or alone.",
    details: ["Extra-fine merino wool", "Fully-fashioned", "Machine washable, cold", "Made in Scotland"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorName: "Ivory",
    images: [img("photo-1469334031218-e382a71b716b"), img("photo-1485462537746-965f33f7f6a7")],
    look: "Look 06",
  },
  {
    id: "rng-07",
    slug: "the-leather-tote",
    name: "The Leather Tote",
    category: "leather",
    price: 1280,
    currency: CURRENCY,
    tagline: "Vegetable-tanned, made to age.",
    description:
      "A generous, unstructured tote in vegetable-tanned calf leather. Minimal hardware, a soft body, and a patina that deepens with every wear.",
    details: [
      "Vegetable-tanned calf leather",
      "Suede-lined interior",
      "Hand-stitched handles",
      "Made in Italy",
    ],
    sizes: ["One Size"],
    colorName: "Cognac",
    images: [img("photo-1576566588028-4147f3842f27"), img("photo-1473966968600-fa801b869a1a")],
    featured: true,
    look: "Look 07",
  },
  {
    id: "rng-08",
    slug: "the-oversized-knit",
    name: "The Oversized Knit",
    category: "knitwear",
    price: 580,
    currency: CURRENCY,
    tagline: "Wrapped in lambswool.",
    description:
      "An oversized, dropped-shoulder sweater in a chunky lambswool. Designed to be worn slouched, sleeves pushed back.",
    details: ["Lambswool", "Dropped shoulder", "Ribbed funnel neck", "Made in Scotland"],
    sizes: ["XS/S", "M/L", "XL"],
    colorName: "Greige",
    images: [img("photo-1483985988355-763728e1935b"), img("photo-1490481651871-ab68de25d43d")],
    look: "Look 08",
  },
  {
    id: "rng-09",
    slug: "the-weekend-holdall",
    name: "The Weekend Holdall",
    category: "leather",
    price: 1640,
    currency: CURRENCY,
    tagline: "For the considered escape.",
    description:
      "A weekend holdall in full-grain leather with a canvas base. Roomy, refined and built to travel for a lifetime.",
    details: [
      "Full-grain leather, canvas base",
      "Detachable shoulder strap",
      "Brass hardware",
      "Made in Italy",
    ],
    sizes: ["One Size"],
    colorName: "Espresso",
    images: [img("photo-1473966968600-fa801b869a1a"), img("photo-1576566588028-4147f3842f27")],
    look: "Look 09",
  },
  {
    id: "rng-10",
    slug: "the-cashmere-scarf",
    name: "The Cashmere Scarf",
    category: "accessories",
    price: 290,
    currency: CURRENCY,
    tagline: "A whisper of warmth.",
    description:
      "An oversized scarf woven from pure cashmere with hand-knotted fringing. The finishing note to any look.",
    details: ["100% cashmere", "Hand-knotted fringe", "180 × 70 cm", "Made in Nepal"],
    sizes: ["One Size"],
    colorName: "Dove",
    images: [img("photo-1594633312681-425c7b97ccd1"), img("photo-1462392246754-28dfa2df8e6b")],
    look: "Look 10",
  },
  {
    id: "rng-11",
    slug: "the-minimal-belt",
    name: "The Minimal Belt",
    category: "accessories",
    price: 240,
    currency: CURRENCY,
    tagline: "Quiet hardware, honest leather.",
    description:
      "A slim belt in vegetable-tanned leather with a brushed, matte buckle. Considered down to the keeper.",
    details: ["Vegetable-tanned leather", "Brushed matte buckle", "2.5 cm width", "Made in Italy"],
    sizes: ["S", "M", "L"],
    colorName: "Black",
    images: [img("photo-1551232864-3f0890e580d9"), img("photo-1594633312681-425c7b97ccd1")],
    look: "Look 11",
  },
  {
    id: "rng-12",
    slug: "the-evening-shirt",
    name: "The Evening Shirt",
    category: "tailoring",
    price: 460,
    currency: CURRENCY,
    tagline: "Poplin, pressed and pure.",
    description:
      "A clean-lined shirt in a crisp cotton poplin with a concealed placket and mother-of-pearl buttons. Day to night, effortlessly.",
    details: ["Crisp cotton poplin", "Concealed placket", "Mother-of-pearl buttons", "Made in Portugal"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorName: "White",
    images: [img("photo-1521572163474-6864f9cf17ab"), img("photo-1542295669297-4d352b042bca")],
    look: "Look 12",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeatured(): Product[] {
  return products.filter((p) => p.featured);
}

export function getByCategory(category: string): Product[] {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}

export const categories: { value: string; label: string }[] = [
  { value: "all", label: "All" },
  { value: "outerwear", label: "Outerwear" },
  { value: "knitwear", label: "Knitwear" },
  { value: "tailoring", label: "Tailoring" },
  { value: "leather", label: "Leather Goods" },
  { value: "accessories", label: "Accessories" },
];

export function formatPrice(price: number, currency = CURRENCY) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}
