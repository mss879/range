import { getSubscriptions } from "@/lib/admin-data";
import SubscribersTable from "@/components/admin/SubscribersTable";

export const dynamic = "force-dynamic";

export default async function SubscribersPage() {
  const subscribers = await getSubscriptions();

  return (
    <div>
      <header className="mb-8">
        <p className="eyebrow">Audience</p>
        <h1 className="mt-2 font-display text-4xl font-light">Newsletter Subscribers</h1>
      </header>

      <SubscribersTable subscribers={subscribers} />
    </div>
  );
}
