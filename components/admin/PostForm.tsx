"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { BlogPost } from "@/lib/types";
import { savePost } from "@/lib/admin-actions";

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn btn-solid">
      {pending ? "Saving…" : "Save Post"}
    </button>
  );
}

export default function PostForm({ post }: { post?: BlogPost }) {
  const [state, action] = useActionState(savePost, null);

  return (
    <form action={action} className="max-w-3xl space-y-8">
      {post && <input type="hidden" name="id" value={post.id} />}

      <label className="block">
        <span className="field-label">Title</span>
        <input name="title" required defaultValue={post?.title} className="field" placeholder="A note on cashmere" />
      </label>

      <label className="block">
        <span className="field-label">Slug (optional — auto-generated from title)</span>
        <input name="slug" defaultValue={post?.slug} className="field" placeholder="a-note-on-cashmere" />
      </label>

      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="field-label">Author</span>
          <input name="author" defaultValue={post?.author ?? ""} className="field" placeholder="The RANGE Studio" />
        </label>
        <label className="block">
          <span className="field-label">Cover Image URL</span>
          <input name="cover_image" defaultValue={post?.cover_image ?? ""} className="field" placeholder="https://…" />
        </label>
      </div>

      <label className="block">
        <span className="field-label">Excerpt</span>
        <textarea name="excerpt" rows={2} defaultValue={post?.excerpt ?? ""} className="field resize-none" placeholder="A short summary shown on the journal listing." />
      </label>

      <label className="block">
        <span className="field-label">Body (separate paragraphs with a blank line)</span>
        <textarea name="body" required rows={14} defaultValue={post?.body} className="field resize-y leading-relaxed" placeholder="Write your story…" />
      </label>

      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          name="published"
          defaultChecked={post?.published ?? false}
          className="h-4 w-4 accent-[var(--color-ink)]"
        />
        <span className="text-sm">Published (visible on the public journal)</span>
      </label>

      {state && !state.ok && <p className="text-sm text-red-600">{state.error}</p>}

      <div className="flex items-center gap-5 border-t border-line pt-8">
        <SaveButton />
        <Link href="/admin/blog" className="link-underline text-xs uppercase tracking-[0.16em]">
          Cancel
        </Link>
      </div>
    </form>
  );
}
