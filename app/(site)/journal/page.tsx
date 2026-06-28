import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/animations/Reveal";
import { getPublishedPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "The Journal",
  description: "Notes on craft, design and the considered life from RANGE.",
  alternates: { canonical: "/journal" },
};

export const revalidate = 60;

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function JournalPage() {
  const posts = await getPublishedPosts();

  return (
    <div className="px-6 pb-28 pt-32 md:px-10 md:pt-40">
      <div className="mx-auto max-w-[1400px]">
        <header className="border-b border-line pb-10 text-center">
          <Reveal variant="rise">
            <p className="eyebrow">The Journal</p>
          </Reveal>
          <Reveal variant="rise" delay={0.08}>
            <h1 className="mt-5 font-display text-5xl font-light md:text-7xl">Stories &amp; Craft</h1>
          </Reveal>
        </header>

        {posts.length === 0 ? (
          <div className="py-28 text-center">
            <p className="font-display text-2xl text-stone">
              The journal is coming soon.
            </p>
            <p className="mx-auto mt-4 max-w-md text-sm text-stone">
              New stories on craft, design and the considered life will appear
              here. (Publish posts from the admin panel.)
            </p>
          </div>
        ) : (
          <div className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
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
                  <h2 className="mt-2 font-display text-2xl font-light leading-tight">{post.title}</h2>
                  {post.excerpt && (
                    <p className="mt-3 text-sm font-light leading-relaxed text-stone line-clamp-2">
                      {post.excerpt}
                    </p>
                  )}
                  <span className="link-underline mt-4 inline-block text-xs uppercase tracking-[0.16em]">
                    Read More
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
