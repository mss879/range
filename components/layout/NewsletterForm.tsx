"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { subscribeNewsletter } from "@/lib/actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="shrink-0 text-xs uppercase tracking-[0.18em] disabled:opacity-40"
    >
      {pending ? "…" : "Subscribe"}
    </button>
  );
}

export default function NewsletterForm({ source = "footer" }: { source?: string }) {
  const [state, action] = useActionState(subscribeNewsletter, null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  return (
    <div>
      <form ref={formRef} action={action} className="flex items-end gap-4 border-b border-current/30 pb-2">
        <input type="hidden" name="source" value={source} />
        <input
          type="email"
          name="email"
          required
          placeholder="Email address"
          className="w-full bg-transparent text-sm placeholder:text-current/50 focus:outline-none"
          aria-label="Email address"
        />
        <SubmitButton />
      </form>
      {state && (
        <p className={`mt-3 text-xs ${state.ok ? "opacity-80" : "text-red-400"}`}>
          {state.ok ? state.message : state.error}
        </p>
      )}
    </div>
  );
}
