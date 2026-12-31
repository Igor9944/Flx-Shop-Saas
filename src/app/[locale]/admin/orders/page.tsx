/**
 * FLEX SHOP — Admin orders management
 * Server component (protected by admin layout).
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight, Package, Clock, CheckCircle, XCircle } from "lucide-react";

const ORDERS = [
  { id: "FLEX-1001", status: "completed", customer: "client@exemple.tg", total: 12500, icon: CheckCircle, iconClass: "text-green-500" },
  { id: "FLEX-1002", status: "processing", customer: "user@exemple.tg", total: 4500, icon: Clock, iconClass: "text-orange-500" },
  { id: "FLEX-1003", status: "pending", customer: "user2@exemple.tg", total: 2500, icon: Clock, iconClass: "text-yellow-500" },
];

export async function generateStaticParams() {
  return [];
}

export default async function AdminOrdersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          {t("admin.ordersTitle")}
        </h2>
        <Link
          href="/games"
          className="text-sm font-medium text-orange-600 hover:text-orange-500 dark:text-orange-400 flex items-center gap-1"
        >
          Nouvelle commande <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-border shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-700/50 border-b border-border">
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                {t("admin.orders")}
              </th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                Client
              </th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                {t("admin.payments")}
              </th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400 text-right">
                {t("common.total")}
              </th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                {t("common.action")}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {ORDERS.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100">{order.id}</div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                  {order.customer}
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${order.iconClass} bg-${order.iconClass.replace("text-", "")}-100`}>
                    {isFr
                      ? order.status === "completed"
                          ? "Livrée"
                          : order.status === "processing"
                          ? "En traitement"
                          : "En attente"
                      : order.status === "completed"
                          ? "Delivered"
                          : order.status === "processing"
                          ? "Processing"
                          : "Pending"}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-slate-100 text-right">
                  {order.total} XOF
                </td>
                <td className="px-6 py-4">
                  <Link
                    href={`/orders/${order.id}`}
                    className="text-sm font-medium text-orange-600 hover:text-orange-500 dark:text-orange-400 hover:underline"
                  >
                    {t("orders.viewDetails")}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="text-sm text-slate-500 dark:text-slate-400">
        Données de démonstration. Les commandes réelles proviennent de la table
        `orders` via les actions serveur une fois Supabase configuré.
      </div>
    </div>
  );
}
