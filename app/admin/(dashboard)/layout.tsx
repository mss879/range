import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/supabase/config";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Graceful state before Supabase keys are added.
  if (!supabaseConfigured()) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-5 bg-paper px-6 text-center">
        <p className="eyebrow">Admin</p>
        <h1 className="max-w-lg font-display text-3xl font-light">
          Connect Supabase to access the admin panel.
        </h1>
        <p className="max-w-md text-sm text-stone">
          Add <span className="text-ink">NEXT_PUBLIC_SUPABASE_URL</span>,{" "}
          <span className="text-ink">NEXT_PUBLIC_SUPABASE_ANON_KEY</span> and{" "}
          <span className="text-ink">SUPABASE_SERVICE_ROLE_KEY</span> to your{" "}
          <span className="text-ink">.env.local</span>, run the migrations, then
          create an admin user in Supabase.
        </p>
        <Link href="/" className="btn btn-ghost mt-2">
          Return to Store
        </Link>
      </div>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  return (
    <div className="flex min-h-dvh flex-col bg-paper md:flex-row">
      <AdminSidebar email={user.email} />
      <div className="flex-1 px-6 py-8 md:px-12 md:py-12">{children}</div>
    </div>
  );
}
