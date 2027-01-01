/**
 * FLEX SHOP — Admin orders with real Supabase data
 */
import { createServiceClient } from "@/lib/supabase/service";
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { Clock, CheckCircle2, AlertCircle, Search } from "lucide-react";

export default async function AdminOrdersPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ search?: string; status?: string }>;
}) {
  const { locale } = await params;
  const { search, status } = await searchParams;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  const service = createServiceClient();

  let query = service.from("orders").select("*, profiles(first_name, last_name, email)").order("created_at", { ascending: false });

  if (status) {
    query = query.eq("status", status);
  }
  if (search) {
    query = query.or(`reference.ilike.%${search}%,profiles.email.ilike.%${search}%`);
  }

  const { data: orders, error } = await query.limit(50);

  const STATUS_BADGE: Record<string, string> = {
    DRAFT: "bg-gray-50 text-gray-700 ring-1 ring-gray-200 dark:bg-gray-500/15 dark:text-gray-300",
    PENDING_PAYMENT: "bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300",
    PAID: "bg-blue-50 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-500/15 dark:text-sky-300",
    DELIVERED: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300",
    CANCELLED: "bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-500/15 dark:text-red-300",
    FULFILLMENT_FAILED: "bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-500/15 dark:text-red-300",
  };

  const statusLabel = (status: string) => {
    const labels: Record<string, string> = {
      DRAFT: isFr ? "Brouillon" : "Draft",
      PENDING_PAYMENT: isFr ? "Paiement en attente" : "Pending",
      PAID: isFr ? "Payée" : "Paid",
      DELIVERED: isFr ? "Livrée" : "Delivered",
      CANCELLED: isFr ? "Annulée" : "Cancelled",
      FULFILLMENT_FAILED: isFr ? "Échec livraison" : "Failed",
    };
    return labels[status] || status;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-foreground">{t("admin.ordersTitle")}</h2>
        <Link href={`/${locale}/admin/catalog`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline dark:text-sky-400">
          {isFr ? "Voir le catalogue" : "View catalog"} →
        </Link>
      </div>

      {orders && orders.length > 0 ? (
        <div className="fs-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <th className="px-6 py-3.5">{isFr ? "Référence" : "Reference"}</th>
                  <th className="px-6 py-3.5">{isFr ? "Client" : "Customer"}</th>
                  <th className="px-6 py-3.5">{t("common.status")}</th>
                  <th className="px-6 py-3.5 text-right">{t("common.total")}</th>
                  <th className="px-6 py-3.5">{isFr ? "Date" : "Date"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {orders.map((order: any) => {
                  const snapshot = order.snapshot as { totalAmount?: number; currency?: string } | null;
                  const profile = order.profiles as { first_name?: string; last_name?: string; email?: string } | null;
                  return (
                    <tr key={order.id} className="transition-colors hover:bg-muted/40">
                      <td className="px-6 py-4 font-mono font-semibold text-foreground">
                        {order.reference}
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {profile?.email ?? "—"}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_BADGE[order.status] ?? ""}`}>
                          {order.status === "DELIVERED" ? <CheckCircle2 className="h-3.5 w-3.5" /> : order.status === "PENDING_PAYMENT" ? <Clock className="h-3.5 w-3.5" /> : <AlertCircle className="h-3.5 w-3.5" />}
                          {statusLabel(order.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-foreground">
                        {snapshot?.totalAmount ? `${snapshot.totalAmount.toLocaleString()} ${snapshot.currency}` : "—"}
                      </td>
                      <td className="px-6 py-4 text-xs text-muted-foreground">
                        {new Date(order.created_at).toLocaleDateString(isFr ? "fr-FR" : "en-US")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="fs-card flex flex-col items-center justify-center py-12 text-center">
          <AlertCircle className="mb-3 h-12 w-12 text-muted-foreground/40" />
          <p className="text-sm font-medium text-muted-foreground">
            {isFr ? "Aucune commande trouvée" : "No orders found"}
          </p>
        </div>
      )}
    </div>
  );
}
