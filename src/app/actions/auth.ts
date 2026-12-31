"use server";

/**
 * FLEX SHOP — Authentication server actions
 *
 * Handles login, signup, logout using Supabase Auth.
 * All actions are server-side only.
 */
import { createServerClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Adresse e-mail invalide."),
  password: z.string().min(1, "Le mot de passe est requis."),
});

const signupSchema = z.object({
  email: z.string().email("Adresse e-mail invalide."),
  password: z.string().min(8, "Le mot de passe doit contenir au moins 8 caractères."),
  firstName: z.string().min(1, "Le prénom est requis."),
  lastName: z.string().min(1, "Le nom est requis."),
  phone: z.string().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;

interface ActionResult<T = null> {
  success: boolean;
  error?: string;
  data?: T;
}

/**
 * Sign in a user with email and password.
 */
export async function loginAction(
  input: LoginInput
): Promise<ActionResult> {
  const validated = loginSchema.safeParse(input);
  if (!validated.success) {
    return {
      success: false,
      error: (validated.error as any)?.issues?.[0]?.message ?? "Erreur de validation.",
    };
  }

  const { email, password } = validated.data;
  const supabase = await createServerClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return {
      success: false,
      error: error.message === "Invalid login credentials"
        ? "Identifiants invalides."
        : error.message,
    };
  }

  revalidatePath("/", "layout");
  return { success: true };
}

/**
 * Sign up a new user with email and password.
 */
export async function signupAction(
  input: SignupInput
): Promise<ActionResult> {
  const validated = signupSchema.safeParse(input);
  if (!validated.success) {
    return {
      success: false,
      error: (validated.error as any)?.issues?.[0]?.message ?? "Erreur de validation.",
    };
  }

  const { email, password, firstName, lastName, phone } = validated.data;
  const supabase = await createServerClient();

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        first_name: firstName,
        last_name: lastName,
        phone: phone ?? null,
      },
    },
  });

  if (error) {
    return {
      success: false,
      error: error.message,
    };
  }

  revalidatePath("/", "layout");
  return { success: true };
}

/**
 * Sign out the current user.
 */
export async function logoutAction(): Promise<ActionResult> {
  const supabase = await createServerClient();

  const { error } = await supabase.auth.signOut();
  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/", "layout");
  redirect("/");
}
