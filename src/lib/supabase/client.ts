/**
 * FLEX SHOP — Supabase browser client
 *
 * Used in Client Components and event handlers. Never exposes the service role key.
 */
import { createBrowserClient, isBrowser } from "@supabase/ssr";

export function createClient() {
  if (!isBrowser()) {
    throw new Error("createClient is for the browser only. Use createServerClient in server components.");
  }

  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
