import { getOrders } from "@/lib/admin-data";
import OrderCard from "@/components/admin/OrderCard";
import { ORDER_STATUSES } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const orders = await getOrders();

  const counts = ORDER_STATUSES.map((s) => ({
    ...s,
    count: orders.filter((o) => o.status === s.value).length,
  }));

  return (
    <div>
      <header className="mb-8">
        <p className="eyebrow">Commerce</p>
        <h1 className="mt-2 font-display text-4xl font-light">Orders</h1>
      </header>

      {/* Status summary */}
      <div className="mb-8 flex flex-wrap gap-3">
        {counts.map((s) => (
          <div key={s.value} className="border border-line bg-cloud px-5 py-3">
            <span className="text-xs uppercase tracking-[0.14em] text-stone">{s.label}</span>
            <span className="ml-3 font-display text-lg">{s.count}</span>
          </div>
        ))}
      </div>

      {orders.length === 0 ? (
        <div className="border border-line bg-cloud py-24 text-center">
          <p className="font-display text-2xl text-stone">No orders yet.</p>
          <p className="mt-3 text-sm text-stone">
            Orders placed at checkout will appear here. Use the dropdown on each
            order to move it between stages.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}
