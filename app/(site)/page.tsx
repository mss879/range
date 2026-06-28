import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import ServiceHighlights from "@/components/home/ServiceHighlights";
import ProductCard from "@/components/product/ProductCard";
import Reveal from "@/components/animations/Reveal";
import ScrollTextReveal from "@/components/animations/ScrollTextReveal";
import type { Metadata } from "next";
import { getFeatured } from "@/lib/products";
import { getPublishedPosts } from "@/lib/blog";

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const CATEGORY_TILES = [
  {
    href: "/collection?c=outerwear",
    label: "Outerwear",
    img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80",
  },
  {
    href: "/collection?c=knitwear",
    label: "Knitwear",
    img: "https://images.unsplash.com/photo-1492447166138-50c3889fccb1?auto=format&fit=crop&w=900&q=80",
  },
  {
    href: "/collection?c=tailoring",
    label: "Tailoring",
    img: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=900&q=80",
  },
  {
    href: "/collection?c=leather",
    label: "Leather Goods",
    img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80",
  },
];

const PRESS = ["Vogue", "GQ", "Harper's Bazaar", "Financial Times", "Elle"];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function HomePage() {
  const featured = getFeatured();
  const posts = (await getPublishedPosts()).slice(0, 3);

  return (
    <>
      <Hero />
      <Marquee />

      {/* ── Brand statement ─────────────────────────────────── */}
      <section className="mx-auto max-w-[1300px] px-6 py-28 text-center md:px-10 md:py-40">
        <Reveal variant="rise">
          <p className="eyebrow">The House of RANGE</p>
        </Reveal>
        <ScrollTextReveal
          text="We believe in fewer, finer things. Each RANGE piece is conceived to be *worn for a lifetime* — quietly confident, never loud."
          className="mx-auto mt-8 max-w-4xl font-display text-3xl font-light leading-[1.25] md:text-5xl md:leading-[1.2]"
        />
        <Reveal variant="rise" delay={0.2}>
          <Link href="/about" className="link-underline mt-10 inline-block text-xs uppercase tracking-[0.18em]">
            Read our philosophy
          </Link>
        </Reveal>
      </section>

      {/* ── Category tiles ──────────────────────────────────── */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
        <Reveal variant="rise" as="h2" className="text-center font-display text-3xl font-light md:text-4xl">
          Explore by Category
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-7">
          {CATEGORY_TILES.map((tile, i) => (
            <Reveal key={tile.label} variant="rise" delay={(i % 4) * 0.08}>
              <Link href={tile.href} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-cloud">
                  <Image
                    src={tile.img}
                    alt={tile.label}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-ink/10 transition-colors duration-500 group-hover:bg-ink/25" />
                  <span className="absolute inset-x-0 bottom-6 text-center font-display text-2xl text-paper">
                    {tile.label}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Featured edit ───────────────────────────────────── */}
      <section className="mx-auto max-w-[1600px] px-6 pb-24 md:px-10 md:pb-32">
        <div className="flex items-end justify-between border-b border-line pb-6">
          <Reveal variant="rise" as="h2" className="font-display text-3xl font-light md:text-4xl">
            The Featured Edit
          </Reveal>
          <Reveal variant="rise" delay={0.1}>
            <Link href="/collection" className="link-underline text-xs uppercase tracking-[0.18em]">
              View All
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-7">
          {featured.map((product, i) => (
            <Reveal key={product.id} variant="rise" delay={(i % 4) * 0.08}>
              <ProductCard product={product} priority={i < 2} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Campaign / Lookbook ─────────────────────────────── */}
      <section className="relative h-[80vh] min-h-[520px] w-full overflow-hidden bg-ink">
        <Reveal variant="mask" className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=2000&q=85"
            alt="The RANGE Autumn / Winter campaign"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink/40" />
        </Reveal>
        <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col items-start justify-center px-6 text-paper md:px-10">
          <Reveal variant="rise">
            <p className="eyebrow !text-paper/80">The Campaign · AW MMXXVI</p>
          </Reveal>
          <Reveal variant="rise" delay={0.1}>
            <h2 className="mt-6 max-w-2xl font-display text-5xl font-light leading-[1.05] md:text-7xl">
              A wardrobe in motion.
            </h2>
          </Reveal>
          <Reveal variant="rise" delay={0.2}>
            <p className="mt-6 max-w-md text-base font-light text-paper/85">
              Discover the season&apos;s defining pieces — captured in the spaces
              they were made to move through.
            </p>
          </Reveal>
          <Reveal variant="rise" delay={0.3}>
            <Link href="/collection" className="btn btn-wine mt-9">
              View the Lookbook
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Philosophy split ────────────────────────────────── */}
      <section className="grid items-stretch md:grid-cols-2">
        <Reveal variant="mask" className="relative aspect-[4/5] md:aspect-auto">
          <Image
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85"
            alt="The RANGE atelier"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </Reveal>
        <div className="flex items-center bg-ink px-6 py-20 text-paper md:px-16 md:py-24">
          <div className="max-w-md">
            <Reveal variant="rise">
              <p className="eyebrow !text-mist">Savoir-Faire</p>
            </Reveal>
            <Reveal variant="rise" delay={0.1}>
              <h2 className="mt-6 font-display text-4xl font-light leading-tight md:text-5xl">
                The hand behind every seam.
              </h2>
            </Reveal>
            <Reveal variant="rise" delay={0.2}>
              <p className="mt-6 text-base font-light leading-relaxed text-paper/80">
                Our pieces are made in small ateliers across Italy, Portugal and
                Scotland — by makers who have spent lifetimes perfecting a single
                craft. We work in limited runs, with natural materials chosen to
                age beautifully.
              </p>
            </Reveal>
            <Reveal variant="rise" delay={0.3}>
              <Link
                href="/about"
                className="btn btn-ghost mt-10 border-paper text-paper hover:bg-paper hover:text-ink"
              >
                Our Craft
              </Link>
            </Reveal>
          </div>
        </div>
      </section>


      {/* ── Brand quote ─────────────────────────────────────── */}
      <section className="bg-cloud">
        <div className="mx-auto max-w-[1000px] px-6 py-28 text-center md:py-36">
          <Reveal variant="rise">
            <span className="font-display text-5xl leading-none text-wine">&ldquo;</span>
          </Reveal>
          <Reveal variant="rise" delay={0.1}>
            <p className="mx-auto mt-4 max-w-3xl font-display text-3xl font-light italic leading-[1.3] md:text-4xl">
              Luxury is not in the abundance of things, but in the absence of
              everything that does not belong.
            </p>
          </Reveal>
          <Reveal variant="rise" delay={0.2}>
            <p className="mt-8 text-xs uppercase tracking-[0.2em] text-stone">
              The RANGE Atelier
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── From the Journal ────────────────────────────────── */}
      {posts.length > 0 && (
        <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="flex items-end justify-between border-b border-line pb-6">
            <Reveal variant="rise" as="h2" className="font-display text-3xl font-light md:text-4xl">
              From the Journal
            </Reveal>
            <Reveal variant="rise" delay={0.1}>
              <Link href="/journal" className="link-underline text-xs uppercase tracking-[0.18em]">
                All Stories
              </Link>
            </Reveal>
          </div>
          <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.id} variant="rise" delay={(i % 3) * 0.06}>
                <Link href={`/journal/${post.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-cloud">
                    {post.cover_image ? (
                      <Image
                        src={post.cover_image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center font-display text-3xl text-mist">
                        RANGE
                      </div>
                    )}
                  </div>
                  <p className="mt-5 text-xs uppercase tracking-[0.14em] text-stone">
                    {formatDate(post.created_at)}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-light leading-tight">{post.title}</h3>
                  {post.excerpt && (
                    <p className="mt-3 text-sm font-light leading-relaxed text-stone line-clamp-2">
                      {post.excerpt}
                    </p>
                  )}
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ── As featured in ──────────────────────────────────── */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-[1400px] px-6 py-16 text-center md:py-20">
          <Reveal variant="rise">
            <p className="eyebrow">As Featured In</p>
          </Reveal>
          <Reveal variant="rise" delay={0.1}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-16">
              {PRESS.map((name) => (
                <span
                  key={name}
                  className="font-display text-2xl font-light tracking-[0.08em] text-stone transition-colors duration-300 hover:text-ink md:text-3xl"
                >
                  {name}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Service highlights ──────────────────────────────── */}
      <ServiceHighlights />
    </>
  );
}
