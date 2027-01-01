"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Mail, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { resetPasswordAction } from "@/app/actions/auth";

export function ResetPasswordForm({
  locale,
  labels,
}: {
  locale: string;
  labels: {
    emailLabel: string;
    emailPlaceholder: string;
    resetPasswordLink: string;
    haveAccount: string;
    signIn: string;
  };
}) {
  const isEn = locale === "en";
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    if (!email || !email.includes("@")) {
      setError(
        isEn
          ? "Please enter a valid email address."
          : "Veuillez saisir une adresse e-mail valide."
      );
      return;
    }

    setLoading(true);
    const result = await resetPasswordAction({ email });
    setLoading(false);

    if (!result.success) {
      setError(result.error ?? (isEn ? "Request failed." : "Échec de la demande."));
      return;
    }

    setSuccess(
      isEn
        ? "If an account exists for this email, a reset link has been sent."
        : "Si un compte existe pour cet e-mail, un lien de réinitialisation a été envoyé."
    );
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

        <button type="submit" disabled={loading} className="fs-btn-primary w-full py-3">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {labels.resetPasswordLink}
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
