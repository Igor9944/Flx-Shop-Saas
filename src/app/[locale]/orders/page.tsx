/**
 * FLEX SHOP — Orders page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight, Package, Clock, CheckCircle, XCircle } from "lucide-react";

const ORDERS = [
  {
    id: "FLEX-1001",
    date: "12 déc. 2024",
    status: "completed",
    statusLabel: "Livrée",
    statusLabelEn: "Delivered",
    total: 12500,
    currency: "XOF",
    items: 2,
    icon: CheckCircle,
    iconClass: "text-green-500",
  },
  {
    id: "FLEX-1002",
    date: "10 déc. 2024",
    status: "processing",
    statusLabel: "En traitement",
    statusLabelEn: "Processing",
    total: 4500,
    currency: "XOF",
    items: 1,
    icon: Clock,
    iconClass: "text-orange-500",
  },
  {
    id: "FLEX-1003",
    date: "8 déc. 2024",
    status: "pending",
    statusLabel: "En attente",
    statusLabelEn: "Pending",
    total: 2500,
    currency: "XOF",
    items: 1,
    icon: Clock,
    iconClass: "text-yellow-500",
  },
];

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function OrdersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  return (
    <main className="flex-1 max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            {t("orders.title")}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Suivez l'état de vos commandes récentes.
          </p>
        </div>
        <Link
          href="/games"
          className="text-sm font-medium text-orange-600 hover:text-orange-500 dark:text-orange-400 flex items-center gap-1"
        >
          Nouvelle commande <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {ORDERS.length === 0 ? (
        <div className="text-center py-20">
          <Package className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">
            {t("orders.noOrders")}
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Vous n'avez passé aucune commande pour le moment.
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-border shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-700/50 border-b border-border">
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {t("orders.orderNumber")}
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {t("orders.orderDate")}
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {t("orders.status")}
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {t("orders.items")}
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400 text-right">
                  {t("orders.total")}
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {t("common.action")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {ORDERS.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {order.id}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">
                    {order.date}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${order.iconClass} bg-${order.iconClass.replace("text-", "")}-100`}>
                      {isFr ? order.statusLabel : order.statusLabelEn}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                    {order.items}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-slate-100 text-right">
                    {order.total} {order.currency}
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
      )}
    </main>
  );
}
