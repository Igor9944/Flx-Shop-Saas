/**
 * FLEX SHOP — Auth helpers
 */
import { createServerClient } from "./server";
import { createServiceClient } from "./service";

/** Return the currently authenticated user (server component / server action). */
export async function getCurrentUser() {
  const supabase = await createServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) return { user: null, error };
  return { user, error: null };
}

/** Assert the current user has the admin role. */
export async function requireAdmin() {
  const { user, error } = await getCurrentUser();
  if (error || !user) return { authorized: false, error: error ?? new Error("Not authenticated") };

  const supabase = createServiceClient();
  const { data } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .eq("role", "admin")
    .single();

  return {
    authorized: !!data,
    user,
    error: data ? null : new Error("Admin role required"),
  };
}

/** Assert the current user has support or admin role. */
export async function requireSupport() {
  const { user, error } = await getCurrentUser();
  if (error || !user) return { authorized: false, error: error ?? new Error("Not authenticated") };

  const supabase = createServiceClient();
  const { data } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .in("role", ["admin", "support"])
    .maybeSingle();

  return {
    authorized: !!data,
    user,
    error: data ? null : new Error("Support or admin role required"),
  };
}

/** Sign out the current user. */
export async function signOut() {
  const supabase = await createServerClient();
  return await supabase.auth.signOut();
}
