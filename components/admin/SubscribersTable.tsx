"use client";

import { useState, useTransition } from "react";
import type { Subscription } from "@/lib/types";
import { deleteSubscriber } from "@/lib/admin-actions";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { dateStyle: "medium" });
}

export default function SubscribersTable({ subscribers }: { subscribers: Subscription[] }) {
  const [rows, setRows] = useState(subscribers);
  const [pending, startTransition] = useTransition();

  function remove(id: string) {
    if (!confirm("Remove this subscriber?")) return;
    startTransition(async () => {
      const res = await deleteSubscriber(id);
      if (res.ok) setRows((r) => r.filter((s) => s.id !== id));
    });
  }

  function exportCsv() {
    const header = "email,source,subscribed_at\n";
    const body = rows
      .map((s) => `${s.email},${s.source ?? ""},${s.created_at}`)
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `range-subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-stone">{rows.length} subscribers</p>
        {rows.length > 0 && (
          <button onClick={exportCsv} className="btn btn-ghost px-5 py-2 text-[0.65rem]">
            Export CSV
          </button>
        )}
      </div>

      {rows.length === 0 ? (
        <div className="border border-line bg-cloud py-24 text-center">
          <p className="font-display text-2xl text-stone">No subscribers yet.</p>
          <p className="mt-3 text-sm text-stone">
            Newsletter sign-ups from the footer will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto border border-line bg-cloud">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-[0.12em] text-stone">
                <th className="px-6 py-4 font-normal">Email</th>
                <th className="px-6 py-4 font-normal">Source</th>
                <th className="px-6 py-4 font-normal">Date</th>
                <th className="px-6 py-4" />
              </tr>
            </thead>
            <tbody>
              {rows.map((s) => (
                <tr key={s.id} className="border-b border-line last:border-0">
                  <td className="px-6 py-4">{s.email}</td>
                  <td className="px-6 py-4 capitalize text-stone">{s.source ?? "—"}</td>
                  <td className="px-6 py-4 text-stone">{formatDate(s.created_at)}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => remove(s.id)}
                      disabled={pending}
                      className="link-underline text-xs uppercase tracking-[0.12em] text-stone"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
