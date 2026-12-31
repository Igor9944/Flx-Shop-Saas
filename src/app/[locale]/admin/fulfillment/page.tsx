/**
 * FLEX SHOP — Admin fulfillment management
 * Server component (protected by admin layout).
 */
import { getTranslations } from "@/i18n/server";
import { ArrowRight, Package, Truck, Clock, CheckCircle } from "lucide-react";

const JOBS = [
  { id: "FF-1001", product: "Free Fire - 319 Diamants", uid: "123456789", status: "completed" },
  { id: "FF-1002", product: "PUBG Mobile - 60 UC", uid: "987654321", status: "in_progress" },
  { id: "FF-1003", product: "Fortnite - 1000 V-Bucks", uid: "555666777", status: "pending" },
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
      <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
        {t("admin.fulfillmentTitle")}
      </h2>
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-border shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-700/50 border-b border-border">
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                {t("common.action")}
              </th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                {isFr ? "Produit" : "Product"}
              </th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                {isFr ? "ID joueur" : "Player UID"}
              </th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                {t("common.status")}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {JOBS.map((job) => {
              const badgeClass =
                job.status === "completed"
                  ? "text-green-500 bg-green-100 dark:bg-green-900/20"
                  : job.status === "in_progress"
                  ? "text-orange-500 bg-orange-100 dark:bg-orange-900/20"
                  : "text-yellow-500 bg-yellow-100 dark:bg-yellow-900/20";
              return (
                <tr
                  key={job.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {job.id}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                    {job.product}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 font-mono">
                    {job.uid}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeClass}`}>
                      {job.status === "completed" ? (
                        <CheckCircle className="w-3 h-3 shrink-0" />
                      ) : job.status === "in_progress" ? (
                        <Clock className="w-3 h-3 shrink-0" />
                      ) : (
                        <Package className="w-3 h-3 shrink-0" />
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
      <div className="text-sm text-slate-500 dark:text-slate-400">
        Les tâches d'exécution sont créées uniquement après confirmation
        serveur du paiement (jamais depuis le navigateur) et traitées par les
        adaptateurs de fournisseur en mode test jusqu'à configuration des
        identifiants réels.
      </div>
    </div>
  );
}
