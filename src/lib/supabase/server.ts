/**
 * FLEX SHOP — Supabase server client (Server Components / Route Handlers)
 *
 * Uses cookies from the incoming request so auth state is shared with the browser.
 * Never use this to call service-role operations; those go through createServiceClient.
 */
import { createServerClient as createSupabaseServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createServerClient() {
  const cookieStore = await cookies();

  return createSupabaseServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        remove(name: string, options: CookieOptions) {
          try {
            cookieStore.set(name, "", { ...options, maxAge: 0 });
          } catch {
            /* cookieStore.set may throw in Server Actions / Route Handlers */
          }
        },
        set(name: string, value: string, options: CookieOptions) {
          try {
            cookieStore.set(name, value, { ...options });
          } catch {
            /* cookieStore.set may throw in Server Actions / Route Handlers */
          }
        },
      },
    }
  );
}
