import { notFound } from "next/navigation";
import PostForm from "@/components/admin/PostForm";
import { getPostById } from "@/lib/admin-data";

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPostById(id);
  if (!post) notFound();

  return (
    <div>
      <header className="mb-8">
        <p className="eyebrow">Journal</p>
        <h1 className="mt-2 font-display text-4xl font-light">Edit Post</h1>
      </header>
      <PostForm post={post} />
    </div>
  );
}
