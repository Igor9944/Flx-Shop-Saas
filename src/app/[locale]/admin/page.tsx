/**
 * FLEX SHOP — Admin dashboard with real Supabase data
 */
import { createServiceClient } from "@/lib/supabase/service";
import { getTranslations } from "@/i18n/server";
import {
  CreditCard,
  ShoppingCart,
  Users,
  Package,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";
import Link from "next/link";

interface StatCard {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  trend?: string;
}

export default async function AdminDashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  const service = createServiceClient();

  // Fetch real stats
  const [
    { data: totalRevenue },
    { data: totalOrders },
    { data: totalUsers },
    { data: pendingOrders },
    { data: deliveredOrders },
    { data: recentOrders },
    { data: failedFulfillments },
  ] = await Promise.all([
    service.from("payments").select("amount", { count: "exact" }).eq("status", "SUCCEEDED"),
    service.from("orders").select("id", { count: "exact" }),
    service.from("profiles").select("id", { count: "exact" }),
    service.from("orders").select("id", { count: "exact" }).eq("status", "PENDING_PAYMENT"),
    service.from("orders").select("id", { count: "exact" }).eq("status", "DELIVERED"),
    service.from("orders").select("id, reference, status, snapshot, created_at").order("created_at", { ascending: false }).limit(5),
    service.from("fulfillment_jobs").select("id", { count: "exact" }).eq("status", "FAILED"),
  ]);

  const revenue = (totalRevenue ?? []).reduce((sum: number, p: any) => sum + (p.amount ?? 0), 0);

  const stats: StatCard[] = [
    {
      label: t("admin.totalRevenue"),
      value: `${revenue.toLocaleString()} XOF`,
      icon: <CreditCard className="h-5 w-5" />,
      color: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-sky-400",
    },
    {
      label: t("admin.totalOrders"),
      value: totalOrders?.length ?? 0,
      icon: <ShoppingCart className="h-5 w-5" />,
      color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
    },
    {
      label: t("admin.totalUsers"),
      value: totalUsers?.length ?? 0,
      icon: <Users className="h-5 w-5" />,
      color: "bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400",
    },
    {
      label: t("admin.pendingOrders"),
      value: pendingOrders?.length ?? 0,
      icon: <Package className="h-5 w-5" />,
      color: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
    },
  ];

  const getStatusBadge = (status: string) => {
    const statuses: Record<string, { label: string; className: string }> = {
      DRAFT: { label: isFr ? "Brouillon" : "Draft", className: "bg-gray-50 text-gray-700 dark:bg-gray-500/15 dark:text-gray-300" },
      PENDING_PAYMENT: { label: isFr ? "Paiement en attente" : "Pending", className: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300" },
      PAID: { label: isFr ? "Payée" : "Paid", className: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-sky-300" },
      DELIVERED: { label: isFr ? "Livrée" : "Delivered", className: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300" },
      CANCELLED: { label: isFr ? "Annulée" : "Cancelled", className: "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300" },
    };
    const statusData = statuses[status] || statuses.DRAFT;
    return (
      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusData.className}`}>
        {statusData.label}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="fs-card p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}>
                {stat.icon}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="fs-card p-6">
        <h2 className="mb-4 text-lg font-bold text-foreground">{t("admin.recentOrders")}</h2>
        {recentOrders && recentOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <th className="pb-3">{isFr ? "Référence" : "Reference"}</th>
                  <th className="pb-3">{t("common.status")}</th>
                  <th className="pb-3">{t("common.total")}</th>
                  <th className="pb-3">{isFr ? "Date" : "Date"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {recentOrders.map((order: any) => {
                  const snapshot = order.snapshot as { totalAmount?: number; currency?: string } | null;
                  return (
                    <tr key={order.id}>
                      <td className="py-3 font-mono text-xs font-semibold text-foreground">
                        {order.reference}
                      </td>
                      <td className="py-3">{getStatusBadge(order.status)}</td>
                      <td className="py-3 font-bold text-foreground">
                        {snapshot?.totalAmount ? `${snapshot.totalAmount.toLocaleString()} ${snapshot.currency}` : "—"}
                      </td>
                      <td className="py-3 text-xs text-muted-foreground">
                        {new Date(order.created_at).toLocaleDateString(isFr ? "fr-FR" : "en-US")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <ShoppingCart className="mb-3 h-12 w-12 text-muted-foreground/40" />
            <p className="text-sm font-medium text-muted-foreground">
              {isFr ? "Aucune commande pour le moment" : "No orders yet"}
            </p>
            <Link href={`/${locale}/games`} className="mt-3 text-sm font-semibold text-blue-600 hover:underline dark:text-sky-400">
              {isFr ? "Voir le catalogue" : "View catalog"}
            </Link>
          </div>
        )}
      </div>

      {/* Alerts */}
      {(failedFulfillments?.length ?? 0) > 0 && (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-500/20 dark:bg-red-500/10">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
          <div>
            <p className="font-semibold text-foreground">
              {isFr ? `${failedFulfillments?.length} échec(s) de livraison` : `${failedFulfillments?.length} failed fulfillment(s)`}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {isFr ? "Vérifiez les jobs d'exécution et relancez-les si nécessaire." : "Check fulfillment jobs and retry if necessary."}
            </p>
            <Link href={`/${locale}/admin/fulfillment`} className="mt-2 inline-flex text-sm font-semibold text-red-600 hover:underline dark:text-red-400">
              {isFr ? "Voir les jobs" : "View jobs"} →
            </Link>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link href={`/${locale}/admin/orders`} className="fs-card p-5 transition-all hover:border-blue-500/30 hover:shadow-lg">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-sky-400">
              <ShoppingCart className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-foreground">{t("admin.orders")}</p>
              <p className="text-xs text-muted-foreground">{isFr ? "Gérer les commandes" : "Manage orders"}</p>
            </div>
          </div>
        </Link>
        <Link href={`/${locale}/admin/catalog`} className="fs-card p-5 transition-all hover:border-blue-500/30 hover:shadow-lg">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
              <Package className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-foreground">{t("admin.products")}</p>
              <p className="text-xs text-muted-foreground">{isFr ? "Gérer le catalogue" : "Manage catalog"}</p>
            </div>
          </div>
        </Link>
        <Link href={`/${locale}/admin/support`} className="fs-card p-5 transition-all hover:border-blue-500/30 hover:shadow-lg">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-foreground">{t("admin.support")}</p>
              <p className="text-xs text-muted-foreground">{isFr ? "Gérer le support" : "Manage support"}</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
