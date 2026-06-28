"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import type { CartItem, OrderLineItem } from "@/lib/types";

type ActionResult = { ok: true; message?: string } | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function missingEnv() {
  return (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

// ── Newsletter ─────────────────────────────────────────────────
export async function subscribeNewsletter(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const source = String(formData.get("source") ?? "footer");

  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (missingEnv()) {
    return { ok: false, error: "Newsletter is not configured yet. Add your Supabase keys." };
  }

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("subscriptions")
    .upsert({ email, source }, { onConflict: "email", ignoreDuplicates: true });

  if (error) return { ok: false, error: "Something went wrong. Please try again." };
  return { ok: true, message: "Welcome to RANGE. Check your inbox soon." };
}

// ── Contact / inquiries ────────────────────────────────────────
export async function submitInquiry(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name) return { ok: false, error: "Please tell us your name." };
  if (!EMAIL_RE.test(email)) return { ok: false, error: "Please enter a valid email." };
  if (message.length < 5) return { ok: false, error: "Please add a short message." };
  if (missingEnv()) {
    return { ok: false, error: "Contact form is not configured yet. Add your Supabase keys." };
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from("inquiries").insert({
    name,
    email,
    subject: subject || null,
    message,
  });

  if (error) return { ok: false, error: "Something went wrong. Please try again." };
  return { ok: true, message: "Thank you. Our team will be in touch shortly." };
}

// ── Orders ─────────────────────────────────────────────────────
export interface CheckoutPayload {
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  shipping_address: string;
  shipping_city: string;
  shipping_postcode: string;
  shipping_country: string;
  notes?: string;
  items: CartItem[];
  shipping_cost: number;
  currency: string;
}

export async function createOrder(
  payload: CheckoutPayload
): Promise<{ ok: true; orderNumber: string } | { ok: false; error: string }> {
  const {
    customer_name,
    customer_email,
    shipping_address,
    shipping_city,
    shipping_postcode,
    shipping_country,
    items,
  } = payload;

  if (!customer_name.trim()) return { ok: false, error: "Name is required." };
  if (!EMAIL_RE.test(customer_email)) return { ok: false, error: "A valid email is required." };
  if (!shipping_address.trim() || !shipping_city.trim() || !shipping_postcode.trim() || !shipping_country.trim()) {
    return { ok: false, error: "Please complete the shipping address." };
  }
  if (!items?.length) return { ok: false, error: "Your bag is empty." };
  if (missingEnv()) {
    return { ok: false, error: "Checkout is not configured yet. Add your Supabase keys." };
  }

  const lineItems: OrderLineItem[] = items.map((i) => ({
    product_id: i.productId,
    name: i.name,
    size: i.size,
    color: i.colorName,
    quantity: i.quantity,
    unit_price: i.price,
  }));

  const subtotal = items.reduce((n, i) => n + i.price * i.quantity, 0);
  const total = subtotal + payload.shipping_cost;
  const orderNumber = `RNG-${Date.now().toString(36).toUpperCase()}`;

  const supabase = createAdminClient();
  const { error } = await supabase.from("orders").insert({
    order_number: orderNumber,
    status: "received",
    customer_name: customer_name.trim(),
    customer_email: customer_email.trim().toLowerCase(),
    customer_phone: payload.customer_phone?.trim() || null,
    shipping_address: shipping_address.trim(),
    shipping_city: shipping_city.trim(),
    shipping_postcode: shipping_postcode.trim(),
    shipping_country: shipping_country.trim(),
    notes: payload.notes?.trim() || null,
    items: lineItems,
    subtotal,
    shipping_cost: payload.shipping_cost,
    total,
    currency: payload.currency,
  });

  if (error) return { ok: false, error: "We couldn't place your order. Please try again." };
  return { ok: true, orderNumber };
}
