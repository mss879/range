import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/animations/Reveal";
import JsonLd from "@/components/seo/JsonLd";
import { getPostBySlug } from "@/lib/blog";
import { SITE_URL, SITE_NAME } from "@/lib/site";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Not Found" };
  return {
    title: post.title,
    description: post.excerpt ?? undefined,
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: {
      type: "article",
      title: `${post.title} — ${SITE_NAME}`,
      description: post.excerpt ?? undefined,
      url: `${SITE_URL}/journal/${post.slug}`,
      publishedTime: post.created_at,
      modifiedTime: post.updated_at,
      images: post.cover_image ? [post.cover_image] : undefined,
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const paragraphs = post.body.split(/\n{2,}/).filter(Boolean);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt ?? undefined,
    image: post.cover_image ? [post.cover_image] : undefined,
    datePublished: post.created_at,
    dateModified: post.updated_at,
    author: { "@type": "Organization", name: post.author ?? SITE_NAME },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon` },
    },
    mainEntityOfPage: `${SITE_URL}/journal/${post.slug}`,
  };

  return (
    <article className="px-6 pb-28 pt-32 md:px-10 md:pt-40">
      <JsonLd data={articleSchema} />
      <div className="mx-auto max-w-[820px]">
        <header className="text-center">
          <Link href="/journal" className="link-underline text-xs uppercase tracking-[0.16em] text-stone">
            The Journal
          </Link>
          <h1 className="mt-6 font-display text-4xl font-light leading-tight md:text-6xl">
            {post.title}
          </h1>
          <p className="mt-6 text-xs uppercase tracking-[0.16em] text-stone">
            {formatDate(post.created_at)}
            {post.author ? ` · ${post.author}` : ""}
          </p>
        </header>
      </div>

      {post.cover_image && (
        <Reveal variant="mask" className="relative mx-auto mt-14 aspect-[16/9] w-full max-w-[1200px] overflow-hidden bg-cloud">
          <Image
            src={post.cover_image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover"
          />
        </Reveal>
      )}

      <div className="mx-auto mt-16 max-w-[720px] space-y-7 text-lg font-light leading-relaxed text-charcoal">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="mx-auto mt-20 max-w-[720px] border-t border-line pt-10 text-center">
        <Link href="/journal" className="btn btn-ghost">
          Back to the Journal
        </Link>
      </div>
    </article>
  );
}
