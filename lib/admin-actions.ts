"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { OrderStatus } from "@/lib/types";

type Result = { ok: true } | { ok: false; error: string };

async function requireAuth() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");
  return supabase;
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

// ── Auth ───────────────────────────────────────────────────────
export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// ── Orders ─────────────────────────────────────────────────────
export async function updateOrderStatus(
  id: string,
  status: OrderStatus
): Promise<Result> {
  try {
    const supabase = await requireAuth();
    const { error } = await supabase
      .from("orders")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/admin/orders");
    revalidatePath("/admin");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

// ── Inquiries ──────────────────────────────────────────────────
export async function setInquiryHandled(
  id: string,
  handled: boolean
): Promise<Result> {
  try {
    const supabase = await requireAuth();
    const { error } = await supabase.from("inquiries").update({ handled }).eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/admin/inquiries");
    revalidatePath("/admin");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

export async function deleteInquiry(id: string): Promise<Result> {
  try {
    const supabase = await requireAuth();
    const { error } = await supabase.from("inquiries").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/admin/inquiries");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

// ── Subscribers ────────────────────────────────────────────────
export async function deleteSubscriber(id: string): Promise<Result> {
  try {
    const supabase = await requireAuth();
    const { error } = await supabase.from("subscriptions").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/admin/subscribers");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

// ── Blog ───────────────────────────────────────────────────────
export async function savePost(
  _prev: Result | null,
  formData: FormData
): Promise<Result> {
  try {
    const supabase = await requireAuth();

    const id = String(formData.get("id") ?? "").trim();
    const title = String(formData.get("title") ?? "").trim();
    const slugInput = String(formData.get("slug") ?? "").trim();
    const excerpt = String(formData.get("excerpt") ?? "").trim();
    const body = String(formData.get("body") ?? "").trim();
    const cover_image = String(formData.get("cover_image") ?? "").trim();
    const author = String(formData.get("author") ?? "").trim();
    const published = formData.get("published") === "on";

    if (!title) return { ok: false, error: "Title is required." };
    if (!body) return { ok: false, error: "Body is required." };

    const slug = slugInput ? slugify(slugInput) : slugify(title);

    const record = {
      title,
      slug,
      excerpt: excerpt || null,
      body,
      cover_image: cover_image || null,
      author: author || null,
      published,
      updated_at: new Date().toISOString(),
    };

    if (id) {
      const { error } = await supabase.from("blog_posts").update(record).eq("id", id);
      if (error) return { ok: false, error: error.message };
    } else {
      const { error } = await supabase.from("blog_posts").insert(record);
      if (error) return { ok: false, error: error.message };
    }

    revalidatePath("/admin/blog");
    revalidatePath("/journal");
    revalidatePath(`/journal/${slug}`);
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
  redirect("/admin/blog");
}

export async function togglePostPublished(
  id: string,
  published: boolean
): Promise<Result> {
  try {
    const supabase = await requireAuth();
    const { error } = await supabase
      .from("blog_posts")
      .update({ published, updated_at: new Date().toISOString() })
      .eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/admin/blog");
    revalidatePath("/journal");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

export async function deletePost(id: string): Promise<Result> {
  try {
    const supabase = await requireAuth();
    const { error } = await supabase.from("blog_posts").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/admin/blog");
    revalidatePath("/journal");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}
