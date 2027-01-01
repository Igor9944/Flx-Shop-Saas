"use server";

/**
 * FLEX SHOP — Profile server actions
 */
import { createServerClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const updateProfileSchema = z.object({
  firstName: z.string().min(1, "Le prénom est requis."),
  lastName: z.string().min(1, "Le nom est requis."),
  phone: z.string().optional(),
  country: z.string().optional(),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Le mot de passe actuel est requis."),
  newPassword: z.string().min(8, "Le nouveau mot de passe doit contenir au moins 8 caractères."),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;

interface ActionResult<T = null> {
  success: boolean;
  error?: string;
  data?: T;
}

/**
 * Update user profile.
 */
export async function updateProfileAction(input: UpdateProfileInput): Promise<ActionResult> {
  const validated = updateProfileSchema.safeParse(input);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message };
  }

  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Non authentifié." };

  const { error } = await supabase.auth.updateUser({
    data: {
      first_name: validated.data.firstName,
      last_name: validated.data.lastName,
      phone: validated.data.phone ?? null,
      country: validated.data.country ?? null,
    },
  });

  if (error) {
    return { success: false, error: error.message };
  }

  // Also update profiles table if exists
  const service = createServiceClient();
  await service
    .from("profiles")
    .upsert({
      id: user.id,
      first_name: validated.data.firstName,
      last_name: validated.data.lastName,
      phone: validated.data.phone ?? null,
      country: validated.data.country ?? null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  revalidatePath("/profile");
  return { success: true };
}

/**
 * Change user password.
 */
export async function changePasswordAction(input: ChangePasswordInput): Promise<ActionResult> {
  const validated = changePasswordSchema.safeParse(input);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message };
  }

  const supabase = await createServerClient();

  // Verify current password by re-signing in
  const { data: { user: currentUser } } = await supabase.auth.getUser();
  if (!currentUser) return { success: false, error: "Non authentifié." };

  // Sign out current session
  await supabase.auth.signOut();

  // Try to sign in with current password to verify
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email: currentUser.email!,
    password: validated.data.currentPassword,
  });

  if (signInError) {
    return { success: false, error: "Le mot de passe actuel est incorrect." };
  }

  // Update password
  const { error } = await supabase.auth.updateUser({
    password: validated.data.newPassword,
  });

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/profile");
  return { success: true };
}
