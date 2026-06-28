import Link from "next/link";
import { getOrders, getInquiries, getSubscriptions, getAllPosts } from "@/lib/admin-data";
import { formatPrice } from "@/lib/products";

export const dynamic = "force-dynamic";

function StatCard({ label, value, href }: { label: string; value: string | number; href: string }) {
  return (
    <Link href={href} className="block border border-line bg-cloud p-7 transition-colors hover:border-ink">
      <p className="eyebrow">{label}</p>
      <p className="mt-4 font-display text-5xl font-light">{value}</p>
    </Link>
  );
}

export default async function AdminOverview() {
  const [orders, inquiries, subscribers, posts] = await Promise.all([
    getOrders(),
    getInquiries(),
    getSubscriptions(),
    getAllPosts(),
  ]);

  const openOrders = orders.filter((o) => o.status === "received" || o.status === "ready").length;
  const revenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((n, o) => n + Number(o.total), 0);
  const unhandled = inquiries.filter((i) => !i.handled).length;
  const published = posts.filter((p) => p.published).length;

  return (
    <div>
      <header className="mb-10">
        <p className="eyebrow">Dashboard</p>
        <h1 className="mt-2 font-display text-4xl font-light">Overview</h1>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Open Orders" value={openOrders} href="/admin/orders" />
        <StatCard label="Inquiries" value={unhandled} href="/admin/inquiries" />
        <StatCard label="Subscribers" value={subscribers.length} href="/admin/subscribers" />
        <StatCard label="Published Posts" value={published} href="/admin/blog" />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        {/* Recent orders */}
        <section className="border border-line bg-cloud p-7">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-light">Recent Orders</h2>
            <Link href="/admin/orders" className="link-underline text-xs uppercase tracking-[0.16em]">
              View All
            </Link>
          </div>
          {orders.length === 0 ? (
            <p className="mt-6 text-sm text-stone">No orders yet.</p>
          ) : (
            <ul className="mt-6 divide-y divide-line">
              {orders.slice(0, 6).map((o) => (
                <li key={o.id} className="flex items-center justify-between py-4 text-sm">
                  <div>
                    <p className="font-medium">{o.order_number}</p>
                    <p className="text-xs text-stone">{o.customer_name}</p>
                  </div>
                  <div className="text-right">
                    <p className="tabular-nums">{formatPrice(Number(o.total), o.currency)}</p>
                    <p className="text-xs capitalize text-stone">{o.status}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Revenue */}
        <section className="border border-line bg-ink p-7 text-paper">
          <p className="eyebrow !text-mist">Lifetime Order Value</p>
          <p className="mt-4 font-display text-4xl font-light">{formatPrice(revenue)}</p>
          <p className="mt-2 text-xs text-mist">Excludes cancelled orders.</p>
          <div className="mt-8 space-y-3 border-t border-line-dark pt-6 text-sm">
            <div className="flex justify-between">
              <span className="text-mist">Total Orders</span>
              <span>{orders.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-mist">Total Subscribers</span>
              <span>{subscribers.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-mist">Open Inquiries</span>
              <span>{unhandled}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
