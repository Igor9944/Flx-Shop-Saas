"use client";

import { useState, useEffect, type FormEvent } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { PasswordInput } from "@/components/auth/password-input";

interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  currency: string;
}

const STORAGE_KEY = "flex-shop-demo-profile";

const DEFAULT_PROFILE: ProfileData = {
  firstName: "Jean",
  lastName: "Dupont",
  email: "jean@example.com",
  phone: "+228 XX XX XX XX",
  country: "Togo",
  currency: "XOF",
};

export function ProfileForms({
  locale,
  labels,
}: {
  locale: string;
  labels: {
    personalInfo: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    country: string;
    currency: string;
    save: string;
    security: string;
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
    changePassword: string;
  };
}) {
  const isEn = locale === "en";
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [profileSaved, setProfileSaved] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [pwdError, setPwdError] = useState("");
  const [pwdSuccess, setPwdSuccess] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ProfileData>;
        setProfile((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  function handleSaveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProfileError("");
    setProfileSaved(false);

    if (!profile.firstName.trim() || !profile.lastName.trim()) {
      setProfileError(
        isEn
          ? "First name and last name are required."
          : "Le prénom et le nom sont obligatoires."
      );
      return;
    }
    if (!profile.email.includes("@")) {
      setProfileError(
        isEn
          ? "Please enter a valid email address."
          : "Veuillez saisir une adresse e-mail valide."
      );
      return;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore storage errors
    }
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 4000);
  }

  function handleChangePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPwdError("");
    setPwdSuccess("");

    const formData = new FormData(event.currentTarget);
    const currentPwd = String(formData.get("currentPassword") ?? "");
    const newPwd = String(formData.get("newPassword") ?? "");
    const confirmPwd = String(formData.get("confirmNewPassword") ?? "");

    if (!currentPwd) {
      setPwdError(
        isEn
          ? "Please enter your current password."
          : "Veuillez saisir votre mot de passe actuel."
      );
      return;
    }
    if (newPwd.length < 8) {
      setPwdError(
        isEn
          ? "New password must be at least 8 characters."
          : "Le nouveau mot de passe doit contenir au moins 8 caractères."
      );
      return;
    }
    if (newPwd !== confirmPwd) {
      setPwdError(
        isEn
          ? "New passwords do not match."
          : "Les nouveaux mots de passe ne correspondent pas."
      );
      return;
    }

    setPwdSuccess(
      isEn
        ? "Demo mode: password validation passed. Real update requires an active Supabase session."
        : "Mode démo : validation réussie. La mise à jour réelle nécessite une session Supabase active."
    );
    event.currentTarget.reset();
  }

  return (
    <div className="space-y-6">
      <div className="fs-card p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-foreground">
            {labels.personalInfo}
          </h2>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
            {isEn ? "Saved locally (demo)" : "Sauvegarde locale (démo)"}
          </span>
        </div>

        {profileError && (
          <div
            role="alert"
            className="mb-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{profileError}</span>
          </div>
        )}
        {profileSaved && (
          <div
            role="status"
            className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>
              {isEn
                ? "Profile preferences saved locally."
                : "Préférences du profil enregistrées localement."}
            </span>
          </div>
        )}

        <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSaveProfile} noValidate>
          <div>
            <label htmlFor="pf-first" className="mb-1.5 block text-sm font-medium text-foreground">
              {labels.firstName}
            </label>
            <input
              id="pf-first"
              type="text"
              value={profile.firstName}
              onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
              className="fs-input"
            />
          </div>
          <div>
            <label htmlFor="pf-last" className="mb-1.5 block text-sm font-medium text-foreground">
              {labels.lastName}
            </label>
            <input
              id="pf-last"
              type="text"
              value={profile.lastName}
              onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
              className="fs-input"
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="pf-email" className="mb-1.5 block text-sm font-medium text-foreground">
              {labels.email}
            </label>
            <input
              id="pf-email"
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="fs-input"
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="pf-phone" className="mb-1.5 block text-sm font-medium text-foreground">
              {labels.phone}
            </label>
            <input
              id="pf-phone"
              type="tel"
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              className="fs-input"
            />
          </div>
          <div>
            <label htmlFor="pf-country" className="mb-1.5 block text-sm font-medium text-foreground">
              {labels.country}
            </label>
            <select
              id="pf-country"
              value={profile.country}
              onChange={(e) => setProfile({ ...profile, country: e.target.value })}
              className="fs-input"
            >
              <option value="Togo">Togo</option>
              <option value="Bénin">Bénin</option>
              <option value="Côte d'Ivoire">Côte d&apos;Ivoire</option>
              <option value="Sénégal">Sénégal</option>
              <option value="Other">{isEn ? "Other" : "Autre"}</option>
            </select>
          </div>
          <div>
            <label htmlFor="pf-currency" className="mb-1.5 block text-sm font-medium text-foreground">
              {labels.currency}
            </label>
            <select
              id="pf-currency"
              value={profile.currency}
              onChange={(e) => setProfile({ ...profile, currency: e.target.value })}
              className="fs-input"
            >
              <option value="XOF">XOF — Franc CFA</option>
              <option value="USD">USD — Dollar US</option>
              <option value="EUR">EUR — Euro</option>
            </select>
          </div>
          <div className="pt-2 md:col-span-2">
            <button type="submit" className="fs-btn-primary w-full py-3 sm:w-auto sm:px-8">
              {labels.save}
            </button>
          </div>
        </form>
      </div>

      <div className="fs-card p-6">
        <h2 className="mb-5 text-lg font-bold text-foreground">
          {labels.security}
        </h2>

        {pwdError && (
          <div
            role="alert"
            className="mb-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{pwdError}</span>
          </div>
        )}
        {pwdSuccess && (
          <div
            role="status"
            className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{pwdSuccess}</span>
          </div>
        )}

        <form className="space-y-4" onSubmit={handleChangePassword} noValidate>
          <div>
            <label htmlFor="currentPassword" className="mb-1.5 block text-sm font-medium text-foreground">
              {labels.currentPassword}
            </label>
            <PasswordInput
              id="currentPassword"
              name="currentPassword"
              autoComplete="current-password"
              required
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="newPassword" className="mb-1.5 block text-sm font-medium text-foreground">
                {labels.newPassword}
              </label>
              <PasswordInput
                id="newPassword"
                name="newPassword"
                autoComplete="new-password"
                required
                minLength={8}
              />
            </div>
            <div>
              <label htmlFor="confirmNewPassword" className="mb-1.5 block text-sm font-medium text-foreground">
                {labels.confirmNewPassword}
              </label>
              <PasswordInput
                id="confirmNewPassword"
                name="confirmNewPassword"
                autoComplete="new-password"
                required
                minLength={8}
              />
            </div>
          </div>
          <button type="submit" className="fs-btn-primary w-full py-3 sm:w-auto sm:px-8">
            {labels.changePassword}
          </button>
        </form>
      </div>
    </div>
  );
}
