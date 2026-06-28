"use client";

import { useState, useTransition } from "react";
import type { Inquiry } from "@/lib/types";
import { setInquiryHandled, deleteInquiry } from "@/lib/admin-actions";

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
}

export default function InquiryCard({ inquiry }: { inquiry: Inquiry }) {
  const [handled, setHandled] = useState(inquiry.handled);
  const [removed, setRemoved] = useState(false);
  const [pending, startTransition] = useTransition();

  function toggle() {
    const next = !handled;
    setHandled(next);
    startTransition(async () => {
      const res = await setInquiryHandled(inquiry.id, next);
      if (!res.ok) setHandled(!next);
    });
  }

  function remove() {
    if (!confirm("Delete this inquiry? This cannot be undone.")) return;
    startTransition(async () => {
      const res = await deleteInquiry(inquiry.id);
      if (res.ok) setRemoved(true);
    });
  }

  if (removed) return null;

  return (
    <div className={`border bg-cloud p-6 transition-opacity ${handled ? "border-line opacity-60" : "border-ink"}`}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-medium">{inquiry.name}</p>
          <a href={`mailto:${inquiry.email}`} className="link-underline text-sm text-stone">
            {inquiry.email}
          </a>
        </div>
        <span className="text-xs text-stone">{formatDate(inquiry.created_at)}</span>
      </div>

      {inquiry.subject && (
        <p className="mt-4 text-xs uppercase tracking-[0.14em] text-stone">{inquiry.subject}</p>
      )}
      <p className="mt-2 text-sm leading-relaxed text-charcoal">{inquiry.message}</p>

      <div className="mt-6 flex items-center gap-5">
        <button
          onClick={toggle}
          disabled={pending}
          className="border border-ink px-4 py-2 text-xs uppercase tracking-[0.12em] transition-colors hover:bg-ink hover:text-paper disabled:opacity-50"
        >
          {handled ? "Mark Unread" : "Mark Handled"}
        </button>
        <a
          href={`mailto:${inquiry.email}?subject=Re: ${encodeURIComponent(inquiry.subject ?? "Your enquiry to RANGE")}`}
          className="link-underline text-xs uppercase tracking-[0.12em]"
        >
          Reply
        </a>
        <button
          onClick={remove}
          disabled={pending}
          className="link-underline ml-auto text-xs uppercase tracking-[0.12em] text-stone"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
