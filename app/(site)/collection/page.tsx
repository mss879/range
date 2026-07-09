import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/product/ProductCard";
import Reveal from "@/components/animations/Reveal";
import JsonLd from "@/components/seo/JsonLd";
import { categories, getByCategory } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Collection",
  description: "Browse the RANGE collection — outerwear, knitwear, tailoring and leather goods.",
  alternates: { canonical: "/collection" },
};

export default async function CollectionPage({
  searchParams,
}: {
  searchParams: Promise<{ c?: string }>;
}) {
  const { c } = await searchParams;
  const active = c && categories.some((cat) => cat.value === c) ? c : "all";
  const items = getByCategory(active);
  const activeLabel = categories.find((cat) => cat.value === active)?.label ?? "All";

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `RANGE — ${activeLabel}`,
    itemListElement: items.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: `${SITE_URL}/collection/${p.slug}`,
    })),
  };

  return (
    <div className="px-6 pb-28 pt-32 md:px-10 md:pt-40">
      <JsonLd data={itemListSchema} />
      <div className="mx-auto max-w-[1600px]">
        {/* Header */}
        <header className="border-b border-line pb-10 text-center">
          <Reveal variant="rise">
            <p className="eyebrow">The Collection</p>
          </Reveal>
          <Reveal variant="rise" delay={0.08}>
            <h1 className="mt-5 font-display text-5xl font-light md:text-7xl">{activeLabel}</h1>
          </Reveal>
        </header>

        {/* Filters */}
        <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-8">
          {categories.map((cat) => {
            const isActive = cat.value === active;
            return (
              <Link
                key={cat.value}
                href={cat.value === "all" ? "/collection" : `/collection?c=${cat.value}`}
                className={`text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${
                  isActive ? "text-bronze-deep" : "text-stone hover:text-ink"
                }`}
              >
                <span className={isActive ? "border-b border-bronze pb-1" : ""}>{cat.label}</span>
              </Link>
            );
          })}
        </nav>

        <p className="mb-10 text-center text-xs uppercase tracking-[0.16em] text-stone">
          {items.length} {items.length === 1 ? "Piece" : "Pieces"}
        </p>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-16">
          {items.map((product, i) => (
            <Reveal key={product.id} variant="rise" delay={(i % 3) * 0.06}>
              <ProductCard product={product} priority={i < 3} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
