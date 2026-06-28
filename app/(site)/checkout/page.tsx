"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { formatPrice, CURRENCY } from "@/lib/products";
import { createOrder } from "@/lib/actions";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const fd = new FormData(e.currentTarget);
    const res = await createOrder({
      customer_name: String(fd.get("name") ?? ""),
      customer_email: String(fd.get("email") ?? ""),
      customer_phone: String(fd.get("phone") ?? ""),
      shipping_address: String(fd.get("address") ?? ""),
      shipping_city: String(fd.get("city") ?? ""),
      shipping_postcode: String(fd.get("postcode") ?? ""),
      shipping_country: String(fd.get("country") ?? ""),
      notes: String(fd.get("notes") ?? ""),
      items,
      shipping_cost: 0,
      currency: CURRENCY,
    });

    if (res.ok) {
      clear();
      router.push(`/order-confirmation?order=${res.orderNumber}`);
    } else {
      setError(res.error);
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
        <h1 className="font-display text-4xl font-light">Your bag is empty.</h1>
        <Link href="/collection" className="btn btn-solid">
          Explore the Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="px-6 pb-28 pt-32 md:px-10 md:pt-40">
      <div className="mx-auto max-w-[1300px]">
        <h1 className="border-b border-line pb-8 font-display text-5xl font-light md:text-6xl">
          Checkout
        </h1>

        <form onSubmit={onSubmit} className="grid gap-12 pt-10 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          {/* Details */}
          <div className="space-y-12">
            <fieldset>
              <legend className="eyebrow !text-ink">Contact</legend>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="field-label">Full Name</span>
                  <input name="name" required className="field" placeholder="Jane Doe" />
                </label>
                <label className="block">
                  <span className="field-label">Email</span>
                  <input name="email" type="email" required className="field" placeholder="jane@email.com" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="field-label">Phone (optional)</span>
                  <input name="phone" className="field" placeholder="+1 555 000 0000" />
                </label>
              </div>
            </fieldset>

            <fieldset>
              <legend className="eyebrow !text-ink">Shipping Address</legend>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <label className="block sm:col-span-2">
                  <span className="field-label">Address</span>
                  <input name="address" required className="field" placeholder="123 Avenue" />
                </label>
                <label className="block">
                  <span className="field-label">City</span>
                  <input name="city" required className="field" placeholder="Milan" />
                </label>
                <label className="block">
                  <span className="field-label">Postcode</span>
                  <input name="postcode" required className="field" placeholder="20121" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="field-label">Country</span>
                  <input name="country" required className="field" placeholder="Italy" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="field-label">Order Notes (optional)</span>
                  <input name="notes" className="field" placeholder="Delivery instructions, gift note…" />
                </label>
              </div>
            </fieldset>

            {error && <p className="text-sm text-red-600">{error}</p>}
          </div>

          {/* Summary */}
          <aside>
            <div className="lg:sticky lg:top-32">
              <h2 className="eyebrow !text-ink">Your Order</h2>
              <div className="mt-6 max-h-[340px] space-y-5 overflow-y-auto border-b border-line pb-6">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.size}`} className="flex gap-4">
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-cloud">
                      <Image src={item.image} alt={item.name} fill sizes="64px" className="object-cover" />
                    </div>
                    <div className="flex flex-1 justify-between gap-3 text-sm">
                      <div>
                        <p className="font-display text-base leading-tight">{item.name}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.1em] text-stone">
                          {item.size} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="tabular-nums">{formatPrice(item.price * item.quantity, item.currency)}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-b border-line py-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-stone">Subtotal</span>
                  <span className="tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone">Shipping</span>
                  <span>Complimentary</span>
                </div>
              </div>
              <div className="flex justify-between py-6 font-display text-2xl">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(subtotal)}</span>
              </div>

              <button type="submit" disabled={submitting} className="btn btn-solid w-full">
                {submitting ? "Placing Order…" : "Place Order"}
              </button>
              <p className="mt-4 text-center text-xs leading-relaxed text-stone">
                By placing your order you agree to our Terms. Payment is arranged
                with our client services team after your order is confirmed.
              </p>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
