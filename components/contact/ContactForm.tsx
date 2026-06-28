"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { submitInquiry } from "@/lib/actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn btn-solid">
      {pending ? "Sending…" : "Send Message"}
    </button>
  );
}

export default function ContactForm() {
  const [state, action] = useActionState(submitInquiry, null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={action} className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="field-label">Name</span>
          <input name="name" required className="field" placeholder="Your name" />
        </label>
        <label className="block">
          <span className="field-label">Email</span>
          <input name="email" type="email" required className="field" placeholder="you@email.com" />
        </label>
      </div>
      <label className="block">
        <span className="field-label">Subject</span>
        <input name="subject" className="field" placeholder="How can we help?" />
      </label>
      <label className="block">
        <span className="field-label">Message</span>
        <textarea name="message" required rows={5} className="field resize-none" placeholder="Your message…" />
      </label>

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <SubmitButton />
        {state && (
          <p className={`text-sm ${state.ok ? "text-stone" : "text-red-600"}`}>
            {state.ok ? state.message : state.error}
          </p>
        )}
      </div>
    </form>
  );
}
