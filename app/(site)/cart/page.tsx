"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";
import { formatPrice } from "@/lib/products";

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal } = useCart();

  return (
    <div className="px-6 pb-28 pt-32 md:px-10 md:pt-40">
      <div className="mx-auto max-w-[1300px]">
        <h1 className="border-b border-line pb-8 font-display text-5xl font-light md:text-6xl">
          Shopping Bag
        </h1>

        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-6 py-28 text-center">
            <p className="font-display text-2xl text-stone">Your bag is currently empty.</p>
            <Link href="/collection" className="btn btn-solid">
              Explore the Collection
            </Link>
          </div>
        ) : (
          <div className="grid gap-12 pt-10 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
            {/* Items */}
            <div>
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="flex gap-6 border-b border-line py-8"
                >
                  <Link
                    href={`/collection/${item.slug}`}
                    className="relative h-44 w-32 shrink-0 overflow-hidden bg-cloud"
                  >
                    <Image src={item.image} alt={item.name} fill sizes="128px" className="object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex justify-between gap-4">
                      <div>
                        <Link href={`/collection/${item.slug}`} className="font-display text-2xl leading-tight">
                          {item.name}
                        </Link>
                        <p className="mt-2 text-xs uppercase tracking-[0.12em] text-stone">
                          {item.colorName} · Size {item.size}
                        </p>
                      </div>
                      <span className="text-base tabular-nums">
                        {formatPrice(item.price * item.quantity, item.currency)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-line">
                        <button
                          aria-label="Decrease quantity"
                          onClick={() => updateQty(item.productId, item.size, item.quantity - 1)}
                          className="px-3 py-2 text-sm transition-colors hover:bg-paper"
                        >
                          −
                        </button>
                        <span className="min-w-8 text-center text-sm tabular-nums">{item.quantity}</span>
                        <button
                          aria-label="Increase quantity"
                          onClick={() => updateQty(item.productId, item.size, item.quantity + 1)}
                          className="px-3 py-2 text-sm transition-colors hover:bg-paper"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.productId, item.size)}
                        className="link-underline text-[0.7rem] uppercase tracking-[0.14em] text-stone"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <aside className="lg:pt-8">
              <div className="lg:sticky lg:top-32">
                <h2 className="eyebrow !text-ink">Order Summary</h2>
                <div className="mt-6 space-y-4 border-b border-line pb-6 text-sm">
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
                <Link href="/checkout" className="btn btn-solid w-full">
                  Proceed to Checkout
                </Link>
                <Link
                  href="/collection"
                  className="mt-4 block text-center text-xs uppercase tracking-[0.16em] text-stone hover:text-ink"
                >
                  Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
