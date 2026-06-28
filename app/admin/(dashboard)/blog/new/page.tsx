import PostForm from "@/components/admin/PostForm";

export default function NewPostPage() {
  return (
    <div>
      <header className="mb-8">
        <p className="eyebrow">Journal</p>
        <h1 className="mt-2 font-display text-4xl font-light">New Post</h1>
      </header>
      <PostForm />
    </div>
  );
}
