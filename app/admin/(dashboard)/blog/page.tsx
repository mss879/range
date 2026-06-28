import Link from "next/link";
import { getAllPosts } from "@/lib/admin-data";
import PostRow from "@/components/admin/PostRow";

export const dynamic = "force-dynamic";

export default async function BlogAdminPage() {
  const posts = await getAllPosts();

  return (
    <div>
      <header className="mb-8 flex items-end justify-between">
        <div>
          <p className="eyebrow">Content</p>
          <h1 className="mt-2 font-display text-4xl font-light">Journal</h1>
        </div>
        <Link href="/admin/blog/new" className="btn btn-solid">
          New Post
        </Link>
      </header>

      {posts.length === 0 ? (
        <div className="border border-line bg-cloud py-24 text-center">
          <p className="font-display text-2xl text-stone">No posts yet.</p>
          <Link href="/admin/blog/new" className="link-underline mt-4 inline-block text-xs uppercase tracking-[0.16em]">
            Write your first story
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <PostRow key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
