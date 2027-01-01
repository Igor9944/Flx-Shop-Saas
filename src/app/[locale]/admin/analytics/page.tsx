/**
 * FLEX SHOP — Admin analytics with real Supabase data
 */
import { createServiceClient } from "@/lib/supabase/service";
import { getTranslations } from "@/i18n/server";
import { BarChart3, TrendingUp, DollarSign, ShoppingCart, Users, Package } from "lucide-react";

export default async function AdminAnalyticsPage({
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
    { data: totalProducts },
    { data: ordersByGame },
  ] = await Promise.all([
    service.from("payments").select("amount", { count: "exact" }).eq("status", "SUCCEEDED"),
    service.from("orders").select("id", { count: "exact" }),
    service.from("profiles").select("id", { count: "exact" }),
    service.from("products").select("id", { count: "exact" }).eq("status", "active"),
    service.from("orders").select("id, snapshot, created_at").eq("status", "DELIVERED").order("created_at", { ascending: false }).limit(100),
  ]);

  const revenue = (totalRevenue ?? []).reduce((sum: number, p: any) => sum + (p.amount ?? 0), 0);
  const ordersCount = totalOrders?.length ?? 0;
  const usersCount = totalUsers?.length ?? 0;
  const productsCount = totalProducts?.length ?? 0;

  // Group orders by game
  const gameStats: Record<string, { orders: number; revenue: number }> = {};
  (ordersByGame ?? []).forEach((order: any) => {
    const snapshot = order.snapshot as { productName?: string; totalAmount?: number; currency?: string } | null;
    const gameName = snapshot?.productName?.split(" ")[0] ?? "Other";
    if (!gameStats[gameName]) {
      gameStats[gameName] = { orders: 0, revenue: 0 };
    }
    gameStats[gameName].orders++;
    gameStats[gameName].revenue += snapshot?.totalAmount ?? 0;
  });

  const topGames = Object.entries(gameStats)
    .map(([name, stats]) => ({ name, ...stats }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">{t("admin.analyticsTitle")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {isFr ? "Suivez les performances de votre marketplace." : "Track your marketplace performance."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="fs-card p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-muted-foreground">{t("admin.totalRevenue")}</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{revenue.toLocaleString()} XOF</p>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-sky-400">
              <DollarSign className="h-5 w-5" />
            </span>
          </div>
        </div>
        <div className="fs-card p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-muted-foreground">{t("admin.totalOrders")}</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{ordersCount}</p>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
              <ShoppingCart className="h-5 w-5" />
            </span>
          </div>
        </div>
        <div className="fs-card p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-muted-foreground">{t("admin.totalUsers")}</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{usersCount}</p>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400">
              <Users className="h-5 w-5" />
            </span>
          </div>
        </div>
        <div className="fs-card p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-muted-foreground">{t("admin.totalProducts")}</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{productsCount}</p>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
              <Package className="h-5 w-5" />
            </span>
          </div>
        </div>
      </div>

      <div className="fs-card p-6">
        <h3 className="mb-4 text-lg font-bold text-foreground">{t("admin.topGames")}</h3>
        {topGames.length > 0 ? (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="pb-3">#</th>
                <th className="pb-3">{isFr ? "Jeu" : "Game"}</th>
                <th className="pb-3">{isFr ? "Commandes" : "Orders"}</th>
                <th className="pb-3">{t("admin.totalRevenue")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {topGames.map((game, index) => (
                <tr key={game.name}>
                  <td className="py-3 font-bold text-muted-foreground">{index + 1}</td>
                  <td className="py-3 font-semibold text-foreground">{game.name}</td>
                  <td className="py-3">{game.orders}</td>
                  <td className="py-3 font-bold">{game.revenue.toLocaleString()} XOF</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <BarChart3 className="mb-3 h-12 w-12 text-muted-foreground/40" />
            <p className="text-sm font-medium text-muted-foreground">
              {isFr ? "Pas encore de données" : "No data yet"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
