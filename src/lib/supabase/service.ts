/**
 * FLEX SHOP — Supabase service-role client (server-only)
 *
 * Bypasses Row Level Security. Use ONLY in trusted server code (Route Handlers,
 * Server Actions, webhooks, cron) for admin/support/system operations.
 * NEVER expose this to the browser.
 */
import { createClient } from "@supabase/supabase-js";

export function createServiceClient() {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY is not set");
  }

  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
