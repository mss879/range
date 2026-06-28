"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/lib/admin-actions";

const LINKS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/inquiries", label: "Inquiries" },
  { href: "/admin/subscribers", label: "Subscribers" },
  { href: "/admin/blog", label: "Journal" },
];

export default function AdminSidebar({ email }: { email?: string }) {
  const pathname = usePathname();

  return (
    <aside className="flex w-full shrink-0 flex-col justify-between border-line bg-cloud md:h-dvh md:w-64 md:border-r lg:sticky lg:top-0">
      <div>
        <div className="border-b border-line px-7 py-7">
          <Link
            href="/"
            className="font-display text-2xl font-light tracking-[0.42em]"
            style={{ paddingLeft: "0.42em" }}
          >
            RANGE
          </Link>
          <p className="eyebrow mt-2">Atelier Admin</p>
        </div>

        <nav className="flex gap-1 overflow-x-auto px-4 py-4 md:flex-col md:overflow-visible md:py-6">
          {LINKS.map((link) => {
            const active =
              link.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap px-4 py-3 text-xs uppercase tracking-[0.16em] transition-colors duration-300 ${
                  active ? "bg-ink text-paper" : "text-stone hover:bg-paper hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-line px-7 py-6">
        {email && <p className="mb-4 truncate text-xs text-stone">{email}</p>}
        <form action={signOut}>
          <button type="submit" className="link-underline text-xs uppercase tracking-[0.16em]">
            Sign Out
          </button>
        </form>
      </div>
    </aside>
  );
}
