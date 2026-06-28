import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/product/ProductDetail";
import ProductCard from "@/components/product/ProductCard";
import Reveal from "@/components/animations/Reveal";
import JsonLd from "@/components/seo/JsonLd";
import { getProduct, products } from "@/lib/products";
import { SITE_URL, SITE_NAME } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Not Found" };
  return {
    title: product.name,
    description: product.tagline,
    alternates: { canonical: `/collection/${product.slug}` },
    openGraph: {
      type: "website",
      title: `${product.name} — ${SITE_NAME}`,
      description: product.tagline,
      url: `${SITE_URL}/collection/${product.slug}`,
      images: [product.images[0]],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);
  const fill = products.filter((p) => p.id !== product.id && !related.includes(p));
  const suggestions = [...related, ...fill].slice(0, 3);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: product.description,
    sku: product.id,
    color: product.colorName,
    category: product.category,
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/collection/${product.slug}`,
      priceCurrency: product.currency,
      price: product.price,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Collection", item: `${SITE_URL}/collection` },
      {
        "@type": "ListItem",
        position: 3,
        name: product.category,
        item: `${SITE_URL}/collection?c=${product.category}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: product.name,
        item: `${SITE_URL}/collection/${product.slug}`,
      },
    ],
  };

  return (
    <div className="px-6 pb-28 pt-28 md:px-10 md:pt-36">
      <JsonLd data={productSchema} />
      <JsonLd data={breadcrumbSchema} />
      <div className="mx-auto max-w-[1500px]">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-stone">
          <Link href="/collection" className="link-underline">Collection</Link>
          <span>/</span>
          <Link href={`/collection?c=${product.category}`} className="link-underline capitalize">
            {product.category}
          </Link>
        </nav>

        <ProductDetail product={product} />

        {/* You may also like */}
        {suggestions.length > 0 && (
          <section className="mt-28 md:mt-40">
            <h2 className="border-b border-line pb-6 font-display text-3xl font-light">
              You May Also Like
            </h2>
            <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3 lg:gap-x-7">
              {suggestions.map((p, i) => (
                <Reveal key={p.id} variant="rise" delay={(i % 3) * 0.06}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
