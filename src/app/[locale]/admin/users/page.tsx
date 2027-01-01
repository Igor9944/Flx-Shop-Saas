/**
 * FLEX SHOP — Admin users with real Supabase Auth data
 */
import { createServiceClient } from "@/lib/supabase/service";
import { getTranslations } from "@/i18n/server";
import { Users, Shield, CheckCircle2, AlertCircle } from "lucide-react";

export default async function AdminUsersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  const service = createServiceClient();

  const { data: profiles } = await service
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  const stats = {
    total: profiles?.length ?? 0,
    active: profiles?.filter((p: any) => p.status === "active").length ?? 0,
    verified: profiles?.filter((p: any) => p.email_verified).length ?? 0,
  };

  const getRoleBadge = (role: string) => {
    const roles: Record<string, { label: string; className: string }> = {
      admin: { label: t("admin.admin"), className: "bg-purple-50 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300" },
      support: { label: isFr ? "Support" : "Support", className: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-sky-300" },
      customer: { label: t("admin.customer"), className: "bg-gray-50 text-gray-700 dark:bg-gray-500/15 dark:text-gray-300" },
    };
    const roleData = roles[role] || roles.customer;
    return (
      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${roleData.className}`}>
        {roleData.label}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">{t("admin.usersTitle")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {isFr ? "Gérez les comptes utilisateurs et leurs rôles." : "Manage user accounts and roles."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="fs-card p-5">
          <p className="text-xs font-medium text-muted-foreground">{t("admin.totalUsers")}</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{stats.total}</p>
        </div>
        <div className="fs-card p-5">
          <p className="text-xs font-medium text-muted-foreground">{isFr ? "Actifs" : "Active"}</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{stats.active}</p>
        </div>
        <div className="fs-card p-5">
          <p className="text-xs font-medium text-muted-foreground">{isFr ? "Vérifiés" : "Verified"}</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{stats.verified}</p>
        </div>
      </div>

      {profiles && profiles.length > 0 ? (
        <div className="fs-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <th className="px-6 py-3.5">{isFr ? "Utilisateur" : "User"}</th>
                  <th className="px-6 py-3.5">{isFr ? "Email" : "Email"}</th>
                  <th className="px-6 py-3.5">{isFr ? "Rôle" : "Role"}</th>
                  <th className="px-6 py-3.5">{t("common.status")}</th>
                  <th className="px-6 py-3.5">{isFr ? "Inscription" : "Joined"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {profiles.map((profile: any) => (
                  <tr key={profile.id} className="transition-colors hover:bg-muted/40">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-foreground">
                        {profile.first_name ?? ""} {profile.last_name ?? ""}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{profile.email ?? "—"}</td>
                    <td className="px-6 py-4">{getRoleBadge(profile.role ?? "customer")}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        profile.status === "active"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "bg-gray-50 text-gray-700 dark:bg-gray-500/15 dark:text-gray-300"
                      }`}>
                        {profile.status === "active" ? <CheckCircle2 className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                        {profile.status === "active" ? (t("admin.active")) : (t("admin.inactive"))}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-muted-foreground">
                      {new Date(profile.created_at).toLocaleDateString(isFr ? "fr-FR" : "en-US")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="fs-card flex flex-col items-center justify-center py-12 text-center">
          <Users className="mb-3 h-12 w-12 text-muted-foreground/40" />
          <p className="text-sm font-medium text-muted-foreground">{t("admin.noData")}</p>
        </div>
      )}
    </div>
  );
}
