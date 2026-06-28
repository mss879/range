"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/products";
import { useCart } from "@/components/cart/CartProvider";

function Accordion({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  const [isOpen, setOpen] = useState(open);
  return (
    <div className="border-b border-line">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-5 text-left"
      >
        <span className="text-xs uppercase tracking-[0.16em]">{title}</span>
        <span className="text-lg font-light">{isOpen ? "−" : "+"}</span>
      </button>
      <div
        className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden text-sm font-light leading-relaxed text-stone">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const singleSize = product.sizes.length === 1;
  const [size, setSize] = useState<string | null>(singleSize ? product.sizes[0] : null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState(false);

  function add() {
    if (!size) {
      setError(true);
      return;
    }
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      currency: product.currency,
      image: product.images[0],
      size,
      colorName: product.colorName,
      quantity: qty,
    });
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      {/* Gallery */}
      <div className="flex flex-col gap-4 md:gap-6">
        {product.images.map((src, i) => (
          <div key={src} className="relative aspect-[4/5] overflow-hidden bg-cloud">
            <Image
              src={src}
              alt={`${product.name} — view ${i + 1}`}
              fill
              priority={i === 0}
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Details — sticky on desktop */}
      <div className="lg:py-4">
        <div className="lg:sticky lg:top-32">
          {product.look && <p className="eyebrow">{product.look}</p>}
          <h1 className="mt-3 font-display text-4xl font-light leading-tight md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-lg">{formatPrice(product.price, product.currency)}</p>
          <p className="mt-6 max-w-md text-sm font-light leading-relaxed text-stone">
            {product.description}
          </p>

          {/* Colour */}
          <div className="mt-8">
            <p className="field-label">Colour — {product.colorName}</p>
          </div>

          {/* Size */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <p className="field-label">Size</p>
              {!singleSize && (
                <Link
                  href="/customer-care#size-guide"
                  className="link-underline text-[0.7rem] uppercase tracking-[0.14em] text-stone"
                >
                  Size Guide
                </Link>
              )}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSize(s);
                    setError(false);
                  }}
                  className={`min-w-12 border px-4 py-3 text-xs uppercase tracking-[0.1em] transition-all duration-300 ${
                    size === s
                      ? "border-ink bg-ink text-paper"
                      : "border-line text-ink hover:border-ink"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            {error && <p className="mt-3 text-xs text-red-600">Please select a size.</p>}
          </div>

          {/* Quantity + Add */}
          <div className="mt-8 flex items-stretch gap-3">
            <div className="flex items-center border border-line">
              <button
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-4 py-4 text-sm transition-colors hover:bg-paper"
              >
                −
              </button>
              <span className="min-w-8 text-center text-sm tabular-nums">{qty}</span>
              <button
                aria-label="Increase quantity"
                onClick={() => setQty((q) => q + 1)}
                className="px-4 py-4 text-sm transition-colors hover:bg-paper"
              >
                +
              </button>
            </div>
            <button onClick={add} className="btn btn-solid flex-1">
              Add to Bag
            </button>
          </div>

          {/* Accordions */}
          <div className="mt-12">
            <Accordion title="Composition & Care" open>
              <ul className="space-y-2">
                {product.details.map((d) => (
                  <li key={d}>— {d}</li>
                ))}
              </ul>
            </Accordion>
            <Accordion title="Shipping & Returns">
              Complimentary worldwide shipping on all orders. Returns accepted
              within 30 days in original condition. Each piece is dispatched from
              our atelier within 2–3 business days.
            </Accordion>
            <Accordion title="The RANGE Promise">
              Every RANGE piece is made in limited runs by specialist makers.
              Should anything need attention, our client services team will care
              for your garment for life.
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
}
