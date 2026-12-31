/**
 * FLEX SHOP — Transactions page
 * Server component
 */
import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight, Wallet, CreditCard } from "lucide-react";

const TRANSACTIONS = [
  {
    id: "TRX-1001",
    date: "12 déc. 2024",
    dateEn: "Dec 12, 2024",
    type: "topup",
    typeLabel: "Rechargement",
    typeLabelEn: "Top-up",
    amount: 2500,
    currency: "XOF",
    status: "completed",
    statusLabel: "Réussie",
    statusLabelEn: "Successful",
    method: "Mobile Money",
  },
  {
    id: "TRX-1002",
    date: "10 déc. 2024",
    dateEn: "Dec 10, 2024",
    type: "payment",
    typeLabel: "Paiement",
    typeLabelEn: "Payment",
    amount: 12500,
    currency: "XOF",
    status: "completed",
    statusLabel: "Réussie",
    statusLabelEn: "Successful",
    method: "CinetPay (carte bancaire)",
  },
  {
    id: "TRX-1003",
    date: "8 déc. 2024",
    dateEn: "Dec 8, 2024",
    type: "refund",
    typeLabel: "Remboursement",
    typeLabelEn: "Refund",
    amount: -4500,
    currency: "XOF",
    status: "completed",
    statusLabel: "Réussie",
    statusLabelEn: "Successful",
    method: "PayGate",
  },
  {
    id: "TRX-1004",
    date: "5 déc. 2024",
    dateEn: "Dec 5, 2024",
    type: "topup",
    typeLabel: "Rechargement",
    typeLabelEn: "Top-up",
    amount: 7500,
    currency: "XOF",
    status: "pending",
    statusLabel: "En attente",
    statusLabelEn: "Pending",
    method: "Mixx",
  },
];

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function TransactionsPage({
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
            {t("transactions.title")}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Historique de vos rechargements, paiements et remboursements.
          </p>
        </div>
        <Link
          href="/games"
          className="text-sm font-medium text-orange-600 hover:text-orange-500 dark:text-orange-400 flex items-center gap-1"
        >
          Nouvelle commande <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {TRANSACTIONS.length === 0 ? (
        <div className="text-center py-20">
          <Wallet className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">
            {t("transactions.noTransactions")}
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Vous n'avez effectué aucune transaction pour le moment.
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-border shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-700/50 border-b border-border">
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {t("common.action")}
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {t("transactions.transactionDate")}
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {t("transactions.type")}
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  {t("transactions.amount")}
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600 dark:text-slate-400 text-right">
                  {t("transactions.status")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {TRANSACTIONS.map((tx) => (
                <tr
                  key={tx.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {tx.method.toLowerCase().includes("mobile") ? (
                        <Wallet className="w-4 h-4 text-slate-400" />
                      ) : (
                        <CreditCard className="w-4 h-4 text-slate-400" />
                      )}
                      <div className="text-sm text-slate-900 dark:text-slate-100">{tx.method}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">
                    {isFr ? tx.date : tx.dateEn}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900 dark:text-slate-100">
                    {isFr ? tx.typeLabel : tx.typeLabelEn}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-slate-100 text-right">
                    {tx.amount < 0 ? "-" : "+"} {Math.abs(tx.amount)} {tx.currency}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${tx.status === "completed" ? "text-green-500 bg-green-100 dark:bg-green-900/20" : "text-orange-500 bg-orange-100 dark:bg-orange-900/20"}`}>
                      {isFr ? tx.statusLabel : tx.statusLabelEn}
                    </span>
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
