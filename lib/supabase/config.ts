/**
 * Client- and server-safe check for whether Supabase env vars are present.
 * Uses only NEXT_PUBLIC_ vars so it can run in the browser bundle.
 */
export function supabaseConfigured() {
  return (
    !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
    !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
