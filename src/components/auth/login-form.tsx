"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { loginAction } from "@/app/actions/auth";
import { PasswordInput } from "@/components/auth/password-input";

interface LoginFormProps {
  locale: string;
  labels: {
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    rememberMe: string;
    forgotPassword: string;
    signIn: string;
    noAccount: string;
    signUp: string;
  };
}

export function LoginForm({ locale, labels }: LoginFormProps) {
  const router = useRouter();
  const isEn = locale === "en";
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (!email || !email.includes("@")) {
      setError(
        isEn
          ? "Please enter a valid email address."
          : "Veuillez saisir une adresse e-mail valide."
      );
      return;
    }
    if (!password) {
      setError(
        isEn ? "Please enter your password." : "Veuillez saisir votre mot de passe."
      );
      return;
    }

    setLoading(true);
    const result = await loginAction({ email, password });
    setLoading(false);

    if (!result.success) {
      setError(result.error ?? (isEn ? "Sign in failed." : "Échec de la connexion."));
      return;
    }

    setSuccess(isEn ? "Signed in! Redirecting..." : "Connexion réussie ! Redirection...");
    router.push(`/${locale}/profile`);
    router.refresh();
  }

  return (
    <div className="space-y-5">
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {success && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            {labels.emailLabel}
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              required
              disabled={loading}
              className="fs-input pl-10"
              placeholder={labels.emailPlaceholder}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            {labels.passwordLabel}
          </label>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="current-password"
            required
            placeholder={labels.passwordPlaceholder}
          />
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-muted-foreground hover:text-foreground">
            <input
              type="checkbox"
              name="remember"
              className="h-4 w-4 rounded border-input text-blue-600 focus:ring-blue-500"
            />
            {labels.rememberMe}
          </label>
          <Link
            href={`/${locale}/auth/reset-password`}
            className="font-medium text-blue-600 hover:underline dark:text-sky-400"
          >
            {labels.forgotPassword}
          </Link>
        </div>

        <button type="submit" disabled={loading} className="fs-btn-primary w-full py-3">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {labels.signIn}
        </button>
      </form>

      <p className="border-t border-border pt-4 text-center text-sm text-muted-foreground">
        {labels.noAccount}{" "}
        <Link
          href={`/${locale}/auth/signup`}
          className="font-semibold text-blue-600 hover:underline dark:text-sky-400"
        >
          {labels.signUp}
        </Link>
      </p>
    </div>
  );
}
