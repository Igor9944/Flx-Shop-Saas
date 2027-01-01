/**
 * FLEX SHOP — Profile page with real Supabase data
 */
"use client";

import { use } from "react";
import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import { User, Mail, Phone, MapPin, Save, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { updateProfileAction } from "@/app/actions/profile";

export default function ProfilePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  const t = useTranslations("profile");
  const tCommon = useTranslations("common");
  const isFr = locale === "fr";

  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    country: "TG",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setProfile({
          email: user.email,
          first_name: user.user_metadata?.first_name ?? "",
          last_name: user.user_metadata?.last_name ?? "",
          phone: user.user_metadata?.phone ?? "",
          country: user.user_metadata?.country ?? "TG",
        });
        setFormData({
          firstName: user.user_metadata?.first_name ?? "",
          lastName: user.user_metadata?.last_name ?? "",
          phone: user.user_metadata?.phone ?? "",
          country: user.user_metadata?.country ?? "TG",
        });
      }
      setLoading(false);
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(false);

    const result = await updateProfileAction(formData);
    if (result.success) {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } else {
      setError(result.error ?? "Erreur lors de la mise à jour.");
    }
    setSubmitting(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600 dark:text-sky-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t("title")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {isFr ? "Gérez vos informations personnelles." : "Manage your personal information."}
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-200">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-200">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <span>{isFr ? "Profil mis à jour avec succès." : "Profile updated successfully."}</span>
        </div>
      )}

      <div className="fs-card p-6">
        <h2 className="mb-4 text-lg font-bold text-foreground">
          {isFr ? "Informations personnelles" : "Personal information"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="firstName" className="mb-1 block text-sm font-medium">
                {tCommon("firstName")}
              </label>
              <input
                id="firstName"
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="fs-input"
                required
              />
            </div>
            <div>
              <label htmlFor="lastName" className="mb-1 block text-sm font-medium">
                {tCommon("lastName")}
              </label>
              <input
                id="lastName"
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="fs-input"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              {tCommon("email")}
            </label>
            <input
              id="email"
              type="email"
              value={profile?.email ?? ""}
              className="fs-input bg-muted/50"
              disabled
            />
            <p className="mt-1 text-xs text-muted-foreground">
              {isFr ? "L'email ne peut pas être modifié ici." : "Email cannot be changed here."}
            </p>
          </div>

          <div>
            <label htmlFor="phone" className="mb-1 block text-sm font-medium">
              {tCommon("phone")}
            </label>
            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="fs-input"
              placeholder="+228 90 12 34 56"
            />
          </div>

          <div>
            <label htmlFor="country" className="mb-1 block text-sm font-medium">
              {tCommon("country")}
            </label>
            <select
              id="country"
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              className="fs-input"
            >
              <option value="TG">Togo</option>
              <option value="BJ">Bénin</option>
              <option value="CI">Côte d'Ivoire</option>
              <option value="SN">Sénégal</option>
              <option value="ML">Mali</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="fs-btn-primary"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {submitting ? (isFr ? "Enregistrement..." : "Saving...") : tCommon("save")}
          </button>
        </form>
      </div>
    </div>
  );
}
