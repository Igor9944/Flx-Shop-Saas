/**
 * FLEX SHOP — Client orders page with real Supabase data
 */
import { createServerClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { Clock, CheckCircle2, AlertCircle, Package, XCircle } from "lucide-react";

export default async function OrdersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/${locale}/auth/login`);

  const { data: orders } = await supabase
    .from("orders")
    .select("id, reference, status, snapshot, created_at")
    .eq("customer_id", user.id)
    .order("created_at", { ascending: false });

  const getStatusBadge = (status: string) => {
    const badges: Record<string, { label: string; className: string; icon: React.ReactNode }> = {
      DRAFT: { label: isFr ? "Brouillon" : "Draft", className: "bg-gray-50 text-gray-700 dark:bg-gray-500/15 dark:text-gray-300", icon: <AlertCircle className="h-3.5 w-3.5" /> },
      PENDING_PAYMENT: { label: isFr ? "Paiement en attente" : "Pending", className: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300", icon: <Clock className="h-3.5 w-3.5" /> },
      PAID: { label: isFr ? "Payée" : "Paid", className: "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-sky-300", icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
      DELIVERED: { label: isFr ? "Livrée" : "Delivered", className: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300", icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
      CANCELLED: { label: isFr ? "Annulée" : "Cancelled", className: "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300", icon: <XCircle className="h-3.5 w-3.5" /> },
      FULFILLMENT_FAILED: { label: isFr ? "Échec livraison" : "Failed", className: "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300", icon: <XCircle className="h-3.5 w-3.5" /> },
    };
    const badge = badges[status] || badges.DRAFT;
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${badge.className}`}>
        {badge.icon}
        {badge.label}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t("orders.title")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {isFr ? "Suivez vos commandes et leurs statuts." : "Track your orders and their status."}
        </p>
      </div>

      {orders && orders.length > 0 ? (
        <div className="space-y-3">
          {orders.map((order: any) => {
            const snapshot = order.snapshot as { productName?: string; totalAmount?: number; currency?: string } | null;
            return (
              <Link key={order.id} href={`/${locale}/orders/${order.id}`} className="fs-card fs-card-hover block p-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="mb-1 flex items-center gap-2">
                      <span className="font-mono text-sm font-semibold text-foreground">{order.reference}</span>
                      {getStatusBadge(order.status)}
                    </div>
                    {snapshot?.productName && (
                      <p className="text-sm text-muted-foreground">{snapshot.productName}</p>
                    )}
                    <p className="mt-1 text-xs text-muted-foreground">
                      {new Date(order.created_at).toLocaleDateString(isFr ? "fr-FR" : "en-US", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    {snapshot?.totalAmount && (
                      <p className="text-lg font-bold text-foreground">
                        {snapshot.totalAmount.toLocaleString()} {snapshot.currency}
                      </p>
                    )}
                    <p className="mt-1 text-xs font-semibold text-blue-600 dark:text-sky-400">
                      {t("orders.viewDetails")} →
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="fs-card flex flex-col items-center justify-center py-16 text-center">
          <Package className="mb-4 h-16 w-16 text-muted-foreground/40" />
          <h2 className="text-lg font-bold text-foreground">
            {isFr ? "Aucune commande" : "No orders yet"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {isFr
              ? "Vous n'avez pas encore passé de commande."
              : "You haven't placed any orders yet."}
          </p>
          <Link href={`/${locale}/games`} className="mt-4 fs-btn-primary">
            {isFr ? "Explorer le catalogue" : "Browse catalog"}
          </Link>
        </div>
      )}
    </div>
  );
}
