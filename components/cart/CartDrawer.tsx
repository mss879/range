"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { formatPrice } from "@/lib/products";

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem, subtotal } = useCart();

  return (
    <>
      {/* Scrim */}
      <div
        aria-hidden={!isOpen}
        onClick={closeCart}
        className={`fixed inset-0 z-[60] bg-ink/40 backdrop-blur-[2px] transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Panel */}
      <aside
        aria-label="Shopping bag"
        className={`fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-[440px] flex-col bg-cloud transition-transform duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-line px-7 py-6">
          <span className="eyebrow !text-ink">Shopping Bag</span>
          <button
            onClick={closeCart}
            className="link-underline text-xs uppercase tracking-[0.18em]"
          >
            Close
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-7 text-center">
            <p className="font-display text-2xl">Your bag is empty.</p>
            <Link href="/collection" onClick={closeCart} className="btn btn-ghost">
              Explore the Collection
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-7">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="flex gap-5 border-b border-line py-6"
                >
                  <Link
                    href={`/collection/${item.slug}`}
                    onClick={closeCart}
                    className="relative h-32 w-24 shrink-0 overflow-hidden bg-paper"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex justify-between gap-3">
                        <Link
                          href={`/collection/${item.slug}`}
                          onClick={closeCart}
                          className="font-display text-lg leading-tight"
                        >
                          {item.name}
                        </Link>
                        <span className="text-sm">{formatPrice(item.price, item.currency)}</span>
                      </div>
                      <p className="mt-1 text-xs uppercase tracking-[0.12em] text-stone">
                        {item.colorName} · Size {item.size}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-line">
                        <button
                          aria-label="Decrease quantity"
                          onClick={() => updateQty(item.productId, item.size, item.quantity - 1)}
                          className="px-3 py-1 text-sm transition-colors hover:bg-paper"
                        >
                          −
                        </button>
                        <span className="min-w-7 text-center text-sm">{item.quantity}</span>
                        <button
                          aria-label="Increase quantity"
                          onClick={() => updateQty(item.productId, item.size, item.quantity + 1)}
                          className="px-3 py-1 text-sm transition-colors hover:bg-paper"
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

            <footer className="border-t border-line px-7 py-6">
              <div className="flex items-center justify-between pb-1">
                <span className="eyebrow !text-ink">Subtotal</span>
                <span className="font-display text-2xl">{formatPrice(subtotal)}</span>
              </div>
              <p className="pb-5 text-xs text-stone">
                Shipping &amp; taxes calculated at checkout.
              </p>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="btn btn-solid w-full"
              >
                Proceed to Checkout
              </Link>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}
