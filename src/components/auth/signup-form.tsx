"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Mail, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { signupAction } from "@/app/actions/auth";
import { PasswordInput } from "@/components/auth/password-input";

interface SignupFormProps {
  locale: string;
  labels: {
    firstNameLabel: string;
    firstNamePlaceholder: string;
    lastNameLabel: string;
    lastNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    passwordLabel: string;
    confirmPasswordLabel: string;
    passwordPlaceholder: string;
    signUp: string;
    haveAccount: string;
    signIn: string;
  };
}

export function SignupForm({ locale, labels }: SignupFormProps) {
  const isEn = locale === "en";
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("firstName") ?? "").trim();
    const lastName = String(formData.get("lastName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");
    const acceptedTerms = formData.get("terms") === "on";

    if (!firstName || !lastName) {
      setError(
        isEn
          ? "First name and last name are required."
          : "Le prénom et le nom sont requis."
      );
      return;
    }
    if (!email || !email.includes("@")) {
      setError(
        isEn
          ? "Please enter a valid email address."
          : "Veuillez saisir une adresse e-mail valide."
      );
      return;
    }
    if (password.length < 8) {
      setError(
        isEn
          ? "Password must be at least 8 characters long."
          : "Le mot de passe doit contenir au moins 8 caractères."
      );
      return;
    }
    if (password !== confirmPassword) {
      setError(
        isEn
          ? "Passwords do not match."
          : "Les mots de passe ne correspondent pas."
      );
      return;
    }
    if (!acceptedTerms) {
      setError(
        isEn
          ? "You must accept the terms of service."
          : "Vous devez accepter les conditions d'utilisation."
      );
      return;
    }

    setLoading(true);
    const result = await signupAction({
      firstName,
      lastName,
      email,
      phone: phone || undefined,
      password,
    });
    setLoading(false);

    if (!result.success) {
      setError(result.error ?? (isEn ? "Sign up failed." : "Échec de l'inscription."));
      return;
    }

    setSuccess(
      isEn
        ? "Account created! Please check your email inbox to verify your address before logging in."
        : "Compte créé ! Vérifiez votre boîte e-mail pour activer votre compte avant de vous connecter."
    );
    event.currentTarget.reset();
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
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="firstName"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              {labels.firstNameLabel}
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              autoComplete="given-name"
              required
              disabled={loading}
              className="fs-input"
              placeholder={labels.firstNamePlaceholder}
            />
          </div>

          <div>
            <label
              htmlFor="lastName"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              {labels.lastNameLabel}
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              autoComplete="family-name"
              required
              disabled={loading}
              className="fs-input"
              placeholder={labels.lastNamePlaceholder}
            />
          </div>
        </div>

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
            htmlFor="phone"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            {labels.phoneLabel}{" "}
            <span className="text-xs font-normal text-muted-foreground">
              ({isEn ? "optional" : "optionnel"})
            </span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            autoComplete="tel"
            disabled={loading}
            className="fs-input"
            placeholder={labels.phonePlaceholder}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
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
              autoComplete="new-password"
              required
              minLength={8}
              placeholder={labels.passwordPlaceholder}
            />
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              {labels.confirmPasswordLabel}
            </label>
            <PasswordInput
              id="confirmPassword"
              name="confirmPassword"
              autoComplete="new-password"
              required
              minLength={8}
              placeholder={labels.passwordPlaceholder}
            />
          </div>
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 text-xs text-muted-foreground">
          <input
            type="checkbox"
            name="terms"
            required
            className="mt-0.5 h-4 w-4 rounded border-input text-blue-600 focus:ring-blue-500"
          />
          <span>
            {isEn
              ? "I agree to the terms of service and privacy policy."
              : "J’accepte les conditions d’utilisation et la politique de confidentialité."}
          </span>
        </label>

        <button type="submit" disabled={loading} className="fs-btn-primary w-full py-3">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {labels.signUp}
        </button>
      </form>

      <p className="border-t border-border pt-4 text-center text-sm text-muted-foreground">
        {labels.haveAccount}{" "}
        <Link
          href={`/${locale}/auth/login`}
          className="font-semibold text-blue-600 hover:underline dark:text-sky-400"
        >
          {labels.signIn}
        </Link>
      </p>
    </div>
  );
}
