"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import type { BlogPost } from "@/lib/types";
import { togglePostPublished, deletePost } from "@/lib/admin-actions";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { dateStyle: "medium" });
}

export default function PostRow({ post }: { post: BlogPost }) {
  const [published, setPublished] = useState(post.published);
  const [removed, setRemoved] = useState(false);
  const [pending, startTransition] = useTransition();

  function toggle() {
    const next = !published;
    setPublished(next);
    startTransition(async () => {
      const res = await togglePostPublished(post.id, next);
      if (!res.ok) setPublished(!next);
    });
  }

  function remove() {
    if (!confirm("Delete this post? This cannot be undone.")) return;
    startTransition(async () => {
      const res = await deletePost(post.id);
      if (res.ok) setRemoved(true);
    });
  }

  if (removed) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border border-line bg-cloud p-5">
      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <span
            className={`inline-block h-2 w-2 rounded-full ${published ? "bg-green-600" : "bg-mist"}`}
          />
          <p className="truncate font-display text-xl font-light">{post.title}</p>
        </div>
        <p className="mt-1 text-xs text-stone">
          /{post.slug} · {formatDate(post.created_at)} · {published ? "Published" : "Draft"}
        </p>
      </div>

      <div className="flex items-center gap-5">
        <button
          onClick={toggle}
          disabled={pending}
          className="border border-ink px-4 py-2 text-xs uppercase tracking-[0.12em] transition-colors hover:bg-ink hover:text-paper disabled:opacity-50"
        >
          {published ? "Unpublish" : "Publish"}
        </button>
        <Link href={`/admin/blog/${post.id}`} className="link-underline text-xs uppercase tracking-[0.12em]">
          Edit
        </Link>
        <button
          onClick={remove}
          disabled={pending}
          className="link-underline text-xs uppercase tracking-[0.12em] text-stone"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
