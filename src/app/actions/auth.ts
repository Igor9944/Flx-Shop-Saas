"use server";

/**
 * FLEX SHOP — Authentication server actions
 *
 * Handles login, signup, password reset and logout using Supabase Auth.
 * Gracefully reports when Supabase is not configured in local environments.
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

const resetPasswordSchema = z.object({
  email: z.string().email("Adresse e-mail invalide."),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

interface ActionResult<T = null> {
  success: boolean;
  error?: string;
  data?: T;
  unconfigured?: boolean;
}

function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

/**
 * Sign in a user with email and password.
 */
export async function loginAction(input: LoginInput): Promise<ActionResult> {
  const validated = loginSchema.safeParse(input);
  if (!validated.success) {
    return {
      success: false,
      error: validated.error.issues[0]?.message ?? "Erreur de validation.",
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: false,
      unconfigured: true,
      error:
        "Supabase n'est pas configuré. Renseignez NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY pour activer la connexion réelle.",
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
      error:
        error.message === "Invalid login credentials"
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
export async function signupAction(input: SignupInput): Promise<ActionResult> {
  const validated = signupSchema.safeParse(input);
  if (!validated.success) {
    return {
      success: false,
      error: validated.error.issues[0]?.message ?? "Erreur de validation.",
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: false,
      unconfigured: true,
      error:
        "Supabase n'est pas configuré. Renseignez NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY pour activer l'inscription réelle.",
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
 * Request a password reset email.
 */
export async function resetPasswordAction(
  input: ResetPasswordInput
): Promise<ActionResult> {
  const validated = resetPasswordSchema.safeParse(input);
  if (!validated.success) {
    return {
      success: false,
      error: validated.error.issues[0]?.message ?? "Erreur de validation.",
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: false,
      unconfigured: true,
      error:
        "Supabase n'est pas configuré. La réinitialisation par e-mail nécessite une instance Supabase active.",
    };
  }

  const supabase = await createServerClient();
  const { error } = await supabase.auth.resetPasswordForEmail(validated.data.email);

  if (error) {
    return {
      success: false,
      error: error.message,
    };
  }

  return { success: true };
}

/**
 * Sign out the current user and return to their active locale.
 */
export async function logoutAction(): Promise<ActionResult> {
  const locale = (await cookies()).get("NEXT_LOCALE")?.value === "en" ? "en" : "fr";

  if (!isSupabaseConfigured()) {
    redirect(`/${locale}`);
  }

  const supabase = await createServerClient();
  const { error } = await supabase.auth.signOut();
  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/", "layout");
  redirect(`/${locale}`);
}
