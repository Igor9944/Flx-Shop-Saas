/**
 * FLEX SHOP — Admin orders management
 * Server component (protected by admin layout).
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight, Clock, CheckCircle2 } from "lucide-react";

const STATUS_BADGE = {
  completed:
    "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30",
  processing:
    "bg-blue-50 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-500/15 dark:text-sky-300 dark:ring-blue-500/30",
  pending:
    "bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30",
} as const;

const ORDERS = [
  { id: "FLEX-1001", status: "completed" as const, customer: "client@exemple.tg", total: 7500 },
  { id: "FLEX-1002", status: "processing" as const, customer: "user@exemple.tg", total: 4500 },
  { id: "FLEX-1003", status: "pending" as const, customer: "user2@exemple.tg", total: 2500 },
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

  const statusLabel = (status: keyof typeof STATUS_BADGE) => {
    if (status === "completed") return isFr ? "Livrée" : "Delivered";
    if (status === "processing") return isFr ? "En traitement" : "Processing";
    return isFr ? "En attente" : "Pending";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-foreground">
          {t("admin.ordersTitle")}
        </h2>
        <Link
          href={`/${locale}/games`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline dark:text-sky-400"
        >
          {isFr ? "Voir le catalogue" : "View catalog"}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="fs-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="px-6 py-3.5">{isFr ? "Référence" : "Reference"}</th>
                <th className="px-6 py-3.5">Client</th>
                <th className="px-6 py-3.5">{t("common.status")}</th>
                <th className="px-6 py-3.5 text-right">{t("common.total")}</th>
                <th className="px-6 py-3.5 text-right">{t("common.action")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {ORDERS.map((order) => (
                <tr key={order.id} className="transition-colors hover:bg-muted/40">
                  <td className="px-6 py-4 font-mono font-semibold text-foreground">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {order.customer}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_BADGE[order.status]}`}
                    >
                      {order.status === "completed" ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Clock className="h-3.5 w-3.5" />
                      )}
                      {statusLabel(order.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-foreground">
                    {order.total.toLocaleString(isFr ? "fr-FR" : "en-US")} XOF
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/${locale}/orders/${order.id}`}
                      className="font-semibold text-blue-600 hover:underline dark:text-sky-400"
                    >
                      {t("orders.viewDetails")}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        {isFr
          ? "Données de démonstration. Les commandes réelles proviennent de la table `orders` une fois Supabase configuré."
          : "Demo data. Real orders are loaded from the `orders` table once Supabase is configured."}
      </p>
    </div>
  );
}
