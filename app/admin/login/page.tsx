"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { supabaseConfigured } from "@/lib/supabase/config";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!supabaseConfigured()) {
      setError("Supabase is not configured yet. Add your keys to .env.local.");
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }
    // Full reload so the server picks up the new session cookies.
    window.location.assign("/admin");
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-paper px-6">
      <div className="w-full max-w-sm">
        <Link
          href="/"
          className="font-display text-3xl font-light tracking-[0.42em]"
          style={{ paddingLeft: "0.42em" }}
        >
          RANGE
        </Link>
        <p className="eyebrow mt-8">Admin Access</p>
        <h1 className="mt-3 font-display text-3xl font-light">Sign in to continue</h1>

        <form onSubmit={onSubmit} className="mt-10 space-y-7">
          <label className="block">
            <span className="field-label">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field"
              placeholder="admin@range.studio"
            />
          </label>
          <label className="block">
            <span className="field-label">Password</span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="field"
              placeholder="••••••••"
            />
          </label>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button type="submit" disabled={loading} className="btn btn-solid w-full">
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>

        <p className="mt-8 text-xs leading-relaxed text-stone">
          Create an admin user in your Supabase dashboard under{" "}
          <span className="text-ink">Authentication → Users</span>, then sign in here.
        </p>
      </div>
    </div>
  );
}
