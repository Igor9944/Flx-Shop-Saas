/**
 * FLEX SHOP — Admin payments management
 * Server component (protected by admin layout).
 */
import { getTranslations } from "@/i18n/server";
import { Banknote, Clock, CheckCircle2, AlertCircle } from "lucide-react";

const PAYMENTS = [
  { id: "PAY-1001", provider: "PayGate Global", method: "Flooz (Moov Togo)", amount: 7500, status: "completed" as const },
  { id: "PAY-1002", provider: "Mixx by Yas", method: "Mobile Money", amount: 4500, status: "pending" as const },
  { id: "PAY-1003", provider: "CinetPay", method: "Carte bancaire", amount: 2500, status: "failed" as const },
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
      <h2 className="text-xl font-bold text-foreground">
        {t("admin.paymentsTitle")}
      </h2>

      <div className="fs-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="px-6 py-3.5">{isFr ? "Référence" : "Reference"}</th>
                <th className="px-6 py-3.5">{isFr ? "Prestataire" : "Provider"}</th>
                <th className="px-6 py-3.5">{t("checkout.paymentMethod")}</th>
                <th className="px-6 py-3.5 text-right">{t("common.amount")}</th>
                <th className="px-6 py-3.5 text-right">{t("common.status")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {PAYMENTS.map((payment) => {
                const Icon =
                  payment.status === "completed"
                    ? CheckCircle2
                    : payment.status === "failed"
                      ? AlertCircle
                      : Clock;
                const badgeClass =
                  payment.status === "completed"
                    ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30"
                    : payment.status === "failed"
                      ? "bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-500/15 dark:text-red-300 dark:ring-red-500/30"
                      : "bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30";
                return (
                  <tr key={payment.id} className="transition-colors hover:bg-muted/40">
                    <td className="px-6 py-4 font-mono font-semibold text-foreground">
                      {payment.id}
                    </td>
                    <td className="px-6 py-4 text-foreground">
                      {payment.provider}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Banknote className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                        <span>{payment.method}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-foreground">
                      {payment.amount.toLocaleString(isFr ? "fr-FR" : "en-US")} XOF
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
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
      </div>

      <p className="text-xs text-muted-foreground">
        {isFr
          ? "Données de démonstration. Les paiements réels sont confirmés côté serveur via webhooks signés (HMAC) avant toute livraison."
          : "Demo data. Real payments are confirmed server-side via signed (HMAC) webhooks before fulfillment."}
      </p>
    </div>
  );
}
