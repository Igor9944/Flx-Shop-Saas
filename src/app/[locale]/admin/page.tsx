/**
 * FLEX SHOP — Admin dashboard
 * Server component (protected by admin layout).
 */
import { getTranslations } from "@/i18n/server";
import {
  CreditCard,
  Package,
  Users,
  ArrowRight,
  ShoppingCart as ShoppingCartIcon,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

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
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.labelKey}
              className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-border shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {t(stat.labelKey as any)}
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    {stat.value}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-border shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">
          {t("admin.recentOrders")}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-4">
          Aucun module de données connecté : configurez Supabase et exécutez les
          migrations pour afficher les commandes réelles.
        </p>
        <div className="flex items-center gap-2 text-sm text-orange-600 dark:text-orange-400">
          <AlertCircle className="w-4 h-4" />
          <span>
            Structure administrative en place — modules de gestion à brancher sur
            les services serveur (catalogue, commandes, paiements, fournisseurs,
            exécution).
          </span>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-border shadow-sm">
        <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-4 uppercase tracking-wider">
          Modules
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Utilisez la barre latérale pour naviguer entre les modules
          d'administration. Les modules marqués "Bientôt" seront connectés aux
          API serveur dans une prochaine itération.
        </p>
      </div>
    </div>
  );
}
