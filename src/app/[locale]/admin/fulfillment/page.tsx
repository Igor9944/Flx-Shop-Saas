/**
 * FLEX SHOP — Admin fulfillment management
 * Server component (protected by admin layout).
 */
import { getTranslations } from "@/i18n/server";
import { Package, Clock, CheckCircle2 } from "lucide-react";

const JOBS = [
  { id: "JOB-1001", orderRef: "FLEX-1001", product: "Free Fire - 1060 Diamants", uid: "123456789", status: "completed" as const },
  { id: "JOB-1002", orderRef: "FLEX-1002", product: "Fortnite - 1000 V-Bucks", uid: "Email code", status: "in_progress" as const },
  { id: "JOB-1003", orderRef: "FLEX-1003", product: "Free Fire - 319 Diamants", uid: "555666777", status: "pending" as const },
];

export async function generateStaticParams() {
  return [];
}

export default async function AdminFulfillmentPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations(locale);
  const isFr = locale === "fr";

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-foreground">
        {t("admin.fulfillmentTitle")}
      </h2>

      <div className="fs-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="px-6 py-3.5">Job</th>
                <th className="px-6 py-3.5">{isFr ? "Commande" : "Order"}</th>
                <th className="px-6 py-3.5">{isFr ? "Produit" : "Product"}</th>
                <th className="px-6 py-3.5">{isFr ? "Cible / UID" : "Target / UID"}</th>
                <th className="px-6 py-3.5 text-right">{t("common.status")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {JOBS.map((job) => {
                const badgeClass =
                  job.status === "completed"
                    ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30"
                    : job.status === "in_progress"
                      ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-500/15 dark:text-sky-300 dark:ring-blue-500/30"
                      : "bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30";
                return (
                  <tr key={job.id} className="transition-colors hover:bg-muted/40">
                    <td className="px-6 py-4 font-mono font-semibold text-foreground">
                      {job.id}
                    </td>
                    <td className="px-6 py-4 font-mono text-muted-foreground">
                      {job.orderRef}
                    </td>
                    <td className="px-6 py-4 font-medium text-foreground">
                      {job.product}
                    </td>
                    <td className="px-6 py-4 font-mono text-muted-foreground">
                      {job.uid}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}
                      >
                        {job.status === "completed" ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        ) : job.status === "in_progress" ? (
                          <Clock className="h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <Package className="h-3.5 w-3.5 shrink-0" />
                        )}
                        {isFr
                          ? job.status === "completed"
                            ? "Livrée"
                            : job.status === "in_progress"
                              ? "En cours"
                              : "En attente"
                          : job.status === "completed"
                            ? "Delivered"
                            : job.status === "in_progress"
                              ? "In progress"
                              : "Pending"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        {isFr
          ? "Les tâches d'exécution sont créées uniquement après confirmation serveur du paiement et traitées de manière idempotente."
          : "Fulfillment jobs are created only after server-side payment confirmation and processed idempotently."}
      </p>
    </div>
  );
}
