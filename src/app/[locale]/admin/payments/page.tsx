/**
 * FLEX SHOP — Admin payments management
 * Server component (protected by admin layout).
 */
import { getTranslations } from "@/i18n/server";
import { ArrowRight, Banknote, Clock, CheckCircle, AlertCircle } from "lucide-react";

const PAYMENTS = [
  { id: "PAY-1001", provider: "CinetPay", method: "Carte bancaire", amount: 12500, status: "completed" },
  { id: "PAY-1002", provider: "Mobile Money", method: "TogoCell", amount: 2500, status: "pending" },
  { id: "PAY-1003", provider: "PayGate", method: "Carte bancaire", amount: 4500, status: "failed" },
];

export async function generateStaticParams() {
  return [];
}

export default async function AdminPaymentsPage({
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
        {t("admin.paymentsTitle")}
      </h2>
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-border shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-700/50 border-b border-border">
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                {t("common.action")}
              </th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                {t("checkout.paymentMethod")}
              </th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                {t("admin.payments")}
              </th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400 text-right">
                {t("common.amount")}
              </th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                {t("common.status")}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {PAYMENTS.map((payment) => {
              const Icon =
                payment.status === "completed" ? CheckCircle : payment.status === "failed" ? AlertCircle : Clock;
              const badgeClass =
                payment.status === "completed"
                  ? "text-green-500 bg-green-100 dark:bg-green-900/20"
                  : payment.status === "failed"
                  ? "text-red-500 bg-red-100 dark:bg-red-900/20"
                  : "text-orange-500 bg-orange-100 dark:bg-orange-900/20";
              return (
                <tr
                  key={payment.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {payment.id}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {payment.provider}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                    {payment.method}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Banknote className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-900 dark:text-slate-100">{payment.method}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-slate-100 text-right">
                    {payment.amount} XOF
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeClass}`}>
                      <Icon className="w-3 h-3 shrink-0" />
                      {isFr
                        ? payment.status === "completed"
                          ? "Réussie"
                          : payment.status === "failed"
                          ? "Échouée"
                          : "En attente"
                        : payment.status === "completed"
                          ? "Successful"
                          : payment.status === "failed"
                          ? "Failed"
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
        Données de démonstration. Les paiements réels sont confirmés côté serveur
        via les webhooks (HMAC vérifié) avant toute exécution.
      </div>
    </div>
  );
}
