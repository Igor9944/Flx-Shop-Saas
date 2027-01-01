/**
 * FLEX SHOP — Admin dashboard
 * Server component (protected by admin layout).
 */
import { getTranslations } from "@/i18n/server";
import {
  CreditCard,
  Package,
  Users,
  ShoppingCart as ShoppingCartIcon,
  AlertCircle,
} from "lucide-react";

const STATS = [
  { labelKey: "admin.totalRevenue", value: "0 XOF", icon: CreditCard },
  { labelKey: "admin.totalOrders", value: "0", icon: ShoppingCartIcon },
  { labelKey: "admin.totalUsers", value: "0", icon: Users },
  { labelKey: "admin.pendingOrders", value: "0", icon: Package },
];

export async function generateStaticParams() {
  return [];
}

export default async function AdminDashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.labelKey} className="fs-card p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    {t(stat.labelKey as never)}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-sky-400">
                  <Icon className="h-5 w-5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="fs-card p-6">
        <h2 className="mb-3 text-lg font-bold text-foreground">
          {t("admin.recentOrders")}
        </h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Aucun module de données connecté : configurez Supabase et exécutez les
          migrations pour afficher les commandes réelles.
        </p>
        <div className="flex items-start gap-2 rounded-xl border border-blue-200/70 bg-blue-50/70 p-3.5 text-sm text-blue-900 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-sky-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
          <span>
            Structure administrative en place — modules catalogue, commandes,
            paiements, fournisseurs et exécution prêts à être branchés sur les
            services serveur.
          </span>
        </div>
      </div>
    </div>
  );
}
