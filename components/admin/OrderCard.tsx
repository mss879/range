"use client";

import { useState, useTransition } from "react";
import type { Order, OrderStatus } from "@/lib/types";
import { ORDER_STATUSES } from "@/lib/types";
import { formatPrice } from "@/lib/products";
import { updateOrderStatus } from "@/lib/admin-actions";

const STATUS_TONE: Record<OrderStatus, string> = {
  received: "bg-amber-100 text-amber-900 border-amber-200",
  ready: "bg-blue-100 text-blue-900 border-blue-200",
  shipped: "bg-violet-100 text-violet-900 border-violet-200",
  delivered: "bg-green-100 text-green-900 border-green-200",
  cancelled: "bg-neutral-200 text-neutral-700 border-neutral-300",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function OrderCard({ order }: { order: Order }) {
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function onStatusChange(next: OrderStatus) {
    const prev = status;
    setStatus(next);
    setError(null);
    startTransition(async () => {
      const res = await updateOrderStatus(order.id, next);
      if (!res.ok) {
        setStatus(prev);
        setError(res.error);
      }
    });
  }

  return (
    <div className="border border-line bg-cloud">
      {/* Summary row */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5">
        <button onClick={() => setOpen((v) => !v)} className="flex flex-1 items-center gap-4 text-left">
          <span className="text-stone">{open ? "−" : "+"}</span>
          <div>
            <p className="font-medium">{order.order_number}</p>
            <p className="text-xs text-stone">
              {order.customer_name} · {formatDate(order.created_at)}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-4">
          <span className="font-display text-xl tabular-nums">
            {formatPrice(Number(order.total), order.currency)}
          </span>
          <span
            className={`hidden rounded-full border px-3 py-1 text-[0.65rem] uppercase tracking-[0.12em] sm:inline-block ${STATUS_TONE[status]}`}
          >
            {status}
          </span>
          <div className="relative">
            <select
              value={status}
              disabled={pending}
              onChange={(e) => onStatusChange(e.target.value as OrderStatus)}
              className="cursor-pointer border border-ink bg-paper px-3 py-2 text-xs uppercase tracking-[0.12em] focus:outline-none disabled:opacity-50"
              aria-label="Order status"
            >
              {ORDER_STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {error && <p className="px-5 pb-3 text-xs text-red-600">{error}</p>}

      {/* Details */}
      {open && (
        <div className="grid gap-8 border-t border-line p-5 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="eyebrow !text-ink">Items</p>
            <ul className="mt-4 divide-y divide-line">
              {order.items.map((item, i) => (
                <li key={i} className="flex justify-between gap-4 py-3 text-sm">
                  <div>
                    <p>{item.name}</p>
                    <p className="text-xs text-stone">
                      {item.color} · Size {item.size} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="tabular-nums">
                    {formatPrice(item.unit_price * item.quantity, order.currency)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-1 border-t border-line pt-4 text-sm">
              <div className="flex justify-between text-stone">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPrice(Number(order.subtotal), order.currency)}</span>
              </div>
              <div className="flex justify-between text-stone">
                <span>Shipping</span>
                <span className="tabular-nums">{formatPrice(Number(order.shipping_cost), order.currency)}</span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(Number(order.total), order.currency)}</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="eyebrow !text-ink">Customer</p>
              <p className="mt-3 text-sm">{order.customer_name}</p>
              <p className="text-sm text-stone">{order.customer_email}</p>
              {order.customer_phone && <p className="text-sm text-stone">{order.customer_phone}</p>}
            </div>
            <div>
              <p className="eyebrow !text-ink">Ship To</p>
              <p className="mt-3 text-sm leading-relaxed text-stone">
                {order.shipping_address}
                <br />
                {order.shipping_city}, {order.shipping_postcode}
                <br />
                {order.shipping_country}
              </p>
            </div>
            {order.notes && (
              <div>
                <p className="eyebrow !text-ink">Notes</p>
                <p className="mt-3 text-sm text-stone">{order.notes}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
